/* Intro: su muestrario de uñas se abre en abanico, se esmalta y por la uña central se entra en la web.
   Cada uña es una superficie curva calculada píxel a píxel que refleja los focos de un estudio (WebGL2, sin imágenes). */
(() => {
  const H = document.documentElement, D = window.INTRO; let hecho = false, I;
  const cierra = () => { if (hecho) return; hecho = true; H.classList.remove('con-intro'); if (I) I.remove(); };
  const VS = `#version 300 es
uniform vec2 pan, cen, med; uniform highp float ang, esc; out vec2 q;
void main() { vec2 v = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; q = v * med; float c = cos(ang), s = sin(ang); vec2 p = cen + (q.x * vec2(c, -s) + q.y * vec2(s, c)) * esc; gl_Position = vec4(p / pan * 2. - 1., 0., 1.); }`;
  const BASE = `#version 300 es
precision highp float; precision highp int; in vec2 q; out vec4 sale;
uniform vec2 pan, cen; uniform int modo, id; uniform highp float ang, esc; uniform float luz, foco, pinta, al, giro, t; uniform vec3 osc, esm;
const float W = .172;
float sua(float a, float b, float v) { return smoothstep(a, b, v); }
float az(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 az2(vec2 p) { float n = az(p); return vec2(n, az(p + n + 7.1)); }
float rui(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return rui(p) * .5 + rui(p * 2.03 + 3.1) * .28 + rui(p * 4.1 + 9.7) * .15 + rui(p * 8.3 + 1.3) * .07; }
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
// ---- estudio: focos rectangulares sobre fondo oscuro. r = dirección reflejada, k = aspereza
float caja(vec2 e, vec2 c, vec2 m, float k) { vec2 d = abs(e - c) - m; return sua(k, -k, d.x) * sua(k, -k, d.y); }
vec3 estudio(vec3 r, float k) {
  r.xz = rot(giro) * r.xz; vec2 e = r.xy / (1.02 + max(r.z, -.98)); k += .012;
  vec3 c = mix(vec3(.05, .016, .026), vec3(.26, .15, .17), sua(-.7, .9, e.y)) * .7;
  float a = caja(e, vec2(-.27, .1), vec2(.062, .25), k); a *= mix(.4, 1., sua(-.17, .22, e.y));
  c += vec3(1., .965, .94) * a * 19. * foco;
  c += vec3(1., .9, .88) * caja(e, vec2(.47, .02), vec2(.03, .46), k * 1.4) * 4.2 * foco;
  c += vec3(1., .93, .9) * caja(e, vec2(.08, .72), vec2(.5, .09), k * 2.) * 3. * foco;
  c += vec3(.9, .35, .45) * caja(e, vec2(-.05, -.75), vec2(.6, .12), k * 3.) * .8 * foco;
  return c * luz;
}
// ---- forma de almendra. v: 0 base, 1 punta
float ancho(float v) { float p = clamp((v - .36) / .64, 0., 1.), b = clamp((.13 - v) / .13, 0., 1.); return W * (.93 + .07 * sua(0., .36, v)) * pow(max(1. - pow(p, 2.5), 0.), .54) * pow(max(1. - pow(b, 2.6), 0.), .36); }
float borde(vec2 p) { float v = p.y + .5; if (v <= 0. || v >= 1.) return -.02; float w = ancho(v), h = .002, dw = (ancho(v + h) - ancho(v - h)) / (2. * h); return (w - abs(p.x)) / sqrt(1. + dw * dw); }
vec3 aces(vec3 c) { c *= .8; return clamp(c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14), 0., 1.); }
vec3 mundo(vec3 n) { float c = cos(ang), s = sin(ang); return vec3(n.x * c + n.y * s, -n.x * s + n.y * c, n.z); }
vec4 cierre(vec3 c, float a) { c = pow(aces(c), vec3(1. / 2.2)); c += (az(gl_FragCoord.xy + fract(t) * 37.) - .5) * .012; return vec4(clamp(c, 0., 1.) * a, a); }
`;
  const DECO = BASE + `void main() {
  if (modo == 0) { vec2 p = (gl_FragCoord.xy - cen) / esc; vec3 o = pow(osc, vec3(2.2)); float d = length((p - vec2(0., .5)) * vec2(.82, 1.)); vec3 c = o * (mix(1., .3, foco * .6) + 1.5 * foco * exp(-d * d * 1.7)) + pow(esm, vec3(2.2)) * .085 * foco * exp(-d * d * 2.6); c = pow(c, vec3(1. / 2.2)); c += (az(gl_FragCoord.xy) - .5) * .012; sale = vec4(c * al, al); return; }
  if (modo == 1) { float d = 1. - length(q / vec2(.2, .54)); sale = vec4(vec3(.02, 0., .008), 1.) * .72 * sua(-.12, .42, d) * al * luz; return; }
  if (modo == 6) { sale = vec4(al); return; }
  if (modo == 5) { float d = borde(q), a = .75 / esc; sale = vec4(sua(-a, a, d) * al); return; }
  if (modo == 3) { // varilla de acrílico transparente
    float y = q.y / .5, w = mix(.03, .05, sua(-1., 1., y)), b = min(w - abs(q.x), min(q.y + .5, .5 - q.y)), a = 1. / esc; if (b < -a) discard;
    float s = q.x / w, bis = sua(.017, .002, b); vec3 n = normalize(vec3(s * .12 + sign(s) * bis * .5, .04 + y * .05, 1.)), N = mundo(n), r = reflect(vec3(0, 0, -1), N); float F = .05 + .95 * pow(1. - n.z, 4.); vec3 e = estudio(r, .03), dentro = estudio(normalize(vec3(-r.x * 1.3, r.y - .2, r.z)), .12);
    vec3 c = e * (F + .03) + dentro * .035 * vec3(1., .86, .88) + vec3(.55, .4, .43) * .05 * luz + bis * vec3(.9, .7, .74) * .13 * luz; float ta = .2 + .34 * bis + min(.4, dot(e, vec3(.33)) * F); sale = cierre(c / max(ta, .2), ta * sua(-a, a, b) * al); return; }
  if (modo == 4) { // remache dorado
    float r = length(q), a = 1. / esc; if (r > .5 + a) discard; float x = r / .5; vec2 u = r > .001 ? q / r : vec2(0.); float in_ = sua(.93, .82, x) - sua(.74, .64, x) * .9 , sl = .55 * sua(.86, 1., x) - .7 * (sua(.62, .68, x) - sua(.7, .76, x)) + x * .22; vec3 n = normalize(vec3(u * sl, 1.)); n.xy += (rui(vec2(r * 60., 3.)) - .5) * .05 * u; float ran = sua(.055, .04, abs(dot(q, vec2(.8, .6)))) * step(x, .56); n.xy += ran * vec2(.35, .28) * sign(dot(q, vec2(.8, .6)));
    vec3 c = estudio(reflect(vec3(0, 0, -1), normalize(n)), .06) * vec3(1., .71, .33) * .62 + vec3(.32, .19, .06) * luz * (1. - .75 * ran); sale = cierre(c, sua(.5 + a, .5 - a, r) * al); return; }
}`;
  const UNA = BASE + `uniform sampler2D C, M;
float mapa(vec2 p, float n) { return texture(M, vec2((clamp(p.x / .4 + .5, .004, .996) + n) / 5., .5 - p.y)).r; }
float frente(vec2 p) { float x = p.x / W; return pinta * 1.34 - .14 - (p.y + .5) - .11 * x * x; }
float sonrisa(vec2 p) { return p.y - (.2 - 5.4 * p.x * p.x); }
// ---- altura de la superficie (unidades de largo de uña)
float alto(vec2 p) {
  float v = clamp(p.y + .5, .004, .996), w = max(ancho(v), .004), s = clamp(p.x / w, -1., 1.), z = .56 * w * sqrt(max(1. - .93 * s * s, 0.)) - .2 * pow(p.y + .08, 2.);
  float f = frente(p), viva = sua(0., .06, pinta) * (1. - sua(.93, 1., pinta)); z += .0035 * sua(-.004, .012, f) + .0062 * exp(-pow((f - .016) / .013, 2.)) * viva;
  float d = borde(p); z += .006 * sua(0., .02, d); // canto redondeado del gel
  if (id == 1 && f > 0.) z += .0022 * sua(-.004, .004, sonrisa(p));
  return z;
}
// purpurina: miles de láminas diminutas, cada una con su inclinación
vec3 brillo(vec2 p, vec3 n, float esca, float abre, float llena) { vec3 c = vec3(0.); for (int k = 0; k < 2; k++) { vec2 g = p * esca * (k == 0 ? 1. : 1.73) + float(k) * 17.3, i = floor(g), h = az2(i), f = fract(g) - .5 - (h - .5) * .5; float m = sua(.42, .3, length(f) / (.55 + .6 * h.y)) * step(1. - llena, az(i + 5.)); vec3 b = normalize(n + vec3((az2(i + 31.) - .5) * abre, 0.)); c += m * estudio(reflect(vec3(0, 0, -1), mundo(b)), .05); } return c; }

void main() {
  // ---- uña
  vec2 p = q; float d = borde(p), a = .75 / esc; if (d < -a * 1.5) discard;
  float h = .0016; vec2 pc = p; { float l = max(ancho(clamp(p.y + .5, .006, .994)) - .003, 0.); pc.x = clamp(p.x, -l, l); } vec3 n = normalize(vec3(alto(pc - vec2(h, 0.)) - alto(pc + vec2(h, 0.)), alto(pc - vec2(0., h)) - alto(pc + vec2(0., h)), 2. * h));
  float f = frente(p), w = sua(-.003, .004, f); vec4 det = vec4(0.);
  if (id == 5 || id == 3) { float m = id == 5 ? 0. : 2., am = id == 5 ? .0125 : .002, k = .0011; det = vec4(mapa(p, m), 0., 0., 0.); vec2 gs = vec2(mapa(p + vec2(k, 0.), m) - mapa(p - vec2(k, 0.), m), mapa(p + vec2(0., k), m) - mapa(p - vec2(0., k), m)) * am / (2. * k) * w; n = normalize(vec3(n.xy / n.z - clamp(gs, -.9, .9), 1.)); }
  vec3 alb = vec3(.8, .58, .51), met = vec3(0.), ex = vec3(0.); float asp = .012, capa = 1.; float v = p.y + .5;
  vec3 b = vec3(.5), ne = n; float mt = 0.; vec3 rosa = vec3(.86, .5, .47), leche = vec3(.9, .79, .75);
  if (id == 0) b = vec3(.1, .004, .018);
  if (id == 1) { float s = sonrisa(p); b = mix(vec3(.84, .5, .46), vec3(.93, .9, .885), sua(-.003, .003, s)); }
  vec4 pu = vec4(0.); vec3 tp = vec3(0.);
  if (id == 2) { b = vec3(.32, .004, .02); pu = vec4(96., 1.2, .8, .4); tp = vec3(1., .2, .15); }
  if (id == 6) { pu = vec4(150., .9, .5, .05); tp = vec3(.9, .4, .75); }
  if (id == 8) { b = vec3(.2, .085, .018); pu = vec4(92., 1.2, .92, .5); tp = vec3(1., .6, .22); ex = vec3(.26, .115, .024) * luz * (.5 + rui(p * 130.)); }
  if (pu.x > 0.) ex += brillo(p, n, pu.x, pu.y, pu.z) * pu.w * mix(tp, vec3(1., .82, .62), step(.8, az(floor(p * 70.))) * .7);
  if (id == 3 || id == 5) { b = leche; float k = det.x; vec2 g2 = vec2(mapa(p, 3.), mapa(p, 4.)) - .5; if (id == 5) { b = pow(texture(C, vec2(p.x / .4 + .5, .5 - p.y)).rgb, vec3(2.2)); k = mapa(p, 1.); g2 = vec2(0.); }
    vec3 g = normalize(n + vec3(g2 * 1.25, 0.)), o = estudio(reflect(vec3(0, 0, -1), mundo(g)), .1) * vec3(1., .62, .24) * .8 + vec3(.34, .165, .035) * luz * (.45 + .9 * max(dot(mundo(g), vec3(-.42, .55, .72)), 0.)); b = mix(b, vec3(.14, .07, .015), k); ex = o * k; }
  if (id == 4) b = pow(esm, vec3(2.2)) * vec3(1.02, .8, .85);
  if (id == 6) { float k = dot(p, normalize(vec2(1., -.52))) * 5.2 + sin(giro * 2.) * .35 + (rui(p * 9.) - .5) * .12, ba = exp(-k * k * 2.6); b = vec3(.06, .006, .05); ex = (vec3(.62, .1, .42) * ba * 1.1 + vec3(1., .72, .92) * exp(-k * k * 13.) * .85) * luz * (.72 + .56 * rui(p * 240.)) + ex; }
  if (id == 7) b = vec3(.82, .3, .34);
  float gr = sua(-.028, -.002, f) * (1. - w); alb *= 1. - .3 * gr; vec3 base = mix(alb, b, w); ex *= w;
  vec3 N = mundo(n), L = normalize(vec3(-.42, .55, .78)); float df = max(dot(N, L), 0.), env = .5 + .5 * N.y, nv = clamp(n.z, 0., 1.);
  float oc = .5 + .5 * sua(0., .055, d); oc *= .74 + .26 * sua(0., .22, v);
  vec3 c = base * (df * 1.2 + .2 + .15 * env) * luz * oc; c += base * base * pow(1. - nv, 2.) * .35 * luz; c += ex * oc;
  float F = .043 + .957 * pow(1. - nv, 5.); c += estudio(reflect(vec3(0, 0, -1), N), asp) * F * mix(.75, 1.15, w) * mix(.65, 1., oc);
  sale = cierre(c, sua(-a, a, d) * al);
}`;
  const lim = v => Math.max(0, Math.min(1, v)), sua = v => (v = lim(v), v * v * (3 - 2 * v)), muelle = v => v <= 0 ? 0 : 1 - Math.exp(-5.2 * v) * Math.cos(5.6 * v);
  const empieza = async () => {
    I = document.querySelector('.intro'); if (!I || !D || !H.classList.contains('con-intro')) return cierra();
    try { sessionStorage.setItem('ahr-intro', '1'); } catch {}
    // el nombre se escribe desde el primer momento, mientras la tarjeta gráfica se prepara
    const letras = I.querySelector('.intro-l'), sitio = () => { const W = innerWidth, A = innerHeight, alto = W / A < .8, R = Math.min(A * .6, W * (alto ? .62 : .5)), PY = alto ? A * .44 + R * .42 : A * .08 + R; letras.style.top = Math.min(PY + R * .12, A - 128) + 'px'; return { W, A, alto, R, PY }; };
    sitio(); requestAnimationFrame(() => requestAnimationFrame(() => I && I.classList.add('va')));
    const lona = I.querySelector('canvas'), g = lona.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' }); if (!g) return cierra();
    const par = g.getExtension('KHR_parallel_shader_compile'), monta = fs => { const pr = g.createProgram(); [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, fs]].forEach(([k, s]) => { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); g.attachShader(pr, o); }); g.linkProgram(pr); return pr; }, PR = [monta(DECO), monta(UNA)];
    const img = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; }), arte = Promise.all([img(D.c), img(D.m)]);
    // la tarjeta prepara los programas sin bloquear la página
    while (par && !hecho && PR.some(p => !g.getProgramParameter(p, par.COMPLETION_STATUS_KHR))) await new Promise(r => setTimeout(r, 16));
    if (hecho) return; if (PR.some(p => !g.getProgramParameter(p, g.LINK_STATUS))) { PR.forEach(p => g.getAttachedShaders(p).forEach(o => console.warn('intro', g.getShaderInfoLog(o)))); return cierra(); } g.enable(g.BLEND);
    g.useProgram(PR[1]); (await arte).forEach((im, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); [[g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(a => g.texParameteri(g.TEXTURE_2D, ...a)); g.uniform1i(g.getUniformLocation(PR[1], 'CM'[i]), i); });
    const NOM = ['pan', 'cen', 'med', 'ang', 'modo', 'id', 'esc', 'luz', 'foco', 'pinta', 'al', 'giro', 't', 'osc', 'esm'], LOC = PR.map(p => Object.fromEntries(NOM.map(n => [n, g.getUniformLocation(p, n)])));
    let act = -1; const usa = i => { if (act !== i) g.useProgram(PR[act = i]); }, dos = f => LOC.forEach((l, i) => { usa(i); f(l); });
    const css = getComputedStyle(H), o = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); [['osc', '#2e0d1b'], ['esm', '#c2255c']].forEach(([n, d]) => { o.fillStyle = css.getPropertyValue('--' + n).trim() || d; o.fillRect(0, 0, 1, 1); const c = [...o.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255); dos(l => g.uniform3fv(l[n], c)); });
    let cual = 0, pin = 0, k, W, A, R, PX, PY, C, baja = 1;
    const mide = () => {
      const m = sitio(); ({ W, A, R, PY } = m); PX = W / 2; C = m.alto ? 3 : 4; k = Math.min(Math.max(devicePixelRatio || 1, 1.6), 2, Math.sqrt(3.4e6 / (W * A))) * baja; lona.width = W * k; lona.height = A * k; g.viewport(0, 0, lona.width, lona.height); dos(l => g.uniform2f(l.pan, lona.width, lona.height));
    };
    mide(); addEventListener('resize', mide);
    const pon = (modo, x, y, ang, esc, mx, my, al) => { usa(modo === 2 ? 1 : 0); const u = LOC[act]; if (modo === 2) { g.uniform1i(u.id, cual); g.uniform1f(u.pinta, pin); } else g.uniform1i(u.modo, modo); g.uniform2f(u.cen, x * k, (A - y) * k); g.uniform1f(u.ang, ang); g.uniform1f(u.esc, esc * k); g.uniform2f(u.med, mx, my); g.uniform1f(u.al, al); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); };
    const SAL = 3.55, DUR = 4.55, LU = .585; let t0 = 0, salto = 0, ant = 0, lentos = 0;
    const cuadro = t => {
      const e = lim((t - SAL) / (DUR - SAL)), sube = sua(e / .5), z = Math.pow(lim((e - .12) / .88), 2.6), L = R * LU, ent = sua((t - .1) / .75);
      dos(l => { g.uniform1f(l.t, t); g.uniform1f(l.luz, .02 + .98 * sua((t - .35) / .8)); g.uniform1f(l.foco, sua((t - .1) / .7)); g.uniform1f(l.giro, .75 * (1 - sua((t - .15) / 1.9)) - .16 * Math.sin(t * 1.1) + 1.0 * Math.pow(Math.sin(Math.PI * lim((t - 2.5) / 1.0)), 2) * (lim((t - 2.5) / 1.0) < .5 ? -.35 : .35)); });
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
      pon(0, PX, PY, 0, R, 1e4, 1e4, 1);
      const ang = i => (i - 4) * .262 * muelle((t - .62 - Math.abs(i - 4) * .035) / 1.05) * (1 + sube * .5), py = PY + (1 - ent) * R * .1 + sube * R * .35, orden = []; for (let d = C; d > 0; d--) orden.push(4 - d, 4 + d); orden.push(4);
      const resto = 1 - lim(e * 2.4);
      const en = (r, a) => [PX + Math.sin(a) * r, py - Math.cos(a) * r];
      orden.forEach(i => { const a = ang(i), [x, y] = en(R * .27, a); pon(3, x, y, a, R * .5, .06, .51, ent * resto); });
      orden.forEach(i => {
        const cen = i === 4, a = ang(i); let [x, y] = en(R - L / 2, a), s = L; if (cen && e > 0) { y += (A / 2 - y) * sube; s = L * Math.exp(Math.log(Math.max(W / (L * .3), A / (L * .5)) * 1.7) * z); }
        const vis = ent * (cen ? 1 : resto); if (vis <= 0) return; cual = i;
        pon(1, x + s * .035, y + s * .05, a, s, .24, .62, vis * (cen ? 1 - lim(e * 3) : 1)); pin = lim((t - 1.25 - (i - 4 + C) * .1) / .8); pon(2, x, y, a, s, .19, .51, vis);
        if (cen && e > .3) { g.blendFunc(g.ZERO, g.ONE_MINUS_SRC_ALPHA); pon(5, x, y, a, s, .19, .51, sua((e - .3) / .38)); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); }
      });
      if (resto > 0) { pon(1, PX + R * .01, py + R * .014, 0, R * .13, .5, .62, ent * resto * .8); pon(4, PX, py, 0, R * .09, .52, .52, ent * resto); }
      if (e > .82) { g.blendFunc(g.ZERO, g.ONE_MINUS_SRC_ALPHA); pon(6, W / 2, A / 2, 0, 1, 1e4, 1e4, sua((e - .82) / .18)); }
      if (e > 0) I.classList.add('abre');
    };
    const paso = ms => {
      if (hecho) return removeEventListener('resize', mide); if (!t0) { t0 = ms; I.classList.add('lista'); }
      if (ant && ms - ant > 30 && ++lentos === 8 && baja === 1) { baja = .6; mide(); } ant = ms;
      const t = (ms - t0) / 1000 + salto; cuadro(t); t < DUR ? requestAnimationFrame(paso) : cierra();
    };
    const saltar = () => { if (t0 && !I.classList.contains('abre')) salto += Math.max(0, SAL - ((performance.now() - t0) / 1000 + salto)); else if (!t0) cierra(); };
    I.addEventListener('click', saltar); addEventListener('keydown', saltar, { once: true }); lona.addEventListener('webglcontextlost', cierra); setTimeout(cierra, 7500); requestAnimationFrame(paso);
  };
  const va = () => empieza().catch(e => { console.warn('intro', e); cierra(); }); document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', va) : va();
})();
