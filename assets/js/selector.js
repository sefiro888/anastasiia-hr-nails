/* Selector de portadas, solo para elegir: cambia la portada sin salir de la página. Se quita con SELECTOR = False en tools/data.py. */
(() => {
  const N = document.currentScript.dataset.nombres.split('|'), H = [...document.querySelectorAll('[data-por]')], max = H.length, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; let act = 1;
  const n = document.createElement('div'); n.className = 'selector'; n.lang = 'es'; n.setAttribute('role', 'group'); n.setAttribute('aria-label', 'Cambiar de portada');
  const fl = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  n.innerHTML = `<div class="sel-n">${N.map((t, i) => `<button type="button" data-n0="${i + 1}" aria-label="Portada ${i + 1}: ${t}" title="${t}">${i + 1}</button>`).join('')}</div><div class="sel-b"><button type="button" data-pasa="-1" aria-label="Portada anterior">${fl('M15 5l-7 7 7 7')}</button><button type="button" class="sel-t" aria-expanded="false"><b></b><span></span></button><button type="button" data-pasa="1" aria-label="Portada siguiente">${fl('M9 5l7 7-7 7')}</button></div>`;
  document.body.append(n); const t = n.querySelector('.sel-t');
  const abre = v => { n.classList.toggle('abierto', v); t.setAttribute('aria-expanded', v); };
  const pinta = () => { n.querySelectorAll('[data-n0]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n0 === act)); t.innerHTML = `<b>Portada ${act}</b><span>${N[act - 1]}</span>`; };
  const cambia = i => {
    act = (i - 1 + max) % max + 1; const hace = () => { H.forEach((h, k) => h.hidden = k !== act - 1); pinta(); window.PORTADAS.pon(H[act - 1]); dispatchEvent(new Event('resize')); };
    scrollTo({ top: 0, behavior: 'instant' }); hace(); if (!quieto) H[act - 1].animate([{ opacity: .15 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
    try { localStorage.setItem('ahr-portada6', act); } catch {}
  };
  n.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b === t) return abre(!n.classList.contains('abierto')); if (b.dataset.pasa) cambia(act + +b.dataset.pasa); else { cambia(+b.dataset.n0); abre(false); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') abre(false); }); document.addEventListener('click', e => { if (!n.contains(e.target)) abre(false); });
  // index.html?portada=3 (o el nombre) abre esa; si no, la última que se miró
  let q = new URLSearchParams(location.search).get('portada'); if (q === null) try { q = localStorage.getItem('ahr-portada6'); } catch {}
  const i = H.findIndex(h => h.dataset.por === q); pinta(); const k = i < 0 ? +q || 1 : i + 1; if (k > 1 && k <= max) cambia(k);
})();
