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
PUBLIC_DEPLOYMENT = "AKfycby3IUokJR9f7lufO9vXF845KReC2IMdavtdnnrjXDT21lw5pb6y1n641kiAdUO9u8Jqlg"

def request(url, method="GET", data=None, headers=None):
    try:
        with urlopen(Request(url, data=data, method=method, headers=headers or {}), timeout=60) as response:
            return json.load(response)
    except HTTPError as error:
        raise SystemExit(f"Google API returned HTTP {error.code}. Check recruitment OAuth and deployment configuration.")

def normalize(s):
    return s.replace("\r\n", "\n").rstrip("\n") + "\n"

def patch_live(source, baseline, desired):
    # Do not replace the live recruitment-management route. Add a narrowly scoped
    # early dispatch at the opening of doGet, retaining all existing branches.
    old_dispatch = "  if (page === 'placement') return HtmlService.createHtmlOutputFromFile('Placement').setTitle('TW&D NYSC & SIWES Placement').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);\n"
    if desired.count(old_dispatch) != 1:
        raise SystemExit("Unexpected placement dispatch source.")
    wanted = desired.replace(old_dispatch, "")
    patch = "".join(difflib.unified_diff(baseline.splitlines(True), wanted.splitlines(True), fromfile="a/Code.gs", tofile="b/Code.gs", n=3))
    with tempfile.TemporaryDirectory() as td:
        target = Path(td) / "Code.gs"
        target.write_text(source, encoding="utf-8")
        check = subprocess.run(["git", "apply", "--check", "-"], cwd=td, input=patch, text=True, capture_output=True)
        if check.returncode:
            raise SystemExit("The published recruitment code differs in required integration sections. No live code was overwritten; reconcile the live source before publishing.")
        subprocess.run(["git", "apply", "-"], cwd=td, input=patch, text=True, check=True, capture_output=True)
        updated = target.read_text(encoding="utf-8")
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
    if "function downloadPlacementLetter(" in live["source"]:
        if len(existing)==1 and normalize(existing[0]["source"])==form:
            print("Placement extension already present; no duplicate deployment made.")
            return
        raise SystemExit("Placement extension already exists but differs; reconcile before publishing.")
    if existing:
        raise SystemExit("A live Placement file already exists; no overwrite performed.")
    baseline=normalize(subprocess.check_output(["git","show",BASE],text=True))
    desired=normalize(Path("recruitment/Code.gs").read_text(encoding="utf-8"))
    live["source"]=patch_live(normalize(live["source"]),baseline,desired)
    with tempfile.TemporaryDirectory() as td:
        js=Path(td)/"Code.js";js.write_text(live["source"],encoding="utf-8")
        subprocess.run(["node","--check",str(js)],check=True)
    editor.append({"name":"Placement","type":"HTML","source":form})
    api("/content","PUT",{"files":editor})
    version=api("/versions","POST",{"description":"TW&D placement extension "+os.environ["GITHUB_SHA"]})["versionNumber"]
    deployment["versionNumber"]=version
    api(route,"PUT",{"deploymentConfig":deployment})
    if api(route)["deploymentConfig"]["versionNumber"]!=version:
        raise SystemExit("Google did not confirm the new deployment version.")
    print("Recruitment web app published successfully, version "+str(version))

if __name__=="__main__":
    run()
