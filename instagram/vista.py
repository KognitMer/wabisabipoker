# Arma la vista previa del carrusel para la página Redacción. Uso  python3 instagram/vista.py <carrusel.json> <carpeta con las láminas> <salida.json>
import base64, glob, io, json, sys
from PIL import Image
spec, carpeta, salida = sys.argv[1:4]
texto = json.load(open(spec, encoding='utf-8'))['caption']
# Con fotos las láminas pesan más, así que se baja la calidad de la vista previa hasta que entre
for calidad in (72, 62, 52, 42):
    laminas = []
    for f in sorted(glob.glob(carpeta + '/lamina-*.jpg')):
        b = io.BytesIO()
        Image.open(f).resize((432, 540), Image.LANCZOS).save(b, 'JPEG', quality=calidad)
        laminas.append('data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode())
    s = json.dumps({'instagram': {'texto': texto, 'laminas': laminas}}, ensure_ascii=False)
    if len(s.encode()) < 240_000:
        break
assert len(s.encode()) < 240_000, 'la vista previa pesa demasiado'
open(salida, 'w', encoding='utf-8').write(s)
