// All states: helpers shared by the three proposals. Each proposal sets W.plan.
W.P = (() => { const {esc, role, link} = W;
  const mps = n => W.seats.filter(s => s.k === 'mp' && s.st === n), aduns = n => W.seats.filter(s => s.k === 'adun' && s.st === n);
  const KEY = {Perlis:'pls',Kedah:'kdh',Penang:'png',Perak:'prk',Kelantan:'kel',Terengganu:'trg',Pahang:'phg',Selangor:'sgr','Kuala Lumpur':'kul',Putrajaya:'pjy','Negeri Sembilan':'nsn',Malacca:'mlk',Johor:'jhr',Labuan:'lbn',Sabah:'sbh',Sarawak:'swk'};
  const mine = n => W.saved()?.st === n ? '<span class="yours">Yours</span>' : '';
  const frames = l => `<span class="fr" aria-hidden="true">${l.map(s => `<i class="${s.k === 'mp' ? 'm' : ''}${s.n ? '' : ' v'}" data-tip="${s.id}"></i>`).join('')}</span>`;
  const legend = (m, a) => `<div class="lg"><span><span class="fr"><i class="m"></i></span>${m.length} MP${m.length > 1 ? 's' : ''}</span>${a.length ? `<span class="a"><span class="fr"><i></i></span>${a.length} ADUNs</span>` : '<span class="v">No ADUNs in a federal territory</span>'}`
    + (v => v ? `<span class="v"><span class="fr"><i class="v"></i></span>${v} vacant</span>` : '')([...m, ...a].filter(s => !s.n).length) + '</div>';
  const all = () => legend(W.seats.filter(s => s.k === 'mp'), W.seats.filter(s => s.k === 'adun'));
  const name = s => `<a class="nm ${s.k} ${s.n ? '' : 'gone'}" data-f="${s.f}" href="${link(s)}"><b>${esc(s.n || 'Vacant')}</b><span>${esc(s.s)}</span></a>`;
  return { mps, aduns, KEY, mine, frames, legend, all, name };
})();
