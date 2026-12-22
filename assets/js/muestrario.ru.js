/* Probador sobre fotos reales de sus trabajos. tools/unas.py separa en cada uña la luz (sombra y reflejos) del color; aquí solo se cambia el color. Precio según su tarifa. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), { anadir, abrir, avisar, wa } = window.AHR, T = 1280, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FORMAS = { almendra: 'Миндаль', redonda: 'Круглая', cuadrada: 'Квадрат', larga: 'Длинный квадрат', corta: 'Короткая' }, CAMA = { almendra: '#e2b0a4', redonda: '#e6b3a8', cuadrada: '#e0b3a2', larga: '#dcb3a4', corta: '#c98f7c' };
  const COL = { 'Классический красный': '#c4161c', 'Вишнёвый': '#8f1226', 'Бордо': '#571527', 'Фуксия': '#da2f7a', 'Розовая жвачка': '#f08cb4', 'Пудровый': '#e7b3ae', 'Нюд': '#e6c4b2', 'Молочный': '#f7efec', 'Белый': '#ffffff', 'Коралловый': '#f4674f', 'Оранжевый': '#f28a1c', 'Жёлтый': '#f6dc4b', 'Тёмно-зелёный': '#1f5a3a', 'Мятный': '#a7dcc4', 'Небесно-голубой': '#82c4ec', 'Ярко-синий': '#2743c4', 'Ночной синий': '#1c2350', 'Лиловый': '#b99ad8', 'Фиолетовый': '#6b2f86', 'Чёрный': '#17141a' };
  const ACA = { brillo: 'Один цвет', francesa: 'Френч', difuminado: 'Омбре', gato: 'Кошачий глаз', purpurina: 'Блёстки' }, DIB = { nada: 'Без рисунка', lunares: 'Точки', corazon: 'Сердца', flor: 'Цветок', copo: 'Снежинка', leopardo: 'Леопард', oro: 'Поталь' };
  const BASE = { 'mr-con': ['Мои ногти', 22], 'mr-niv': ['Мои ногти с укреплением', 30], ext: ['Наращивание гелем', 40] };
  // uña pequeña que enseña cada acabado y cada dibujo con el color elegido
  let nic = 0; const EST = (n, r, q) => Array.from({ length: n }, (_, i) => `<circle cx="${(az(i, 3) * 40).toFixed(1)}" cy="${(az(i, 8) * 56).toFixed(1)}" r="${(r * (.5 + az(i, 5) * .9)).toFixed(1)}" fill="${q[i % q.length]}"/>`).join('');
  const icono = (g, k, c) => { const id = 'mi' + ++nic, cl = claro(c), t = cl ? '#7a1536' : '#fff', nu = '#eec4b7'; const H = {
    brillo: `<path d="M0 0H40V56H0Z" fill="${c}"/>`, francesa: `<path d="M0 0H40V56H0Z" fill="${nu}"/><path d="M0 0H40V27Q20 9 0 27Z" fill="${c}"/>`,
    difuminado: `<linearGradient id="${id}g" x2="0" y2="1"><stop offset=".12" stop-color="${c}"/><stop offset=".8" stop-color="${nu}"/></linearGradient><path d="M0 0H40V56H0Z" fill="url(#${id}g)"/>`,
    gato: `<linearGradient id="${id}g" x2="1" y2=".7"><stop offset=".24" stop-color="#fff" stop-opacity="0"/><stop offset=".48" stop-color="#fff" stop-opacity=".85"/><stop offset=".74" stop-color="#fff" stop-opacity="0"/></linearGradient><path d="M0 0H40V56H0Z" fill="${c}"/><path d="M0 0H40V56H0Z" fill="#0003"/><path d="M0 0H40V56H0Z" fill="url(#${id}g)"/>`,
    purpurina: `<path d="M0 0H40V56H0Z" fill="${c}"/>` + EST(110, 1.2, ['#fff', '#ffe2a0', '#ffffff80', '#0002']),
    nada: '', lunares: [[20, 14], [11, 25], [29, 25], [20, 35], [11, 45], [29, 45]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.3" fill="${t}"/>`).join(''),
    corazon: `<path d="M20 43C4 32 8 20 15 20q4 0 5 5 1-5 5-5c7 0 11 12-5 23Z" fill="${cl ? '#c4161c' : '#fff'}"/>`,
    flor: [0, 72, 144, 216, 288].map(a => `<ellipse cx="20" cy="22" rx="5" ry="8" fill="${cl ? '#ee86ab' : '#ffd9e4'}" transform="rotate(${a} 20 31)"/>`).join('') + '<circle cx="20" cy="31" r="3.4" fill="#e9b53c"/>',
    copo: `<g stroke="${cl ? '#4d86b8' : '#fff'}" stroke-width="2" stroke-linecap="round" fill="none">` + [0, 60, 120, 180, 240, 300].map(a => `<path d="M20 31V17M16 20l4 4 4-4" transform="rotate(${a} 20 31)"/>`).join('') + '</g>',
    leopardo: [[13, 16, 10], [26, 14, 70], [20, 27, 30], [9, 32, 110], [31, 32, 0], [17, 42, 60], [29, 46, 140]].map(p => `<g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"><circle r="3" fill="#b9743a"/><path d="M-4 2A4.5 4.5 0 0 1 2-4M4-1A4.5 4.5 0 0 1-1 4.4" stroke="#24130d" stroke-width="2.6" fill="none"/></g>`).join(''),
    oro: [[12, 17, 0], [26, 24, 50], [15, 34, 20], [28, 42, 80], [20, 12, 30]].map(p => `<path d="M-5-3L1-6 6-1 3 5-3 4Z" fill="#e3b23f" stroke="#fff3c4" stroke-width=".8" transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"/>`).join('') };
    return `<svg class="mu-ic" viewBox="0 0 40 56" aria-hidden="true"><clipPath id="${id}"><path d="M20 1C30 1 38 19 38 36C38 49 31 55 20 55S2 49 2 36C2 19 10 1 20 1Z"/></clipPath><g clip-path="url(#${id})">${g === 'dibujo' ? H.brillo : ''}${H[k]}<path d="M9 40C7 26 11 14 17 7C13 20 12 29 13 40Z" fill="#fff" opacity=".62"/></g><path d="M20 1C30 1 38 19 38 36C38 49 31 55 20 55S2 49 2 36C2 19 10 1 20 1Z" fill="none" stroke="#0002"/></svg>`; };
  const u = (c, a = 'brillo', d = 'nada') => ({ c, a, d });
  const IDEAS = [['Сердца', 'b10', 'almendra', 'ext', [u('Вишнёвый'), u('Белый', 'brillo', 'corazon'), u('Розовая жвачка'), u('Вишнёвый')]], ['Рождество', 'b35', 'redonda', 'mr-con', [u('Вишнёвый', 'purpurina'), u('Вишнёвый', 'brillo', 'copo'), u('Вишнёвый', 'purpurina'), u('Вишнёвый', 'purpurina')]], ['Кошачий глаз', 'b34', 'larga', 'ext', Array.from({ length: 5 }, () => u('Тёмно-зелёный', 'gato'))], ['Точки', 'b39', 'almendra', 'ext', [u('Молочный'), u('Молочный', 'brillo', 'lunares'), u('Молочный'), u('Молочный', 'brillo', 'lunares')]], ['Френч с цветком', 'b22', 'almendra', 'ext', [u('Оранжевый', 'francesa'), u('Оранжевый', 'francesa'), u('Нюд', 'brillo', 'flor'), u('Оранжевый', 'francesa')]]];

  /* ---------- color en luz lineal ---------- */
  const lin = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, rgb = h => [1, 3, 5].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255));
  const TONO = new Uint8ClampedArray(4097); for (let i = 0; i <= 4096; i++) { let v = i / 4096 * 1.6; v = v > .72 ? .72 + .28 * (1 - Math.exp(-(v - .72) / .28)) : v; TONO[i] = 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055); }
  const az = (x, y) => { let h = Math.imul(x * 1024 | 0, 374761393) ^ Math.imul(y * 1024 | 0, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); h = Math.imul(h ^ h >>> 15, 2246822519); return ((h ^ h >>> 16) >>> 0) / 4294967296; }, paso = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const ruido = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g); return (az(i, j) * (1 - a) + az(i + 1, j) * a) * (1 - b) + (az(i, j + 1) * (1 - a) + az(i + 1, j + 1) * a) * b; };
  const claro = h => { const c = rgb(h); return c[0] * .21 + c[1] * .72 + c[2] * .07 > .22; };

  /* ---------- carga de cada mano ---------- */
  const imagen = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; }), MAN = {};
  const guion = k => new Promise((ok, no) => { const s = document.createElement('script'); s.src = `../assets/js/unas-${k}.js`; s.onload = ok; s.onerror = no; document.head.append(s); });
  const mano = k => MAN[k] = MAN[k] || (async () => {
    const [foto] = await Promise.all([imagen(`../assets/img/unas-${k}.webp`), window.UNAS && UNAS[k] || guion(k)]), D = UNAS[k];
    const U = await Promise.all(D.u.map(async q => {
      const im = await imagen(q.m), c = document.createElement('canvas'), { w, h } = q, n = w * h; c.width = w; c.height = h * 3; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const p = x.getImageData(0, 0, w, h * 3).data;
      const S = new Float32Array(n), E = new Float32Array(n), A = new Uint8Array(n), X = new Float32Array(n), V = new Float32Array(n), B = q.b, K = B.length - 1;
      let me = 0; B.forEach(b => me = Math.max(me, (b[1] - b[0]) / 2));
      for (let i = 0; i < n; i++) {
        const s = p[i * 4] / 255, e = p[(i + n) * 4] / 255; S[i] = s * s * 2.5; E[i] = e * e; A[i] = p[(i + 2 * n) * 4];
        if (!A[i]) continue; const dx = q.x + i % w - q.o[0], dy = q.y + (i / w | 0) - q.o[1], v = (dx * q.a[0] + dy * q.a[1]) / q.l, l = -dx * q.a[1] + dy * q.a[0], f = Math.min(K, Math.max(0, (v - .015) / .97 * K)), j = Math.min(K - 1, f | 0), t = f - j;
        const a = B[j][0] * (1 - t) + B[j + 1][0] * t, b = B[j][1] * (1 - t) + B[j + 1][1] * t; X[i] = Math.asin(Math.max(-1, Math.min(1, (l - (a + b) / 2) / me)) * .94) / 1.2226; V[i] = v; // la uña es un cilindro: el dibujo se curva en los lados
      }
      return { ...q, S, E, A, X, V, alto: q.l / me, sube: q.a[1] < 0 };
    }));
    return { foto, U, ex: D.ex };
  })();

  /* ---------- dibujos a mano, en plano; después se curvan sobre la uña ---------- */
  const R = 170; // píxeles de la textura por medio ancho de uña
  const dibujo = (d, c, q, i) => {
    if (d === 'nada') return null; const cv = document.createElement('canvas'), W = cv.width = R * 2, H = cv.height = Math.round(R * q.alto), x = cv.getContext('2d', { willReadFrequently: true }), cl = claro(c); let n = i * 17 + 3; const al = (a = 0, b = 1) => a + (b - a) * az(++n, 7.3);
    x.lineCap = x.lineJoin = 'round'; const en = (px, py, s, g, f) => { x.save(); x.translate(R + px * R, (q.sube ? 1 - py : py) * H); x.rotate(g); x.scale(s, s); f(); x.restore(); };
    const radial = (r, L) => { const g = x.createRadialGradient(-r * .2, -r * .25, r * .05, 0, 0, r); L.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
    if (d === 'lunares') { const k = cl ? '#7a0f22' : '#fff', F = Math.max(5, Math.round(q.alto * 2.6)); for (let f = 0; f < F; f++) for (let j = -2; j <= 2; j++) { const px = (j + (f % 2 ? .5 : 0)) * .5 + al(-.03, .03), r = al(.86, 1.12) * 15; en(px, (f + .55) / F + al(-.008, .008), 1, al(0, 3), () => { x.beginPath(); x.ellipse(0, 0, r, r * al(.93, 1), 0, 0, 7); x.fillStyle = k; x.fill(); }); } }
    if (d === 'corazon') { const k = cl ? ['#d3183a', '#a50f2b'] : ['#ffdbe6', '#f7b4c8'], F = Math.max(2, Math.round(q.alto * 1.05)); for (let f = 0; f < F; f++) en(al(-.05, .05), (f + .62) / (F + .25), .92 - f * .05, al(-.16, .16), () => { x.beginPath(); x.moveTo(0, 62); x.bezierCurveTo(-26, 34, -74, 12, -70, -28); x.bezierCurveTo(-66, -64, -16, -66, 0, -26); x.bezierCurveTo(16, -66, 66, -64, 70, -28); x.bezierCurveTo(74, 12, 26, 34, 0, 62); x.fillStyle = radial(110, [[0, k[0]], [1, k[1]]]); x.fill(); }); }
    if (d === 'flor') { // flor a una pincelada: cada pétalo son muchas cerdas cargadas de pintura
      const k = cl ? [[214, 72, 112], [244, 168, 190], [255, 236, 241]] : [[240, 176, 194], [255, 233, 238], [255, 255, 255]], mez = (a, b, t) => a.map((v, z) => v + (b[z] - v) * t | 0);
      const petalo = (L, A) => { x.save(); x.shadowColor = 'rgba(60,8,26,.3)'; x.shadowBlur = 6; x.shadowOffsetY = 2; for (let z = 0; z < 44; z++) { const t = z < 9 ? (z / 8 - .5) * 1.6 : al(-1, 1), pu = L * (1 - .3 * t * t) * al(.93, 1.02), tono = al(.0, 1), c1 = mez(k[0], k[1], tono * .5), c2 = mez(k[1], k[2], .25 + tono * .75), g = x.createLinearGradient(0, 0, 0, -pu); g.addColorStop(0, `rgb(${c1})`); g.addColorStop(.42, `rgb(${mez(c1, c2, .75)})`); g.addColorStop(1, `rgb(${c2})`); x.strokeStyle = g; x.lineWidth = z < 9 ? A * .3 : al(1.5, 5); x.globalAlpha = z < 9 ? 1 : al(.35, .9); if (z === 9) x.shadowColor = 'transparent'; x.beginPath(); x.moveTo(t * 3, -7); x.bezierCurveTo(t * A * .75, -L * .34, t * A * 1.02, -L * .7, t * A * .62, -pu); x.stroke(); } x.restore(); };
      const flor = (px, py, s, g) => en(px, py, s, g, () => { const o = [0, 2, 4, 1, 3]; o.forEach(p => { x.save(); x.rotate(p * 1.2566 + al(-.1, .1)); petalo(al(84, 100), al(38, 45)); x.restore(); }); for (let p = 0; p < 9; p++) { const a = p * 2.4, r = p * 1.9; x.save(); x.translate(Math.cos(a) * r, Math.sin(a) * r); x.beginPath(); x.arc(0, 0, 6.2, 0, 7); x.fillStyle = radial(7, [[0, '#fff3c4'], [.35, '#e9b23a'], [1, '#8a5410']]); x.shadowColor = 'rgba(50,20,0,.5)'; x.shadowBlur = 3; x.shadowOffsetY = 1.5; x.fill(); x.restore(); } });
      const suelto = (px, py, s, g) => en(px, py, s, g, () => petalo(78, 26)), z = i % 2 ? -1 : 1;
      flor(.16 * z, .4, 1.02, al(0, 6)); suelto(-.5 * z, .22, .62, -.9 * z); suelto(-.62 * z, .56, .6, -1.9 * z); if (q.alto > 1.9) { flor(-.2 * z, .78, .58, al(0, 6)); suelto(.42 * z, .69, .55, .9 * z); }
      for (let p = 0; p < 6; p++) en((-.55 + p * .05) * z + al(-.05, .05), .3 + p * .062, 1, 0, () => { x.beginPath(); x.arc(0, 0, 5.4 - p * .5, 0, 7); x.fillStyle = `rgb(${k[cl ? 0 : 2]})`; x.fill(); }); }
    if (d === 'copo') { const k = cl ? '#5a93c8' : '#fff'; const copo = (px, py, s, g) => en(px, py, s, g, () => { x.strokeStyle = x.fillStyle = k; for (let p = 0; p < 6; p++) { x.save(); x.rotate(p * Math.PI / 3); x.lineWidth = 7; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -80); x.stroke(); x.lineWidth = 5.5; [[34, 19], [56, 15]].forEach(([y, l]) => { x.beginPath(); x.moveTo(-l, -y - l * .8); x.lineTo(0, -y); x.lineTo(l, -y - l * .8); x.stroke(); }); x.beginPath(); x.arc(0, -86, 6.5, 0, 7); x.fill(); x.restore(); } }); const z = i % 2 ? -1 : 1; copo(.14 * z, .42 + i % 3 * .05, 1, .2 + i); if (q.alto > 1.9) copo(-.34 * z, .8, .5, .5 + i); for (let p = 0; p < 9; p++) en(((p * .618) % 1 - .5) * 1.5, .12 + p * .093, 1, 0, () => { x.beginPath(); x.arc(0, 0, al(5, 9), 0, 7); x.fillStyle = k; x.fill(); }); }
    if (d === 'leopardo') { // manchas irregulares, repartidas sin pisarse
      const P = []; for (let z = 0; z < 900 && P.length < q.alto * 12; z++) { const p = [al(-.96, .96), al(.01, .99), al(.62, 1.2)]; if (P.every(o => Math.hypot((o[0] - p[0]) * R, (o[1] - p[1]) * H) > 34 * (o[2] + p[2]) * 1.02)) P.push(p); }
      P.forEach(([px, py, s]) => en(px, py, s, al(0, 6.3), () => { const f = [al(0, 6), al(0, 6), al(0, 6)], rad = a => 1 + .17 * Math.sin(a * 2 + f[0]) + .11 * Math.sin(a * 3 + f[1]) + .06 * Math.sin(a * 5 + f[2]), tr = (a, b, r) => { for (let t = 0; t <= 18; t++) { const v = a + (b - a) * t / 18; x.lineTo(Math.cos(v) * r * rad(v) * 1.18, Math.sin(v) * r * rad(v)); } };
        if (s > .74) { x.beginPath(); tr(0, 6.283, 19); x.fillStyle = `rgba(${140 + al(0, 30) | 0},84,40,.78)`; x.fill(); } x.fillStyle = '#1d100c'; const a0 = al(0, 6), n = s > .74 ? 2 + (al() > .5) : 1; for (let z = 0; z < n; z++) { const a = a0 + z * 6.283 / n + al(-.15, .15), b = a + 6.283 / n * al(.62, .82); x.beginPath(); tr(a, b, al(28, 32)); tr(b, a, al(15, 20)); x.closePath(); x.lineWidth = 5; x.strokeStyle = '#1d100c'; x.stroke(); x.fill(); } })); }
    if (d === 'oro') for (let p = 0; p < 15; p++) { const t = al(), py = .04 + t * .9; en(al(-.72, .72), py, al(.35, 1.15) * (p % 4 ? .7 : 1.15), al(0, 6.3), () => { const L = Array.from({ length: 11 }, (_, j) => [Math.cos(j * .571) * al(15, 46), Math.sin(j * .571) * al(11, 32)]); x.save(); x.beginPath(); L.forEach(v => x.lineTo(...v)); x.closePath(); x.clip(); for (let j = 0; j < 26; j++) { x.beginPath(); const a = al(-48, 48), b = al(-34, 34); x.moveTo(a, b); x.lineTo(a + al(-34, 34), b + al(-28, 28)); x.lineTo(a + al(-34, 34), b + al(-28, 28)); x.fillStyle = j ? ['#8a5a12', '#c98f25', '#e9b94a', '#fff0b8', '#b87c1c', '#f7d987'][al(0, 6) | 0] : '#cf9a2f'; if (!j) x.fillRect(-60, -60, 120, 120); x.fill(); } x.restore(); }); }
    const p = x.getImageData(0, 0, W, H).data, L = new Float32Array(W * H * 4); for (let j = 0; j < p.length; j += 4) { L[j] = lin(p[j] / 255); L[j + 1] = lin(p[j + 1] / 255); L[j + 2] = lin(p[j + 2] / 255); L[j + 3] = p[j + 3] / 255; } return { L, W, H, metal: d === 'oro' };
  };

  /* ---------- una uña, píxel a píxel ---------- */
  const esmalta = (q, n, i, k, ex) => {
    const { w, h, S, E, A, X, V } = q, sal = new ImageData(w, h), o = sal.data, C = rgb(COL[n.c]), N = rgb(CAMA[k]), D = dibujo(n.d, n.a === 'francesa' || n.a === 'difuminado' ? CAMA[k] : COL[n.c], q, i), h2 = q.alto, sm = k === 'corta' || k === 'redonda' ? .05 : 0;
    const mt = Math.max(...C), vivo = C.map(v => v / mt * .75 + .25);
    for (let y = 0, j = 0; y < h; y++) for (let x = 0; x < w; x++, j++) {
      const a = A[j]; if (!a) continue; const u = X[j], v = V[j], s = S[j] * ex; let r = C[0], g = C[1], b = C[2], e = E[j], m = 1, br = 0;
      if (n.a === 'francesa' || n.a === 'difuminado') {
        const lu = 1 + .16 * paso(.2, .1, v + u * u * .12), ca = .93 + .1 * paso(.3, .8, v), nr = N[0] * lu * ca, ng = N[1] * lu * ca, nb = N[2] * lu * ca, t = n.a === 'francesa' ? paso(-.008, .008, v - (.79 + sm - .2 * u * u - .1 * u ** 4)) : paso(.3, .98, v + (ruido(u * 26, v * h2 * 26) - .5) * .09);
        r = nr + (r - nr) * t; g = ng + (g - ng) * t; b = nb + (b - nb) * t; if (n.a === 'francesa') m = 1 - .13 * Math.exp(-(((v - (.783 + sm - .2 * u * u - .1 * u ** 4)) / .012) ** 2));
      } else if (n.a === 'gato') { // polvo magnético: franja de luz con grano muy fino
        const d = (u * .62 + (v - .5) * h2 * .5 + .12 * Math.sin(v * 5 + 1)) / .3, f = Math.exp(-d * d), gr = az(x + q.x, y + q.y), gr2 = ruido(u * 60, v * h2 * 60); m = .2 + f * (1.15 + gr * .9 + gr2 * .5) + gr * .1; br = f * (.035 + (gr > .9 ? .22 : gr * .05)); r = r * m + vivo[0] * br; g = g * m + vivo[1] * br; b = b * m + vivo[2] * br; m = 1;
      } else if (n.a === 'purpurina') { // cada escama refleja según su inclinación
        let z = 0, ti = 0; for (const [es, pe, co] of [[34, 1, .86], [62, .6, .8]]) { const cx = u * es, cy = v * h2 * es, ix = Math.floor(cx), iy = Math.floor(cy), g1 = az(ix + es, iy), fx = cx - ix - .5 + (az(ix, iy + es) - .5) * .4, fy = cy - iy - .5 + (az(ix + 9, iy) - .5) * .4, di = Math.max(0, 1 - (fx * fx + fy * fy) * 3.4); z += (g1 - .45) * di * pe * .75; if (g1 > co) ti += (g1 - co) / (1 - co) * di * pe; }
        m = .8 + z; br = ti * .55; r = r * m + vivo[0] * br; g = g * m + vivo[1] * br; b = b * m + vivo[2] * br; m = 1;
      }
      if (D) { const px = Math.min(D.W - 2, Math.max(1, ((q.sube ? u : -u) + 1) * R)), py = Math.min(D.H - 2, Math.max(1, (q.sube ? 1 - v : v) * D.H)), ix = px | 0, iy = py | 0, fx = px - ix, fy = py - iy, p = (iy * D.W + ix) * 4, w4 = D.W * 4, L = D.L, c0 = (1 - fx) * (1 - fy), c1 = fx * (1 - fy), c2 = (1 - fx) * fy, c3 = fx * fy, t = L[p + 3] * c0 + L[p + 7] * c1 + L[p + w4 + 3] * c2 + L[p + w4 + 7] * c3;
        const al2 = L[Math.max(3, p - w4 * 3 - 9)] || 0, al3 = L[Math.min(L.length - 1, p + w4 * 3 + 15)] || 0; m *= 1 + (al3 - al2) * .13; // capa de pintura con un poco de relieve
        if (t > .003) { const q0 = c0 * L[p + 3], q1 = c1 * L[p + 7], q2 = c2 * L[p + w4 + 3], q3 = c3 * L[p + w4 + 7], f = z => (L[p + z] * q0 + L[p + 4 + z] * q1 + L[p + w4 + z] * q2 + L[p + w4 + 4 + z] * q3) / t; r += (f(0) - r) * t; g += (f(1) - g) * t; b += (f(2) - b) * t; if (D.metal) e *= 1 + .5 * t; } }
      const l = s * m * .93 * (1 - .16 * u ** 4), am = .006 * s, gr = (az(x * 1.7 + q.x, y * 1.3 + q.y) - .5) * .012, F = c => { const z = (c * l + e + am) * (1 + gr * 3) * 2560; return TONO[z > 4096 ? 4096 : z < 0 ? 0 : z | 0]; }, p = j * 4;
      o[p] = F(r); o[p + 1] = F(g); o[p + 2] = F(b); o[p + 3] = a;
    }
    const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(sal, 0, 0); return c;
  };

  Object.assign(window.AHR, { mano, esmalta, COL }); // también los usa la portada de color

  document.querySelectorAll('[data-muestrario]').forEach(M => {
    const svg = $('svg', M), cv = $('canvas', M), cx = cv.getContext('2d'); let sel = -1, st = { forma: 'almendra', base: 'ext', U: [u('Вишнёвый'), u('Молочный', 'brillo', 'flor'), u('Вишнёвый'), u('Вишнёвый', 'francesa')] }, H = null, capas = [], vuelta = 0, anim = 0;
    const lienzo = () => { cx.drawImage(H.foto, 0, 0, T, T); capas.forEach((c, i) => cx.drawImage(c.c, H.U[i].x, H.U[i].y)); };
    const barrido = cam => { // el color nuevo avanza de la cutícula a la punta
      cancelAnimationFrame(anim); if (quieto || !cam.length) return lienzo(); const t0 = performance.now(), aux = document.createElement('canvas'), ax = aux.getContext('2d');
      const f = t => { const p = Math.min(1, (t - t0) / 520), z = p * p * (3 - 2 * p); lienzo(); if (p < 1) { cam.forEach(([i, ant]) => { const q = H.U[i], ox = q.o[0] - q.x, oy = q.o[1] - q.y, d = q.l * (z * 1.3 - .15), s = q.l * .16; aux.width = q.w; aux.height = q.h; ax.drawImage(ant, 0, 0); ax.globalCompositeOperation = 'destination-in'; const g = ax.createLinearGradient(ox + q.a[0] * (d - s), oy + q.a[1] * (d - s), ox + q.a[0] * (d + s), oy + q.a[1] * (d + s)); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000'); ax.fillStyle = g; ax.fillRect(0, 0, q.w, q.h); cx.drawImage(aux, q.x, q.y); }); anim = requestAnimationFrame(f); } };
      anim = requestAnimationFrame(f); };
    const pinta = async () => {
      const mia = ++vuelta, k = st.forma; let otra; M.dataset.forma = k;
      const v = sel < 0 ? st.U[0] : st.U[sel], bot = (g, O, act, tx) => $(`[data-g=${g}]`, M).innerHTML = Object.keys(O).map(k => `<button type="button" data-k="${k}" aria-pressed="${act === k}"${g === 'color' ? ` style="--c:${O[k]}" aria-label="${k}" title="${k}"` : ''}>${g === 'color' ? '' : tx(O[k], k)}</button>`).join('');
      bot('forma', FORMAS, st.forma, (x, k) => `<img src="../assets/img/unas-${k}-s.webp" width="52" height="52" alt=""><span>${x}</span>`); bot('color', COL, v.c); bot('acabado', ACA, v.a, (x, k) => icono('acabado', k, COL[v.c]) + `<span>${x}</span>`); bot('dibujo', DIB, v.d, (x, k) => icono('dibujo', k, COL[v.c]) + `<span>${x}</span>`); bot('base', BASE, st.base, x => `<span>${x[0]}</span> <b>${x[1]} €</b>`); $('[data-mu-c]', M).textContent = v.c;
      const nd = st.U.slice(0, 5).filter(x => x.d !== 'nada').length * 2, fran = st.U.some(x => x.a === 'francesa'), soloF = fran && st.base === 'mr-con'; st.p = soloF ? 25 + nd * 2 : BASE[st.base][1] + (fran ? 5 : 0) + nd * 2; st.nd = nd; st.k = soloF ? 'mr-fr' : st.base; st.fr = fran;
      $('[data-mu-d]', M).textContent = [BASE[st.base][0], fran && 'френч', nd && `ногтей с рисунком: ${nd}`].filter(Boolean).join(', '); $('[data-mu-p]', M).textContent = `от ${st.p} €`;
      $('.mu-ay', M).innerHTML = sel < 0 ? 'Все сразу. Один? Нажмите на него.' : `Вы красите ноготь ${sel + 1}. <button type="button" class="lnk" data-todas>Снова красить все</button>`;
      if (!H || H.k !== k) { otra = true; let h; try { h = await mano(k); } catch { return avisar('Не удалось загрузить фото. Попробуйте ещё раз.'); } if (mia !== vuelta) return; H = h; H.k = k; capas = []; }
      const n = H.U.length; if (st.U.length !== n) { st.U = Array.from({ length: n }, (_, i) => st.U[i] || { ...st.U[0] }); return pinta(); } if (sel >= n) sel = -1;
      const cam = []; st.U.forEach((x, i) => { const id = [k, x.c, x.a, x.d].join(); if (!capas[i] || capas[i].id !== id) { const a = capas[i]; capas[i] = { id, c: esmalta(H.U[i], x, i, k, H.ex) }; a && cam.push([i, a.c]); } });
      svg.innerHTML = H.U.map((q, i) => { const n = st.U[i]; return `<polygon points="${q.p}" tabindex="0" role="button" data-u="${i}" aria-label="Ноготь ${i + 1}: ${n.c}, ${ACA[n.a]}${n.d !== 'nada' ? ', ' + DIB[n.d] : ''}" aria-pressed="${sel === i}"/>`; }).join('');
      M.classList.add('lista'); if (otra) { cancelAnimationFrame(anim); lienzo(); } else barrido(cam);
    };
    const eleg = async i => { sel = sel === i ? -1 : i; await pinta(); const g = $(`[data-u="${sel < 0 ? i : sel}"]`, svg); g && g.focus({ preventScroll: true }); };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-u]'); if (g) eleg(+g.dataset.u); });
    svg.addEventListener('keydown', e => { const g = e.target.closest('[data-u]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); eleg(+g.dataset.u); } });
    const desc = () => `Форма: ${FORMAS[st.forma].toLowerCase()}, ${BASE[st.base][0].toLowerCase()}.\n` + st.U.map((x, i) => `${i + 1}. ${x.c}, ${ACA[x.a].toLowerCase()}${x.d !== 'nada' ? ', ' + DIB[x.d].toLowerCase() : ''}`).join('\n');
    M.addEventListener('click', e => {
      const b = e.target.closest('[data-k]'), a = e.target.closest('[data-mu]'), ps = e.target.closest('[data-paso]');
      if (ps) { M.querySelectorAll('[data-paso]').forEach(x => x.setAttribute('aria-pressed', x === ps)); M.querySelectorAll('fieldset').forEach(f => f.classList.toggle('ve', !!$(`[data-g=${ps.dataset.paso}]`, f))); return; }
      if (e.target.closest('[data-todas]')) { sel = -1; pinta(); }
      else if (b) { const g = b.parentNode.dataset.g, k = b.dataset.k; if (g === 'forma') { st.forma = k; sel = -1; st.base = k === 'almendra' || k === 'larga' ? 'ext' : st.base === 'ext' ? 'mr-con' : st.base; } else if (g === 'base') st.base = k; else (sel < 0 ? st.U : [st.U[sel]]).forEach(x => x[{ color: 'c', acabado: 'a', dibujo: 'd' }[g]] = k); pinta(); $(`[data-g=${g}] [data-k="${k}"]`, M).focus({ preventScroll: true }); }
      else if (a) ({
        cita() { anadir(st.k, 1, 1); if (st.nd) anadir('dis', st.nd, 1); abrir(); },
        wa() { open(wa(`Здравствуйте, Анастасия! Вот дизайн ногтей, который я хочу, с вашего сайта:\n${desc()}\nОриентировочная цена: от ${st.p} €. Что скажете?`), '_blank', 'noopener'); },
        azar() { const r = o => { const k = Object.keys(o); return k[Math.random() * k.length | 0]; }, a = r(COL), b = r(COL), ac = r(ACA), d = r(DIB), n = Math.random() * 5 | 0; st.U = st.U.map((_, i) => i === n % 4 ? u(b, 'brillo', d) : u(a, ac)); sel = -1; pinta(); },
        png() { try { cv.toBlob(b => { const l = document.createElement('a'); l.download = 'moi-nogti.png'; l.href = URL.createObjectURL(b); l.click(); avisar('Изображение сохранено'); }); } catch { avisar('Чтобы сохранить изображение, откройте сайт по его адресу'); } }
      })[a.dataset.mu]();
    });
    M.cargar = i => { st.forma = IDEAS[i][2]; st.base = IDEAS[i][3]; st.U = IDEAS[i][4].map(x => ({ ...x })); sel = -1; pinta(); M.scrollIntoView({ block: innerWidth < 901 ? 'start' : 'center' }); };
    if ('IntersectionObserver' in window) new IntersectionObserver(e => document.documentElement.classList.toggle('en-mu', e[0].isIntersecting), { rootMargin: '-45% 0px -45% 0px' }).observe(M); // el botón de WhatsApp no tapa las opciones
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); pinta(); } }, { rootMargin: '700px' }); io.observe(M); } else pinta();
  });
  const I = $('[data-ideas]'); if (I) { I.innerHTML = IDEAS.map((x, i) => `<button type="button" data-id="${i}"><img src="../assets/img/${x[1]}-s.webp" alt="" loading="lazy"><b>${x[0]}</b></button>`).join(''); I.onclick = e => { const b = e.target.closest('[data-id]'); b && $('[data-muestrario]').cargar(+b.dataset.id); }; }
})();
