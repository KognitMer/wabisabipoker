// Paisajes dibujados para la portada (originales, sin problemas de derechos). Coordenadas 1080x1350.
const r = (x, y, w, h, c, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 0}" fill="${c}"/>`;
const palma = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-9 0 C-2 -90 -8 -170 14 -250 L30 -246 C12 -170 18 -90 12 0Z"/>${[-160, -115, -60, -10, 35].map((a) => `<path transform="translate(22 -250) rotate(${a})" d="M0 0 C40 -34 100 -30 140 14 C96 0 46 4 0 0Z"/>`).join('')}</g>`;

function nasau() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a4659"/><stop offset=".42" stop-color="#0f5a73"/><stop offset=".62" stop-color="#f2733f"/><stop offset=".72" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  o += `<circle cx="820" cy="880" r="110" fill="#fdf6e6"/>`;
  o += r(0, 900, 1080, 450, '#00899e') + r(0, 960, 1080, 390, '#00abc9');
  [930, 985, 1045].forEach((y, i) => { for (let x = 40 + i * 70; x < 1080; x += 230) o += r(x, y, 90, 6, '#fdf6e6', 3); });
  // crucero
  o += `<path d="M640 880 H1030 L995 935 H675Z" fill="#fdf6e6"/>` + r(700, 838, 270, 42, '#fdf6e6', 8) + r(730, 806, 190, 34, '#fdf6e6', 8) + r(850, 774, 36, 34, '#f2733f', 4);
  for (let x = 715; x < 960; x += 30) o += `<circle cx="${x}" cy="860" r="6" fill="#0f5a73"/>`;
  // casas coloniales
  [[20, 150, 170, '#f4a6a0'], [185, 130, 230, '#ffd36a'], [325, 160, 180, '#9ad08f'], [495, 120, 140, '#fdf6e6']].forEach(([x, w, h, c]) => {
    const y = 1010 - h;
    o += r(x, y, w, h, c) + `<path d="M${x - 10} ${y} L${x + w / 2} ${y - 56} L${x + w + 10} ${y}Z" fill="#0a4659"/>`;
    for (let j = y + 24; j < 960; j += 62) for (let i = x + 22; i < x + w - 30; i += 48) o += r(i, j, 26, 38, '#0f5a73', 12);
  });
  o += r(0, 1008, 650, 26, '#fdf6e6') + palma(70, 1100, 1.25, '#0a2f3c') + palma(1010, 1110, 1.05, '#0a2f3c') + palma(590, 1040, .7, '#0a2f3c');
  return o;
}

function vegas() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071f2a"/><stop offset=".5" stop-color="#0f5a73"/><stop offset=".82" stop-color="#f2733f"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  for (let i = 0; i < 70; i++) o += `<circle cx="${(i * 197) % 1080}" cy="${(i * 89) % 620}" r="${1.5 + (i % 3)}" fill="#fdf6e6" opacity=".7"/>`;
  // torre alta
  o += `<path d="M118 1010 L140 640 H158 L182 1010Z" fill="#0a2f3c"/><path d="M110 640 H188 L174 600 H124Z" fill="#0a2f3c"/>` + r(112, 618, 74, 9, '#ffd36a') + r(145, 540, 8, 62, '#0a2f3c') + `<circle cx="149" cy="536" r="9" fill="#f2733f"/>`;
  // rueda gigante
  o += `<g fill="none" stroke="#ffd36a" stroke-width="7"><circle cx="880" cy="790" r="150"/>${Array.from({ length: 12 }, (_, i) => `<path d="M880 790 l ${(150 * Math.cos(i * Math.PI / 6)).toFixed(1)} ${(150 * Math.sin(i * Math.PI / 6)).toFixed(1)}" stroke-width="3"/>`).join('')}<path d="M880 790 L830 1010 M880 790 L930 1010" stroke-width="9"/></g>`;
  for (let i = 0; i < 16; i++) o += `<circle cx="${(880 + 150 * Math.cos(i * Math.PI / 8)).toFixed(1)}" cy="${(790 + 150 * Math.sin(i * Math.PI / 8)).toFixed(1)}" r="10" fill="#f2733f"/>`;
  // pirámide con haz de luz y esfera
  o += `<path d="M352 800 L320 200 H390Z" fill="#fdf6e6" opacity=".13"/><path d="M240 1010 L355 800 L470 1010Z" fill="#0a2f3c"/><path d="M355 800 L400 1010" stroke="#9ad08f" stroke-width="5"/><circle cx="650" cy="945" r="85" fill="#0f5a73" stroke="#9ad08f" stroke-width="7" stroke-dasharray="4 14"/>`;
  [[0, 110, 180], [195, 80, 250], [440, 110, 290], [545, 70, 220], [720, 90, 200], [985, 95, 260]].forEach(([x, w, h], k) => {
    o += r(x, 1010 - h, w, h, k % 2 ? '#0a2f3c' : '#0a4659');
    for (let j = 1030 - h; j < 990; j += 30) for (let i = x + 12; i < x + w - 14; i += 24) if ((i * 7 + j * 3) % 5 > 1) o += r(i, j, 9, 14, (i + j) % 3 ? '#ffd36a' : '#fdf6e6');
  });
  o += r(0, 1010, 1080, 340, '#0a2f3c') + r(0, 1040, 1080, 6, '#f2733f') + r(0, 1062, 1080, 6, '#ffd36a');
  o += palma(60, 1100, 1, '#071f2a') + palma(1020, 1100, 1.15, '#071f2a');
  return o;
}
function rosario() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a4659"/><stop offset=".45" stop-color="#0f5a73"/><stop offset=".64" stop-color="#f2733f"/><stop offset=".74" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  o += `<circle cx="620" cy="935" r="90" fill="#fdf6e6"/>`;
  // puente Rosario Victoria, atirantado
  [720, 960].forEach((px) => {
    for (let k = 1; k <= 5; k++) o += `<path d="M${px - k * 24} 950 L${px} ${705 + k * 14} L${px + k * 24} 950" fill="none" stroke="#fdf6e6" stroke-width="2.5" opacity=".75"/>`;
    o += r(px - 7, 690, 14, 320, '#0a2f3c', 3);
  });
  o += r(500, 945, 580, 14, '#0a2f3c');
  // Monumento a la Bandera
  o += `<path d="M118 1010 L134 600 L170 560 L206 600 L222 1010Z" fill="#fdf6e6"/><path d="M170 560 L206 600 L222 1010 H170Z" fill="#d9d2c0"/>` + r(163, 640, 14, 300, '#0f5a73', 7) + r(167, 470, 6, 92, '#fdf6e6');
  o += `<g transform="translate(173 472)"><path d="M0 0 C30 -12 60 12 96 0 V20 C60 32 30 8 0 20Z" fill="#74c3e8"/><path d="M0 20 C30 8 60 32 96 20 V40 C60 52 30 28 0 40Z" fill="#fff"/><path d="M0 40 C30 28 60 52 96 40 V60 C60 72 30 48 0 60Z" fill="#74c3e8"/><circle cx="48" cy="30" r="8" fill="#ffd36a"/></g>`;
  o += r(60, 940, 220, 70, '#fdf6e6', 4) + r(40, 985, 260, 25, '#d9d2c0', 3);
  for (let x = 76; x < 270; x += 32) o += r(x, 952, 12, 34, '#0f5a73', 6);
  // edificios de la costanera
  [[300, 70, 150], [378, 58, 205], [444, 76, 120]].forEach(([x, w, h], k) => {
    o += r(x, 1010 - h, w, h, k % 2 ? '#0a2f3c' : '#0a4659');
    for (let j = 1028 - h; j < 990; j += 28) for (let i = x + 10; i < x + w - 12; i += 22) if ((i * 7 + j * 3) % 5 > 1) o += r(i, j, 9, 13, '#ffd36a');
  });
  // río Paraná
  o += r(0, 1008, 1080, 342, '#00899e') + r(0, 1062, 1080, 288, '#00abc9');
  [1025, 1045, 1085].forEach((y, i) => { for (let x = 40 + i * 70; x < 1080; x += 230) o += r(x, y, 90, 6, '#fdf6e6', 3); });
  o += r(0, 1004, 540, 14, '#9ad08f') + palma(62, 1100, 1, '#0a2f3c') + palma(1020, 1105, 1.1, '#0a2f3c');
  return o;
}

/* San José de Costa Rica al atardecer, con volcanes y palmeras */
function sanjose() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a4659"/><stop offset=".45" stop-color="#14708f"/><stop offset=".64" stop-color="#f2733f"/><stop offset=".74" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  o += `<circle cx="760" cy="870" r="95" fill="#fdf6e6"/>`;
  o += `<path d="M-40 1010 L250 700 L300 712 L340 696 L620 1010Z" fill="#0f5a73"/><path d="M420 1010 L800 760 L850 772 L890 756 L1120 960 V1010Z" fill="#0a4659"/>`;
  o += `<path d="M0 960 Q180 880 380 950 T760 940 T1080 920 V1350 H0Z" fill="#1f7a4d"/>`;
  [[180, 70, 120], [258, 90, 170], [356, 60, 100], [650, 80, 150], [738, 70, 110], [816, 95, 180]].forEach(([x, w, h], k) => {
    o += r(x, 1030 - h, w, h, k % 2 ? '#0a2f3c' : '#fdf6e6');
    for (let j = 1048 - h; j < 1010; j += 28) for (let i = x + 10; i < x + w - 12; i += 22) o += r(i, j, 9, 13, k % 2 ? '#ffd36a' : '#0f5a73');
  });
  // teatro de cúpula
  o += r(452, 940, 170, 90, '#d9d2c0') + `<path d="M466 940 Q537 852 608 940Z" fill="#9ad08f"/>` + r(534, 850, 6, 34, '#fdf6e6');
  for (let x = 468; x < 610; x += 28) o += r(x, 962, 12, 68, '#0f5a73', 6);
  o += r(0, 1028, 1080, 322, '#0a2f3c') + r(0, 1060, 1080, 6, '#f2733f');
  o += palma(70, 1120, 1.25, '#071f2a') + palma(1005, 1125, 1.15, '#071f2a');
  return o;
}

function nuevayork() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071f2a"/><stop offset=".45" stop-color="#0f5a73"/><stop offset=".66" stop-color="#f2733f"/><stop offset=".76" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  for (let i = 0; i < 50; i++) o += `<circle cx="${(i * 197) % 1080}" cy="${(i * 89) % 520}" r="${1.5 + (i % 3)}" fill="#fdf6e6" opacity=".6"/>`;
  // rascacielos
  [[0, 90, 230], [95, 75, 300], [260, 80, 250], [345, 70, 190], [520, 85, 280], [610, 70, 210], [800, 80, 330], [885, 70, 240], [960, 120, 190]].forEach(([x, w, h], k) => {
    o += r(x, 1010 - h, w, h, k % 2 ? '#0a2f3c' : '#0a4659');
    for (let j = 1030 - h; j < 990; j += 30) for (let i = x + 10; i < x + w - 12; i += 22) if ((i * 7 + j * 3) % 5 > 1) o += r(i, j, 9, 14, (i + j) % 3 ? '#ffd36a' : '#fdf6e6');
  });
  // Empire State
  o += r(180, 700, 76, 310, '#0a2f3c') + r(192, 640, 52, 62, '#0a2f3c') + r(204, 592, 28, 50, '#0a2f3c') + r(215, 520, 6, 74, '#0a2f3c') + r(204, 600, 28, 8, '#ffd36a') + r(192, 648, 52, 8, '#ffd36a');
  for (let j = 718; j < 990; j += 30) for (let i = 192; i < 245; i += 18) o += r(i, j, 7, 15, '#ffd36a');
  // edificio de corona escalonada
  o += r(700, 720, 70, 290, '#0a2f3c') + [0, 1, 2].map((k) => `<path d="M${704 + k * 9} ${722 - k * 34} Q735 ${650 - k * 34} ${766 - k * 9} ${722 - k * 34}Z" fill="#fdf6e6" opacity="${0.95 - k * 0.1}"/>`).join('') + r(732, 560, 6, 70, '#fdf6e6');
  // río
  o += r(0, 1008, 1080, 342, '#00899e') + r(0, 1062, 1080, 288, '#00abc9');
  [1028, 1048, 1086].forEach((y, i) => { for (let x = 40 + i * 70; x < 1080; x += 230) o += r(x, y, 90, 6, '#fdf6e6', 3); });
  // Estatua de la Libertad
  o += r(880, 1015, 120, 34, '#0a2f3c') + r(905, 958, 70, 58, '#d9d2c0') + `<path d="M920 958 L928 868 H952 L962 958Z" fill="#9ad08f"/><circle cx="940" cy="852" r="17" fill="#9ad08f"/><path d="M924 842 L918 822 L933 836 L940 814 L947 836 L962 822 L956 842Z" fill="#9ad08f"/><path d="M928 880 L896 828 L906 822 L942 870Z" fill="#9ad08f"/><path d="M892 826 Q888 800 902 790 Q914 806 908 826Z" fill="#ffd36a"/>`;
  return o;
}

/* Portada genérica de festejo, para la ronda de campeones (no es de ninguna sede) */
function campeones() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071f2a"/><stop offset=".55" stop-color="#0f5a73"/><stop offset=".82" stop-color="#f2733f"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  // reflectores
  [[-40, 220, 420], [1120, 660, 860]].forEach(([x, a, b]) => { o += `<path d="M${x} -20 L${a} 1040 H${b}Z" fill="#fdf6e6" opacity=".09"/>`; });
  // papelitos
  const colores = ['#ffd36a', '#f2733f', '#9ad08f', '#74c3e8', '#fdf6e6'];
  for (let i = 0; i < 110; i++) { const x = (i * 263) % 1080, y = (i * 157) % 860; o += `<rect x="${x}" y="${y}" width="${9 + (i % 3) * 4}" height="${20 + (i % 4) * 4}" rx="3" fill="${colores[i % 5]}" opacity=".85" transform="rotate(${(i * 47) % 180} ${x} ${y})"/>`; }
  // mesa
  o += `<ellipse cx="540" cy="1190" rx="760" ry="230" fill="#0a2f3c"/><ellipse cx="540" cy="1190" rx="700" ry="196" fill="#1f7a4d"/>`;
  // trofeo de ficha gigante con dos cartas arriba
  const carta = (x, y, g, p, c) => `<g transform="translate(${x} ${y}) rotate(${g})"><rect x="-34" y="-96" width="68" height="96" rx="9" fill="#fdf6e6" stroke="#0a2f3c" stroke-width="3"/><text x="-14" y="-60" text-anchor="middle" font-size="34" font-weight="700" fill="${c}">A</text><text x="4" y="-22" text-anchor="middle" font-size="44" fill="${c}">${p}</text></g>`;
  o += `<g transform="translate(112 1090)">` + carta(-18, -206, -20, '\u2660', '#141312') + carta(22, -206, 18, '\u2665', '#b30f0f') +
    `<circle cy="-142" r="80" fill="#f2733f" stroke="#ffd36a" stroke-width="9"/><circle cy="-142" r="66" fill="none" stroke="#fdf6e6" stroke-width="17" stroke-dasharray="26 25.8"/><circle cy="-142" r="45" fill="#0a4659" stroke="#ffd36a" stroke-width="5"/><text y="-122" text-anchor="middle" font-size="58" fill="#ffd36a">\u2663</text>` +
    `<path d="M-14 -64 H14 L28 -20 H-28Z" fill="#c89b3c"/><rect x="-66" y="-22" width="132" height="24" rx="6" fill="#ffd36a"/><rect x="-78" y="0" width="156" height="30" rx="6" fill="#0a2f3c" stroke="#c89b3c" stroke-width="4"/></g>`;
  // brazalete de campeón sobre su soporte
  o += `<g transform="translate(958 1090)"><path d="M-84 30 L-62 -40 H62 L84 30Z" fill="#7a1f3d"/><rect x="-92" y="24" width="184" height="20" rx="8" fill="#0a2f3c" stroke="#c89b3c" stroke-width="4"/>` +
    `<g transform="translate(0 -118) rotate(-9)"><ellipse rx="86" ry="96" fill="none" stroke="#c89b3c" stroke-width="34"/><ellipse rx="86" ry="96" fill="none" stroke="#ffd36a" stroke-width="24" stroke-dasharray="21 6"/>` +
    `<circle cy="92" r="50" fill="#ffd36a" stroke="#c89b3c" stroke-width="7"/><circle cy="92" r="35" fill="#0a4659"/><text y="110" text-anchor="middle" font-size="52" fill="#fdf6e6">\u2660</text>` +
    Array.from({ length: 10 }, (_, i) => `<circle cx="${(43 * Math.cos(i * Math.PI / 5)).toFixed(1)}" cy="${(92 + 43 * Math.sin(i * Math.PI / 5)).toFixed(1)}" r="4.5" fill="#fdf6e6"/>`).join('') + `</g></g></g>`;
  // destellos
  [[52, 800], [196, 868], [884, 815], [1030, 880]].forEach(([x, y]) => { o += `<path d="M${x} ${y - 24} Q${x} ${y} ${x + 24} ${y} Q${x} ${y} ${x} ${y + 24} Q${x} ${y} ${x - 24} ${y} Q${x} ${y} ${x} ${y - 24}Z" fill="#fdf6e6"/>`; });
  // pilas de fichas
  [[265, 1120, 6, '#74c3e8'], [350, 1140, 4, '#f2733f'], [735, 1140, 5, '#9ad08f'], [820, 1120, 7, '#f2733f']].forEach(([x, y, n, c]) => { for (let j = 0; j < n; j++) o += `<ellipse cx="${x}" cy="${y - j * 16}" rx="46" ry="12" fill="${c}" stroke="#0a2f3c" stroke-width="3" stroke-dasharray="${j % 2 ? '14 8' : '8 14'}"/>`; });
  return o;
}

/* Buenos Aires al atardecer, con el Obelisco */
function buenosaires() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071f2a"/><stop offset=".45" stop-color="#0f5a73"/><stop offset=".66" stop-color="#f2733f"/><stop offset=".76" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  [[0, 100, 190], [105, 80, 260], [195, 110, 170], [315, 90, 230], [680, 90, 210], [780, 110, 160], [900, 80, 270], [985, 95, 200]].forEach(([x, w, h], k) => {
    o += r(x, 1010 - h, w, h, k % 2 ? '#0a2f3c' : '#0a4659');
    for (let j = 1030 - h; j < 990; j += 30) for (let i = x + 10; i < x + w - 12; i += 22) if ((i * 7 + j * 3) % 5 > 1) o += r(i, j, 9, 14, (i + j) % 3 ? '#ffd36a' : '#fdf6e6');
  });
  o += `<path d="M505 1010 L522 600 L540 565 L558 600 L575 1010Z" fill="#fdf6e6"/><path d="M540 565 L558 600 L575 1010 H540Z" fill="#d9d2c0"/>` + r(535, 630, 10, 16, '#0a2f3c');
  o += r(0, 1008, 1080, 342, '#0a2f3c') + r(0, 1040, 1080, 6, '#f2733f') + r(0, 1062, 1080, 6, '#ffd36a');
  return o;
}

/* Punta Cana al atardecer, con playa y palmeras */
function puntacana() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a4659"/><stop offset=".44" stop-color="#14708f"/><stop offset=".62" stop-color="#f2733f"/><stop offset=".7" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  o += `<circle cx="280" cy="900" r="120" fill="#fdf6e6"/>`;
  o += r(0, 920, 1080, 430, '#00899e') + r(0, 975, 1080, 375, '#00abc9');
  [945, 995, 1045].forEach((y, i) => { for (let x = 30 + i * 80; x < 1080; x += 240) o += r(x, y, 90, 6, '#fdf6e6', 3); });
  o += `<path d="M0 1120 Q270 1055 560 1100 T1080 1080 V1350 H0Z" fill="#b98a4e"/>`;
  // sombrilla de paja
  o += r(760, 1000, 10, 130, '#0a2f3c') + `<path d="M670 1020 Q765 925 860 1020Z" fill="#8a5a2b"/>`;
  o += palma(90, 1170, 1.4, '#0a2f3c') + palma(175, 1140, 1, '#0a2f3c') + palma(985, 1150, 1.3, '#0a2f3c');
  return o;
}

/* Viena al atardecer, con la catedral de San Esteban, la noria del Prater y el Danubio */
function viena() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071f2a"/><stop offset=".45" stop-color="#0f5a73"/><stop offset=".66" stop-color="#f2733f"/><stop offset=".76" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  // noria
  o += `<g fill="none" stroke="#fdf6e6" stroke-width="6"><circle cx="900" cy="820" r="130"/>${Array.from({ length: 10 }, (_, i) => `<path d="M900 820 l ${(130 * Math.cos(i * Math.PI / 5)).toFixed(1)} ${(130 * Math.sin(i * Math.PI / 5)).toFixed(1)}" stroke-width="2.5"/>`).join('')}<path d="M900 820 L855 1010 M900 820 L945 1010" stroke-width="8"/></g>`;
  for (let i = 0; i < 10; i++) o += r((882 + 130 * Math.cos(i * Math.PI / 5)).toFixed(1), (808 + 130 * Math.sin(i * Math.PI / 5)).toFixed(1), 36, 24, '#f2733f', 5);
  // casas con techos a dos aguas
  [[0, 100, 150, '#fdf6e6'], [105, 90, 200, '#ffd36a'], [200, 65, 130, '#f4a6a0'], [500, 100, 160, '#9ad08f'], [605, 90, 210, '#fdf6e6'], [700, 100, 140, '#ffd36a'], [990, 90, 150, '#f4a6a0']].forEach(([x, w, h, c]) => {
    const y = 1010 - h;
    o += r(x, y, w, h, c) + `<path d="M${x - 6} ${y} L${x + w / 2} ${y - 46} L${x + w + 6} ${y}Z" fill="#7a1f3d"/>`;
    for (let j = y + 20; j < 970; j += 46) for (let i = x + 12; i < x + w - 18; i += 32) o += r(i, j, 14, 26, '#0f5a73', 7);
  });
  // catedral de San Esteban, torre y techo de tejas en zigzag
  o += r(320, 870, 170, 140, '#d9d2c0') + `<path d="M308 872 L405 735 L502 872Z" fill="#0a4659"/>`;
  [[790, 38], [818, 57], [846, 76]].forEach(([y, m], k) => { let d = `M${405 - m} ${y}`; for (let i = 0; i < 6; i++) d += ` l ${(m / 6).toFixed(1)} -10 l ${(m / 6).toFixed(1)} 10`; o += `<path d="${d}" fill="none" stroke="${k % 2 ? '#9ad08f' : '#ffd36a'}" stroke-width="7"/>`; });
  o += r(268, 760, 56, 250, '#fdf6e6') + `<path d="M268 762 L296 520 L324 762Z" fill="#fdf6e6"/><path d="M296 520 L324 762 H296Z" fill="#d9d2c0"/>` + r(293, 482, 6, 42, '#ffd36a');
  [[790, 40], [850, 40], [920, 50]].forEach(([y, h]) => { o += r(288, y, 16, h, '#0f5a73', 8); });
  for (let x = 350; x < 470; x += 38) o += r(x, 910, 20, 68, '#0f5a73', 10);
  // Danubio
  o += r(0, 1008, 1080, 342, '#00899e') + r(0, 1062, 1080, 288, '#00abc9');
  [1028, 1048, 1086].forEach((y, i) => { for (let x = 40 + i * 70; x < 1080; x += 230) o += r(x, y, 90, 6, '#fdf6e6', 3); });
  return o;
}

/* Praga al atardecer, con el Castillo, la catedral de San Vito y el Puente de Carlos sobre el Moldava */
function praga() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071f2a"/><stop offset=".45" stop-color="#0f5a73"/><stop offset=".66" stop-color="#f2733f"/><stop offset=".76" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  // colina y castillo
  o += `<path d="M0 960 Q300 780 760 880 T1080 900 V1010 H0Z" fill="#0a4659"/>`;
  o += r(150, 800, 520, 90, '#fdf6e6') + r(150, 786, 520, 16, '#7a1f3d');
  for (let x = 170; x < 650; x += 34) o += r(x, 820, 12, 26, '#0f5a73', 6) + r(x, 858, 12, 20, '#0f5a73', 6);
  // catedral de San Vito
  o += r(330, 700, 170, 90, '#d9d2c0') + `<path d="M330 702 L415 640 L500 702Z" fill="#0a2f3c"/>`;
  [[300, 610, 34], [492, 640, 30], [532, 640, 30]].forEach(([x, y, w]) => { o += r(x, y, w, 800 - y, '#d9d2c0') + `<path d="M${x - 4} ${y} L${x + w / 2} ${y - 110} L${x + w + 4} ${y}Z" fill="#0a2f3c"/>` + r(x + w / 2 - 2, y - 132, 4, 26, '#ffd36a') + r(x + w / 2 - 5, y + 20, 10, 28, '#0f5a73', 5); });
  // casas de techos rojos
  [[0, 90, 80], [95, 80, 100], [700, 100, 90], [805, 90, 120], [900, 85, 75], [990, 90, 105]].forEach(([x, w, h], k) => { const y = 990 - h; o += r(x, y, w, h, k % 2 ? '#fdf6e6' : '#ffd36a') + `<path d="M${x - 6} ${y} L${x + w / 2} ${y - 44} L${x + w + 6} ${y}Z" fill="#7a1f3d"/>`; for (let i = x + 12; i < x + w - 16; i += 26) o += r(i, y + 22, 12, 22, '#0f5a73', 6); });
  // río Moldava
  o += r(0, 1008, 1080, 342, '#00899e') + r(0, 1100, 1080, 250, '#00abc9');
  [1110, 1145].forEach((y, i) => { for (let x = 40 + i * 70; x < 1080; x += 230) o += r(x, y, 90, 6, '#fdf6e6', 3); });
  // Puente de Carlos con arcos, torre y estatuas
  o += r(0, 970, 1080, 110, '#0a2f3c');
  for (let x = 40; x < 1080; x += 180) o += `<path d="M${x} 1082 V1055 A65 55 0 0 1 ${x + 130} 1055 V1082Z" fill="#00899e"/>`;
  o += r(0, 966, 1080, 10, '#d9d2c0');
  for (let x = 90; x < 760; x += 130) o += r(x, 938, 8, 30, '#0a2f3c') + `<circle cx="${x + 4}" cy="932" r="8" fill="#0a2f3c"/>`;
  o += r(850, 820, 80, 150, '#0a2f3c') + `<path d="M842 822 L890 720 L938 822Z" fill="#0a2f3c"/>` + r(874, 920, 32, 50, '#f2733f', 16) + r(866, 850, 14, 24, '#ffd36a', 7) + r(900, 850, 14, 24, '#ffd36a', 7);
  return o;
}
/* Mesa online con cámaras, una grilla de jugadores en pantalla y un casillero con un signo de pregunta */
function camaras() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071f2a"/><stop offset=".55" stop-color="#0f5a73"/><stop offset="1" stop-color="#0a2f3c"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  const cols = ['#f4a6a0', '#ffd36a', '#9ad08f', '#fdf6e6', '#f2733f', '#00abc9'];
  const bx = [90, 400, 710], by = [720, 910];
  let k = 0;
  by.forEach((y) => bx.forEach((x) => {
    const miste = k === 4;
    o += r(x, y, 280, 170, miste ? '#0a2f3c' : '#0a4659', 22) + `<rect x="${x}" y="${y}" width="280" height="170" rx="22" fill="none" stroke="${miste ? '#ffd36a' : '#00899e'}" stroke-width="${miste ? 7 : 4}" ${miste ? 'stroke-dasharray="16 12"' : ''}/>`;
    if (miste) o += `<text x="${x + 140}" y="${y + 125}" text-anchor="middle" font-size="120" font-weight="800" fill="#ffd36a" font-family="sans-serif">?</text>`;
    else o += `<circle cx="${x + 140}" cy="${y + 78}" r="36" fill="${cols[k % 6]}"/><path d="M${x + 70} ${y + 170} Q${x + 140} ${y + 92} ${x + 210} ${y + 170}Z" fill="${cols[k % 6]}"/>`;
    o += `<circle cx="${x + 252}" cy="${y + 26}" r="8" fill="#f2733f"/>`;
    k++;
  }));
  o += r(0, 1110, 1080, 240, "#0a2f3c") + r(0, 1110, 1080, 6, '#f2733f');
  return o;
}
/* Santiago de Chile al atardecer, con la cordillera nevada y la torre alta */
function santiago() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071f2a"/><stop offset=".42" stop-color="#0f5a73"/><stop offset=".6" stop-color="#f2733f"/><stop offset=".72" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  // cordillera
  o += `<path d="M0 860 L150 700 L260 790 L400 640 L540 780 L690 660 L820 760 L950 650 L1080 760 V1010 H0Z" fill="#7a1f3d"/>`;
  [[150, 700], [400, 640], [690, 660], [950, 650]].forEach(([x, y]) => { o += `<path d="M${x - 62} ${y + 66} L${x} ${y} L${x + 62} ${y + 60} L${x + 30} ${y + 48} L${x + 8} ${y + 70} L${x - 24} ${y + 46}Z" fill="#fdf6e6"/>`; });
  // edificios
  [[30, 110, 190], [155, 90, 260], [260, 120, 170], [395, 80, 230], [640, 110, 210], [765, 90, 280], [870, 110, 180], [990, 80, 240]].forEach(([x, w, h]) => { o += r(x, 1020 - h, w, h, '#0a2f3c', 6); for (let j = 1040 - h; j < 990; j += 30) for (let i = x + 12; i < x + w - 14; i += 24) if ((i * 7 + j * 3) % 5 > 1) o += r(i, j, 9, 14, '#ffd36a'); });
  // torre alta
  o += `<path d="M505 1020 L520 640 L555 610 L590 640 L605 1020Z" fill="#0a4659"/>`;
  for (let j = 660; j < 1000; j += 26) o += r(528, j, 54, 7, '#00abc9', 3);
  // parque y río
  o += r(0, 1012, 1080, 338, '#0a4659') + r(0, 1090, 1080, 260, '#00899e');
  [1120, 1160].forEach((y, i) => { for (let x = 40 + i * 70; x < 1080; x += 230) o += r(x, y, 90, 6, '#fdf6e6', 3); });
  return o;
}
/* Sídney al atardecer, con la bahía, el puente de arco y las velas del teatro */
function sidney() {
  let o = `<defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071f2a"/><stop offset=".44" stop-color="#0f5a73"/><stop offset=".63" stop-color="#f2733f"/><stop offset=".74" stop-color="#ffd36a"/></linearGradient></defs>` + r(0, 0, 1080, 1350, 'url(#c)');
  o += `<circle cx="540" cy="930" r="105" fill="#fdf6e6"/>`;
  // puente de arco
  o += `<g fill="none" stroke="#0a2f3c"><path d="M470 985 Q770 590 1070 985" stroke-width="18"/><path d="M500 985 Q770 660 1040 985" stroke-width="7"/></g>`;
  for (let x = 540; x <= 1000; x += 46) { const t = (x - 470) / 600; o += r(x, 985 - 790 * t * (1 - t), 5, 790 * t * (1 - t), '#0a2f3c'); }
  o += r(440, 955, 640, 16, '#0a2f3c') + r(455, 900, 34, 110, '#0a4659') + r(1050, 900, 30, 110, '#0a4659');
  // velas del teatro
  [[60, 250, 190], [160, 290, 150], [262, 240, 110]].forEach(([x, h, w]) => { o += `<path d="M${x} 990 Q${x + 20} ${990 - h} ${x + w} ${990 - h - 20} Q${x + w - 20} ${990 - h * 0.45} ${x + w} 990Z" fill="#fdf6e6" stroke="#d9d2c0" stroke-width="6"/>`; });
  o += r(40, 985, 420, 30, '#d9d2c0', 4);
  // bahía
  o += r(0, 1010, 1080, 340, '#00899e') + r(0, 1064, 1080, 286, '#00abc9');
  [1030, 1048, 1090].forEach((y, i) => { for (let x = 40 + i * 70; x < 1080; x += 230) o += r(x, y, 90, 6, '#fdf6e6', 3); });
  return o;
}
module.exports = { sidney, santiago, sanjose, camaras, viena, praga, puntacana, buenosaires, nasau, vegas, rosario, nuevayork, campeones };
