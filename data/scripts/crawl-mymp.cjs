/**
 * crawl-mymp.cjs
 *
 * Crawls https://mymp.org.my for every MP profile in the sitemap, extracts the
 * contact / availability section, and writes the enriched MP sheet to
 *   data/xlsx/representative_2022_with_contacts.xlsx
 *
 * Rows are matched by `federalSeatCode` (the "Nombor Kerusi" P-code on each
 * profile). Existing values in the MP sheet are OVERWRITTEN.
 *
 * Two new columns are appended to the MP header row if missing:
 *   - website
 *   - instagram
 *
 * The `facebook` column is written as a JSON-stringified array because every
 * profile can have two Facebook URLs (personal + service-centre).
 *
 * Usage:
 *   node data/scripts/crawl-mymp.cjs
 */

'use strict';

const XLSX = require('xlsx');
const cheerio = require('cheerio');
const path = require('path');

const SITEMAP_URL = 'https://mymp.org.my/politicians/sitemap';
const PROFILE_BASE = 'https://mymp.org.my';
const XLSX_DIR = path.join(__dirname, '../xlsx');
const INPUT_XLSX = path.join(XLSX_DIR, 'representative_2022.xlsx');
const OUTPUT_XLSX = path.join(XLSX_DIR, 'representative_2022_with_contacts.xlsx');
const USER_AGENT =
  'whoadunit-www crawler (research; https://github.com/morgan-koh/whoadunit-www)';
const REQUEST_DELAY_MS = 800;
const JITTER_MS = 300;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const jitter = () => REQUEST_DELAY_MS + Math.floor(Math.random() * JITTER_MS);

async function fetchText(url, attempt = 1) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (!res.ok) {
      if (attempt < 2 && res.status >= 500) {
        await sleep(2000);
        return fetchText(url, attempt + 1);
      }
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.text();
  } catch (err) {
    if (attempt < 2) {
      await sleep(2000);
      return fetchText(url, attempt + 1);
    }
    throw err;
  }
}

// Cloudflare email-protection decoder.
// First byte (hex) is the XOR key; remaining bytes are XOR'd with it.
function decodeCfEmail(encoded) {
  if (!encoded || encoded.length < 4) return '';
  const key = parseInt(encoded.slice(0, 2), 16);
  let email = '';
  for (let i = 2; i < encoded.length; i += 2) {
    email += String.fromCharCode(parseInt(encoded.slice(i, i + 2), 16) ^ key);
  }
  return email;
}

function normaliseUrl(u) {
  if (!u) return '';
  const t = u.trim();
  if (!t) return '';
  if (t.startsWith('//')) return 'https:' + t;
  if (!/^https?:\/\//i.test(t)) return 'https://' + t;
  return t;
}

function normalisePhone(s) {
  if (!s) return '';
  return s.replace(/[\s ]+/g, '').trim();
}

async function getProfileLinks() {
  const html = await fetchText(SITEMAP_URL);
  const $ = cheerio.load(html);
  const set = new Set();
  $('a[href]').each((_, el) => {
    const href = $(el).attr('href') || '';
    const m = href.match(/^https?:\/\/mymp\.org\.my\/p\/([a-z0-9-]+)$/i);
    if (m) set.add(`${PROFILE_BASE}/p/${m[1].toLowerCase()}`);
  });
  return Array.from(set).sort();
}

function rowsOf($, sectionSelector) {
  const out = [];
  $(sectionSelector)
    .find('.row')
    .each((_, el) => {
      const $row = $(el);
      const label = $row.find('.stat-title').first().text().trim().replace(/\s+/g, ' ');
      const $value = $row.find('.stat').first();
      if (label && $value.length) out.push({ label, $value });
    });
  return out;
}

function getLink($value) {
  const $a = $value.find('a[href]').first();
  if (!$a.length) return '';
  return normaliseUrl($a.attr('href'));
}

function getEmail($value) {
  const $cf = $value.find('[data-cfemail]').first();
  if ($cf.length) {
    const decoded = decodeCfEmail($cf.attr('data-cfemail'));
    if (decoded) return decoded;
  }
  const $mailto = $value.find('a[href^="mailto:"]').first();
  if ($mailto.length) {
    return $mailto.attr('href').replace(/^mailto:/, '').trim();
  }
  const t = $value.text().trim();
  if (t && /@/.test(t) && !/\[email/i.test(t)) return t;
  return '';
}

function getPhone($value) {
  const $tel = $value.find('a[href^="tel:"]').first();
  if ($tel.length) {
    return normalisePhone($tel.attr('href').replace(/^tel:/, ''));
  }
  return normalisePhone($value.text());
}

function parseProfile(html) {
  const $ = cheerio.load(html);
  const data = {
    federalSeatCode: '',
    website: '',
    facebook: [],
    twitter: '',
    instagram: '',
    phoneNumber: '',
    email: '',
    address: '',
  };

  for (const { label, $value } of rowsOf($, '#availability')) {
    if (label === 'Laman Web') {
      data.website = data.website || getLink($value);
    } else if (label === 'Facebook') {
      const link = getLink($value);
      if (link) data.facebook.push(link);
    } else if (label === 'Twitter') {
      data.twitter = data.twitter || getLink($value);
    } else if (label === 'Instagram') {
      data.instagram = data.instagram || getLink($value);
    } else if (label === 'Talian' || label.startsWith('Talian')) {
      data.phoneNumber = data.phoneNumber || getPhone($value);
    } else if (label === 'E-mel') {
      data.email = data.email || getEmail($value);
    } else if (label === 'Alamat') {
      data.address =
        data.address || $value.text().trim().replace(/\s+/g, ' ');
    }
  }

  for (const { label, $value } of rowsOf($, '#loyalty')) {
    if (label === 'Nombor Kerusi') {
      const raw = $value.text().trim().toUpperCase();
      const m = raw.match(/P\.?\s*0*(\d{1,3})/);
      data.federalSeatCode = m ? 'P' + m[1].padStart(3, '0') : raw;
      break;
    }
  }

  // Dedupe facebook (some profiles repeat the same URL in both sections)
  data.facebook = Array.from(new Set(data.facebook));

  return data;
}

async function main() {
  console.log('Fetching sitemap …');
  const links = await getProfileLinks();
  console.log(`Found ${links.length} profile links\n`);

  const profiles = [];
  for (let i = 0; i < links.length; i++) {
    const url = links[i];
    const slug = url.split('/').pop();
    try {
      const html = await fetchText(url);
      const data = parseProfile(html);
      data._url = url;
      data._slug = slug;
      profiles.push(data);
      const fbSummary = data.facebook.length ? `fb×${data.facebook.length}` : 'fb×0';
      const parts = [
        data.federalSeatCode || '(no-code)',
        data.website ? 'web' : '',
        fbSummary,
        data.twitter ? 'tw' : '',
        data.instagram ? 'ig' : '',
        data.phoneNumber ? 'tel' : '',
        data.email ? 'em' : '',
        data.address ? 'ad' : '',
      ].filter(Boolean).join(' ');
      console.log(`[${i + 1}/${links.length}] ${slug.padEnd(40)} → ${parts}`);
    } catch (err) {
      console.error(`[${i + 1}/${links.length}] FAILED ${slug}: ${err.message}`);
    }
    if (i < links.length - 1) await sleep(jitter());
  }

  console.log('\nLoading xlsx …');
  const wb = XLSX.readFile(INPUT_XLSX);
  if (!wb.Sheets['MP']) throw new Error('MP sheet not found in input xlsx');
  const ws = wb.Sheets['MP'];
  const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
  if (!aoa.length) throw new Error('MP sheet is empty');

  const headers = aoa[0].map((h) => (h == null ? '' : String(h)));
  const codeIdx = headers.indexOf('federalSeatCode');
  if (codeIdx < 0) throw new Error('federalSeatCode column not found in MP sheet');

  function ensureCol(name) {
    let idx = headers.indexOf(name);
    if (idx < 0) {
      idx = headers.length;
      headers.push(name);
      for (let r = 1; r < aoa.length; r++) {
        while (aoa[r].length < headers.length) aoa[r].push('');
      }
    }
    return idx;
  }
  const iWebsite = ensureCol('website');
  const iInstagram = ensureCol('instagram');
  const iAddress = headers.indexOf('address');
  const iEmail = headers.indexOf('email');
  const iPhone = headers.indexOf('phoneNumber');
  const iFacebook = headers.indexOf('facebook');
  const iTwitter = headers.indexOf('twitter/𝕏');
  const iName = headers.indexOf('name');
  aoa[0] = headers;

  const codeToRow = new Map();
  for (let r = 1; r < aoa.length; r++) {
    const c = String(aoa[r][codeIdx] || '').trim();
    if (c) codeToRow.set(c, r);
  }

  let updated = 0;
  const unmatched = [];
  for (const p of profiles) {
    if (!p.federalSeatCode) {
      unmatched.push({ slug: p._slug, code: '', reason: 'no Nombor Kerusi on page' });
      continue;
    }
    const r = codeToRow.get(p.federalSeatCode);
    if (r === undefined) {
      unmatched.push({ slug: p._slug, code: p.federalSeatCode, reason: 'no MP row matches' });
      continue;
    }
    while (aoa[r].length < headers.length) aoa[r].push('');
    if (iWebsite >= 0) aoa[r][iWebsite] = p.website;
    if (iInstagram >= 0) aoa[r][iInstagram] = p.instagram;
    if (iFacebook >= 0) aoa[r][iFacebook] = JSON.stringify(p.facebook);
    if (iTwitter >= 0) aoa[r][iTwitter] = p.twitter;
    if (iPhone >= 0) aoa[r][iPhone] = p.phoneNumber;
    if (iEmail >= 0) aoa[r][iEmail] = p.email;
    if (iAddress >= 0) aoa[r][iAddress] = p.address;
    updated++;
  }

  const newWs = XLSX.utils.aoa_to_sheet(aoa);
  wb.Sheets['MP'] = newWs;
  XLSX.writeFile(wb, OUTPUT_XLSX);

  const visitedCodes = new Set(profiles.map((p) => p.federalSeatCode).filter(Boolean));
  const notVisited = [];
  for (const [c, r] of codeToRow.entries()) {
    if (!visitedCodes.has(c)) notVisited.push({ code: c, name: iName >= 0 ? aoa[r][iName] : '' });
  }

  console.log('\n========== Summary ==========');
  console.log(`Profiles fetched : ${profiles.length}/${links.length}`);
  console.log(`Rows updated     : ${updated}`);
  console.log(`Unmatched scrapes: ${unmatched.length}`);
  for (const u of unmatched) {
    console.log(`  - ${u.slug}${u.code ? ' (' + u.code + ')' : ''}: ${u.reason}`);
  }
  console.log(`MP rows w/o data : ${notVisited.length}`);
  for (const n of notVisited) {
    console.log(`  - ${n.code} ${n.name}`);
  }
  console.log(`Output           : ${OUTPUT_XLSX}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
