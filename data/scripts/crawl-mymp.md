# crawl-mymp.cjs

Crawls [mymp.org.my](https://mymp.org.my) for every Member of Parliament's profile, extracts their contact / availability section, and writes the enriched `MP` sheet to a new xlsx so the original `representative_2022.xlsx` stays untouched.

---

## Prerequisites

- **Node.js** v18+ (uses the global `fetch`)
- **`xlsx`** and **`cheerio`** — both already listed in `package.json`; run `npm install` from the repo root if you haven't already.

---

## Usage

```bash
node data/scripts/crawl-mymp.cjs
# or
npm run data:crawl-mymp
```

No CLI arguments. The script reads from and writes to fixed paths (see [Input / Output](#input--output)). To change them, edit the constants at the top of `crawl-mymp.cjs` (`SITEMAP_URL`, `INPUT_XLSX`, `OUTPUT_XLSX`, `REQUEST_DELAY_MS`, `JITTER_MS`, `USER_AGENT`).

Expect a runtime of **~4 minutes** for 224 profiles (sequential requests, ~800 ms + jitter between fetches).

---

## Input / Output

| Direction | Path | Notes |
|---|---|---|
| Reads | `https://mymp.org.my/politicians/sitemap` | Single page listing every MP profile link |
| Reads | each `https://mymp.org.my/p/<slug>` | ~224 profiles, fetched one at a time |
| Reads | `data/xlsx/representative_2022.xlsx` (`MP` sheet) | Source workbook, **not modified** |
| Writes | `data/xlsx/representative_2022_with_contacts.xlsx` | Enriched copy of the workbook |

---

## What the script does

### 1. Fetch the sitemap

Pulls `https://mymp.org.my/politicians/sitemap` and extracts every `<a href="https://mymp.org.my/p/...">` link, deduplicated and sorted.

### 2. Fetch each profile

For each profile URL:

- HTTP GET with a research User-Agent.
- One automatic retry on network error or HTTP 5xx (with a 2 s backoff).
- 800 ms + 0–300 ms jitter between successful requests.

### 3. Parse the contact section

Each profile renders a `#availability` accordion containing label-value rows. The script reads:

| Profile label | Mapped to |
|---|---|
| `Laman Web` | `website` |
| `Facebook` (appears up to twice — personal + service centre) | `facebook` (collected into an array) |
| `Twitter` | `twitter/𝕏` |
| `Instagram` | `instagram` |
| `Talian` / `Talian Pusat Perkhidmatan` | `phoneNumber` |
| `E-mel` | `email` |
| `Alamat` | `address` |

The constituency P-code (e.g. `P063`) is extracted from the `#loyalty` section's `Nombor Kerusi` row and used as the join key (`federalSeatCode`).

### 4. Decode Cloudflare-protected emails

Email addresses on the site are obfuscated via Cloudflare's `data-cfemail` attribute. The script decodes them with the standard XOR scheme (first hex byte is the key; the rest are XOR'd against it). If decoding is unavailable it falls back to a `mailto:` href, then to plain visible text — but only if the text doesn't look like the obfuscated placeholder.

### 5. Normalise values

- URLs gain an `https://` prefix if missing (`normaliseUrl`).
- Phone numbers have whitespace stripped (`normalisePhone`).
- Duplicate Facebook URLs across the two sections are deduped.

### 6. Match by `federalSeatCode` and update the xlsx

- Loads `representative_2022.xlsx` and reads the `MP` sheet into a 2-D array.
- Appends `website` and `instagram` to the header row if they aren't already there (existing column indices stay stable).
- For each crawled profile, finds the row whose `federalSeatCode` matches the scraped P-code, then **overwrites** the seven contact columns. The `facebook` cell is written as `JSON.stringify([...])` because each MP can have two Facebook URLs.
- Writes the workbook to `data/xlsx/representative_2022_with_contacts.xlsx`.
- Prints a summary of profiles fetched, rows updated, unmatched scrapes, and any MP rows that received no scraped data.

---

## Output columns

| Column | Action | Notes |
|---|---|---|
| `address` | overwritten | plain string |
| `email` | overwritten | Cloudflare-decoded where applicable |
| `phoneNumber` | overwritten | whitespace stripped, otherwise as-is |
| `facebook` | overwritten | **JSON-stringified array**, e.g. `["https://www.facebook.com/a/","https://www.facebook.com/b/"]` |
| `twitter/𝕏` | overwritten | full URL |
| `website` | **new column** | full URL |
| `instagram` | **new column** | full URL |
| (all other columns) | untouched | `electedYear`, `state`, `name`, `party`, `gender`, `pollingDistricts`, etc. |

---

## Sample console output

```
Fetching sitemap …
Found 224 profile links

[  1/224] abdul-ghani-bin-ahmad         → P005 fb×1 tel em ad
[  2/224] abdul-hadi-bin-awang          → P037 fb×2 tw ig tel em ad
...
[224/224] zulkifli-bin-ismail           → P139 fb×1 tw ig tel ad

Loading xlsx …

========== Summary ==========
Profiles fetched : 224/224
Rows updated     : 224
Unmatched scrapes: 0
MP rows w/o data : 0
Output           : /…/data/xlsx/representative_2022_with_contacts.xlsx
```

The per-line tags (`web`, `fb×N`, `tw`, `ig`, `tel`, `em`, `ad`) indicate which fields were populated for each profile so you can spot abnormally sparse rows at a glance.

---

## Notes & caveats

- **Destructive on matched rows.** The seven contact columns are overwritten — any hand-curated values in the source xlsx are lost in the output. The original `representative_2022.xlsx` is preserved because the output goes to a separate file; merge manually when ready.
- **`facebook` column type changed.** Downstream consumers — [`convert-xlsx-to-json.cjs`](./convert-xlsx-to-json.cjs) and [`src/pages/RepresentativePage.jsx`](../../src/pages/RepresentativePage.jsx) — currently treat `facebook` as a plain string. They will need a small `JSON.parse` to render both URLs once you adopt the new xlsx.
- **Polite-crawling defaults** (`REQUEST_DELAY_MS = 800`, `JITTER_MS = 300`, `USER_AGENT`) live as constants near the top of the script. Tune in place if the upstream site asks you to slow down.
- **Sheet metadata.** The `MP` sheet is rebuilt via `XLSX.utils.aoa_to_sheet`, so any cell styling / column widths in the source file are not carried over. Data integrity is preserved; cosmetics are not.

---

## Troubleshooting

| Summary line | Meaning | Action |
|---|---|---|
| `Unmatched scrapes: N` with reason `no Nombor Kerusi on page` | Profile rendered without the `#loyalty` section. | Rare; usually a stub page. Inspect manually. |
| `Unmatched scrapes: N` with reason `no MP row matches` | Profile has a P-code that isn't in the xlsx — likely a by-election or vacated seat. | Decide whether to add a new row to `representative_2022.xlsx`. |
| `MP rows w/o data: N` | Rows in the xlsx whose `federalSeatCode` never appeared during the crawl. | The MP may have been removed from the site or the slug couldn't be parsed. |
| `FAILED <slug>: HTTP 5xx` | Upstream temporarily unavailable; retry exhausted. | Re-run the script; sequential fetches will re-attempt the same URLs. |
