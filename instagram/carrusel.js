// Arma el carrusel de Instagram de @elvigiaredactor (1080x1350) a partir de un JSON.
// Uso  node instagram/carrusel.js instagram/notas/<nombre>.json <carpeta de salida>
// Láminas  portada, dato, lista, versiones, fichas, mano, cierre.
// En "dato", "frase" va sola adentro de la lupa, sin título ni dato gigante, como habla María ("El problema es..."). **así** resalta.
// "lista" repasa ganadores, hasta 6 filas {"quien", "premio", "que"} por lámina.
// "banderas" (objeto al tope del json) {"Nombre":"pais"} pone la banderita al lado de cada jugador, con el apellido o nombre tal como
// aparece en las láminas. Solo nacionalidades confirmadas (las de la nota). Países en minúsculas y sin tildes, los de BANDERAS en render.js.
// En la portada, "ciudad" ("vegas", "nasau" o "rosario", ver paisajes.js) dibuja el paisaje de la sede y "fondo" (ruta a una foto propia o con permiso) la reemplaza.
// Todo torneo en vivo lleva su ciudad en la portada, nunca fondo liso. Si la sede no está en paisajes.js, se dibuja ahí.
// En torneos online no va ciudad.
// Con "arriba": true la portada junta todo en la mitad de arriba, para fondos que tienen lo importante abajo.
// "bajarLupa" (px) baja la lupa (avatar) para que no tape la cara u otro detalle del fondo.
// "aire" (px) baja el texto de la franja para dejar a la vista lo que hay en el medio del fondo.
// Antes de la vista previa o de publicar, correr python3 instagram/glosario.py <json>, que explica la jerga al final del caption (pedido de María).
// Las frases se escriben como habla la gente (María), sin traducciones raras del inglés. La jerga del poker que usa todo el mundo va tal cual, por ejemplo "semejante field" y no "campo gigante". Sin números de lámina (pedido de María).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const R = require(path.join(root, 'public/js/render.js'));
const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), out = process.argv[3];
fs.mkdirSync(out, { recursive: true });

const uri = (f, t) => `data:${t};base64,` + fs.readFileSync(f).toString('base64');
const font = (fam, file, w) => `@font-face{font-family:${fam};font-weight:${w};src:url(${uri(path.join(__dirname, 'fonts', file + '-normal.woff2'), 'font/woff2')})}`;
const vigia = uri(path.join(root, 'public/img/vigia-avatar.png'), 'image/png');
const esc = R.esc;
const paisajes = require('./paisajes.js');
const banderas = Object.entries(spec.banderas || {}).sort((a, b) => b[0].length - a[0].length);
/* Texto escapado con la banderita pegada a cada jugador */
function t(x) {
  const puestas = [];
  let s = esc(x);
  banderas.forEach(([nombre, pais]) => {
    const re = new RegExp('(?<![\\p{L}\\u0001])' + nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\u0002])', 'u');
    s = s.replace(re, () => { puestas.push('<span style="white-space:nowrap">' + nombre + ' ' + R.banderita(pais, pais) + '</span>'); return '\u0001' + (puestas.length - 1) + '\u0002'; });
  });
  return s.replace(/\u0001(\d+)\u0002/g, (_, i) => puestas[i]);
}
const W = 1080, H = 1350, n = spec.laminas.length;

const css = font('St', 'stardos-stencil-latin-700', 700) + font('In', 'inter-latin-400', 400) + font('In', 'inter-latin-600', 600) + font('Ma', 'permanent-marker-latin-400', 400) + `
*{box-sizing:border-box;margin:0;padding:0}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 36%,#14708f,#0f5a73 55%,#0a4659);color:#fdf6e6;font-family:In}
.riel{position:absolute;left:0;top:0}
main{position:absolute;left:80px;right:80px;top:64px;bottom:236px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:40px}
h1{font-family:St;font-size:118px;line-height:1.02;text-shadow:0 6px 0 rgba(0,0,0,.3)}
h2{font-family:St;font-size:76px;line-height:1.08}
h1,h2,p{text-wrap:balance}
p{font-size:42px;line-height:1.4;max-width:860px}
.mano{font-family:Ma;color:#ffd36a;font-size:58px;line-height:1.2;transform:rotate(-4deg)}
.lupa{position:relative;width:660px;height:660px;flex:none;margin-bottom:36px}
.lupa .vidrio{position:absolute;inset:0;border-radius:50%;background:#fdf6e6;color:#0a2f3c;border:26px solid #ffd36a;box-shadow:0 0 0 8px #0a4659,0 30px 60px rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:40px}
.lupa .mango{position:absolute;width:250px;height:66px;border-radius:40px;background:#f2733f;border:8px solid #0a4659;right:-90px;bottom:0;transform:rotate(45deg)}
.lupa b{font-family:St;font-size:var(--t,104px);line-height:1;color:#0f5a73;white-space:nowrap}
.lupa span{font-size:38px;max-width:500px;line-height:1.35}
.lupa p{font-size:48px;line-height:1.35;max-width:520px}.lupa p span{font-size:inherit;max-width:none}.lupa p b{font-family:In;font-size:inherit;font-weight:600;color:#b8481c;white-space:normal}
.bandera{width:1.05em;height:.7em;border-radius:8px;vertical-align:-.02em;box-shadow:0 0 0 3px #fdf6e6}
.cartas{display:flex;justify-content:center;padding:14px 0}
.c{width:158px;height:222px;background:#fdf6e6;color:#141312;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:600;font-size:72px;line-height:1.05;margin:0 -4px;box-shadow:0 14px 26px rgba(0,0,0,.4);position:relative}
.c.r{color:#b30f0f}.c.gana{outline:10px solid #ffd36a;outline-offset:4px;z-index:2}
.quien{font-family:Ma;font-size:40px;color:#ffd36a;margin-bottom:-22px}
footer{text-shadow:0 2px 8px rgba(7,31,42,.9);position:absolute;left:80px;right:80px;bottom:54px;display:flex;align-items:center;justify-content:space-between;font-size:34px;font-weight:600}
footer .yo{display:flex;align-items:center;gap:20px}footer img{width:92px;height:92px;border-radius:50%;border:5px solid #ffd36a}
footer .sigue{font-family:Ma;color:#ffd36a;font-size:46px}
.avatar{width:330px;height:330px;border-radius:50%;border:12px solid #ffd36a;box-shadow:0 30px 60px rgba(0,0,0,.45)}
.l-mano{gap:12px}.l-mano h2{margin-bottom:0}.l-mano .c{width:128px;height:158px;font-size:56px;border-radius:16px}.l-mano .cartas{padding:12px 0}.l-mano .quien{margin-bottom:-12px}.l-mano .mano{margin-top:48px;font-size:52px;transform:rotate(-2.5deg)}
.retrato{width:500px;height:500px;object-fit:cover;border-radius:50%;border:14px solid #ffd36a;box-shadow:0 30px 60px rgba(0,0,0,.45)}
.chico{width:360px;height:360px}
.franja{background:rgba(10,47,60,.88);border-radius:999px;padding:18px 40px;font-weight:600;font-size:38px}
.l-portada.escena{text-shadow:0 3px 12px rgba(7,31,42,.8)}
.version{background:#fdf6e6;color:#0a2f3c;border-radius:36px;padding:34px 44px;width:100%;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 40px rgba(0,0,0,.3)}
.version b{font-family:St;font-size:48px;color:#0f5a73}.version span{font-size:38px;line-height:1.35}
.lupa.foto{width:520px;height:520px;margin-bottom:12px}main:has(.lupa.foto){gap:28px}main:has(.lupa.foto) h2{font-size:64px}.lupa.foto .vidrio{overflow:hidden;padding:0}.lupa.foto img{width:100%;height:100%;object-fit:cover}
.l-dato p.franja{border-radius:40px;line-height:1.3}.franja b{font-family:St;font-size:60px;color:#ffd36a}
.credito{font-size:20px;opacity:.75;margin-top:-28px}
main.arriba{justify-content:flex-start;gap:28px;top:54px}main.arriba .avatar.chico{width:210px;height:210px}
.l-lista{gap:16px}.l-lista h2{font-size:68px;margin-bottom:14px}.fila{background:#fdf6e6;color:#0a2f3c;border-radius:28px;padding:16px 34px;width:100%;display:flex;flex-direction:column;gap:4px;text-align:left}.fila div{display:flex;justify-content:space-between;align-items:baseline;gap:20px}.fila b{font-family:St;font-size:42px;color:#0f5a73}.fila strong{font-size:36px;white-space:nowrap}.fila span{font-size:28px}
.boton{background:#f2733f;color:#0a2f3c;font-weight:600;font-size:44px;border-radius:999px;padding:24px 52px}
`;

/* El riel de la mesa sigue de una lámina a la otra, así el carrusel se lee como una sola mesa */
function riel(i) {
  let d = `M -40 1150`;
  for (let k = 0; k < n; k++) d += ` C ${k * W + 300} 1095 ${k * W + 780} 1205 ${(k + 1) * W} 1150`;
  return `<svg class="riel" width="${W}" height="${H}" viewBox="${i * W} 0 ${W} ${H}"><path d="${d}" fill="none" stroke="#9ad08f" stroke-width="34"/><path d="${d}" fill="none" stroke="#0a4659" stroke-width="5" stroke-dasharray="2 22" stroke-linecap="round"/></svg>`;
}
const carta = (s, gana) => `<div class="c ${/[♥♦]/.test(s) ? 'r' : ''} ${gana.includes(s) ? 'gana' : ''}"><span>${esc(s.slice(0, -1))}</span><span>${s.slice(-1)}\uFE0E</span></div>`;
const abanico = (cs, gana) => `<div class="cartas">${cs.map((s, i) => { const k = i - (cs.length - 1) / 2; return carta(s, gana).replace('<div ', `<div style="transform:translateY(${(k * k * 6).toFixed(0)}px) rotate(${(k * 5).toFixed(1)}deg)" `); }).join('')}</div>`;
const lupaFrase = (f) => `<div class="lupa"><div class="mango"></div><div class="vidrio"><p>${t(f).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p></div></div>`;
const lupa = (grande, chico, tam) => `<div class="lupa"><div class="mango"></div><div class="vidrio">${grande ? `<b style="--t:${tam || 104}px">${esc(grande)}</b>` : ''}<span>${t(chico)}</span></div></div>`;
/* Lupa con una foto adentro (campo "imagen" de la lámina dato, ruta desde la raíz del repo; "foco" es el object-position) */
const lupaFoto = (s) => `<div class="lupa foto"><div class="mango"></div><div class="vidrio"><img style="object-position:${s.foco || '50% 50%'}" src="${uri(path.join(root, s.imagen), 'image/jpeg')}"></div></div><p class="franja">${s.grande ? `<b>${esc(s.grande)}</b> ` : ''}${t(s.chico)}</p>${s.credito ? `<small class="credito">${esc(s.credito)}</small>` : ''}`;
/* Pilas de fichas a escala, solo con cantidades publicadas. Sin dato se dibuja punteada, nunca se inventa */
function fichas(pilas, valor) {
  const ancho = 900 / pilas.length, alto = 22, base = 520;
  let o = '';
  pilas.forEach((q, i) => {
    const x = i * ancho + ancho / 2, pisos = Math.round(q.millones / valor);
    if (q.sinDato) { const y = base - 100 - (pisos - 1) * alto; o += `<path d="M ${x - 78} ${y} V ${base - 100} A 78 17 0 0 0 ${x + 78} ${base - 100} V ${y}" fill="none" stroke="#fdf6e6" stroke-width="5" stroke-dasharray="12 12"/><ellipse cx="${x}" cy="${y}" rx="78" ry="17" fill="none" stroke="#fdf6e6" stroke-width="5" stroke-dasharray="12 12"/><text x="${x}" y="${(y + base - 100) / 2 + 40}" text-anchor="middle" font-family="St" font-size="120" fill="#fdf6e6">?</text>`; }
    else for (let j = 0; j < pisos; j++) o += `<ellipse cx="${x}" cy="${base - 100 - j * alto}" rx="78" ry="17" fill="${q.yo ? '#f2733f' : '#9ad08f'}" stroke="#0a4659" stroke-width="4" stroke-dasharray="${j % 2 ? '14 8' : '8 14'}"/>`;
    const color = q.yo ? '#ffd36a' : '#fdf6e6';
    o += `<foreignObject x="${x - ancho / 2}" y="${base - 82}" width="${ancho}" height="64"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Ma;font-size:42px;line-height:64px;text-align:center;white-space:nowrap;color:${color}">${t(q.nombre)}</div></foreignObject><text x="${x}" y="${base + 10}" text-anchor="middle" font-family="In" font-weight="600" font-size="30" fill="${color}">${esc(q.cifra)}</text>`;
  });
  return `<svg width="900" height="${base + 24}" viewBox="0 0 900 ${base + 24}">${o}</svg>`;
}
const bandera = (p) => (p ? ' ' + R.banderita(p, p) : '');

function fondo(s) {
  if (s.fondo) return `<img class="riel" style="width:${W}px;height:${H}px;object-fit:cover" src="${uri(path.join(root, s.fondo), 'image/jpeg')}"><div class="riel" style="width:${W}px;height:${H}px;background:linear-gradient(rgba(10,70,89,.8),rgba(10,70,89,.15) 55%,rgba(10,70,89,.6))"></div>`;
  return s.ciudad ? `<svg class="riel" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${paisajes[s.ciudad]()}</svg>` : '';
}
const LAMINA = {
  portada: (s) => s.ciudad || s.fondo ? `<div class="mano">${t(s.grito)}</div><h1>${t(s.titulo)}${bandera(s.pais)}</h1><img class="${s.foto ? 'retrato chico' : 'avatar chico'}"${s.bajarLupa ? ` style="margin-top:${s.bajarLupa}px"` : ''} src="${s.foto ? uri(path.join(root, 'public', s.foto), 'image/jpeg') : vigia}"><p class="franja"${s.aire ? ` style="margin-top:${s.aire}px"` : ''}>${t(s.texto)}</p>` : `<div class="mano">${esc(s.grito)}</div><h1>${t(s.titulo)}${bandera(s.pais)}</h1>${s.foto ? `<img class="retrato" src="${uri(path.join(root, 'public', s.foto), 'image/jpeg')}">` : `<img class="avatar" src="${vigia}">`}<p>${t(s.texto)}</p>`,
  dato: (s) => `${s.frase ? lupaFrase(s.frase) : `<h2>${t(s.titulo)}</h2>${s.imagen ? lupaFoto(s) : lupa(s.grande, s.chico, s.tam)}`}<div class="mano">${t(s.nota)}</div>`,
  lista: (s) => `<h2>${t(s.titulo)}</h2>${s.filas.map((f) => `<div class="fila"><div><b>${t(f.quien)}</b><strong>${esc(f.premio)}</strong></div><span>${t(f.que)}</span></div>`).join('')}`,
  versiones: (s) => `<h2>${t(s.titulo)}</h2>${s.lados.map((l) => `<div class="version"><b>${t(l.quien)} dice</b><span>${t(l.dice)}</span></div>`).join('')}<div class="mano">${t(s.nota)}</div>`,
  fichas: (s) => `<h2>${t(s.titulo)}</h2><p>${t(s.texto)}</p>${fichas(s.pilas, s.valor)}<p>${t(s.pie)}</p><div class="mano">${t(s.nota)}</div>`,
  mano: (s) => `<h2>${t(s.titulo)}</h2>${s.filas.map((f) => `<div class="quien">${t(f.quien)}</div>${abanico(f.cartas, s.gana || [])}`).join('')}<div class="mano">${t(s.nota)}</div>`,
  cierre: (s) => `<img class="avatar" src="${vigia}"><h2>${t(s.titulo)}</h2><p>${t(s.texto)}</p><div class="boton">${esc(s.boton)}</div><div class="mano">${t(s.nota)}</div>`,
};

(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } });
  for (let i = 0; i < n; i++) {
    const s = spec.laminas[i];
    await p.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>${fondo(s)}${riel(i)}<main class="l-${s.tipo}${s.ciudad || s.fondo ? ' escena' : ''}${s.arriba ? ' arriba' : ''}">${LAMINA[s.tipo](s)}</main><footer><span class="yo"><img src="${vigia}">@elvigiaredactor</span>${i < n - 1 ? '<span class="sigue">seguí →</span>' : '<span class="sigue">Wabi Sabi Poker</span>'}</footer>`);
    await p.evaluate(() => document.fonts.ready);
    const desborda = await p.evaluate(() => { const m = document.querySelector('main'), r = m.getBoundingClientRect(); return [...m.children].some((e) => { const c = e.getBoundingClientRect(); return c.top < r.top - 20 || c.bottom > r.bottom + 20; }); });
    const pisan = await p.evaluate(() => { const c = [...document.querySelector('main').children].map((e) => e.getBoundingClientRect()); return c.some((a, i) => i && a.top < c[i - 1].bottom - 2); });
    if (pisan) console.warn('Aviso, en la lámina ' + (i + 1) + ' hay elementos encimados.');
    if (desborda) console.warn('Aviso, la lámina ' + (i + 1) + ' no entra, hay que acortar el texto.');
    await p.screenshot({ path: path.join(out, `lamina-${i + 1}.jpg`), type: 'jpeg', quality: 92 });
  }
  await b.close();
})();
