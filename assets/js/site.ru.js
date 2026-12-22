/* Anastasiia Hr */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)], H = document.documentElement;
  const S = JSON.parse($('#srv').textContent), WA = '34614075915', BK = 'https://booksy.com/es-es/166104_anastasiia-hr_salon-de-unas_46714_valladolid';
  const WID = 'https://booksy.com/widget-2021/index.html?id=166104&businessId=&appointmentUid=&lang=ru&country=es&mode=inline&theme=default';
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const dur = m => { const h = m / 60 | 0, r = m % 60; return [h && h + ' ч', r && r + ' мин'].filter(Boolean).join(' '); };
  const ls = { g(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, s(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };


  /* ---------- la foto se pinta con el pincel ---------- */
  const hero = $('.hero[data-fotos]');
  if (hero && !quieto) {
    const fotos = JSON.parse(hero.dataset.fotos), cv = $('canvas', hero), cx = cv.getContext('2d'), base = $('.hero-f', hero), br = $('.brocha', hero), caja = $('.hero-m', hero), movil = matchMedia('(max-width:900px)');
    const url = i => fotos[i].split('|')[movil.matches ? 1 : 0], mask = document.createElement('canvas'), mx = mask.getContext('2d'), grande = hero.classList.contains('grande');
    let act = 0, ocupado = false, desde = Date.now(), ve = true, parado = false;
    const cargar = u => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = u; });
    const pintar = im => new Promise(fin => {
      const k = Math.min(devicePixelRatio || 1, 1.5, 1500 / caja.clientWidth), W = cv.width = mask.width = Math.round(caja.clientWidth * k), HH = cv.height = mask.height = Math.round(caja.clientHeight * k);
      const esc = Math.max(W / im.naturalWidth, HH / im.naturalHeight), iw = im.naturalWidth * esc, ih = im.naturalHeight * esc;
      const n = W < HH ? 5 : 4, alto = HH / n, tot = grande ? 1900 : 1250, tray = [];
      for (let i = 0; i < n; i++) tray.push({ y0: alto * (i + .5) + alto * .1, y1: alto * (i + .5) - alto * .1, dir: i % 2 ? -1 : 1, cer: Array.from({ length: 30 }, (_, j) => ({ o: (j / 29 - .5) * alto * 1.62, r: Math.random() * .055, g: alto * 1.62 / 30 * (1.5 + Math.random() * .9) })) });
      mx.lineCap = 'round'; mx.strokeStyle = '#000'; let ant = 0, t0 = 0;
      const paso = t => {
        if (!t0) t0 = t; const p = Math.min(1, (t - t0) / tot), g = p * n;
        for (let i = Math.floor(ant); i < Math.min(n, Math.ceil(g)); i++) {
          const T = tray[i], a = Math.max(0, ant - i), b = Math.min(1, g - i), s = u => u * u * (3 - 2 * u), X = u => (T.dir > 0 ? u : 1 - u) * W * 1.16 - W * .08, Y = u => T.y0 + (T.y1 - T.y0) * u;
          for (const c of T.cer) { const a1 = Math.max(0, s(a) - c.r), b1 = Math.max(0, s(b) - c.r * (b < 1 ? 1 : 0)); mx.lineWidth = c.g; mx.beginPath(); mx.moveTo(X(a1), Y(a1) + c.o); mx.lineTo(X(b1), Y(b1) + c.o); mx.stroke(); }
          br.style.opacity = p < .96 ? 1 : 0; br.style.transform = `translate(${X(s(b)) / k - br.clientWidth / 2}px,${Y(s(b)) / k - br.clientHeight * .86}px) rotate(${T.dir * 16}deg)`;
        }
        ant = g; cx.globalCompositeOperation = 'source-over'; cx.clearRect(0, 0, W, HH); cx.drawImage(mask, 0, 0); cx.globalCompositeOperation = 'source-in'; cx.drawImage(im, (W - iw) * (hero.classList.contains('der') && !movil.matches ? 1 : .5), (HH - ih) / 2, iw, ih);
        if (p > .2) hero.classList.add('txt');
        p < 1 ? requestAnimationFrame(paso) : fin();
      };
      requestAnimationFrame(paso);
    });
    const mostrar = async i => {
      if (ocupado) return; ocupado = true;
      try { const im = await cargar(url(i)); await pintar(im); $$('source', hero).forEach(s => s.remove()); base.src = im.src; await base.decode().catch(() => {}); } catch {}
      hero.classList.remove('pinta', 'primera', 'txt'); cx.clearRect(0, 0, cv.width, cv.height); br.style.opacity = 0; act = i; ocupado = false; desde = Date.now();
    };
    const libre = () => !document.hidden && !H.classList.contains('con-intro');
    let v = null, rueda = false;
    const pincel = () => { hero.classList.add('pinta', 'primera'); mostrar(0); setTimeout(() => hero.classList.remove('pinta', 'primera', 'txt'), 6000); };
    /* vídeo de ambiente: abre la cabecera y después deja paso a las fotos de sus trabajos */
    if (hero.dataset.fondo && !(navigator.connection || {}).saveData) {
      v = document.createElement('video'); v.className = 'hero-v'; v.muted = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.preload = 'auto';
      const bt = document.createElement('button'), fuera = () => { v && v.remove(); v = null; rueda = false; desde = Date.now(); if (fotos.length < 2) bt.remove(); }, rot = () => { bt.setAttribute('aria-label', parado ? 'Возобновить фон' : 'Остановить фон'); bt.classList.toggle('para', parado); };
      const lanza = () => { rueda = true; v.currentTime = 0; v.play().catch(e => { if (e.name !== 'AbortError') fuera(); }); };
      v.onplaying = () => v.classList.add('on'); v.ontimeupdate = () => { if (v && v.duration - v.currentTime < 1) v.classList.remove('on'); };
      v.onended = () => { rueda = false; desde = Date.now(); if (fotos.length < 2) setTimeout(fuera, 1300); }; v.onerror = fuera;
      bt.type = 'button'; bt.className = 'hero-p'; rot(); bt.onclick = () => { parado = !parado; rot(); if (rueda) parado ? v.pause() : v.play().catch(() => {}); else desde = Date.now(); };
      v.src = hero.dataset.fondo + (movil.matches ? '-m' : '') + '.mp4'; caja.insertBefore(v, br); hero.append(bt); v.lanza = lanza;
      const ini = setInterval(() => { if (!v) return clearInterval(ini); const it = $('.intro'); if (!document.hidden && (!it || it.classList.contains('abre') || libre())) { clearInterval(ini); lanza(); } }, 120);
    } else if (libre()) pincel();
    new IntersectionObserver(es => { ve = es[0].isIntersecting; if (v && rueda && !parado) ve ? v.play().catch(() => {}) : v.pause(); }).observe(hero);
    if (fotos.length > 1) setInterval(() => { if (!ve || rueda || parado || ocupado || !libre() || H.classList.contains('fijo') || Date.now() - desde < 7500) return; const n = (act + 1) % fotos.length; if (!n && v && !v.dataset.dos) { v.dataset.dos = 1; mostrar(0).then(() => setTimeout(() => v && !parado && v.lanza(), 5000)); } else mostrar(n); }, 1000);
  }

  /* ---------- menú y paletas ---------- */
  const mov = $('.movil'); let foco = null;
  const fijar = v => H.classList.toggle('fijo', v);
  $$('[data-menu]').forEach(b => b.onclick = () => { mov.hidden = !mov.hidden; fijar(!mov.hidden); $('.bt-menu').setAttribute('aria-expanded', !mov.hidden); (mov.hidden ? $('.bt-menu') : $('button', mov)).focus(); });
  const pc = $('.pal-caja'), pb = $('[data-pal]'), marca = () => $$('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === H.dataset.paleta));
  pb.onclick = () => { pc.hidden = !pc.hidden; pb.setAttribute('aria-expanded', !pc.hidden); };
  $$('[data-set]').forEach(b => b.onclick = () => { H.dataset.paleta = b.dataset.set; try { localStorage.setItem('ahr-pal', b.dataset.set); } catch {} marca(); }); marca();
  document.addEventListener('click', e => { if (!pc.hidden && !e.target.closest('.pal-caja,[data-pal]')) { pc.hidden = true; pb.setAttribute('aria-expanded', false); } });

  /* ---------- mi cita ---------- */
  let C = ls.g('ahr-cita', {}); for (const k in C) if (!S[k]) delete C[k];
  const ces = $('.cesta'), velo = $('.velo'), av = $('.aviso'); let tav;
  const avisar = t => { av.textContent = t; av.classList.add('on'); clearTimeout(tav); tav = setTimeout(() => av.classList.remove('on'), 2600); };
  const ks = () => Object.keys(C).sort((a, b) => S[b].d - S[a].d);
  const msj = () => `Здравствуйте, Анастасия! Хочу записаться на:\n${ks().map(k => `• ${S[k].n}${C[k] > 1 ? ' × ' + C[k] : ''} (${S[k].f ? 'от ' : ''}${S[k].p * C[k]} €)`).join('\n')}\nКогда есть свободное время?`;
  const pintaCita = () => {
    const L = ks(), n = L.reduce((a, k) => a + C[k], 0), tot = L.reduce((a, k) => a + S[k].p * C[k], 0), min = L.reduce((a, k) => a + S[k].d * C[k], 0), desde = L.some(k => S[k].f);
    $$('[data-n]').forEach(b => { b.hidden = !n; if (b.textContent !== String(n)) { b.textContent = n; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } });
    $('.cesta-l').innerHTML = L.length ? L.map(k => `<div class="li"><img src="../assets/img/${S[k].i}-s.webp" alt=""><div><b>${S[k].n}</b><small>${dur(S[k].d * C[k])}</small>${S[k].q ? `<div class="qt"><button data-q="${k}|-1" aria-label="Убрать один ноготь">−</button><span>${C[k]}</span><button data-q="${k}|1" aria-label="Добавить один ноготь">+</button> шт.</div>` : ''}</div><div>${S[k].f ? 'от ' : ''}${S[k].p * C[k]} €<br><button class="lnk" data-del="${k}" aria-label="Убрать: ${S[k].n}">Убрать</button></div></div>`).join('') : '<p class="vac">Вы ещё ничего не выбрали. Коснитесь услуги, чтобы добавить.</p>';
    const sug = (L.length ? (C['ext'] ? ['ret-g', 'dis', 'ped-con'] : ['dis', 'ret-s', 'ped-con', 'pex-con']) : ['mr-con', 'mr-niv', 'ext', 'ped-con', 'mr-fr']).filter(k => !C[k]);
    $('.cesta-s').innerHTML = sug.map(k => `<button data-add="${k}">+ ${S[k].n}</button>`).join('');
    $('[data-dur]').textContent = min ? `Около ${dur(min)}` : 'Итого'; $('[data-tot]').textContent = `${desde ? 'от ' : ''}${tot} €`;
    $('[data-nota]').textContent = C.dis ? 'Это ваш первый визит? Дизайн в подарок. Напомните ей на месте.' : 'Окончательные цену и длительность подтвердит Booksy.';
    $('[data-ir]').disabled = !L.length; const w = $('[data-wa]'); w.classList.toggle('off', !L.length); w.href = wa(msj());
    $$('.fila [data-add],.hero [data-add]').forEach(b => { const on = !!C[b.dataset.add]; b.textContent = on ? 'Добавлено ✓' : b.closest('.hero') ? 'Добавить в запись' : 'Добавить'; b.classList.toggle('ya', on); });
    ls.s('ahr-cita', C);
  };
  const abrir = () => { av.classList.remove('on'); foco = document.activeElement; if (!mov.hidden) mov.hidden = true; ces.hidden = velo.hidden = false; fijar(true); $('[data-cerrar]', ces).focus(); };
  const cerrar = () => { ces.hidden = velo.hidden = true; fijar(false); foco && foco.focus && foco.focus(); };
  const anadir = (k, n = 1, silencio) => { C[k] = S[k].q ? Math.min(20, (C[k] || 0) + n) : 1; pintaCita(); silencio || avisar(`${S[k].n}: добавлено в запись`); };

  /* ---------- agenda de Booksy dentro de la web ---------- */
  const ag = $('.agenda'), fr = $('iframe', ag);
  const agenda = L => {
    const [p, ...r] = L; if (!ces.hidden) cerrar(); foco = document.activeElement;
    const uds = k => C[k] > 1 && r.length ? ` × ${C[k]}` : '';
    $('[data-guia]').innerHTML = `<h2>${r.length ? 'Ваша запись' : 'Выберите день и время'}</h2><ul><li><input type="checkbox" checked disabled aria-label="Уже добавлено"><span><b>${S[p].n}</b><small>Уже в календаре. На Booksy: <span lang="es">${S[p].o}</span></small></span></li>${r.map(k => `<li><input type="checkbox" id="g-${k}"><label for="g-${k}"><b>${S[k].n}${uds(k)}</b><small>На Booksy: <span lang="es">${S[k].o}</span></small></label></li>`).join('')}</ul>${r.length ? '<p>Booksy позволяет перенести с сайта только одну услугу. Нажмите там «Добавить другую услугу» и отмечайте здесь уже добавленные. Затем выберите время.</p>' : ''}<a class="lnk" href="${BK}?do=open-widget&variantId=${S[p].v}" target="_blank" rel="noopener">Открыть Booksy отдельно</a>`;
    $('.ag-load').hidden = false; fr.src = `${WID}&variantId=${S[p].v}&uniqueId=ahr`; ag.hidden = false; fijar(true); $('[data-ag-x]').focus();
  };
  fr.addEventListener('load', () => { if (fr.getAttribute('src')) setTimeout(() => $('.ag-load').hidden = true, 400); });
  const cierraAg = () => { ag.hidden = true; fr.removeAttribute('src'); fijar(false); foco && foco.focus && foco.focus(); };
  $('[data-ag-x]').onclick = cierraAg;
  addEventListener('message', e => {
    if (!/^https:\/\/([a-z0-9-]+\.)*booksy\.(com|net)$/.test(e.origin)) return; const ev = e.data && e.data.uniqueId === 'ahr' && e.data.events; if (!ev) return;
    if (ev.close) cierraAg();
    if (ev.goToUrl && /^https:\/\//.test(ev.goToUrl.url || '')) open(ev.goToUrl.url, '_blank', 'noopener');
    if (ev.booking && ev.booking.action === 'create') { C = {}; pintaCita(); }
  });

  /* ---------- visor ---------- */
  const vi = $('.visor'); let VL = [], vp = 0;
  const verFoto = () => { const b = VL[vp]; $('img', vi).src = `../assets/img/${b.dataset.zoom}.webp`; $('img', vi).alt = $('figcaption', vi).textContent = b.dataset.alt; };
  const cierraV = () => { vi.hidden = true; fijar(false); foco && foco.focus(); };
  $$('[data-v]').forEach(b => b.onclick = () => { if (b.dataset.v === 'x') return cierraV(); vp = (vp + +b.dataset.v + VL.length) % VL.length; verFoto(); });
  vi.addEventListener('click', e => { if (e.target === vi || e.target.tagName === 'FIGURE') cierraV(); });

  document.addEventListener('click', e => {
    const t = s => e.target.closest(s); let b;
    if (b = t('[data-ya]')) { e.preventDefault(); agenda([b.dataset.ya]); }
    else if (b = t('[data-add]')) { const k = b.dataset.add; if (C[k] && !b.closest('.cesta-s')) abrir(); else anadir(k); }
    else if (t('[data-abrir]')) abrir();
    else if (t('[data-cerrar]')) cerrar();
    else if (b = t('[data-del]')) { delete C[b.dataset.del]; pintaCita(); $('[data-cerrar]', ces).focus(); }
    else if (b = t('[data-q]')) { const [k, n] = b.dataset.q.split('|'); C[k] += +n; if (C[k] < 1) delete C[k]; pintaCita(); }
    else if (t('[data-ir]')) agenda(ks());
    else if (b = t('[data-zoom]')) { foco = b; VL = $$('[data-zoom]', b.closest('.gal,.tira-in,.carta,.cine-p,.vit-a') || document).filter(x => !x.hidden && !x.closest('.dup')); vp = Math.max(0, VL.indexOf(b)); if (!VL.length) VL = [b]; verFoto(); vi.hidden = false; fijar(true); $('[data-v=x]').focus(); }
    else if (b = t('[data-mapa]')) b.parentNode.innerHTML = '<iframe title="Карта: calle Corta, 4, Вальядолид" src="https://www.google.com/maps?q=Paramio+Studio,+Calle+Corta+4,+47008+Valladolid&z=17&output=embed" loading="lazy"></iframe>';
  });
  document.addEventListener('keydown', e => {
    const m = [ag, vi, ces, mov].find(x => !x.hidden);
    if (e.key === 'Escape') { if (m === ag) cierraAg(); else if (m === vi) cierraV(); else if (m === ces) cerrar(); else if (m === mov) $('[data-menu]', mov).click(); else pc.hidden = true; }
    if (m === vi && /Arrow(Left|Right)/.test(e.key)) $(`[data-v="${e.key === 'ArrowLeft' ? -1 : 1}"]`).click();
    if (e.key === 'Tab' && m) { const f = $$('a[href],button:not([disabled]),input:not([disabled]),iframe,summary', m).filter(x => x.offsetParent); if (f.length) { const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }
  });
  pintaCita(); window.AHR = { anadir, abrir, avisar, wa, S, fijar };

  /* ---------- abierto o cerrado, hora de Valladolid ---------- */
  const CIE = ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01'];
  const mad = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Madrid' })), iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const lab = d => d.getDay() % 6 !== 0 && !CIE.includes(iso(d)), hoy = mad.getHours(), ab = lab(mad) && hoy >= 10 && hoy < 19;
  let tx = 'Сейчас открыто, до 19:00'; if (!ab) { const p = new Date(mad); if (!(lab(mad) && hoy < 10)) do p.setDate(p.getDate() + 1); while (!lab(p)); tx = `Сейчас закрыто. Откроется: ${iso(p) === iso(mad) ? 'сегодня' : p.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}, 10:00`; }
  $$('[data-estado]').forEach(x => { x.textContent = tx; x.classList.toggle('ab', ab); });
  if (iso(mad) > '2027-01-01') $$('[data-cierres]').forEach(x => (x.closest('.tk') || x).remove());

  /* ---------- vídeos ---------- */
  const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: s }) => { if (s && !v.src) v.src = v.dataset.src; if (s && !v.dataset.off && !quieto) v.play().catch(() => {}); else v.pause(); }), { threshold: .45 });
  $$('.soc-v video,.soc-t video').forEach(v => io.observe(v));
  $$('.reel').forEach(r => { const v = $('video', r); io.observe(v); $('.reel-b', r).onclick = () => { if (!v.src) v.src = v.dataset.src; if (v.paused) { delete v.dataset.off; v.play(); } else { v.dataset.off = 1; v.pause(); } }; });
  $$('.comp input').forEach(i => i.oninput = () => i.parentNode.style.setProperty('--x', i.value + '%'));

  /* ---------- portfolio ---------- */
  $$('[data-tab]').forEach(b => b.onclick = () => { $$('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b)); $$('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== b.dataset.tab); });
  $$('[data-f]').forEach(b => b.onclick = () => { $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.gal button').forEach(g => g.hidden = b.dataset.f !== 'todo' && !g.dataset.t.split(' ').includes(b.dataset.f)); });

  /* ---------- buscador ---------- */
  const bu = $('[data-busca]');
  if (bu) {
    const T = {
      ini: ['Руки или ноги?', [['Руки', 'est'], ['Ноги', 'pie'], ['И то, и другое', 'est', ['ped-con']]]],
      pie: ['Что нужно для ног?', [['Пальцы и подошва', 'pcol'], ['Только пальцы', 'pexp']]], pcol: ['С цветом?', [['Да', 0, ['ped-con']], ['Нет, без покрытия', 0, ['ped-sin']]]], pexp: ['С цветом?', [['Да', 0, ['pex-con']], ['Нет, без покрытия', 0, ['pex-sin']]]],
      est: ['Какие ваши ногти сейчас?', [['Здоровые', 'bus'], ['Ломаются или слоятся', 0, ['mr-niv']], ['Грызу их', 'mor'], ['На мне гель или акригель', 'gel'], ['На мне гель-лак', 'bus', ['ret-s']]]],
      mor: ['Есть ли хоть немного края?', [['Да, немного', 0, ['mr-niv']], ['Почти нет', 0, ['ext']]]], gel: ['Что хотите сделать?', [['Коррекцию', 0, ['rel']], ['Снять и ходить со своими', 0, ['ret-g', 'mr-con']], ['Сделать новые', 0, ['ret-g', 'ext']]]],
      bus: ['Чего хочется?', [['Ухоженные, без цвета', 0, ['mr-sin']], ['Стойкий цвет', 0, ['mr-con']], ['Френч', 0, ['mr-fr']], ['Длиннее', 0, ['ext']], ['С рисунком', 0, ['mr-con', 'dis']]]] };
    const caja = $('.b-p', bu); let R = [], ult = '';
    const ver = (p, f) => { const [q, o] = T[p]; ult = p; caja.innerHTML = `<h3 tabindex="-1">${q}</h3><div class="b-o">${o.map((x, i) => `<button type="button" data-i="${i}">${x[0]}</button>`).join('')}</div>${p !== 'ini' ? '<p><button type="button" class="lnk" data-re>Начать сначала</button></p>' : ''}`; if (f) $('h3', caja).focus(); };
    const fin = () => { R = [...new Set(R)]; caja.innerHTML = `<h3 tabindex="-1">Мы предлагаем такое</h3><ul class="carta">${R.map(k => `<li class="fila"><img class="fila-f" src="../assets/img/${S[k].i}-s.webp" alt="" style="object-fit:cover"><div class="fila-t"><b>${S[k].n}</b><br><small>${dur(S[k].d)}</small></div><b class="precio">${S[k].f ? 'от ' : ''}${S[k].p} €</b></li>`).join('')}</ul><button type="button" class="btn" data-fin>Добавить в запись</button> <button type="button" class="lnk" data-re>Начать сначала</button>`; $('h3', caja).focus(); };
    bu.addEventListener('click', e => { const i = e.target.closest('[data-i]'); if (i) { const x = T[ult][1][i.dataset.i]; if (x[2]) R.push(...x[2]); x[1] ? ver(x[1], 1) : fin(); } else if (e.target.closest('[data-re]')) { R = []; ver('ini', 1); } else if (e.target.closest('[data-fin]')) { R.forEach(k => C[k] || anadir(k, 1, 1)); abrir(); } });
    ver('ini');
  }

  /* ---------- retoque y contacto ---------- */
  const ca = $('[data-calc]');
  if (ca) { const f = $('input', ca); f.max = iso(mad); ca.onsubmit = e => {
    e.preventDefault(); const u = new Date(f.value + 'T12:00'), p = new Date(u); p.setDate(p.getDate() + 21); while (!lab(p)) p.setDate(p.getDate() - 1);
    const L = { weekday: 'long', day: 'numeric', month: 'long' }, txt = p.toLocaleDateString('ru-RU', L), pas = iso(p) < iso(mad), z = iso(p).replace(/-/g, ''), fin = new Date(p); fin.setDate(fin.getDate() + 1);
    const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Anastasiia Hr//RU\r\nBEGIN:VEVENT\r\nUID:${z}@anastasiia-hr\r\nDTSTAMP:${z}T090000Z\r\nDTSTART;VALUE=DATE:${z}\r\nDTEND;VALUE=DATE:${iso(fin).replace(/-/g, '')}\r\nSUMMARY:Коррекция ногтей у Анастасии\r\nLOCATION:Calle Corta\\, 4\\, Valladolid\r\nBEGIN:VALARM\r\nTRIGGER:-P4D\r\nACTION:DISPLAY\r\nDESCRIPTION:Записаться на коррекцию\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR`;
    $('.calc-r', ca).innerHTML = pas ? `Три недели уже прошли. Коррекция должна была быть:<b>${txt}</b><button type="button" class="btn" data-add="rel">Добавить коррекцию в запись</button>` : `Лучший день для коррекции:<b>${txt}</b><a class="btn" download="korrektsiya.ics" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}">Сохранить в календаре</a> <a class="lnk" style="display:inline-flex;align-items:center" target="_blank" rel="noopener" href="${wa(`Здравствуйте, Анастасия! Мне пора на коррекцию, ориентировочно: ${txt}. Есть ли свободное время?`)}">Записаться через WhatsApp</a>`;
  }; }
  /* ---------- ocasiones: días aconsejados, citas ya montadas y tarjeta regalo ---------- */
  const pl = $('[data-plan]');
  if (pl) { const f = $('input', pl), we = $('a', pl), base = we.href; f.min = iso(mad); pl.onsubmit = e => {
    e.preventDefault(); const atras = (d, n) => { const p = new Date(d); p.setDate(p.getDate() - n); while (!lab(p)) p.setDate(p.getDate() - 1); return p; }, dia = new Date(f.value + 'T12:00'), cita = atras(dia, 2), D = { cita, prueba: atras(cita, 21), retoque: atras(cita, -21) }, tarde = iso(cita) < iso(mad), tx = d => d.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
    $('.oc-d', pl).hidden = tarde; $('.oc-tarde', pl).hidden = !tarde; we.hidden = false; we.href = base + encodeURIComponent(' ' + tx(tarde ? dia : cita));
    $$('[data-d]', pl).forEach(l => { const d = D[l.dataset.d]; l.hidden = iso(d) < iso(mad); $('b', l).textContent = tx(d); });
  }; }
  $$('[data-pack]').forEach(b => b.onclick = () => { b.dataset.pack.split(' ').forEach(z => { const [k, n] = z.split(':'); if (!C[k]) anadir(k, +n, 1); }); abrir(); });
  $$('[data-ir-a]').forEach(b => b.onclick = () => document.getElementById(b.dataset.irA).scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }));
  const rg = $('[data-regalo]');
  if (rg) { const v = { s: '', p: '…', m: '', d: '…' }, pinta = () => { const k = rg.s.value; v.s = S[k].n; $('.rg-pr b', rg).textContent = `${S[k].f ? 'от ' : ''}${S[k].p}\u00a0€`; ['s', 'p', 'm', 'd'].forEach(z => $(`[data-r=${z}]`).textContent = z === 's' ? v.s : rg[z].value.trim() || v[z]); };
    rg.oninput = pinta; pinta(); rg.onsubmit = e => { e.preventDefault(); const L = ['s', 'p', 'm', 'd'].map(z => z === 's' ? `• ${S[rg.s.value].n} (${$('.rg-pr b', rg).textContent})` : rg[z].value.trim() && `• ${$(`label[for=r${z}]`, rg).textContent}: ${rg[z].value.trim()}`).filter(Boolean); open($('a', rg).href + encodeURIComponent('\n' + L.join('\n')), '_blank', 'noopener'); }; }
  const fo = $('[data-form]'); if (fo) fo.onsubmit = e => { e.preventDefault(); const d = new FormData(fo); open(wa(`Здравствуйте, Анастасия! Меня зовут ${d.get('n')}. Хочу: ${d.get('s')}.${d.get('m') ? '\n' + d.get('m') : ''}`), '_blank', 'noopener'); };
})();

(function () {
  var b = document.querySelectorAll('.fr-dock a'), wa = document.querySelector('.fr-wa');
  function on() { for (var i = 0; i < b.length; i++) b[i].classList.toggle('on', window.scrollY > 120); }
  window.addEventListener('scroll', on, { passive: true }); on();
  if (wa && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    setInterval(function () { if (!wa.classList.contains('on')) return; wa.classList.remove('ring'); void wa.offsetWidth; wa.classList.add('ring'); }, 15000);
})();

/* cabecera fundida arriba y fotos que se descubren */
(() => {
  const cab = document.querySelector('.cab.alto'), hero = document.querySelector('.hero');
  if (cab && hero) { let on = true; const v = () => { const a = scrollY < 60; if (a !== on) cab.classList.toggle('alto', on = a); }; addEventListener('scroll', v, { passive: true }); v(); }
  // en móvil, WhatsApp se aparta al bajar y vuelve al subir
  let uy = scrollY; addEventListener('scroll', () => { const d = scrollY - uy; if (Math.abs(d) < 8) return; document.documentElement.classList.toggle('baja', d > 0); uy = scrollY; }, { passive: true });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const F = [...document.querySelectorAll('.ed figure,.pr-f,.sangre figure')].filter(f => f.getBoundingClientRect().top > innerHeight);
  // se observa el contenedor: un elemento recortado del todo no cuenta como visible
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { io.unobserve(e.target); const f = e.target.vela; f.classList.add('fuera'); setTimeout(() => f.classList.remove('vela', 'fuera'), 1900); } }), { rootMargin: '0px 0px -18% 0px' });
  // la foto va tapada por la persiana y el navegador no la pide: se carga antes de que llegue
  const pre = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { pre.unobserve(e.target); e.target.querySelectorAll('img').forEach(i => i.loading = 'eager'); } }), { rootMargin: '1400px 0px' }); F.forEach(f => pre.observe(f.parentElement));
  F.forEach(f => { f.classList.add('vela'); f.parentElement.vela = f; io.observe(f.parentElement); });
})();

/* menú de servicios: al recorrer la lista cambian el detalle y la foto */
(() => {
  const L = [...document.querySelectorAll('[data-mg]')], P = [...document.querySelectorAll('.mg-p')]; let t;
  const ver = i => { L.forEach((a, n) => a.classList.toggle('on', n === i)); P.forEach((a, n) => a.classList.toggle('on', n === i)); };
  // pequeña espera: permite cruzar en diagonal hacia el detalle sin que cambie
  L.forEach((a, i) => { a.addEventListener('mouseenter', () => { clearTimeout(t); t = setTimeout(ver, 90, i); }); a.addEventListener('mouseleave', () => clearTimeout(t)); a.addEventListener('focus', () => ver(i)); });
})();

/* redes: copiar el usuario y compartir el perfil */
(() => {
  const copiar = async t => { try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } };
  document.querySelectorAll('[data-copiar]').forEach(b => b.onclick = async () => { await copiar(b.dataset.copiar); AHR.avisar('Имя пользователя скопировано'); });
  document.querySelectorAll('[data-compartir]').forEach(b => b.onclick = async () => {
    const url = b.dataset.compartir;
    if (navigator.share) { try { await navigator.share({ title: 'Anastasiia Hr', url }); } catch {} } else { await copiar(url); AHR.avisar('Ссылка скопирована. Вставьте её в чат'); }
  });
  // al bajar se recoge la fila del logo; al subir vuelve
  const l = () => document.documentElement.classList.toggle('lejos', scrollY > 320); addEventListener('scroll', l, { passive: true }); l();
})();
/* un destello recorre cada ficha de servicio la primera vez que se ve (móvil) */
(() => {
  if (!('IntersectionObserver' in window) || !matchMedia('(max-width:760px) and (prefers-reduced-motion: no-preference)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add('luz'); } }), { threshold: .75 });
  document.querySelectorAll('.fila[data-k]').forEach(f => io.observe(f));
})();
