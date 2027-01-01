# Data Scripts

`npm run data:convert` turns the spreadsheet into the site's data. The other scripts here built the 2022 spreadsheet and are kept for reference.

```
data/xlsx/2027.01.xlsx          ← edit this
        ↓ npm run data:convert
src/data/seats.json             ← all 822 seats
src/data/changes.json           ← what changed in each release
```

Don't edit the two JSON files by hand: the next import overwrites them.

---

## Updating the data

- **To correct a mistake:** edit the newest spreadsheet and run `npm run data:convert`.
- **To publish a new release:** copy the newest spreadsheet, name it after the month, with two digits (`2027.02.xlsx`, not `2027.2.xlsx`), edit the copy and run `npm run data:convert`. Keep the older files: the change log is made by comparing each release with the one before it.

Then read what the command prints:

- **Spellings corrected.** The script decides whether a changed name is the same person or someone new by how alike the names are. Check each pair it lists.
- **Mobile numbers left out.** A mobile number is published only if `Contact source` has a link for `Phone`. To publish one, confirm it is a public office number, then add the link.

The import stops, and writes nothing, if a release's file name isn't a year and two-digit month, a seat is duplicated, the totals aren't 222 MPs and 600 ADUNs, or a code, date or source can't be read.

---

## Spreadsheet columns

One sheet, `Representatives`, with one row per seat. Separate several values with `;`.

| Column | Notes |
|---|---|
| `Seat ID` | State, federal code and state code, such as `JHR-P161-N13`. Must agree with the other columns. |
| `State`, `Level`, `Federal code`, `State code`, `Seat` | `Level` is `MP` or `ADUN`. `State code` is blank for MPs. |
| `Name`, `Party`, `Gender`, `Elected on` | Leave all four blank for a vacant seat. Keep the row. |
| `Phone`, `Email`, `Office address`, `Facebook`, `X / Twitter`, `Instagram`, `Website` | Leave blank if unknown. |
| `Last checked` | The date someone last checked the row |
| `Contact source` | `Phone, Email: https://… (note); Facebook: https://…` or `Facebook: copied from row SBH-P188, same person` |
| `Polling districts` | Published for ADUN seats only, since an MP's areas are the same ones combined |
| `Needs update` | Not imported |

---

## What comes out

**`seats.json`** is a list with one object per seat.

- `code` is permanent and is used in the page address: `P161` for an MP seat, `JHR-N13` for an ADUN seat.
- `name` is `null` when the seat is vacant.
- `federalCode` links an ADUN seat to its MP seat.
- `areas` is the polling districts.

The build also turns this file into the public downloads, in [`src/site/downloads.js`](../../src/site/downloads.js). `gender` is left out of them, as it was guessed from names.

**`changes.json`** is a list of releases, newest first. Each has a `date`, which is the newest `Last checked` date in that spreadsheet, and a list of `changes`:

| `type` | Meaning |
|---|---|
| `vacant` | The seat had someone and is now empty |
| `new` | Someone different holds the seat |
| `spelling` | The same person, with the name corrected |
| `contact` | For one state, how many phone numbers, emails and office addresses were filled in, and for how many seats |

---

## Older scripts

These made and filled in `representative_2022.xlsx`, which the first release is compared with.

| Script | What it does |
|---|---|
| `create-base-xlsx.cjs`, `generate-base-xlsx.cjs` | Make `representative_base.xlsx` |
| `mw-to-xlsx.cjs` | Turns a Wikipedia results page into a spreadsheet. See [`mw-to-xlsx.md`](./mw-to-xlsx.md). |
| `crawl-mymp.cjs` | Collects MP contact details from `mymp.org.my`. See [`crawl-mymp.md`](./crawl-mymp.md). |
| `parse-wip-pahang.cjs`, `update_gender.py` | One-off fixes |
