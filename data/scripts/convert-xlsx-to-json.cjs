/**
 * Turns the representatives spreadsheets into the site's data:
 *
 *   src/data/seats.json    every seat, from the newest spreadsheet
 *   src/data/changes.json  what changed in each release, newest first
 *
 * Run with: npm run data:convert
 *
 * Releases are the files named YYYY.MM.xlsx in data/xlsx/. Each is compared with
 * the one before it, and the first with representative_2022.xlsx, so running this
 * again always gives the same result. Nothing is written if any check fails.
 */

'use strict';

const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const XLSX_DIR = path.join(__dirname, '../xlsx');
const OUT_DIR = path.join(__dirname, '../../src/data');
const FIRST_BASELINE = 'representative_2022.xlsx';
const TOTALS = { mp: 222, adun: 600 };

const STATE_PREFIX = {
  Perlis: 'PLS', Kedah: 'KDH', Kelantan: 'KTN', Terengganu: 'TRG', Penang: 'PNG', Perak: 'PRK',
  Pahang: 'PHG', Selangor: 'SGR', 'Kuala Lumpur': 'KUL', Putrajaya: 'PJY', 'Negeri Sembilan': 'NSN',
  Malacca: 'MLK', Johor: 'JHR', Labuan: 'LBN', Sabah: 'SBH', Sarawak: 'SWK',
};

const COLUMNS = [
  'Seat ID', 'State', 'Level', 'Federal code', 'State code', 'Seat', 'Name', 'Party', 'Gender',
  'Elected on', 'Phone', 'Email', 'Office address', 'Facebook', 'X / Twitter', 'Instagram',
  'Website', 'Last checked', 'Contact source', 'Polling districts',
];

// ---------------------------------------------------------------------------
// Reading cells
// ---------------------------------------------------------------------------

const text = val => {
  const s = String(val ?? '').trim();
  return /^n\/a$/i.test(s) ? '' : s;
};
const list = val => text(val).split(';').map(text).filter(Boolean);
const shortState = val => text(val).replace(/^Federal Territory of /, '');
// An MP seat is P161. An ADUN seat needs its state too, because every state has an N01.
const seatCode = (state, federal, stateSeat) => (stateSeat ? `${STATE_PREFIX[state]}-${stateSeat}` : federal);

function date(val) {
  if (val === '') return null;
  return typeof val === 'number' ? XLSX.SSF.format('yyyy-mm-dd', val) : text(val);
}

/** Every phone number in the cell, without fax numbers or notes such as staff names. */
function phones(val) {
  return list(val).flatMap(entry =>
    [...entry.matchAll(/(\+?\d[\d -]{6,}\d)\s*(fax)?/gi)].filter(m => !m[2]).map(m => m[1].trim()));
}
const isMobile = phone => /^(\+?6)?01/.test(phone.replace(/[ -]/g, ''));

/**
 * "Phone, Email: https://… (note); Facebook: https://…" as [{ details, url, note }].
 * "Facebook: copied from row SBH-P188, same person" as [{ details, sameAs: 'P188' }].
 * Returns null if any of the cell can't be read.
 */
function sources(val) {
  const cell = text(val);
  const copied = cell.match(/^([A-Z][A-Za-z, ]*): copied from row [A-Z]{3}-(P\d{3}), same person$/);
  if (copied) return [{ details: copied[1].split(', '), sameAs: copied[2] }];
  const found = [...cell.matchAll(/([A-Z][A-Za-z, ]*): (https?:\/\/[^\s;]+)(?: \((.*?)\))?(?=; [A-Z]|$)/g)]
    .map(([, details, url, note]) => ({ details: details.split(', '), url, ...(note && { note }) }));
  const rebuilt = found.map(s => `${s.details.join(', ')}: ${s.url}${s.note ? ` (${s.note})` : ''}`).join('; ');
  return rebuilt === cell ? found : null;
}

// ---------------------------------------------------------------------------
// Reading spreadsheets
// ---------------------------------------------------------------------------

function readRelease(file) {
  const sheet = XLSX.readFile(path.join(XLSX_DIR, file)).Sheets.Representatives;
  if (!sheet) stop(file, ['There is no "Representatives" sheet']);
  const [header] = XLSX.utils.sheet_to_json(sheet, { header: 1 });
  const missing = COLUMNS.filter(c => !header.includes(c));
  if (missing.length) stop(file, [`Missing columns: ${missing.join(', ')}`]);

  const problems = [];
  const withheld = [];
  const seats = XLSX.utils.sheet_to_json(sheet, { defval: '' }).map((row, i) => {
    const state = shortState(row.State);
    const level = text(row.Level).toLowerCase();
    const federalCode = text(row['Federal code']);
    const stateCode = text(row['State code']);
    const code = seatCode(state, federalCode, stateCode);
    const problem = msg => problems.push(`Row ${i + 2} (${code}): ${msg}`);

    const source = sources(row['Contact source']);
    // A mobile with no source may be someone's private number, so it stays off the site.
    const allPhones = phones(row.Phone);
    const hasPhoneSource = source?.some(s => s.url && s.details.includes('Phone'));
    const kept = hasPhoneSource ? allPhones : allPhones.filter(p => !isMobile(p));
    if (kept.length < allPhones.length) withheld.push(code);

    const seat = {
      code,
      level,
      federalCode,
      stateCode: stateCode || null,
      seat: text(row.Seat),
      state,
      name: text(row.Name) || null, // null means the seat is vacant
      party: text(row.Party) || null,
      gender: text(row.Gender) || null,
      electedOn: date(row['Elected on']),
      phone: kept,
      email: list(row.Email),
      address: text(row['Office address']) || null,
      facebook: list(row.Facebook),
      x: list(row['X / Twitter']),
      instagram: list(row.Instagram),
      website: list(row.Website),
      lastChecked: date(row['Last checked']),
      sources: source ?? [],
      // An MP's areas are the areas of the ADUN seats inside it, so they are kept only there.
      areas: level === 'adun' ? list(row['Polling districts']) : [],
    };

    if (!STATE_PREFIX[state]) problem(`unknown state "${state}"`);
    if (!TOTALS[level]) problem(`Level is "${row.Level}", not MP or ADUN`);
    if (!/^P\d{3}$/.test(federalCode)) problem(`bad federal code "${federalCode}"`);
    if (level === 'adun' ? !/^N\d{2}$/.test(stateCode) : stateCode) problem(`bad state code "${stateCode}"`);
    const seatId = [STATE_PREFIX[state], federalCode, stateCode].filter(Boolean).join('-');
    if (text(row['Seat ID']) !== seatId) problem(`Seat ID is "${row['Seat ID']}", but its codes make ${seatId}`);
    if (!seat.seat) problem('no seat name');
    if (seat.name && !(seat.party && seat.electedOn)) problem('has a name but no party or election date');
    if (!seat.name && (seat.party || seat.electedOn)) problem('has a party or election date but no name');
    for (const d of [seat.electedOn, seat.lastChecked]) {
      if (d && !/^\d{4}-\d{2}-\d{2}$/.test(d)) problem(`can't read the date "${d}"`);
    }
    if (!source) problem("can't read Contact source");
    return seat;
  });

  const codes = new Set();
  for (const { code } of seats) {
    if (codes.has(code)) problems.push(`Duplicate seat code: ${code}`);
    codes.add(code);
  }
  for (const [level, total] of Object.entries(TOTALS)) {
    const n = seats.filter(s => s.level === level).length;
    if (n !== total) problems.push(`Expected ${total} ${level.toUpperCase()} seats, found ${n}`);
  }
  for (const s of seats) {
    if (!codes.has(s.federalCode)) problems.push(`${s.code} is inside ${s.federalCode}, which has no MP row`);
  }
  if (problems.length) stop(file, problems);
  return { seats, withheld };
}

/** The 2022 spreadsheet has separate MP and ADUN sheets. Only what the change log compares is read. */
function readFirstBaseline() {
  const wb = XLSX.readFile(path.join(XLSX_DIR, FIRST_BASELINE));
  return ['MP', 'ADUN'].flatMap(name => XLSX.utils.sheet_to_json(wb.Sheets[name], { defval: '' })).map(row => ({
    code: seatCode(shortState(row.state), text(row.federalSeatCode), text(row.stateSeatCode)),
    name: text(row.name) || null,
    phone: phones(row.phoneNumber),
    email: list(row.email),
    address: text(row.address) || null,
  }));
}

function stop(file, problems) {
  console.error(`\nStopped: ${file} has ${problems.length} problem(s). Nothing was written.\n`);
  problems.forEach(p => console.error(`  - ${p}`));
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Change log
// ---------------------------------------------------------------------------

const nameKey = name => name.toLowerCase()
  .replace(/\b(mohammad|mohamad|mohamed|muhammad|muhamad|mohd|muhd|md)\b/g, 'mohd')
  .replace(/[^a-z@ ]/g, '');

function editDistance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

/** One person written two ways: a few letters apart, or one name containing all of the other. */
function samePerson(a, b) {
  const [x, y] = [nameKey(a), nameKey(b)];
  if (1 - editDistance(x, y) / Math.max(x.length, y.length) >= 0.8) return true;
  const [few, many] = [x, y].map(n => n.split(/[ @]+/).filter(Boolean)).sort((p, q) => p.length - q.length);
  return few.length > 1 && few.every(word => many.includes(word));
}

const DETAILS = ['phone', 'email', 'address'];
const has = val => (Array.isArray(val) ? val.length > 0 : Boolean(val));

function compare(before, after) {
  const old = new Map(before.map(s => [s.code, s]));
  const people = [];
  const contact = new Map();
  for (const seat of after) {
    const was = old.get(seat.code);
    if (!was) continue;
    if (!seat.name && was.name) {
      people.push({ type: 'vacant', code: seat.code, was: was.name });
    } else if (seat.name && seat.name !== was.name) {
      if (was.name && samePerson(was.name, seat.name)) {
        people.push({ type: 'spelling', code: seat.code, was: was.name, now: seat.name });
      } else {
        people.push({ type: 'new', code: seat.code, was: was.name, now: seat.name, electedOn: seat.electedOn });
      }
    }
    const added = DETAILS.filter(d => has(seat[d]) && !has(was[d])).length;
    if (added) {
      const entry = contact.get(seat.state) ?? { type: 'contact', state: seat.state, seats: 0, details: 0 };
      entry.seats += 1;
      entry.details += added;
      contact.set(seat.state, entry);
    }
  }
  const only = type => people.filter(p => p.type === type);
  return [
    ...only('vacant'),
    ...contact.values(),
    ...only('spelling'),
    ...only('new').sort((a, b) => b.electedOn.localeCompare(a.electedOn)),
  ];
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

const isRelease = f => /^\d{4}\.(0[1-9]|1[0-2])\.xlsx$/.test(f);
const spreadsheets = fs.readdirSync(XLSX_DIR);
// A release named 2028.1.xlsx would otherwise be skipped, leaving the site on older data
const misnamed = spreadsheets.filter(f => /^\d.*\.xlsx$/i.test(f) && !isRelease(f));
if (misnamed.length) {
  stop('data/xlsx', misnamed.map(f => `Rename "${f}": use the year and a two-digit month, like 2028.01.xlsx`));
}
const files = spreadsheets.filter(isRelease).sort();
if (!files.length) stop('data/xlsx', ['No spreadsheet named like 2027.01.xlsx']);

let before = readFirstBaseline();
let latest;
const releases = [];
for (const file of files) {
  latest = readRelease(file);
  const release = file.replace('.xlsx', '');
  // When the data was last worked on: the newest "Last checked" date in the file
  const date = latest.seats.map(s => s.lastChecked).filter(Boolean).sort().at(-1) ?? `${release.replace('.', '-')}-01`;
  releases.unshift({ release, date, changes: compare(before, latest.seats) });
  before = latest.seats;
}

// One record per line, so git shows which seats changed
const lines = records => `[\n${records.map(r => JSON.stringify(r)).join(',\n')}\n]`;
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, 'seats.json'), `${lines(latest.seats)}\n`);
fs.writeFileSync(
  path.join(OUT_DIR, 'changes.json'),
  `[\n${releases.map(r => `{"release":"${r.release}","date":"${r.date}","changes":${lines(r.changes)}}`).join(',\n')}\n]\n`,
);

const count = fn => latest.seats.filter(fn).length;
const { changes } = releases[0];
const kind = type => changes.filter(c => c.type === type);
console.log(`Imported ${files.at(-1)}`);
console.log(`  Seats: ${latest.seats.length} (${count(s => s.level === 'mp')} MPs, ${count(s => s.level === 'adun')} ADUNs), ${count(s => !s.name)} vacant`);
console.log(`  Changes: ${kind('new').length} new representatives, ${kind('vacant').length} newly vacant, ${kind('contact').reduce((n, c) => n + c.details, 0)} contact details added, ${kind('spelling').length} spellings corrected`);
console.log(`  Mobile numbers left out of ${latest.withheld.length} seats, because Contact source has no link for them: ${latest.withheld.join(', ')}`);
console.log('  Check that each of these is the same person, not a new one:');
kind('spelling').forEach(c => console.log(`    ${c.code}: ${c.was} -> ${c.now}`));
