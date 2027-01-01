// Missing details for one state: helpers shared by the three proposals. Each sets W.gaps(state).
W.G = (() => { const {esc, link} = W;
  const F = { ph: ['Phone', 'phone numbers', 'phone number'], em: ['Email', 'email addresses', 'email address'], ad: ['Office', 'office addresses', 'office address'] };
  const all = n => W.seats.filter(s => s.st === n && s.n), need = n => all(n).filter(s => W.gapsOf(s).length);
  const total = n => all(n).reduce((t, s) => t + W.gapsOf(s).length, 0);
  const pl = (n, one, many) => n + ' ' + (n === 1 ? one : many);
  const who = s => `<a class="nm ${s.k}" href="${link(s)}"><b>${esc(s.s)}</b><span>${esc(s.n)}</span></a>`;
  const add = (s, f) => `<button class="add" data-suggest="${s.id}" ${f ? `data-field="${f}"` : ''} aria-label="Add ${f ? F[f][2] : 'contact details'} for ${esc(s.s)}">${f ? F[f][0] : 'Add'}</button>`;
  const head = (n, sub) => `<a class="back" href="#help">All states</a><div class="g-top"><div><h1>${esc(n)}</h1><p>${sub}</p></div><p class="g-big"><b>${total(n)}</b><span>${total(n) === 1 ? 'detail' : 'details'} missing</span></p></div>`;
  const split = (l, f) => ['mp', 'adun'].map(k => l.filter(s => s.k === k)).filter(x => x.length).map(x => f(x, x[0].k, pl(x.length, x[0].k === 'mp' ? 'MP seat' : 'ADUN seat', x[0].k === 'mp' ? 'MP seats' : 'ADUN seats'))).join('');
  return { F, all, need, total, pl, who, add, head, split };
})();
