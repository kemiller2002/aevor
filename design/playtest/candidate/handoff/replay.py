"""Run from candidate. Rebuild only copies and require byte identity."""
from pathlib import Path
from tempfile import TemporaryDirectory
import sys, shutil, subprocess, reportlab, fitz
root=Path(__file__).resolve().parents[1]
print(sys.version.split()[0],reportlab.Version,fitz.VersionBind,flush=True)
with TemporaryDirectory() as tmp:
    dest=Path(tmp)/'candidate'
    shutil.copytree(root,dest,ignore=shutil.ignore_patterns('.git','__pycache__'))
    def run(*args):
        print('$',*args,flush=True)
        subprocess.run(args,cwd=dest,check=True)
    run('node','-v')
    for test in ('handoff/check','verify','independent','ancient','nocut','handoff/rulings','handoff/oracle','handoff/grid','handoff/effects-test','handoff/cross','handoff/party','handoff/interaction','handoff/attack','handoff/linked','handoff/resistance','handoff/failures','handoff/windows','handoff/exchange'):
        run('node',test+'.mjs')
    run(sys.executable,'print.py')
    run(sys.executable,'print.py','--nocut')
    run(sys.executable,'render_check.py')
    run('node','handoff/check.mjs')
    for name in ('Warehouse.pdf','Warehouse-nocut.pdf','cards.json'):
        assert (root/name).read_bytes()==(dest/name).read_bytes(),name
    guide=dest/'guide.txt'
    guide.write_text(guide.read_text().replace('a raw 15 or higher','a raw 16 or higher'))
    r=subprocess.run(['node','handoff/check.mjs'],cwd=dest,capture_output=True,text=True)
    assert r.returncode and 'guide.txt changed' in r.stderr
    print('IX-028 stale threshold rejected. Both PDFs and cards.json reproduced byte for byte.')
    shutil.copyfile(root/'guide.txt',guide)
    for name,old,new in [('characters.html','Mechanic','Mechanix'),('cards.json','after failed total before consequence','before initial roll')]:
        path=dest/name
        assert old in path.read_text()
        path.write_text(path.read_text().replace(old,new,1))
        r=subprocess.run(['node','handoff/check.mjs'],cwd=dest,capture_output=True,text=True)
        assert r.returncode and name+' changed' in r.stderr
        shutil.copyfile(root/name,path)
        print('IX-028 rejected mutation in',name)
