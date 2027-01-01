{ const P = W.P, {esc} = W; let show = 'both', at = 'Selangor';
// The seat leads; whoever holds it now comes second
const seat = s => `<a class="nm ${s.k} ${s.n ? '' : 'gone'}" href="${W.link(s)}"><b>${esc(s.s)}</b><span>${esc(s.n || 'Vacant')}</span></a>`;
const room = (n, on) => { const a = P.aduns(n).length; return `<a class="rm ${W.saved()?.st === n ? 'me' : ''}" data-n="${n}" style="grid-area:${P.KEY[n]}" href="#state-${W.slug(n)}" ${n === on ? 'aria-current="true"' : ''}><b>${n}</b><span class="sp"><span>${P.mps(n).length}<span class="sr"> MPs</span></span>${a ? `<span class="a">${a}<span class="sr"> ADUNs</span></span>` : ''}</span></a>`; };
const open = () => { const m = P.mps(at), a = P.aduns(at), k = a.length ? show : 'both', btn = (id, t) => `<button data-show="${id}" aria-pressed="${k === id}">${t}</button>`;
  return `<div class="st-top"><h2>${esc(at)}</h2>${a.length ? `<div class="seg" role="group" aria-label="Show">${btn('both', 'Both')}${btn('mp', m.length + ' MPs')}${btn('adun', a.length + ' ADUNs')}</div>` : '<p>Federal territory, so no ADUNs</p>'}</div>`
    + (k === 'both' && a.length ? m.map(s => `<div class="ar">${seat(s)}<div>${W.adunsOf(s.f).map(seat).join('')}</div></div>`).join('') : `<div class="flat">${(k === 'adun' ? a : m).map(seat).join('')}</div>`); };
const map = on => `<div class="map" role="navigation" aria-label="States">${W.STATES.map(n => room(n, on)).join('')}</div><p class="ky"><span>MPs</span><span class="a">ADUNs</span></p>`;
const page = () => `<div class="pl-top"><h1>All states</h1></div><div class="desk"><div class="side">${map(at)}</div><section class="open" id="open" aria-live="polite">${open()}</section></div>`;
W.plan = { map, all: () => { at = W.saved()?.st || at; return page(); }, room: n => { at = n; return page(); },
  // Already on this page: swap the open room and leave the plan where it is
  swap: n => { const o = document.getElementById('open'); if (!o) return false; at = n; o.innerHTML = open(); document.querySelectorAll('#view .rm').forEach(r => r.dataset.n === n ? r.setAttribute('aria-current', 'true') : r.removeAttribute('aria-current')); if (o.getBoundingClientRect().top > innerHeight * .5 || o.getBoundingClientRect().top < 0) o.scrollIntoView(); return true; } };
document.addEventListener('click', e => { const b = e.target.closest('[data-show]'); if (!b) return; show = b.dataset.show; document.getElementById('open').innerHTML = open(); document.querySelector(`[data-show=${show}]`).focus(); });
}
