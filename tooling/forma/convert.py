"""Prepare the window sample for the browser. Pass the assembly 3MF and component ZIP."""
import json, sys, zipfile, re
import xml.etree.ElementTree as ET
from pathlib import Path
with zipfile.ZipFile(sys.argv[1]) as f:
    doc=ET.fromstring(f.read('3D/3dmodel.model'))
assert doc.get('unit')=='millimeter'
with zipfile.ZipFile(sys.argv[2]) as f:
    names=[n for n in f.namelist() if n.endswith('.step')]
defs=[]
for j,o in enumerate(doc[0][1:]):
    verts=[round(float(v.get(k)),3) for v in o.findall('.//{*}vertex') for k in 'xyz']
    indices=[int(t.get(k)) for t in o.findall('.//{*}triangle') for k in ('v1','v2','v3')]
    assert min(indices)>=0 and max(indices)<len(verts)//3
    color=doc[0][0][int(o.get('pindex'))].get('displaycolor')
    instances=[list(map(float,it.get('transform','1 0 0 0 1 0 0 0 1 0 0 0').split())) for it in doc[1] if it.get('objectid')==o.get('id')]
    name=next(n for n in names if n.startswith(str(j+1)+'-'))
    assert int(re.search(r'-x(\d+).step',name)[1])==len(instances)
    label={20:'Vertical brush seal',21:'Horizontal brush seal',29:'Handle backing plate',30:'Lock backing plate',32:'Block screw',33:'Track screw'}.get(j+1,o.get('name'))
    defs.append([label,color,verts,indices,instances])
assert len(defs)==len(names)==33 and sum(len(d[-1]) for d in defs)==112
Path('tooling/forma/window.json').write_text(json.dumps(defs,separators=(',',':'))+'\n')
