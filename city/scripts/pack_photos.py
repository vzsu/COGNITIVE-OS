# Packs photographs (or, until they exist, their reference screenshots) into dist/photos-N.js as data URIs.
import sys, io, json, base64, pathlib
from PIL import Image
D = pathlib.Path(__file__).resolve().parent.parent
shots = json.loads((D / 'photo-shoot/shots.json').read_text())
parts, cur, size, real = [], {}, 0, 0
for s in shots:
    found = [p for p in (D / 'photos' / f"{s['id']}{e}" for e in ('.jpg', '.jpeg', '.png', '.webp')) if p.is_file()]
    src = found[0] if found else D / 'photo-shoot' / s['ref']
    im = Image.open(src).convert('RGB'); im.thumbnail((1500, 1500), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=80, optimize=True)
    u = 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()
    if size + len(u) > 9_000_000: parts.append(cur); cur, size = {}, 0
    cur[s['id']] = {'u': u, 'real': int(bool(found))}; size += len(u); real += bool(found)
parts.append(cur)
for f in (D / 'dist').glob('photos-*.js'): f.unlink()
for i, p in enumerate(parts, 1): (D / f'dist/photos-{i}.js').write_text('Object.assign(window.PHOTOS||={},' + json.dumps(p) + ');')
print(len(parts), 'photo files,', real, 'photographs,', len(shots) - real, 'reference screenshots')
