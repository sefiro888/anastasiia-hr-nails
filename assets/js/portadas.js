/* Portadas alternativas del inicio. El HTML sale de tools/portadas.py; aquí va el movimiento. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  // si están todas en la página (selector), cada una se pone en marcha la primera vez que se enseña
  const HECHAS = new Set(), PIDE = { abanico: ['intro-arte', 'abanico-3d'], purpurina: ['purpurina-fotos'] }, YA = { abanico: () => window.ABANICO && window.INTRO, purpurina: () => window.MOTAS };
  const pon = async P => { if (!P || HECHAS.has(P)) return; HECHAS.add(P); const k = P.dataset.por; if (PIDE[k] && !YA[k]()) for (const f of PIDE[k]) await new Promise(ok => { const s = document.createElement('script'); s.src = (document.documentElement.lang === 'es' ? '' : '../') + `assets/js/${f}.js`; s.onload = s.onerror = ok; document.head.append(s); }); $$('img[loading=lazy]', P).forEach(i => i.loading = 'eager'); monta(P); };
  window.PORTADAS = { pon };
  const monta = P => {
  const alMedir = f => addEventListener('resize', () => P.hidden || f()); // escondida mide cero: no se recalcula
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, movil = matchMedia('(max-width:900px)'), lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sua = v => (v = lim(v), v * v * (3 - 2 * v)), imagen = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
  let parado = quieto, ve = true; const alCambiar = [];
  const activo = () => ve && !parado && !document.hidden, avisa = () => alCambiar.forEach(f => f());
  const bp = $('[data-pausa]', P), pinta = () => { bp.classList.toggle('para', parado); bp.setAttribute('aria-pressed', parado); }; bp.onclick = () => { parado = !parado; pinta(); avisa(); }; pinta();
  new IntersectionObserver(e => { ve = e[0].isIntersecting; avisa(); }).observe(P); document.addEventListener('visibilitychange', avisa);
  // llama a f(dt) en cada fotograma mientras la portada se ve; «vive» la mantiene despierta aunque esté en pausa (arrastres)
  const bucle = (f, vive = () => false) => { let id = 0, ant = 0; const paso = ms => { const dt = Math.min(.05, (ms - (ant || ms)) / 1000); ant = ms; f(dt, ms / 1000); id = activo() || ve && vive() ? requestAnimationFrame(paso) : (ant = 0); }, va = () => { if (!id) id = requestAnimationFrame(paso); }; alCambiar.push(va); va(); return va; };
  const arrastra = (el, { ini, mueve, fin }) => { let id = null, x0, y0, x, y, lejos; el.addEventListener('pointerdown', e => { if (e.button) return; id = e.pointerId; x0 = x = e.clientX; y0 = y = e.clientY; lejos = false; ini && ini(e); }); addEventListener('pointermove', e => { if (e.pointerId !== id) return; if (!lejos && Math.hypot(e.clientX - x0, e.clientY - y0) > 6) lejos = true; if (lejos) mueve(e.clientX - x, e.clientY - y, e); x = e.clientX; y = e.clientY; }); const f = e => { if (e.pointerId !== id) return; id = null; fin && fin(lejos); }; addEventListener('pointerup', f); addEventListener('pointercancel', f); el.addEventListener('click', e => { if (lejos) { e.preventDefault(); e.stopImmediatePropagation(); lejos = false; } }, true); el.addEventListener('dragstart', e => e.preventDefault()); };

  const QUE = {
    /* ---------- 1. cine: tiras que suben y bajan ---------- */
    cine() {
      const V = $('.cine-v', P), PL = $('.cine-p', P), pie = $('.por-pie', P), R = $$('.rollo', P).map(el => ({ el, in: $('.rollo-in', el), v: +el.dataset.vel, y: 0, h: 1, f: 1, imp: 0, mano: false }));
      const mide = () => { R.forEach(r => { const h = r.in.offsetHeight / 2; r.y = r.y / r.h * h; r.h = h; }); }; mide(); R.forEach((r, i) => r.y = -r.h * [.12, .3, .05, .22][i]); alMedir(mide); new ResizeObserver(() => P.hidden || mide()).observe(R[0].in);
      let t = 0, raton = false, sy = scrollY, vs = 0, tf = 0, foco; const va = bucle(dt => {
        t += dt; vs += (Math.abs(scrollY - sy) * 9 - vs) * .12; sy = scrollY; const arr = quieto ? 1 : 1 + 34 * Math.exp(-t * 2.1); // el proyector arranca deprisa y se asienta
        R.forEach(r => { r.f += ((r.mano ? 0 : raton && !movil.matches ? .3 : 1) - r.f) * .08; r.imp *= Math.exp(-dt * 2.6); if (!r.mano) r.y += ((parado ? 0 : r.v * r.f * arr + Math.sign(r.v) * vs) + r.imp) * dt; r.y = ((r.y % r.h) - r.h) % r.h; r.in.style.transform = `translate3d(0,${r.y.toFixed(2)}px,0)`; });
        if ((tf -= dt) < 0 && !movil.matches && !raton) { tf = 3.2; const c = V.getBoundingClientRect(), cx = c.left + c.width * .74, cy = c.top + c.height * .5; let m = 1e9, el; $$('.fgm[data-alt]', P).forEach(f => { const b = f.getBoundingClientRect(), d = Math.hypot(b.left + b.width / 2 - cx, b.top + b.height / 2 - cy) + (f === foco ? 900 : 0); if (d < m) { m = d; el = f; } }); enfoca(el); }
      }, () => R.some(r => r.mano || Math.abs(r.imp) > 4));
      const enfoca = el => { if (foco) foco.classList.remove('foco'); foco = el; if (el) { el.classList.add('foco'); pie.textContent = el.dataset.alt; } };
      PL.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; raton = true; const f = e.target.closest('.fgm[data-alt]'); if (f) enfoca(f); }); PL.addEventListener('pointerleave', () => raton = false);
      R.forEach(r => { let ul = 0; arrastra(r.el, { ini: e => { if (e.pointerType === 'mouse') { r.mano = true; ul = 0; va(); } }, mueve: (dx, dy, e) => { if (e.pointerType !== 'mouse') dy = dx * 1.6; r.mano = true; r.y += dy; ul = dy * 60; va(); }, fin: () => { r.mano = false; r.imp = lim(ul, -1600, 1600); va(); } }); });
      P.addEventListener('click', e => { const d = e.target.closest('.fgm.dup'); if (d) { e.stopPropagation(); $(`.fgm[data-zoom="${d.dataset.zoom}"]:not(.dup)`, d.parentNode).click(); } }, true);
      // los vídeos solo corren cuando su fotograma está en pantalla
      const vis = new Set(), pon = () => vis.forEach(v => { if (!v.src && !quieto) v.src = v.dataset.src; activo() && v === [...vis][0] ? v.play().catch(() => {}) : v.pause(); }); // solo uno a la vez, para no frenar el móvil
      const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) vis.add(e.target); else { vis.delete(e.target); e.target.pause(); } }); pon(); }); $$('video', P).forEach(v => io.observe(v)); alCambiar.push(pon);
    },

    /* ---------- 2. color: la mano se pinta uña a uña ---------- */
    async color() {
      const cv = $('canvas', P), cx = cv.getContext('2d'), B = $$('[data-c]', P), nom = $('.col-n b', P), { mano, esmalta, COL } = window.AHR, K = Object.keys(COL); if (!mano) return;
      const hex = B.map(b => b.style.getPropertyValue('--c').trim()), clave = hex.map(h => K.find(k => COL[k] === h));
      const tono = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), f = .34 - .12 * (c[0] * .21 + c[1] * .72 + c[2] * .07) / 255, o = [20, 5, 11]; return `rgb(${c.map((v, i) => Math.round(v * f + o[i] * .72)).join(',')})`; };
      let act = 0, H, CA = {}, anim = 0, dentro = [], tocado = false, espera = 0; P.style.setProperty('--tono', tono(hex[0]));
      const capas = i => CA[i] = CA[i] || H.U.map((q, n) => esmalta(q, { c: clave[i], a: 'brillo', d: 'nada' }, n, 'almendra', H.ex));
      const lienzo = C => { cx.clearRect(0, 0, 1280, 1280); C.forEach((c, i) => cx.drawImage(c, H.U[i].x, H.U[i].y)); };
      const elige = i => {
        act = i; B.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); nom.textContent = B[i].getAttribute('aria-label'); P.style.setProperty('--tono', tono(hex[i])); if (!H) return;
        const ant = dentro, C = capas(i), aux = document.createElement('canvas'), ax = aux.getContext('2d'), t0 = performance.now(); dentro = C; cancelAnimationFrame(anim); if (quieto || !ant.length) return lienzo(C);
        const f = t => { let sigue = false; lienzo(C); C.forEach((_, n) => { const p = sua((t - t0 - n * 150) / 720), q = H.U[n]; if (p >= 1) return; sigue = true; const ox = q.o[0] - q.x, oy = q.o[1] - q.y, d = q.l * (p * 1.36 - .18), s = q.l * .13; // la pincelada va de la cutícula a la punta
          aux.width = q.w; aux.height = q.h; ax.drawImage(ant[n], 0, 0); ax.globalCompositeOperation = 'destination-in'; const g = ax.createLinearGradient(ox + q.a[0] * (d - s), oy + q.a[1] * (d - s), ox + q.a[0] * (d + s), oy + q.a[1] * (d + s)); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000'); ax.fillStyle = g; ax.fillRect(0, 0, q.w, q.h);
          cx.drawImage(aux, q.x, q.y); }); if (sigue) anim = requestAnimationFrame(f); }; anim = requestAnimationFrame(f);
      };
      B.forEach((b, i) => b.addEventListener('click', () => { tocado = true; elige(i); }));
      H = await mano('almendra'); elige(act);
      bucle(dt => { if (!tocado && !quieto && (espera += dt) > 3.4) { espera = 0; elige((act + 1) % B.length); } });
    },

    /* ---------- 3. abanico: las uñas 3D de la intro, ahora para tocarlas ---------- */
    async abanico() {
      const S = window.ABANICO, D = window.INTRO, V = $('.ab-v', P), lona = $('canvas', V), L = $$('.ab-i', P), falla = () => P.classList.add('sin3d'), g = S && D && lona.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
      let sel = 5, tocado = 0; const elige = i => { sel = (i + 9) % 9; L.forEach((a, n) => a.classList.toggle('on', n === sel)); tocado = 6; va && va(); }; let va; $$('[data-ab]', P).forEach(b => b.onclick = () => elige(sel + +b.dataset.ab)); if (!g) return falla();
      const par = g.getExtension('KHR_parallel_shader_compile'), PR = [S.DECO, S.UNA].map(fs => { const pr = g.createProgram(); [[g.VERTEX_SHADER, S.VS], [g.FRAGMENT_SHADER, fs]].forEach(([k, s]) => { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); g.attachShader(pr, o); }); g.linkProgram(pr); return pr; }), arte = Promise.all([imagen(D.c), imagen(D.m)]);
      while (par && PR.some(p => !g.getProgramParameter(p, par.COMPLETION_STATUS_KHR))) await new Promise(r => setTimeout(r, 16)); if (PR.some(p => !g.getProgramParameter(p, g.LINK_STATUS))) return falla();
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.useProgram(PR[1]); (await arte).forEach((im, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); [[g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(a => g.texParameteri(g.TEXTURE_2D, ...a)); g.uniform1i(g.getUniformLocation(PR[1], 'CM'[i]), i); });
      const NOM = ['pan', 'cen', 'med', 'ang', 'modo', 'id', 'esc', 'luz', 'foco', 'pinta', 'al', 'giro', 't', 'osc', 'esm'], LOC = PR.map(p => Object.fromEntries(NOM.map(n => [n, g.getUniformLocation(p, n)]))); let act = -1; const usa = i => { if (act !== i) g.useProgram(PR[act = i]); }, dos = f => LOC.forEach((l, i) => { usa(i); f(l); });
      const o = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), tinta = () => { const css = getComputedStyle(document.documentElement); [['osc', '#2e0d1b'], ['esm', '#c2255c']].forEach(([n, d]) => { o.fillStyle = css.getPropertyValue('--' + n).trim() || d; o.fillRect(0, 0, 1, 1); const c = [...o.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255); dos(l => g.uniform3fv(l[n], c)); }); }; tinta();
      let k, W, A, R, PX, PY, baja = 1; const mide = () => { W = V.clientWidth; A = V.clientHeight; const m = movil.matches; R = m ? Math.min(A * .84, W * .5) : Math.min(A * .74, W * .295); PX = m ? W / 2 : W * .725; PY = m ? A * .54 + R * .5 : A * .46 + R * .5; k = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2, Math.sqrt(3e6 / (W * A))) * baja; lona.width = W * k; lona.height = A * k; g.viewport(0, 0, lona.width, lona.height); dos(l => g.uniform2f(l.pan, lona.width, lona.height)); }; mide(); alMedir(() => { mide(); va(); });
      new MutationObserver(() => { tinta(); va(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-paleta'] });
      let cual = 0, pin = 1; const pon = (modo, x, y, ang, esc, mx, my, al, luz = 1) => { usa(modo === 2 ? 1 : 0); const u = LOC[act]; if (modo === 2) { g.uniform1i(u.id, cual); g.uniform1f(u.pinta, pin); } else g.uniform1i(u.modo, modo); g.uniform1f(u.luz, luz); g.uniform2f(u.cen, x * k, (A - y) * k); g.uniform1f(u.ang, ang); g.uniform1f(u.esc, esc * k); g.uniform2f(u.med, mx, my); g.uniform1f(u.al, al); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); };
      const E = Array(9).fill(0), POS = []; let t = quieto ? 9 : 0, giro = 0, meta = 0, vira = 0, dedo = 0, lentos = 0; E[sel] = quieto ? 1 : 0;
      va = bucle(dt => {
        t += dt; if (dt > .031 && t > 2 && ++lentos === 12 && baja === 1) { baja = .62; mide(); } if (!parado && (tocado -= dt) < -2.6 && t > 3.4) { elige(sel + 1); tocado = 0; }
        giro += (meta + .34 * Math.sin(t * .7) - giro) * .07; if (!dedo) vira += (-(sel - 4) * .04 - vira) * .06; E.forEach((v, i) => E[i] += ((i === sel ? 1 : 0) - v) * (quieto ? 1 : .11));
        dos(l => { g.uniform1f(l.t, t); g.uniform1f(l.foco, sua(t / .7)); g.uniform1f(l.giro, giro); }); pon(0, PX, PY, 0, R, 1e4, 1e4, 1);
        const ab = v => v <= 0 ? 0 : 1 - Math.exp(-5.2 * v) * Math.cos(5.6 * v), ang = i => (i - 4) * .262 * ab((t - .15 - Math.abs(i - 4) * .035) / 1.05) + vira, en = (r, a) => [PX + Math.sin(a) * r, PY - Math.cos(a) * r], orden = [0, 8, 1, 7, 2, 6, 3, 5, 4].filter(i => i !== sel), LU = R * .585; orden.push(sel);
        orden.forEach(i => { const a = ang(i), [x, y] = en(R * (.27 + E[i] * .07), a); pon(3, x, y, a, R * .5, .06, .51, 1); });
        orden.forEach(i => { const a = ang(i), s = LU * (1 + .13 * E[i]), [x, y] = en(R - LU / 2 + E[i] * R * .1, a), luz = .5 + .5 * Math.max(E[i], 1 - sua((t - 1.8) / 1)) + .16 * (1 - E[i]); cual = i; pin = lim((t - .55 - i * .07) / .8); pon(1, x + s * (.035 + .03 * E[i]), y + s * (.05 + .05 * E[i]), a, s, .24, .62, 1); pon(2, x, y, a, s, .19, .51, 1, luz); POS[i] = [x, y, a, s]; });
        pon(1, PX + R * .01, PY + R * .014, 0, R * .13, .5, .62, .8); pon(4, PX, PY, 0, R * .09, .52, .52, 1);
      }, () => dedo || E.some((v, i) => Math.abs(v - (i === sel ? 1 : 0)) > .004));
      const toca = e => { const r = V.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top; for (const i of [sel, 4, 5, 3, 6, 2, 7, 1, 8, 0]) { const [x, y, a, s] = POS[i], dx = X - x, dy = Y - y, u = (dx * Math.cos(a) + dy * Math.sin(a)) / s, v = (-dx * Math.sin(a) + dy * Math.cos(a)) / s; if (Math.abs(u) < .19 && Math.abs(v) < .52) return i; } return -1; };
      V.addEventListener('pointermove', e => { const r = V.getBoundingClientRect(); meta = ((e.clientX - r.left) / r.width - .6) * 1.5; if (e.pointerType === 'mouse' && !dedo && t > 1.6) { const i = toca(e); if (i >= 0 && i !== sel) elige(i); else if (i >= 0) tocado = 4; } va(); });
      arrastra(V, { mueve: dx => { dedo = 1; tocado = 5; vira = lim(vira + dx * .0045, -.9, .9); meta = lim(meta + dx * .01, -1.2, 1.2); let m = 9; for (let i = 0; i < 9; i++) { const a = Math.abs((i - 4) * .262 + vira); if (a < m) { m = a; sel = i; } } L.forEach((a, n) => a.classList.toggle('on', n === sel)); va(); }, fin: () => { dedo = 0; } });
      V.addEventListener('click', e => { const i = toca(e); if (i >= 0) elige(i); }); lona.addEventListener('webglcontextlost', falla);
    },

    /* ---------- 4. vitrina: anillo de trabajos que gira ---------- */
    vitrina() {
      const V = $('.vit-v', P), A = $('.vit-a', P), C = $$('.vit-c', P), N = C.length, nom = $('.vit-n', P), paso = Math.PI * 2 / N; let g = quieto ? 0 : -2.6, meta = 0, r = 500, mano = false, vel = 0, espera = 0, fr = -1;
      const mide = () => { const w = C[0].offsetWidth; r = w * (movil.matches ? 1.13 : 1.1) / 2 / Math.tan(paso / 2); va && va(); }, frente = () => ((Math.round(-g / paso) % N) + N) % N; let va;
      va = bucle(dt => {
        if (!mano) { if (!parado && (espera += dt) > 3) { espera = 0; meta -= paso; } g += (meta - g) * (1 - Math.exp(-dt * 3.4)); }
        A.style.transform = `translateZ(${-r}px) rotateX(-3deg) rotateY(${g}rad)`;
        C.forEach((c, i) => { const a = Math.cos(i * paso + g); c.style.transform = `rotateY(${i * paso}rad) translateZ(${r}px)`; c.style.visibility = a > .05 ? '' : 'hidden'; c.style.filter = `brightness(${(.3 + .7 * Math.pow(Math.max(0, a), 2.2)).toFixed(3)})`; });
        const f = frente(); if (f !== fr) { fr = f; nom.textContent = C[f].dataset.alt; C.forEach((c, i) => c.tabIndex = i === f ? 0 : -1); }
      }, () => mano || Math.abs(meta - g) > .002); mide(); alMedir(mide);
      arrastra(V, { ini: () => { vel = 0; }, mueve: dx => { mano = true; g += dx / r * .85; vel = dx / r; va(); }, fin: l => { if (!l) return; mano = false; espera = -2; meta = Math.round((g + vel * 9) / paso) * paso; va(); } });
      V.addEventListener('click', e => { const c = e.target.closest('.vit-c'), i = C.indexOf(c); if (i < 0) return; const an = i * paso + g; if (Math.abs(Math.atan2(Math.sin(an), Math.cos(an))) < paso * .8) { meta = Math.round((g - Math.atan2(Math.sin(an), Math.cos(an))) / paso) * paso; espera = -2; va(); return; } e.stopPropagation(); // la que está delante se abre, aunque aún esté girando
        let d = i - frente(); if (d > N / 2) d -= N; if (d < -N / 2) d += N; meta = (Math.round(g / paso) - d) * paso; espera = -2; va(); }, true);
      V.addEventListener('keydown', e => { const d = { ArrowRight: -1, ArrowLeft: 1 }[e.key]; if (d) { e.preventDefault(); meta = (Math.round(meta / paso) + d) * paso; espera = -4; va(); setTimeout(() => C[((Math.round(-meta / paso) % N) + N) % N].focus({ preventScroll: true }), 450); } });
    },

    /* ---------- 5. esmalte líquido: cae, tapa y descubre ---------- */
    async esmalte() {
      const caja = $('.hero-m', P), lona = $('canvas', caja), foto = $('.hero-f', caja), B = $$('[data-e]', P), nom = $('.esm-c span', P); let act = 0, sig = -1; const N = B.length;
      const marca = i => { act = i; B.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); nom.textContent = B[i].getAttribute('aria-label'); };
      const suf = movil.matches ? '-m' : ''; await new Promise((ok, no) => { const s = document.createElement('script'); s.src = (document.documentElement.lang === 'es' ? '' : '../') + `assets/js/esmalte-fotos${suf}.js`; s.onload = ok; s.onerror = no; document.head.append(s); });
      const im = await Promise.all(window.LIQUIDO.map(imagen)), simple = () => { P.classList.remove('lista'); const pon = i => { marca(i); $$('source', caja).forEach(s => s.remove()); foto.src = window.LIQUIDO[i]; }; B.forEach((b, i) => b.onclick = () => pon(i)); let e = 0; bucle(dt => { if (!quieto && (e += dt) > 5) { e = 0; pon((act + 1) % N); } }); };
      const g = !quieto && lona.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!g || !(g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float'))) return simple();
      const VS = `#version 300 es
out vec2 uv; void main() { vec2 v = vec2(gl_VertexID & 1, gl_VertexID >> 1); uv = v; gl_Position = vec4(v * 2. - 1., 0., 1.); }`, CAB = `#version 300 es
precision highp float; in vec2 uv; out vec4 sale; uniform float asp, t;
float az(float n) { return fract(sin(n * 127.1) * 43758.5453); } float rui(float x) { float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(az(i), az(i + 1.), f); }
`;
      // rastro del dedo: esmalte que se escurre hacia abajo
      const RAS = CAB + `uniform sampler2D A; uniform vec2 px; uniform vec4 seg; uniform float on, rad, limpia, dt;
void main() { float c = texture(A, uv).r, u = texture(A, uv + vec2(0., (.004 + .075 * c) * dt * 1.6)).r; float m = (texture(A, uv + vec2(px.x, 0.)).r + texture(A, uv - vec2(px.x, 0.)).r + texture(A, uv + vec2(0., px.y)).r + texture(A, uv - vec2(0., px.y)).r) * .25; float n = mix(u, m, .16) - .055 * dt;
  vec2 p = vec2(uv.x * asp, 1. - uv.y), a = seg.xy, b = seg.zw - a; float d = length(p - a - b * clamp(dot(p - a, b) / max(dot(b, b), 1e-7), 0., 1.)) / rad; n = max(n, sqrt(max(1. - d * d, 0.)) * .62 * on); if (p.y < limpia) n = min(n, max(0., .4 - (limpia - p.y) * 3.)); sale = vec4(max(n, 0.), 0., 0., 1.); }`;
      // altura del esmalte: cortina que cae + labio que cuelga arriba + rastro
      const ALT = CAB + `uniform sampler2D A; uniform float F0, T0, sem;
float dedos(float x, float s) { return .5 * rui(x * 2.3 + s) + .33 * rui(x * 5.3 + s * 1.7) + .17 * rui(x * 11.7 + s * 2.3); }
float gotas(float x, float s, float an, float fu, float vi) { float w = .19, i = floor(x / w), r = 0.; for (float k = -1.; k <= 1.; k++) { float j = i + k, h = az(j + s), c = (j + .5 + (az(j + s + 3.) - .5) * .5) * w; float e = (x - c) / (an * (.7 + .6 * h)); r += exp(-e * e) * h * h * fu * (1. + vi * sin(t * .45 + h * 40.)); } return r; }
float fr(float x) { return F0 + .15 * dedos(x, sem) + gotas(x, sem, .034, .34, 0.) * smoothstep(-.3, .5, F0); }
float co(float x) { return T0 - .2 * dedos(x, sem + 9.) - gotas(x, sem + 5., .034, .36, 0.); }
float la(float x) { return .012 + .05 * dedos(x, 3. + t * .02) + gotas(x, 7., .024, .11, .4); }
float capa(float d, float g) { float r = clamp(d / g, 0., 1.); return sqrt(r * (2. - r)); }
void main() { float x = uv.x * asp, y = 1. - uv.y, e = .003; float f = fr(x), df = (fr(x + e) - fr(x - e)) / (2. * e), d = (f - y) / sqrt(1. + min(df * df, 160.)); float c = co(x), dc = (co(x + e) - co(x - e)) / (2. * e), k = (y - c) / sqrt(1. + min(dc * dc, 160.));
  float h = capa(d, .055) * (.5 + .5 * exp(-pow((d - .05) / .05, 2.))) * capa(k, .11); // borde grueso por tensión superficial
  if (k < 0. && d > 0.) h = max(h, .2 * exp(k * 9.) * smoothstep(.35, .8, rui(x * 34. + sem)));
  float l = la(x), dl = (la(x + e) - la(x - e)) / (2. * e), q = (l - y) / sqrt(1. + min(dl * dl, 160.)), hl = capa(q, .034) * (.5 + .3 * exp(-pow((q - .03) / .03, 2.))); float r = texture(A, uv).r, m = max(hl, r); float s = clamp(.5 + .5 * (h - m) / .07, 0., 1.); sale = vec4(mix(m, h, s) + .07 * s * (1. - s), smoothstep(.0, .07, h), 0., 1.); }`;
      const PIN = CAB + `uniform sampler2D H, A; uniform vec2 px, enc; uniform vec3 col, ant; uniform float ab;
float caja(vec2 e, vec2 c, vec2 m, float k) { vec2 d = abs(e - c) - m; return smoothstep(k, -k, d.x) * smoothstep(k, -k, d.y); }
float al(vec2 u) { return (texture(H, u).r * 2. + texture(H, u + px * vec2(.8, .8)).r + texture(H, u - px * vec2(.8, .8)).r) * .25; }
float on(vec2 p) { return .016 * sin(p.x * 5. + p.y * 1.6 + t * .5 + 1.4 * sin(p.y * 2.6 + t * .3)) + .005 * sin(p.x * 13. - p.y * 5. - t * .7); }
vec3 foto(vec2 u) { u = (u - .5) * enc + .5; return pow(texture(A, vec2(u.x, 1. - u.y)).rgb, vec3(2.2)); }
void main() { vec2 q = px * 1.4, pa = vec2(asp, 1.), p = uv * pa; vec4 T = texture(H, uv); float h = al(uv), hs = smoothstep(.1, .5, h); vec2 gr = vec2(al(uv + vec2(q.x, 0.)) - al(uv - vec2(q.x, 0.)), al(uv + vec2(0., q.y)) - al(uv - vec2(0., q.y))) / (2. * q * pa); gr += hs * vec2(on(p + vec2(.01, 0.)) - on(p - vec2(.01, 0.)), on(p + vec2(0., .01)) - on(p - vec2(0., .01))) / .02 * 26.;
  vec3 n = normalize(vec3(-gr * .052, 1.)), r = reflect(vec3(0., 0., -1.), n); vec2 e = r.xy / (1. + max(r.z, -.9)); vec3 b = mix(ant, col, T.g);
  float som = smoothstep(.02, .4, texture(H, uv + vec2(-.012 / asp, .02)).r) * .5; vec3 f = foto(uv + n.xy * .03 * min(h * 3., 1.)) * (1. - som * (1. - min(h * 6., 1.)));
  float F = .045 + .955 * pow(1. - n.z, 5.), dif = .42 + .58 * max(dot(n, normalize(vec3(-.4, .6, .75))), 0.); vec3 la = (b * dif * 1.1 + b * b * .3) * (.74 + .42 * smoothstep(-.09, .11, n.y * .7 - n.x)); la += .16 * hs * smoothstep(.05, .13, n.y * .5 - n.x) * smoothstep(.24, .13, n.y * .5 - n.x); la += (vec3(1., .97, .95) * (caja(e, vec2(-.2, .3), vec2(.07, .2), .05) * 15. + caja(e, vec2(.34, .06), vec2(.03, .34), .05) * 5.) + vec3(.7, .55, .58) * smoothstep(-.4, .7, e.y) * .5) * F; la += vec3(1.) * pow(max(dot(n, normalize(vec3(-.35, .5, .9))), 0.), 160.) * .35;
  vec3 tinte = f * exp(-h * 9. * (1.05 - b)); float a = 1. - exp(-h * h * 70.); vec3 c = mix(mix(f, tinte, smoothstep(0., .05, h)), la, a); c = pow(clamp(c, 0., 1.), vec3(1. / 2.2)); sale = vec4(c, 1.); }`;
      const prog = fs => { const pr = g.createProgram(); [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, fs]].forEach(([k, s]) => { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.warn('esmalte', g.getShaderInfoLog(o)); g.attachShader(pr, o); }); g.linkProgram(pr); const u = {}; if (g.getProgramParameter(pr, g.LINK_STATUS)) for (let i = 0; i < g.getProgramParameter(pr, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(pr, i).name; u[n] = g.getUniformLocation(pr, n); } return { pr, u, ok: g.getProgramParameter(pr, g.LINK_STATUS) }; }, [pr, pa, pc] = [RAS, ALT, PIN].map(prog); if (![pr, pa, pc].every(p => p.ok)) return simple();
      const tex = () => { const x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(a => g.texParameteri(g.TEXTURE_2D, ...a)); return x; }, FO = im.map(i => { const x = tex(); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, i); return x; });
      const M = [0, 1, 2].map(() => ({ x: tex(), f: g.createFramebuffer() })), lin = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2), CO = B.map(b => lin(b.style.getPropertyValue('--c').trim())); let W, A, w, h, baja = 1;
      const mide = () => { W = caja.clientWidth; A = caja.clientHeight; const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (W * A))) * baja; lona.width = W * k; lona.height = A * k; h = Math.min(440, Math.round(A * .62)); w = Math.round(h * W / A); M.forEach(m => { g.bindTexture(g.TEXTURE_2D, m.x); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, w, h, 0, g.RGBA, g.HALF_FLOAT, null); g.bindFramebuffer(g.FRAMEBUFFER, m.f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, m.x, 0); }); }; mide(); if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) return simple(); let an = W; alMedir(() => { if (caja.clientWidth !== an || Math.abs(caja.clientHeight - A) > 90) { an = caja.clientWidth; mide(); } });
      const dib = (p, d, L) => { g.bindFramebuffer(g.FRAMEBUFFER, d); g.viewport(0, 0, d ? w : lona.width, d ? h : lona.height); g.useProgram(p.pr); g.uniform1f(p.u.asp, W / A); if (p.u.t) g.uniform1f(p.u.t, t); L.forEach(([n, x], i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); g.uniform1i(p.u[n], i); }); };
      const raton = { on: 0, x: 0, y: 0, a: 0, b: 0 }, mueve = e => { const r = caja.getBoundingClientRect(), x = (e.clientX - r.left) / r.height, y = (e.clientY - r.top) / r.height; if (y < 0 || y > 1 || x < 0) return raton.on = 0; if (!raton.on) { raton.x = x; raton.y = y; } raton.a = x; raton.b = y; raton.on = 1; }; P.addEventListener('pointermove', mueve); P.addEventListener('pointerdown', mueve); P.addEventListener('pointerleave', () => raton.on = 0); addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') raton.on = 0; });
      let t = 0, esp = 2.4, e = -1, sem = 1, de = 0, labio = CO[0], cam = false, lentos = 0; B.forEach((b, i) => b.onclick = () => { if (i === act && e < 0) return; if (e < 0) { sig = i; esp = 0; cae(); } else if (!cam) sig = i; }); const cae = () => { if (sig < 0) sig = (act + 1) % N; e = 0; cam = false; sem = 1 + Math.random() * 60; de = act; va && va(); };
      let va; va = bucle(dt => {
        t += dt; if (dt > .031 && t > 2 && ++lentos === 14 && baja === 1) { baja = .6; mide(); }
        if (e < 0 && !parado && (esp -= dt) < 0) cae(); let F = -1, T = -1; if (e >= 0) { e += dt / 4.3; F = -.42 + 1.75 * Math.pow(lim(e / .5), 1.55); T = -.06 + 1.75 * Math.pow(lim((e - .5) / .5), 1.5); if (!cam && e >= .5) { cam = true; labio = CO[sig]; marca(sig); } if (e >= 1) { e = -1; sig = -1; esp = 4.4; F = T = -1; } }
        const [a, b, H] = M; dib(pr, b.f, [['A', a.x]]); g.uniform2f(pr.u.px, 1 / w, 1 / h); g.uniform4f(pr.u.seg, raton.x, raton.y, raton.a, raton.b); g.uniform1f(pr.u.on, raton.on); g.uniform1f(pr.u.rad, movil.matches ? .055 : .045); g.uniform1f(pr.u.limpia, e >= 0 ? F : -1); g.uniform1f(pr.u.dt, dt || .016); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); raton.x = raton.a; raton.y = raton.b; M[0] = b; M[1] = a;
        dib(pa, H.f, [['A', b.x]]); g.uniform1f(pa.u.F0, F); g.uniform1f(pa.u.T0, T); g.uniform1f(pa.u.sem, sem); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
        const f = im[act], ra = (W / A) / (f.width / f.height); dib(pc, null, [['H', H.x], ['A', FO[act]]]); g.uniform2f(pc.u.px, 1 / w, 1 / h); g.uniform2f(pc.u.enc, Math.min(1, ra), Math.min(1, 1 / ra)); g.uniform3fv(pc.u.col, CO[e >= 0 ? cam ? act : sig : act]); g.uniform3fv(pc.u.ant, labio); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); P.classList.add('lista');
      }, () => e >= 0 || raton.on); lona.addEventListener('webglcontextlost', simple);
    }
  };

  /* ---------- 6. formas: la ventana cambia de silueta ---------- */
  // medio ancho de la uña (0-.5) a cada altura (0 punta, 1 cutícula)
  const PUNTA = [y => .5 * Math.sin(Math.PI / 2 * lim(y / .56)) ** .66, y => .5 * Math.sqrt(1 - (1 - lim(y / .27)) ** 2), y => y < .035 ? .44 + .06 * Math.sqrt(1 - (1 - y / .035) ** 2) : .5, y => y < .025 ? .24 + .035 * Math.sqrt(1 - (1 - y / .025) ** 2) : .275 + .225 * sua((y - .025) / .75)];
  const silueta = n => { const D = [], N = 34; for (let i = 0; i <= N; i++) { const y = (1 - Math.cos(Math.PI * i / N)) / 2, c = y > .8 ? (1 - ((y - .8) / .2) ** 2.3) ** .5 : 1; D.push([PUNTA[n](y) * c, y]); } return 'polygon(' + [...D.map(([w, y]) => [.5 + w, y]), ...D.reverse().map(([w, y]) => [.5 - w, y])].map(p => p.map(v => (v * 100).toFixed(2) + '%').join(' ')).join(',') + ')'; };
  QUE.formas = () => {
    const U = $$('.fo-u', P), B = $$('[data-fo]', P), nom = $('.fo-n', P); let act = 0, espera = 0, tocado = false; B.forEach((b, i) => $('i', b).style.clipPath = silueta(i));
    const elige = i => { act = i; const s = silueta(i); B.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); nom.textContent = B[i].dataset.que; U.forEach((u, j) => { u.style.clipPath = s; u.style.transitionDelay = j * .11 + 's'; $$('img', u).forEach((m, n) => { m.style.transitionDelay = j * .11 + .12 + 's'; m.classList.toggle('on', n === i); }); }); };
    elige(0); setTimeout(() => $$('img', P).forEach(i => i.loading = 'eager'), 900); B.forEach((b, i) => b.onclick = () => { tocado = true; elige(i); });
    bucle(dt => { if (!tocado && !quieto && (espera += dt) > 3.6) { espera = 0; elige((act + 1) % 4); } });
  };

  /* ---------- 7. mural: veinte piezas que juntas forman una foto ---------- */
  QUE.mural = () => {
    const V = $('.ml-v', P), T = $$('.ml-t', V), G = V.dataset.mural.split(','), chicas = T.map(t => $('.ml-1 img', t).getAttribute('src')); let paso = 0, espera = 0, vuelve = 0, gira = 0;
    const cols = () => getComputedStyle(V).gridTemplateColumns.split(' ').length;
    const voltea = async (o = [0, 1]) => {
      if (gira) return; gira = 1; paso++; const grande = paso % 2, src = `assets/img/${G[(paso - 1) / 2 % G.length | 0]}.webp`; if (grande) await imagen((document.documentElement.lang === 'es' ? '' : '../') + src).catch(() => {});
      const C = cols(), des = paso / 2 * 7 | 0; let max = 0;
      T.forEach((t, i) => { const c = i % C, f = i / C | 0, cara = $(paso % 2 ? '.ml-2' : '.ml-1', t), d = Math.hypot(c - o[0], f - o[1]) * .1; max = Math.max(max, d); t.style.setProperty('--c', c); t.style.setProperty('--f', f); cara.className = cara.className.split(' ')[0] + (grande ? ' gran' : ''); cara.innerHTML = `<img alt="" src="${grande ? (document.documentElement.lang === 'es' ? '' : '../') + src : chicas[(i + des) % chicas.length]}">`; const g = t.firstElementChild; g.style.transitionDelay = d + 's'; g.style.transform = `rotateY(${paso * 180}deg)`; });
      await new Promise(r => setTimeout(r, quieto ? 60 : max * 1000 + 900)); gira = 0; espera = 0;
    };
    V.addEventListener('click', e => { const i = T.indexOf(e.target.closest('.ml-t')), C = cols(); if (i >= 0) voltea([i % C, i / C | 0]); });
    bucle(dt => { if (!quieto && !gira && (espera += dt) > (paso % 2 ? 3.6 : 2.4)) voltea([[0, 3], [4, 0], [2, 1], [0, 0]][vuelve++ % 4]); });
  };

  /* ---------- 8. revista: hojas que se doblan ---------- */
  QUE.revista = () => {
    const L = $('.re-l', P), N = 9, I = $$('.ab-i', P), H = $$('.hoja', L).map((el, n) => {
      const [a, b] = $$('template', el).map(t => t.content.firstElementChild), S = []; let pa = el;
      for (let i = 0; i < N; i++) { const s = document.createElement('div'); s.className = 'tr'; s.style.setProperty('--i', i); [a, b].forEach((c, k) => { const f = document.createElement('div'); f.className = 'cara ' + (k ? 'dor' : 'fre'); f.append(c.cloneNode(true)); f.append(document.createElement('i')); s.append(f); }); pa.append(s); pa = s; S.push({ s, f: s.children[0].lastChild, d: s.children[1].lastChild }); }
      return { el, S, p: 0, q: 0, n };
    }); $$('img', L).forEach(i => { i.loading = 'eager'; i.draggable = false; });
    const pon = h => { const p = h.p, s = Math.sin(Math.PI * p), dob = -Math.sin(2 * Math.PI * p) * 5.4 - s * 1.5, base = -180 * p - dob * (N - 1) / 2; let ang = base; h.S.forEach(({ s: t, f, d }, i) => { t.style.transform = i ? `rotateY(${dob.toFixed(3)}deg)` : `rotateY(${base.toFixed(3)}deg)`; const r = ang * Math.PI / 180, luz = Math.abs(Math.sin(r)) * s; f.style.opacity = (luz * .5).toFixed(3); d.style.opacity = (luz * .34).toFixed(3); ang += dob; }); h.el.style.transform = `translateZ(${(p > .5 ? h.n : H.length - h.n) * .7 + s * 3}px)`; };
    let hoja = 0, espera = 0, tocado = false, mano = null; const ve2 = n => { hoja = lim(n, 0, H.length); H.forEach(h => h.q = h.n < hoja ? 1 : 0); I.forEach((a, i) => a.classList.toggle('on', i === hoja)); va(); };
    const va = bucle(dt => {
      if (!tocado && !quieto && !parado && (espera += dt) > (hoja ? 4 : 1.3)) { espera = 0; ve2(hoja >= H.length ? 0 : hoja + 1); }
      let ab = 0; H.forEach(h => { if (mano && mano.h === h) h.v = 0; else if (quieto) h.p = h.q; else { h.v = lim((h.v || 0) + ((h.q - h.p) * 26 - (h.v || 0) * 9) * dt, -2.6, 2.6); h.p = lim(h.p + h.v * dt); if (Math.abs(h.q - h.p) < .0008 && Math.abs(h.v) < .01) h.p = h.q; } if (h.u !== h.p) pon(h); h.u = h.p; });
      ab = H[0].p; L.style.setProperty('--ab', ab.toFixed(4));
    }, () => mano || H.some(h => h.p !== h.q));
    $$('[data-hoja]', P).forEach(b => b.onclick = () => { tocado = true; ve2(hoja + +b.dataset.hoja); });
    let ul = 0; arrastra($('.re-v', P), { mueve: dx => { tocado = true; if (!mano) { const h = dx < 0 ? H[hoja] : H[hoja - 1]; if (!h) return; mano = { h }; va(); } mano.h.p = lim(mano.h.p - dx / (L.offsetWidth * .9)); ul = dx; }, fin: l => { if (mano) { const h = mano.h, si = Math.abs(ul) > 3 ? ul < 0 : h.p > .5; mano = null; ve2(si ? h.n + 1 : h.n); } } });
    $('.re-v', P).addEventListener('click', e => { const b = L.getBoundingClientRect(); tocado = true; ve2(hoja + (e.clientX > b.left + b.width / 2 || !hoja ? 1 : -1)); });
    ve2(quieto ? 1 : 0);
  };

  /* ---------- 9. titular: un trabajo dentro de cada letra ---------- */
  QUE.titular = () => {
    const w = $('.ti-p', P), G = [...({ uk: 'Нігті', ru: 'Ногти' }[document.documentElement.lang] || w.dataset.palabra)], L = $$('.ti-l', w), r = document.documentElement.lang === 'es' ? '' : '../'; while (L.length < G.length) { const c = L[L.length % 4].cloneNode(true); c.dataset.fotos = c.dataset.fotos.split(',').reverse().join(','); w.append(c); L.push(c); }
    w.style.setProperty('--n', G.length); const E = L.map((el, i) => { const f = el.dataset.fotos.split(','), k = $$('i', el); k.forEach((c, n) => { c.textContent = G[i]; c.style.backgroundImage = `url("${r}assets/img/${f[n]}.webp")`; }); return { el, f, k, n: 0 }; });
    // la palabra ocupa siempre todo el ancho
    const mide = () => { w.style.setProperty('--z', 1); const a = E.reduce((s, x) => s + x.el.getBoundingClientRect().width, 0); if (a) w.style.setProperty('--z', (w.clientWidth / a).toFixed(4)); }; mide(); document.fonts && document.fonts.ready.then(mide); document.fonts && document.fonts.load('900 100px Elsie', G.join('')).then(mide); alMedir(mide);
    const cambia = async x => { const s = (x.n + 1) % x.f.length, a = x.k[0].classList.contains('on') ? 0 : 1, b = x.k[1 - a], u = `${r}assets/img/${x.f[s]}.webp`; await imagen(u).catch(() => {}); x.n = s; b.style.backgroundImage = `url("${u}")`; b.classList.add('on'); x.k[a].classList.remove('on'); };
    let t = 0, i = 0, px = 0, py = 0, qx = 0, qy = 0; P.addEventListener('pointermove', e => { qx = e.clientX / innerWidth - .5; qy = e.clientY / innerHeight - .5; });
    E.forEach(x => x.el.addEventListener('pointerenter', () => cambia(x)));
    bucle((dt, s) => { if (quieto) return; px += (qx - px) * .05; py += (qy - py) * .05; E.forEach((x, n) => { x.el.style.setProperty('--x', (50 + Math.sin(s * .32 + n * 1.7) * 13 - px * 24).toFixed(2) + '%'); x.el.style.setProperty('--y', (50 + Math.cos(s * .27 + n) * 12 - py * 24).toFixed(2) + '%'); }); if ((t += dt) > 1.7) { t = 0; cambia(E[i++ * 2 % E.length + (E.length % 2 ? 0 : (i / (E.length / 2) | 0) % 2)] || E[0]); } });
  };

  /* ---------- 10. purpurina: motas que forman sus fotos ---------- */
  QUE.purpurina = async () => {
    const V = $('.pu-v', P), lona = $('canvas', V), F = $$('img', V), pie = $('.por-pie', P), g = window.MOTAS && !quieto && lona.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }); let act = 0; const marca = i => { act = i; F.forEach((f, n) => f.classList.toggle('on', n === i)); pie.textContent = F[i].dataset.alt; }; setTimeout(() => F.forEach(f => f.loading = 'eager'), 1200);
    const simple = () => { P.classList.add('simple'); marca(act); let e = 0; bucle(dt => { if (!quieto && (e += dt) > 4) { e = 0; marca((act + 1) % F.length); } }); }; if (!g) return simple();
    const N = movil.matches ? 190 : 270, VS = `#version 300 es
precision highp float;uniform sampler2D A,B;uniform vec4 caja;uniform vec2 res;uniform float n,f,cam,t,dpr;uniform vec3 raton;out vec4 c;out float br;
vec2 h2(float p){vec3 q=fract(vec3(p)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
void main(){float i=float(gl_VertexID);vec2 g=vec2(mod(i,n),floor(i/n)),r=h2(i+1.),r2=h2(i+7919.);vec2 u=(g+.5+(r-.5)*.8)/n;
float e=clamp(f*1.55-r2.x*.35-length(u-vec2(.5))*.28,0.,1.);e=e*e*(3.-2.*e);
vec2 casa=caja.xy+u*caja.zw;float a=r.x*6.2832+t*(.10+.22*r2.y),R=(.10+.62*sqrt(r.y))*max(res.x,res.y)*.62;
vec2 lej=res*vec2(.56,.5)+vec2(cos(a)*R*1.15,sin(a)*R*.72)+vec2(sin(t*.7+r2.x*40.),cos(t*.6+r2.y*40.))*14.*dpr;
vec2 p=mix(lej,casa,e);float s=sin(e*3.1416);p+=vec2(-(casa.y-res.y*.5),casa.x-res.x*.56)*s*(.35+.3*r2.y);
vec2 d=p-raton.xy;float m=raton.z*exp(-dot(d,d)/(9500.*dpr*dpr));p+=normalize(d+.001)*m*92.*dpr*(.5+r.x);
gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0.,1.);
float gr=caja.z/n;gl_PointSize=mix((r2.y>.93?3.6:1.5)*dpr*(.8+r.y),gr*1.5,e*(1.-m));
vec3 k=mix(texture(A,u).rgb,texture(B,u).rgb,cam);float z=pow(.5+.5*sin(t*(1.6+4.*r.y)+r.x*90.),22.);
vec3 oro=mix(vec3(.96,.68,.42),vec3(1.,.86,.82),r2.x);vec3 su=mix(k*1.25+.06,oro,.38+.3*r.x)*(.55+.45*r2.y)+z*.9;
c=vec4(mix(su,k+z*.16,e),mix(.9,1.,e));br=e;}`, FS = `#version 300 es
precision mediump float;in vec4 c;in float br;out vec4 o;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,mix(.18,.42,br),length(d))*c.a;o=vec4(c.rgb*a,a);}`;
    const pr = g.createProgram(); [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]].forEach(([k, s]) => { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); g.attachShader(pr, o); }); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) { console.warn(g.getProgramInfoLog(pr), g.getAttachedShaders(pr).map(s => g.getShaderInfoLog(s)).join()); return simple(); }
    const TX = (await Promise.all(window.MOTAS.map(imagen))).map(im => { const x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(a => g.texParameteri(g.TEXTURE_2D, ...a)); return x; });
    g.useProgram(pr); const u = Object.fromEntries(['A', 'B', 'caja', 'res', 'n', 'f', 'cam', 't', 'dpr', 'raton'].map(n => [n, g.getUniformLocation(pr, n)])); g.uniform1i(u.A, 0); g.uniform1i(u.B, 1); g.uniform1f(u.n, N); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    const D = Math.min(1.5, devicePixelRatio || 1), mide = () => { const w = lona.clientWidth, h = lona.clientHeight, a = lona.getBoundingClientRect(), b = F[0].getBoundingClientRect(); lona.width = w * D; lona.height = h * D; g.viewport(0, 0, w * D, h * D); g.uniform2f(u.res, w * D, h * D); g.uniform4f(u.caja, (b.left - a.left) * D, (b.top - a.top) * D, b.width * D, b.height * D); g.uniform1f(u.dpr, D); }; mide(); new ResizeObserver(() => { if (P.hidden) return; mide(); va && va(); }).observe(V);
    const raton = { x: -999, y: -999, f: 0, q: 0 }; V.addEventListener('pointermove', e => { const b = lona.getBoundingClientRect(); raton.x = (e.clientX - b.left) * D; raton.y = (e.clientY - b.top) * D; raton.q = 1; clearTimeout(raton.id); raton.id = setTimeout(() => raton.q = 0, 420); }); V.addEventListener('pointerleave', () => raton.q = 0);
    // tiempos de cada foto: se junta, se queda nítida y se deshace ya con los colores de la siguiente
    const JU = 3.2, QU = 3.9, DE = 1.9; let r = 0, T = 0, sig = 1, va; P.classList.add('lista'); marca(0); F.forEach(f => f.classList.remove('on'));
    va = bucle((dt, s) => { r += dt; T += dt; let f, cam = 0; if (r < JU) f = sua(r / JU); else if (r < JU + QU) f = 1; else { const q = (r - JU - QU) / DE; f = 1 - sua(q); cam = sua(q * 1.2); if (q >= 1) { act = sig; sig = (act + 1) % F.length; r = 0; f = 0; cam = 0; pie.textContent = F[act].dataset.alt; } }
      raton.f += (raton.q - raton.f) * .12; const nit = r > JU - .35 && r < JU + QU - .5 && raton.f < .12; F.forEach((x, n) => x.classList.toggle('on', nit && n === act)); V.classList.toggle('nitida', nit); pie.classList.toggle('va', r > JU * .7 && r < JU + QU);
      g.clear(g.COLOR_BUFFER_BIT); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, TX[act]); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, TX[sig]); g.uniform1f(u.f, f); g.uniform1f(u.cam, cam); g.uniform1f(u.t, T); g.uniform3f(u.raton, raton.x, raton.y, raton.f); g.drawArrays(g.POINTS, 0, N * N); });
    lona.addEventListener('webglcontextlost', simple);
  };

  const q = P.dataset.por; Promise.resolve().then(() => QUE[q]()).catch(e => console.warn('portada', q, e));
  };
  $$('[data-por]:not([hidden])').forEach(pon);
})();
