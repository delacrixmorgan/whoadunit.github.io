// Shared by all three proposals: data, search, saving, sharing, suggesting.
const W = (() => {
  const REPO = 'https://github.com/delacrixmorgan/whoadunit.github.io/issues/new';
  const SITE = 'whoadunit.my/rep/'; // proposed address, not live yet
  const FT = ['Kuala Lumpur', 'Putrajaya', 'Labuan'];
  const STATES = ['Perlis','Kedah','Penang','Perak','Kelantan','Terengganu','Pahang','Selangor','Kuala Lumpur','Putrajaya','Negeri Sembilan','Malacca','Johor','Labuan','Sabah','Sarawak'];
  const FIELD = { ph: 'phone number', em: 'email', ad: 'office address' };
  // Draft guidance. Council or agency first, then the representative who can push.
  const ISSUES = [
    { id:'who',    t:'Just show me who they are', q:'know who they are', go:'both' },
    { id:'drain',  t:'Blocked drain', q:'fix a blocked drain', go:'adun', f:'Your local council', w:'Drains on local streets are usually the council’s job. Ask for a report number.' },
    { id:'road',   t:'Pothole', q:'report a pothole', go:'adun', f:'Your local council, or JKR', w:'Councils look after neighbourhood streets. JKR looks after main state and federal roads.' },
    { id:'bin',    t:'Rubbish not collected', q:'get rubbish collected', go:'adun', f:'Your local council', w:'The council or its waste contractor runs collection.' },
    { id:'light',  t:'Street light out', q:'fix a street light', go:'adun', f:'Your local council', w:'Note the number on the lamp post before you call.' },
    { id:'water',  t:'No water', q:'get the water back on', go:'adun', f:'Your water company', w:'Check for a planned cut first, then report it.' },
    { id:'land',   t:'Land or property title', q:'sort out a land title', go:'adun', f:'Your state land office', w:'Land is a state matter, handled by the Pejabat Tanah.' },
    { id:'flood',  t:'Flooding', q:'get help after a flood', go:'adun', f:'999, if anyone is in danger', w:'Then the district office or Welfare Department (JKM) for shelter and aid.' },
    { id:'school', t:'School problem', q:'fix a problem at a school', go:'mp', f:'The school, then the district education office', w:'Schools are run by the federal Ministry of Education.' },
    { id:'clinic', t:'Clinic or hospital', q:'raise a hospital problem', go:'mp', f:'The hospital or clinic', w:'Public healthcare is run by the federal Ministry of Health.' },
    { id:'cost',   t:'Prices and taxes', q:'talk about prices and taxes', go:'mp' },
    { id:'net',    t:'Poor internet coverage', q:'get better internet', go:'mp', f:'Your provider, then MCMC', w:'MCMC is the federal regulator and tracks coverage by place.' },
    { id:'ic',     t:'MyKad or citizenship', q:'sort out a MyKad problem', go:'mp', f:'The National Registration Department (JPN)', w:'Identity and citizenship are federal matters.' },
  ];
  let seats = [], log = [], by = {}, idx = [];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const alias = [[/\b(kampong|kg|kpg)\b/g,'kampung'],[/\b(sg|sungei)\b/g,'sungai'],[/\b(bkt)\b/g,'bukit'],[/\b(tmn)\b/g,'taman'],[/\b(section|sek|sec)\b/g,'seksyen'],[/\b(jln)\b/g,'jalan'],[/\b(tanjong|tg|tjg)\b/g,'tanjung'],[/\bgunong\b/g,'gunung'],[/\bmelaka\b/g,'malacca'],[/\bpulau pinang\b/g,'penang'],[/\bkl\b/g,'kuala lumpur']];
  const norm = s => { s = ' ' + s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); alias.forEach(([a,b]) => s = s.replace(a,b)); return s.replace(/([a-z])\s+(?=\d)/g,'$1').trim(); };
  const role = s => s.k === 'mp' ? 'MP' : 'ADUN';
  const mpOf = s => by[s.f];
  const adunsOf = f => seats.filter(s => s.k === 'adun' && s.f === f);
  const link = s => '#rep-' + s.id.toLowerCase();
  const isFT = s => FT.includes(s.st);
  const fmt = d => { if (!d) return ''; const [y,m,a] = d.split('-').map(Number); return a + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1] + ' ' + y; };
  const gapsOf = s => s.n ? Object.keys(FIELD).filter(f => !s[f]) : [];

  async function load() {
    [seats, log] = await Promise.all(['seats.json','log.json'].map(u => fetch(u).then(r => r.json())));
    seats.forEach(s => by[s.id] = s);
    seats.forEach(s => {
      idx.push({ k: norm(s.s), label: s.s, sub: (s.k === 'mp' ? 'Parliament seat ' : 'State seat ') + s.c + ', ' + s.st, s, w: 0 });
      idx.push({ k: norm(s.c), label: s.c + ' ' + s.s, sub: role(s) + ' seat, ' + s.st, s, w: 1 });
      if (s.n) idx.push({ k: norm(s.n), label: s.n, sub: role(s) + ' for ' + s.s + ', ' + s.st, s, w: 2 });
      new Set(s.pd || []).forEach(p => { if (norm(p) !== norm(s.s)) idx.push({ k: norm(p), label: p, sub: 'in ' + s.s + ', ' + s.st, s, w: 1 }); });
    });
    seats.filter(s => s.k === 'mp' && isFT(s)).forEach(s => idx.push({ k: norm(s.st + ' ' + s.s), label: s.s, sub: 'Parliament seat ' + s.c + ', ' + s.st, s, w: 3 }));
    return W;
  }
  function search(q, max = 7) {
    const n = norm(q); if (n.length < 2) return [];
    const hits = [];
    for (const e of idx) {
      const p = e.k.indexOf(n); if (p < 0) continue;
      const end = !/[a-z0-9]/.test(e.k[p + n.length] || ' ') ? 0 : .5, r = e.k === n ? 0 : (p === 0 ? 1 : e.k[p-1] === ' ' ? 2 : 4) + end;
      hits.push([r * 10 + e.w + e.k.length / 100, e]);
    }
    const seen = new Set();
    return hits.sort((a,b) => a[0]-b[0]).map(h => h[1]).filter(e => { const k = e.label + e.s.id; return !seen.has(k) && seen.add(k); }).slice(0, max);
  }
  // Combobox on an existing input + listbox
  function combo(input, list, pick) {
    let res = [], at = -1;
    const draw = () => {
      const q = input.value.trim();
      list.innerHTML = res.length ? res.map((e,i) => `<li role="option" id="${list.id}-${i}" data-i="${i}" aria-selected="${i===at}"><b>${esc(e.label)}</b><span>${esc(e.sub)}</span></li>`).join('')
        : `<li class="none">No match for “${esc(q)}”. Try a nearby town, or your seat name from your voter record.</li>`;
      list.hidden = q.length < 2; input.setAttribute('aria-expanded', !list.hidden);
      at >= 0 ? input.setAttribute('aria-activedescendant', list.id + '-' + at) : input.removeAttribute('aria-activedescendant');
    };
    const choose = i => { const e = res[i]; if (!e) return; list.hidden = true; input.setAttribute('aria-expanded', false); input.value = e.label; pick(e.s, e.label); };
    input.addEventListener('input', () => { res = search(input.value); at = -1; draw(); });
    input.addEventListener('focus', () => input.select());
    input.addEventListener('keydown', ev => {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); if (res.length) { at = (at + (ev.key === 'ArrowDown' ? 1 : -1) + res.length) % res.length; draw(); } }
      else if (ev.key === 'Enter') { ev.preventDefault(); if (!list.hidden) choose(Math.max(at, 0)); }
      else if (ev.key === 'Escape') { list.hidden = true; input.setAttribute('aria-expanded', false); }
    });
    list.addEventListener('pointerdown', ev => { const li = ev.target.closest('[data-i]'); if (li) { ev.preventDefault(); choose(+li.dataset.i); } });
    input.addEventListener('blur', () => { list.hidden = true; input.setAttribute('aria-expanded', false); });
  }
  const KEY = 'whoadunit-reps';
  const saved = () => { try { const v = by[localStorage.getItem(KEY)]; return v || null; } catch { return null; } };
  const save = s => { try { s ? localStorage.setItem(KEY, s.id) : localStorage.removeItem(KEY); return true; } catch { return false; } };

  function toast(m) { let t = document.getElementById('toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role','status'); document.body.append(t); } t.textContent = m; t.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => t.className = '', 2200); }
  async function copy(txt, msg = 'Copied') { try { await navigator.clipboard.writeText(txt); toast(msg); } catch { toast('Copy is blocked here. Select the text instead.'); } }

  let art = () => '';
  const dlg = () => { let d = document.getElementById('dlg'); if (!d) { d = document.createElement('dialog'); d.id = 'dlg'; d.setAttribute('aria-labelledby','dlg-t'); document.body.append(d); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); } return d; };
  function share(s) {
    const url = SITE + s.id, who = s.n ? `${s.n} is the ${role(s)} for ${s.s}.` : `${s.s} has no ${role(s)} right now.`;
    const txt = `${who} Find yours: https://${url}`;
    const d = dlg();
    d.innerHTML = `<div class="dbox"><button class="x" data-close aria-label="Close">×</button><h2 id="dlg-t">Share this profile</h2>
      <div class="card-prev ${s.k}">${art(s)}<div><b>${esc(s.n || 'Seat vacant')}</b><span>${role(s)} for ${esc(s.s)}, ${esc(s.st)}</span></div></div>
      <p class="url">${esc(url)}</p>
      <div class="row"><button class="btn" data-c>Copy link</button><a class="btn alt" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">Send on WhatsApp</a></div>
      <p class="fine">Prototype: this address starts working after launch. It belongs to the seat, so the link still works when someone new is elected.</p></div>`;
    d.querySelector('[data-c]').onclick = () => copy('https://' + url, 'Link copied'); d.showModal();
  }
  function suggest(s, field = '') {
    const opts = { ph:'Phone number', em:'Email', ad:'Office address', name:'Name or party', other:'Something else' };
    const d = dlg();
    d.innerHTML = `<div class="dbox"><button class="x" data-close aria-label="Close">×</button><h2 id="dlg-t">Suggest a change</h2><p>${esc(s.n || 'Vacant seat')}, ${role(s)} for ${esc(s.s)}</p>
      <fieldset><legend>What should change?</legend><div class="chips">${Object.entries(opts).map(([k,v]) => `<label><input type="radio" name="sf" value="${k}" ${k === (field || 'ph') ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div></fieldset>
      <label class="fl" for="sv">The correct detail</label><input id="sv" autocomplete="off" placeholder="Type or paste it here">
      <label class="fl" for="ss">Where did you find it?</label><input id="ss" autocomplete="off" placeholder="A link, or “called the office”">
      <div class="row"><a class="btn" id="sg" target="_blank" rel="noopener">Continue on GitHub</a></div>
      <p class="fine">Opens a filled-in GitHub issue for you to check and post. You need a free GitHub account, and issues are public.</p></div>`;
    const upd = () => { const f = opts[d.querySelector('[name=sf]:checked').value], v = d.querySelector('#sv').value, src = d.querySelector('#ss').value;
      d.querySelector('#sg').href = REPO + '?title=' + encodeURIComponent(`[${s.id}] ${f} for ${s.s}`) + '&body=' + encodeURIComponent(`Seat: ${s.id} ${s.s}, ${s.st}\nRepresentative: ${s.n || 'Vacant'}\nWhat should change: ${f}\nCorrect detail: ${v}\nSource: ${src}\n`); };
    d.oninput = upd; upd(); d.showModal();
  }
  // Any element with data-share / data-suggest / data-copy works everywhere
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-share],[data-suggest],[data-copy]'); if (!t) return;
    if (t.dataset.share) share(by[t.dataset.share]);
    else if (t.dataset.suggest) suggest(by[t.dataset.suggest], t.dataset.field);
    else copy(t.dataset.copy);
  });
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const rng = str => { let a = hash(str); return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const tel = p => 'tel:' + p.replace(/[^\d+]/g, '');
  const updates = () => { // newest first, contacts grouped by state
    const n = log.filter(l => l.t === 'new'), v = log.filter(l => l.t === 'vacant').sort((a,b) => (a.id[0] === 'P' && a.id[1] !== 'L' ? 0 : 1) - (b.id[0] === 'P' && b.id[1] !== 'L' ? 0 : 1)), c = log.filter(l => l.t === 'contact').sort((a,b) => b.f - a.f), sp = log.filter(l => l.t === 'spell');
    return { n, v, c, sp, fields: c.reduce((a,b) => a + b.f, 0) };
  };
  return { load, search, combo, saved, save, share, suggest, copy, toast, esc, slug, role, mpOf, adunsOf, link, isFT, fmt, gapsOf, rng, tel, updates, STATES, FT, ISSUES, FIELD,
    get seats() { return seats; }, get by() { return by; }, set art(f) { art = f; } };
})();
