// Arma el carrusel de Instagram de @elvigiaredactor (1080x1350) a partir de un JSON.
// Uso  node instagram/carrusel.js instagram/notas/<nombre>.json <carpeta de salida>
// Láminas  portada, dato, fichas, mano, cierre. Sin números de lámina (pedido de María).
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
const W = 1080, H = 1350, n = spec.laminas.length;

const css = font('St', 'stardos-stencil-latin-700', 700) + font('In', 'inter-latin-400', 400) + font('In', 'inter-latin-600', 600) + font('Ma', 'permanent-marker-latin-400', 400) + `
*{box-sizing:border-box;margin:0;padding:0}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 36%,#167357,#0c4a39 62%,#072e25);color:#fdf6e6;font-family:In}
.riel{position:absolute;left:0;top:0}
main{position:absolute;left:80px;right:80px;top:64px;bottom:236px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:40px}
h1{font-family:St;font-size:118px;line-height:1.02;text-shadow:0 6px 0 rgba(0,0,0,.3)}
h2{font-family:St;font-size:76px;line-height:1.08}
p{font-size:42px;line-height:1.4;max-width:860px}
.mano{font-family:Ma;color:#ffd36a;font-size:58px;line-height:1.2;transform:rotate(-4deg)}
.lupa{position:relative;width:660px;height:660px;flex:none;margin-bottom:36px}
.lupa .vidrio{position:absolute;inset:0;border-radius:50%;background:#fdf6e6;color:#10261f;border:26px solid #ffd36a;box-shadow:0 0 0 8px #0a4659,0 30px 60px rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:40px}
.lupa .mango{position:absolute;width:250px;height:66px;border-radius:40px;background:#f2733f;border:8px solid #0a4659;right:-90px;bottom:0;transform:rotate(45deg)}
.lupa b{font-family:St;font-size:var(--t,104px);line-height:1;color:#0f5a73;white-space:nowrap}
.lupa span{font-size:38px;max-width:500px;line-height:1.35}
.bandera{width:1.05em;height:.7em;border-radius:8px;vertical-align:-.02em;box-shadow:0 0 0 3px #fdf6e6}
.cartas{display:flex;justify-content:center;padding:14px 0}
.c{width:158px;height:222px;background:#fdf6e6;color:#141312;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:600;font-size:72px;line-height:1.05;margin:0 -4px;box-shadow:0 14px 26px rgba(0,0,0,.4);position:relative}
.c.r{color:#b30f0f}.c.gana{outline:10px solid #ffd36a;outline-offset:4px;z-index:2}
.quien{font-family:Ma;font-size:40px;color:#ffd36a;margin-bottom:-22px}
footer{position:absolute;left:80px;right:80px;bottom:54px;display:flex;align-items:center;justify-content:space-between;font-size:34px;font-weight:600}
footer .yo{display:flex;align-items:center;gap:20px}footer img{width:92px;height:92px;border-radius:50%;border:5px solid #ffd36a}
footer .sigue{font-family:Ma;color:#ffd36a;font-size:46px}
.avatar{width:330px;height:330px;border-radius:50%;border:12px solid #ffd36a;box-shadow:0 30px 60px rgba(0,0,0,.45)}
.l-mano{gap:14px}.l-mano h2{margin-bottom:6px}.l-mano .c{width:128px;height:164px;font-size:56px;border-radius:16px}.l-mano .cartas{padding:12px 0}.l-mano .quien{margin-bottom:-12px}.l-mano .mano{margin-top:10px;font-size:54px}
.boton{background:#f2733f;color:#10261f;font-weight:600;font-size:44px;border-radius:999px;padding:24px 52px}
`;

/* El riel de la mesa sigue de una lámina a la otra, así el carrusel se lee como una sola mesa */
function riel(i) {
  let d = `M -40 1150`;
  for (let k = 0; k < n; k++) d += ` C ${k * W + 300} 1095 ${k * W + 780} 1205 ${(k + 1) * W} 1150`;
  return `<svg class="riel" width="${W}" height="${H}" viewBox="${i * W} 0 ${W} ${H}"><path d="${d}" fill="none" stroke="#5a3420" stroke-width="34"/><path d="${d}" fill="none" stroke="#ffd36a" stroke-width="4" stroke-dasharray="2 22" stroke-linecap="round"/></svg>`;
}
const carta = (s, gana) => `<div class="c ${/[♥♦]/.test(s) ? 'r' : ''} ${gana.includes(s) ? 'gana' : ''}"><span>${esc(s.slice(0, -1))}</span><span>${s.slice(-1)}\uFE0E</span></div>`;
const abanico = (cs, gana) => `<div class="cartas">${cs.map((s, i) => { const k = i - (cs.length - 1) / 2; return carta(s, gana).replace('<div ', `<div style="transform:translateY(${(k * k * 6).toFixed(0)}px) rotate(${(k * 5).toFixed(1)}deg)" `); }).join('')}</div>`;
const lupa = (grande, chico, tam) => `<div class="lupa"><div class="mango"></div><div class="vidrio">${grande ? `<b style="--t:${tam || 104}px">${esc(grande)}</b>` : ''}<span>${esc(chico)}</span></div></div>`;
/* Fila de fichas, una por jugador, con la del protagonista más alta */
function fichas(total, puesto) {
  const paso = 900 / total;
  let o = '';
  for (let i = 0; i < total; i++) {
    const yo = i === puesto - 1, pisos = yo ? 9 : Math.max(2, 8 - i), x = i * paso + paso / 2;
    for (let j = 0; j < pisos; j++) o += `<ellipse cx="${x}" cy="${270 - j * 22}" rx="${paso * 0.42}" ry="17" fill="${yo ? '#f2733f' : '#0f5a73'}" stroke="#fdf6e6" stroke-width="4" stroke-dasharray="${yo || j % 2 ? '14 8' : '8 14'}"/>`;
    if (yo) o += `<path d="M ${x} 6 l 0 38 m -16 -16 l 16 18 l 16 -18" fill="none" stroke="#ffd36a" stroke-width="9" stroke-linecap="round"/>`;
  }
  return `<svg width="900" height="300" viewBox="0 0 900 300">${o}</svg>`;
}
const bandera = (p) => (p ? ' ' + R.banderita(p, p) : '');

const LAMINA = {
  portada: (s) => `<div class="mano">${esc(s.grito)}</div><h1>${esc(s.titulo)}${bandera(s.pais)}</h1><img class="avatar" src="${vigia}"><p>${esc(s.texto)}</p>`,
  dato: (s) => `<h2>${esc(s.titulo)}</h2>${lupa(s.grande, s.chico, s.tam)}<div class="mano">${esc(s.nota)}</div>`,
  fichas: (s) => `<h2>${esc(s.titulo)}</h2><p>${esc(s.texto)}</p>${fichas(s.total, s.puesto)}<div class="mano">${esc(s.nota)}</div><p>${esc(s.pie)}</p>`,
  mano: (s) => `<h2>${esc(s.titulo)}</h2>${s.filas.map((f) => `<div class="quien">${esc(f.quien)}</div>${abanico(f.cartas, s.gana || [])}`).join('')}<div class="mano">${esc(s.nota)}</div>`,
  cierre: (s) => `<img class="avatar" src="${vigia}"><h2>${esc(s.titulo)}</h2><p>${esc(s.texto)}</p><div class="boton">${esc(s.boton)}</div><div class="mano">${esc(s.nota)}</div>`,
};

(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } });
  for (let i = 0; i < n; i++) {
    const s = spec.laminas[i];
    await p.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>${riel(i)}<main class="l-${s.tipo}">${LAMINA[s.tipo](s)}</main><footer><span class="yo"><img src="${vigia}">@elvigiaredactor</span>${i < n - 1 ? '<span class="sigue">seguí →</span>' : '<span class="sigue">Wabi Sabi Poker</span>'}</footer>`);
    await p.evaluate(() => document.fonts.ready);
    const desborda = await p.evaluate(() => { const m = document.querySelector('main'), r = m.getBoundingClientRect(); return [...m.children].some((e) => { const c = e.getBoundingClientRect(); return c.top < r.top - 20 || c.bottom > r.bottom + 20; }); });
    if (desborda) console.warn('Aviso, la lámina ' + (i + 1) + ' no entra, hay que acortar el texto.');
    await p.screenshot({ path: path.join(out, `lamina-${i + 1}.jpg`), type: 'jpeg', quality: 92 });
  }
  await b.close();
})();
