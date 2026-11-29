"""IfcOpenShell authoring bridge. Explicitly drafted wall geometry in metres -> IFC4.
This is not an automatic layout planner or certified building design.
Run: python bim-review/author_ifc.py input.json output.ifc
"""
import json
import math
import sys
from pathlib import Path
import numpy as np
import ifcopenshell.api as api

def number(value, name, lower, upper):
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value) or not lower <= value <= upper:
        raise ValueError(f"Invalid {name}")
    return float(value)

def build(spec):
    levels = spec["storeys"]
    if not isinstance(levels, list) or not 1 <= len(levels) <= 20:
        raise ValueError("Supply 1–20 storeys with explicit drafted walls.")
    model = api.run("project.create_file", version="IFC4")
    def entity(kind, name):
        return api.run("root.create_entity", model, ifc_class=kind, name=str(name)[:100])
    project = entity("IfcProject", spec.get("name", "TW&D preliminary model"))
    api.run("unit.assign_unit", model)
    context = api.run("context.add_context", model, context_type="Model")
    body = api.run("context.add_context", model, context_type="Model", context_identifier="Body", target_view="MODEL_VIEW", parent=context)
    site, building = entity("IfcSite", "Project site"), entity("IfcBuilding", "Building")
    for parent, child in [(project, site), (site, building)]:
        api.run("aggregate.assign_object", model, relating_object=parent, products=[child])
    count = 0
    for index, level in enumerate(levels):
        elevation = number(level["elevation"], "storey elevation", -20, 200)
        storey = entity("IfcBuildingStorey", level.get("name", f"Floor {index+1}"))
        storey.Elevation = elevation * 1000
        api.run("aggregate.assign_object", model, relating_object=building, products=[storey])
        matrix = np.eye(4)
        matrix[2,3] = elevation
        api.run("geometry.edit_object_placement", model, product=storey, matrix=matrix, is_si=True)
        walls = level["walls"]
        if not isinstance(walls, list) or not 1 <= len(walls) <= 1000:
            raise ValueError("Supply explicit wall centre lines for each storey.")
        for i, data in enumerate(walls):
            count += 1
            if count > 3000:
                raise ValueError("Model wall limit exceeded")
            p1, p2 = data["start"], data["end"]
            if len(p1)!=2 or len(p2)!=2:
                raise ValueError("Wall endpoints must be [x,y] coordinates")
            x,y = (number(v,"coordinate",-500,500) for v in p1)
            X,Y = (number(v,"coordinate",-500,500) for v in p2)
            length = math.hypot(X-x,Y-y)
            if length < .10:
                raise ValueError("Wall centreline is too short")
            height = number(data.get("height",3), "wall height", .1, 15)
            thickness = number(data.get("thickness",.20), "wall thickness", .05, 1)
            wall = entity("IfcWall", data.get("name",f"Wall {i+1}"))
            api.run("spatial.assign_container",model,relating_structure=storey,products=[wall])
            dx,dy=(X-x)/length,(Y-y)/length
            matrix=np.array([[dx,-dy,0,x+dy*thickness/2],[dy,dx,0,y-dx*thickness/2],[0,0,1,elevation],[0,0,0,1]],dtype=float)
            api.run("geometry.edit_object_placement",model,product=wall,matrix=matrix,is_si=True)
            representation=api.run("geometry.add_wall_representation",model,context=body,length=length,height=height,thickness=thickness)
            api.run("geometry.assign_representation",model,product=wall,representation=representation)
    project.Description = "PRELIMINARY geometry authored from explicit wall centrelines. Not for construction."
    return model

if __name__=="__main__":
    if len(sys.argv)!=3:
        raise SystemExit("Usage: author_ifc.py input.json output.ifc")
    data=Path(sys.argv[1])
    output=Path(sys.argv[2])
    if data.stat().st_size>2_000_000 or output.suffix.lower()!=".ifc":
        raise SystemExit("Invalid input size or output file extension")
    build(json.loads(data.read_text(encoding="utf-8"))).write(str(output))
