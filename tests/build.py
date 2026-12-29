import json, pathlib, hashlib, zipfile, subprocess
root = pathlib.Path(__file__).resolve().parents[1]
ext = root / 'extension'
m = json.loads((ext/'manifest.json').read_text('utf8'))
assert m['manifest_version'] == 3 and m['permissions'] == ['contextMenus']
assert not {'host_permissions','content_scripts','optional_permissions'} & m.keys()
files = ['manifest.json','painel.html','regras.js','menu.js','painel.js',*m['icons'].values()]
for lang in ['pt_BR','en']:
    path = f'_locales/{lang}/messages.json'
    files.append(path)
    assert len(json.loads((ext/path).read_text('utf8'))) == 10
for path in files:
    if path.endswith('.js'):
        subprocess.run(['node','--check',ext/path],check=True)
subprocess.run(['node',root/'tests/test.js'],check=True)
dest = root / 'dist'
dest.mkdir(exist_ok=True)
out = dest / f"abas-leves-{m['version']}.zip"
with zipfile.ZipFile(out,'w') as z:
    for name in sorted(files):
        z.writestr(zipfile.ZipInfo(name), (ext/name).read_bytes().replace(b'\r\n',b'\n') if not name.endswith('.png') else (ext/name).read_bytes())
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None and 'manifest.json' in z.namelist()
digest = hashlib.sha256(out.read_bytes()).hexdigest()
out.with_suffix('.zip.sha256').write_bytes(f'{digest}  {out.name}\n'.encode())
print(digest)
