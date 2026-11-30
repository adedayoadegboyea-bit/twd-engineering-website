"""Publish the recruitment placement extension without replacing unrelated live code.
Uses Apps Script API and a baseline-checked patch; never touches spreadsheet rows.
"""
import difflib
import json
import os
from pathlib import Path
import subprocess
import tempfile
from urllib.error import HTTPError
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen

BASE = "71065a2618e110ca2e2ca9ee87db36e2fbe758bf"
PREVIOUS_PLACEMENT = "a09f8daa59409621bec9ccb7a6c9413f1535769c"
PREVIOUS_FORM = "86f67b017fba7ba144d472ea9b7e9ffeba4fddf4"
LETTER_RELEASE = "2d4ebec6cf8c353e60d73ecc97e3f67570f6ff92"
APPLICATION_BASE = "6444ebaf79eef8297148a09b5468b3853fd7d9eb"
POST_DISPATCH = "\nfunction doPost(e) {\n  return placementLetterPost_(e) || ContentService.createTextOutput(JSON.stringify({ok:false,message:'Unknown recruitment request.'})).setMimeType(ContentService.MimeType.JSON);\n}\n"
PUBLIC_DEPLOYMENT = "AKfycby3IUokJR9f7lufO9vXF845KReC2IMdavtdnnrjXDT21lw5pb6y1n641kiAdUO9u8Jqlg"

def request(url, method="GET", data=None, headers=None):
    try:
        with urlopen(Request(url, data=data, method=method, headers=headers or {}), timeout=60) as response:
            return json.load(response)
    except HTTPError as error:
        raise SystemExit(f"Google API returned HTTP {error.code}. Check recruitment OAuth and deployment configuration.")

def normalize(s):
    return s.replace("\r\n", "\n").rstrip("\n") + "\n"

def apply_delta(source, baseline, desired):
    patch = "".join(difflib.unified_diff(baseline.splitlines(True), desired.splitlines(True), fromfile="a/Code.gs", tofile="b/Code.gs", n=3))
    if not patch:
        return source
    with tempfile.TemporaryDirectory() as td:
        target = Path(td) / "Code.gs"
        target.write_text(source, encoding="utf-8")
        check = subprocess.run(["git", "apply", "--check", "-"], cwd=td, input=patch, text=True, capture_output=True)
        if check.returncode:
            raise SystemExit("Live recruitment code differs in required sections. No source overwritten.")
        subprocess.run(["git", "apply", "-"], cwd=td, input=patch, text=True, check=True, capture_output=True)
        return target.read_text(encoding="utf-8")

def patch_live(source, baseline, desired):
    # Do not replace the live recruitment-management route. Add a narrowly scoped
    # early dispatch at the opening of doGet, retaining all existing branches.
    old_dispatch = "  if (page === 'placement') return HtmlService.createHtmlOutputFromFile('Placement').setTitle('TW&D NYSC & SIWES Placement').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);\n"
    if desired.count(old_dispatch) != 1:
        raise SystemExit("Unexpected placement dispatch source.")
    wanted = desired.replace(old_dispatch, "")
    updated = apply_delta(source, baseline, wanted)
    anchor = "function doGet(e) {"
    if updated.count(anchor) != 1:
        raise SystemExit("Existing recruitment dispatch is not uniquely identifiable.")
    dispatch = "\n  if (e && e.parameter && String(e.parameter.page || '').toLowerCase() === 'placement') return HtmlService.createHtmlOutputFromFile('Placement').setTitle('TW&D NYSC & SIWES Placement').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);"
    return updated.replace(anchor, anchor + dispatch, 1)

def run():
    creds = json.loads(os.environ["RECRUITMENT_GOOGLE_OAUTH"])
    token = request("https://oauth2.googleapis.com/token", "POST",
        urlencode({"grant_type":"refresh_token", **{k:creds[k] for k in ("client_id","client_secret","refresh_token")}}).encode(),
        {"Content-Type":"application/x-www-form-urlencoded"})["access_token"]
    deployment_id = os.environ.get("RECRUITMENT_DEPLOYMENT_ID") or PUBLIC_DEPLOYMENT
    if deployment_id != PUBLIC_DEPLOYMENT:
        raise SystemExit("Configured deployment does not match the public recruitment portal.")
    root = "https://script.googleapis.com/v1/projects/" + quote(os.environ["RECRUITMENT_SCRIPT_ID"], safe="")
    route = "/deployments/" + quote(deployment_id, safe="")
    def api(path, method="GET", body=None):
        return request(root + path, method, json.dumps(body).encode() if body is not None else None, {"Authorization":"Bearer "+token,"Content-Type":"application/json"})
    def files(project):
        return [{k:f[k] for k in ("name","type","source")} for f in project["files"]]
    def by_name(items):
        return {(f["name"],f["type"]):normalize(f["source"]) for f in items}
    deployment=api(route)["deploymentConfig"]
    published=files(api("/content?versionNumber="+str(deployment["versionNumber"])))
    editor=files(api("/content"))
    if by_name(published)!=by_name(editor):
        raise SystemExit("Unpublished Apps Script editor changes exist. No live source was overwritten.")
    candidates=[f for f in editor if f["type"]=="SERVER_JS" and "function submitApplication(" in f["source"] and "function doGet(" in f["source"]]
    if len(candidates)!=1:
        raise SystemExit("Could not uniquely locate the existing recruitment entry point; no live change made.")
    live=candidates[0]
    form=normalize(Path("recruitment/Placement.html").read_text(encoding="utf-8"))
    existing=[f for f in editor if f["name"]=="Placement"]
    desired=normalize(Path("recruitment/Code.gs").read_text(encoding="utf-8"))
    if desired.count(POST_DISPATCH.strip()) != 1:
        raise SystemExit("Unexpected letter POST dispatcher.")
    desired=normalize(desired.replace(POST_DISPATCH.strip(),""))
    if "function deliverAptitudeInvitation_(" in live["source"]:
        if len(existing)==1 and normalize(existing[0]["source"])==form and any(f["name"]=="Application" and normalize(f["source"])==normalize(Path("recruitment/Application.html").read_text(encoding="utf-8")) for f in editor):
            print("Recruitment application and invitation upgrade already present.")
            return
        raise SystemExit("Existing recruitment upgrade differs; reconcile before publishing.")
    already_has_post = "function placementLetterPost_(" in live["source"]
    if already_has_post:
        if len(existing)!=1 or normalize(existing[0]["source"])!=form:
            raise SystemExit("Existing placement form differs; no overwrite performed.")
        previous=normalize(subprocess.check_output(["git","show",LETTER_RELEASE],text=True))
        previous=normalize(previous.replace(POST_DISPATCH.strip(),""))
        live["source"]=apply_delta(normalize(live["source"]),previous,desired)
    elif "function downloadPlacementLetter(" in live["source"]:
        previous_form=normalize(subprocess.check_output(["git","show",PREVIOUS_FORM],text=True))
        if len(existing)!=1 or normalize(existing[0]["source"])!=previous_form:
            raise SystemExit("Existing placement form differs; no overwrite performed.")
        previous=normalize(subprocess.check_output(["git","show",PREVIOUS_PLACEMENT],text=True))
        live["source"]=apply_delta(normalize(live["source"]),previous,desired)
        existing[0]["source"]=form
    else:
        if existing:
            raise SystemExit("A live Placement file already exists; no overwrite performed.")
        baseline=normalize(subprocess.check_output(["git","show",BASE],text=True))
        live["source"]=patch_live(normalize(live["source"]),baseline,desired)
        editor.append({"name":"Placement","type":"HTML","source":form})
    # Preserve any existing public POST endpoint, inserting a narrow action dispatch.
    import re
    post_pattern=r"function\s+doPost\s*\(\s*([A-Za-z_$][\w$]*)\s*\)\s*\{"
    posts=[(f,m) for f in editor if f["type"]=="SERVER_JS" for m in re.finditer(post_pattern,f["source"])]
    if len(posts)>1:
        raise SystemExit("Multiple POST entry points; no live change made.")
    if already_has_post:
        if not posts:
            raise SystemExit("Existing letter POST route is missing.")
    elif posts:
        f,m=posts[0]
        guard="\n  var twdLetterResponse = placementLetterPost_("+m.group(1)+"); if (twdLetterResponse) return twdLetterResponse;\n"
        f["source"]=f["source"][:m.end()]+guard+f["source"][m.end():]
    else:
        # Do not introduce a duplicate if an unrecognised declaration exists.
        if any(re.search(r"\bdoPost\s*[(=]",f["source"]) for f in editor if f["type"]=="SERVER_JS"):
            raise SystemExit("Unrecognised POST entry point; no live change made.")
        live["source"]+=POST_DISPATCH
    application=[f for f in editor if f["name"]=="Application" and f["type"]=="HTML"]
    if len(application)!=1:
        raise SystemExit("Existing Application template could not be identified.")
    new_application=normalize(Path("recruitment/Application.html").read_text(encoding="utf-8"))
    old_application=normalize(subprocess.check_output(["git","show",APPLICATION_BASE],text=True))
    if normalize(application[0]["source"]) not in (old_application,new_application):
        raise SystemExit("Live Application template differs from the verified archive. Reconcile before replacing it.")
    application[0]["source"]=new_application
    with tempfile.TemporaryDirectory() as td:
        for i,f in enumerate(editor):
            if f["type"]=="SERVER_JS":
                js=Path(td)/("Code"+str(i)+".js");js.write_text(f["source"],encoding="utf-8")
                subprocess.run(["node","--check",str(js)],check=True)
    api("/content","PUT",{"files":editor})
    version=api("/versions","POST",{"description":"TW&D placement extension "+os.environ["GITHUB_SHA"]})["versionNumber"]
    deployment["versionNumber"]=version
    api(route,"PUT",{"deploymentConfig":deployment})
    if api(route)["deploymentConfig"]["versionNumber"]!=version:
        raise SystemExit("Google did not confirm the new deployment version.")
    print("Recruitment web app published successfully, version "+str(version))

if __name__=="__main__":
    run()
