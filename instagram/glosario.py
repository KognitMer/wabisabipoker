# Agrega al final del caption el significado de la jerga usada en las láminas. Uso  python3 instagram/glosario.py <carrusel.json> [...]
import json, re, sys
GLOSARIO = [('rta', 'RTA: real time assistance, ayuda en tiempo real, un programa que te dice qué hacer mientras jugás'), ('field', 'Field: total de inscriptos'), ('all-in', 'All-in: poner todas las fichas'), ('call', 'Call: pagar la apuesta'),
    ('cash game', 'Cash game: mesa por plata, no es torneo'), ('three-bet', 'Three-bet: volver a subir'), ('flop', 'Flop: las tres primeras cartas de la mesa'),
    ('river', 'River: la última carta de la mesa'), ('heads-up', 'Heads-up: mano a mano'), ('ciegas grandes', 'Ciega grande: la apuesta obligatoria que marca el precio de cada mano')]
for f in sys.argv[1:]:
    d = json.load(open(f, encoding='utf-8'))
    cuerpo = d['caption'].split('\n\n📖')[0]
    texto = (cuerpo + ' ' + json.dumps(d['laminas'], ensure_ascii=False)).lower()
    usadas = [linea for palabra, linea in GLOSARIO if re.search(r'(?<![\w-])' + re.escape(palabra) + r'(?![\w-])', texto)]
    d['caption'] = cuerpo + ('\n\n📖 ' + '\n'.join(usadas) if usadas else '')
    json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f.split('/')[-1], '|', ' / '.join(usadas))
