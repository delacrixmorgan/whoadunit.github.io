# Redesign plan

Rebuild Whoadunit as the **Ticket counter** design, with **Open room** as the States page.

- **Design to build from:** [Ticket counter prototype](https://claude.ai/artifact/XEKMZGuyDiVuip9UmomWG2) (private link)
- **Data to build from:** the January 2027 spreadsheet, `2027.01.xlsx` (822 seats: 222 MPs, 600 ADUNs)
- **Where the work happens:** a `redesign` branch. Anything pushed to `main` goes live straight away, so `main` stays untouched until step 11.

## How we use this file

1. Work on one step at a time, in order.
2. A step is finished when everything under "Done when" is true.
3. Tick its boxes, update the table below, then review it together before starting the next step.

| Step | What | Status |
|---|---|---|
| 1 | Set up the branch | Ready to commit: waiting for the OK to make the spreadsheet public |
| 2 | Import the new data | Done |
| 3 | Give every page a real address | Done |
| 4 | Build the look and shared pieces | Done |
| 5 | Homepage: search and tickets | Done |
| 6 | Seat pages | Done |
| 7 | States pages | Done |
| 8 | Who to call, Updates, Help out, About | Done |
| 9 | Old links and clean-up | Done |
| 10 | Checks | Done, except listening with a screen reader |
| 11 | Review and launch | Not started |

## Decisions

### Agreed

- Show only the current MP and ADUN for each seat.
- Finding your MP and ADUN is the starting point.
- Keep the current colours, with new type (Gabarito for headings, Figtree for text).
- Generated tile artwork for each seat, no photos. Party shown as plain text.
- Suggested changes go to GitHub issues.
- Extras: "Who to call", saved reps, and helping to fill missing details.
- On the States page, the seat name comes first and the representative second.
- On the missing-details page, visitors pick the kind of detail they know first, then the seat ("What do you know").
- English only for now.

### Still to confirm

Each has a default, which we use unless you change it.

| Question | Default | Needed by |
|---|---|---|
| Does the representative stay first on tickets and profiles? | Yes | Step 4 |
| What happens to Learn and Methodology? | Merge into one short About page | Step 8 |
| What happens to the message templates? | Remove them | Step 9 |
| Is it fine for Malay to disappear for now? The live site has it. | Yes, with text kept in one file so it can return under `/ms/` | Step 9 |
| Launch on the GitHub address or `whoadunit.my`? | GitHub address first, domain later | Step 11 |

## Addresses

| Address | Page |
|---|---|
| `/` | Homepage |
| `/states/` | All states |
| `/states/selangor/` | One state (16 pages) |
| `/rep/P161/`, `/rep/JHR-N13/` | One seat (822 pages) |
| `/updates/` | Every change |
| `/help/` | Missing details: pick a state |
| `/help/sabah/` | One state's missing details (16 pages) |
| `/about/` | What MPs and ADUNs do, sources and method |

That is 859 pages. A seat's address never changes, even when someone new is elected.

---

## Step 1: Set up the branch

- [x] Create the `redesign` branch
- [x] Save the prototype's source in `design/prototype/`, so the build doesn't depend on a private link
- [x] Add the new spreadsheet to `data/xlsx/`
- [x] Confirm the current site still builds before anything changes

**Done when:** the branch builds, and the design and spreadsheet are both in it.

**Needs from you:** confirm the spreadsheet can be public. This repo is public, so everything in the file will be too.

## Step 2: Import the new data

- [x] Rewrite `data/scripts/convert-xlsx-to-json.cjs` for the new format: one `Representatives` sheet in place of separate MP and ADUN sheets
- [x] Keep vacant seats. The current script drops any row without a name.
- [x] Bring in the new columns: Instagram, website, last checked and contact source
- [x] Give each seat its permanent code, such as `P161` or `JHR-N13`
- [x] Stop the import if there are duplicate codes, or totals other than 222 MPs and 600 ADUNs
- [x] Record what changed since the last import in a change log file
- [x] Fix the `data:split` and `data:manifest` commands in `package.json`, which point to a folder that doesn't exist, or remove them

**Done when:** one command turns the spreadsheet into site data. All 822 seats are there, 8 of them vacant, and the change log matches the prototype's.

**How it works now:** `npm run data:convert` writes `src/data/seats.json` and `src/data/changes.json`. See [`data/scripts/README.md`](data/scripts/README.md).

**Decided:**

- The change log differs from the prototype's in one place. The prototype lists Martin Ben (`SWK-N22`, Kedup) as new, but he already held the seat, as "Maclaine Ben @ Martin Ben". We record a corrected name instead, so there are 72 new representatives, not 73.
- 34 seats list a mobile number with no source. Those numbers stay off the site until someone confirms they are public office numbers. Office landlines in the same rows are kept.

## Step 3: Give every page a real address

Today only the homepage loads normally. Every other address returns "404 not found" before a script redirects the visitor, so shared links and search engines miss them.

- [x] Generate an HTML file for every page when the site builds
- [x] Give each page its own title, description and share text
- [x] Keep the site address in one setting. This also fixes the doubled folder name in `src/hooks/usePageMeta.js`.
- [x] Generate the sitemap from the same list of pages

**Done when:** a build produces all 859 pages as simple placeholders, and each opens directly with its own title.

**How it works now:** `npm run build` writes one HTML file for each page listed in [`src/site/pages.js`](src/site/pages.js), and makes the sitemap from the same list. The site address is `SITE_URL` in [`src/site/config.js`](src/site/config.js).

**Decided:** the old pages still open at their old addresses, such as `/find`, until Step 9. They load separately, so they don't slow the new pages. The old homepage and `/about` have made way for the new ones.

## Step 4: Build the look and shared pieces

- [x] Colours, type and spacing from the prototype
- [x] Header, footer and buttons
- [x] The ticket, in MP green and ADUN violet, including the vacant version
- [x] Tile artwork drawn from the seat code
- [x] Share: the phone's own share menu where there is one, otherwise copy link and WhatsApp
- [x] Suggest a change: a short form that opens a filled-in GitHub issue in this repo

**Done when:** each piece matches the prototype on desktop and phone.

**How it works now:** run `npm run dev` and open `/whoadunit.github.io/pieces/` to see every piece on one page. That page is only for checking, so the build leaves it out. The look is in [`src/site/site.css`](src/site/site.css), and the words on the shared pieces are in [`src/site/text/en.js`](src/site/text/en.js).

**Decided:**

- The representative comes first on tickets, which was the default.
- The suggestion form can't be sent until "The correct detail" is filled in. The prototype allowed empty suggestions.
- On computers, Share always opens our own pop-up, even in browsers that have a share menu.

## Step 5: Homepage: search and tickets

- [x] Search by neighbourhood, seat, code or representative, including common short forms such as "Kg" and "Tmn"
- [x] Load search data only when someone starts to search, so the page opens quickly
- [x] Print the MP and ADUN tickets for the chosen area
- [x] Ask which part of the area someone lives in when an MP seat has several ADUNs
- [x] Remember my reps, saved on the visitor's own device
- [x] Say clearly that Kuala Lumpur, Putrajaya and Labuan have no ADUN, and can't be searched by neighbourhood yet
- [x] Floor plan of the states

**Done when:** "SS 2", "Skudai", a seat code and a representative's name each find the right person, using only a keyboard as well as by touch.

**Optional, from you:** neighbourhood names for the 13 federal territory seats.

**How it works now:** the page is [`src/site/Home.jsx`](src/site/Home.jsx). The build also writes `seats.json`, which the page fetches as it opens, to show the visitor's saved reps or, if they have none, a random ADUN and their MP. To teach the search a new short form, add it to `SPELLINGS` in [`src/site/search.js`](src/site/search.js).

**Decided:**

- Older spellings match newer ones, such as "Ayer" and "Air", or "Telok" and "Teluk".
- The list shows seven suggestions, or more when several places match exactly. "Kuala Lumpur" lists all 11 of its seats, and "N35" lists that seat number in every state.
- A line under the search box explains that Kuala Lumpur, Putrajaya and Labuan have no ADUN and need a seat name. The prototype didn't have it.
- Saving keeps only the seat code, so returning visitors always see whoever holds the seat now.
- "Who to call", "Updates" and "Help out" in the menu lead nowhere on the homepage until their sections are built in Step 8.

## Step 6: Seat pages

- [x] Ticket, contact details with copy buttons, and social links
- [x] The other representatives for the same area
- [x] Election date, last checked date and source
- [x] "Add it" beside each missing detail, in place of "N/A"
- [x] A clear page for vacant seats
- [x] Links back to the homepage and to the state

**Done when:** all 822 pages open directly. We check an MP, an ADUN, a vacant seat, a federal territory seat and one with missing details.

**How it works now:** the page is [`src/site/Profile.jsx`](src/site/Profile.jsx), and its words are under `profile` in [`src/site/text/en.js`](src/site/text/en.js). To look at the ones we checked, run `npm run dev` and open `/whoadunit.github.io/rep/` followed by `P107/` (MP with a missing email), `SGR-N35/` (ADUN), `PLS-N03/` (vacant) or `P118/` (vacant, federal territory).

**Decided:**

- Sources are a short list of which details came from which site. The prototype had one "See the source" link, but 272 seats have more than one source.
- An address with two offices shows as two, each with its own Copy button.
- Vacant seats in federal territories don't suggest asking an ADUN, as there isn't one.
- On a vacant seat, "Suggest a change" starts on "Name or party".

**Fixed in the spreadsheet in Step 10:** `P063` had the phone number `+052150663`, which couldn't be dialled as written, and the website for `SWK-N06` was a cut-off link to a federal gazette file. Both are now blank until someone finds the right ones.

## Step 7: States pages

- [x] Floor plan with MP and ADUN counts for all 16 states
- [x] The open state beside it on desktop, and below it on phones
- [x] Seat name first, representative second
- [x] Filters: Both, MPs, ADUNs
- [x] Moving between states keeps the plan in place and updates the address

**Done when:** every state opens directly from its own link and nothing is cut off on a phone.

**How it works now:** the page is [`src/site/States.jsx`](src/site/States.jsx), and its words are under `states` in [`src/site/text/en.js`](src/site/text/en.js). It shares the floor plan with the homepage. Picking a state swaps the list using the same `seats.json` file as the search. If that file can't load, the state's own page opens instead.

**Decided:**

- `/states/` opens the visitor's saved state. If they have none, it shows the country's totals and empty seats, so it isn't a copy of Selangor's page. The address stays `/states/` until they pick one.
- The chosen filter stays on when moving to another state.
- The browser's Back button returns to the state they were looking at before.

## Step 8: Who to call, Updates, Help out, About

- [x] Who to call: pick a problem and see who to contact first, then who to go to next
- [x] Updates: the latest on the homepage and the full list at `/updates/`
- [x] Help out: every state with how many details it is missing
- [x] Each state's missing details, using the "What do you know" design:
  - [x] Three counters for phone numbers, email addresses and office addresses, each showing how many we already have
  - [x] Choosing a counter lists only the seats that need that detail, starting with the kind missing most
  - [x] MP seats in green, then ADUN seats in violet, with the seat name first
  - [x] Choosing a seat opens the suggestion form with the right field already picked
  - [x] A clear message when a state has nothing missing for that kind
- [x] About: what MPs and ADUNs do, sources and method, on one short page

**Done when:** all four work from the homepage and match the prototype. On the missing-details pages, we check Sabah (194 missing) and Perlis (2 missing), on desktop and phone. About has no prototype, so we review its wording and layout together.

**How it works now:** the pages are [`WhoToCall.jsx`](src/site/WhoToCall.jsx), [`Updates.jsx`](src/site/Updates.jsx), [`HelpOut.jsx`](src/site/HelpOut.jsx) and [`About.jsx`](src/site/About.jsx) in `src/site/`. Their words are under `who`, `updates`, `help` and `about` in [`src/site/text/en.js`](src/site/text/en.js). The counts and lists come from the data each time the site builds.

**Decided:**

- "Who to call" names the area it is showing, with a "Change area" link. Before anyone searches, it shows the same random example as the tickets.
- "Who to call" gives different advice by state where it needs to: who collects rubbish, who fixes street lights, what the council is called, and who handles land. Flooding doesn't tell people to wait two weeks.
- The footer says profiles show sources and check dates "where we have them", as some seats have neither.
- The import now records a date for each release: the newest "Last checked" date in the spreadsheet. Updates uses it for everything except new representatives, which show election day.
- Updates says it lists new representatives, empty seats, corrected names and added details. The prototype said "every edit", but changed numbers and changes of party aren't recorded.
- The footer links to About.
- About credits Wikipedia for all names, parties and election dates, including the January 2027 ones.
- About tells people to try the council or office in charge first, the same as "Who to call".

**How we checked "Who to call":** against public sources on 31 December 2026. Nobody who works in local government has read it, so correct it if someone who does spots a mistake.

| Advice | Source |
|---|---|
| SWCorp runs collection in Johor, Kedah, Malacca, Negeri Sembilan, Pahang, Perlis, Kuala Lumpur and Putrajaya | [Bernama, quoting SWCorp](https://bernama.com/bm/news.php?id=2520230) |
| Concrete posts with a TNB logo are TNB's, on 15454 | [TNB](https://www.tnb.com.my/residential/apply-for-streetlights), [Seberang Perai council](https://mbsp.gov.my/index.php/en/services/mpsp-facilities/street-lighting) |
| MyJalan passes on reports about state and council roads | [Paul Tan, quoting the works ministry](https://paultan.org/2025/08/07/aplikasi-myjalan-terima-39371-aduan-kerosakan-jalan-raya-antara-ogos-2023-30-jun-2025-kem-kerja-raya) |
| KPDN takes price complaints | [KPDN](https://www.kpdn.gov.my/en/consumerism/hak-pengguna/consumer-complaints) |
| Try your internet provider before MCMC | [SoyaCincau](https://soyacincau.com/2023/06/27/not-happy-with-4g-5g-fibre-or-courier-service-mcmc-wants-you-to-report-it-on-their-new-consumer-redress-portal/) |

We found no single official rule for drains, so that advice says to ask who looks after it. The advice on water, land, floods, schools, clinics and MyKad follows which level of government runs each one, and has no source listed.

## Step 9: Old links and clean-up

- [x] Redirect old seat links, such as `/representative/2022/P145/N13`, to the new pages
- [x] Redirect `/find`, `/learn`, `/methodology` and `/volunteer`
- [x] Keep the older redirects in `src/App.jsx` working: `/directory`, `/statistics`, `/data-methodology`, `/seat/…` and `/profile/…`
- [x] Remove the old pages, styles, Malay text and message templates, along with `src/old-site.jsx` and the redirect script in `index.html`
- [x] Remove `recharts` and `lucide-react`, which nothing uses
- [x] Update `README.md`, `PRODUCT.md` and `DESIGN.md`

**Done when:** old links reach the right page and no unused code is left.

**How it works now:** old addresses have no page of their own, so GitHub Pages answers them with `404.html`. A short script there, from [`src/site/oldLinks.js`](src/site/oldLinks.js), sends each one to its new page. Any other wrong address shows a "We can't find that page" message, from [`src/site/NotFound.jsx`](src/site/NotFound.jsx). `npm run dev` and `npm run preview` do the same, so old links can be tried before launch.

| Old address | Goes to |
|---|---|
| `/representative/2022/P145/N13`, `/profile/2022/P145/N13` | `/rep/JHR-N13/` (any year works) |
| `/representative/2022/P145`, `/profile/2022/P145`, `/seat/P145` | `/rep/P145/` |
| `/find`, `/directory`, `/statistics` | `/` |
| `/find?state=Selangor` | `/states/selangor/` |
| `/learn` | `/about/` |
| `/methodology`, `/data-methodology` | `/about/#sources` |
| `/volunteer` | `/help/` |

**How we checked:** we ran the redirect script on every old seat link, for all 822 seats and each election year the old site used. All of them reach the right seat.

**Decided:**

- The message templates and Malay are gone, which were the defaults. Both are still in the project's history if we want them back.
- Old searches such as `/find?q=dap` open the homepage without the search filled in.
- We also removed `react-router-dom`, Tailwind, the 2022 data in `public/data/` and `data/TODO.md`, which was a plan for the old Methodology page. Only the old site used them.
- `screenshots/` now shows the new site, for `README.md`.
- `DESIGN.md` holds the rules for the site as built. `design/Design.md` stays as the record of the prototype.

## Step 10: Checks

- [x] Add an automatic check before each deploy: all pages exist, no internal link is broken, and each page lists its own correct address
- [x] Test on phone, tablet and desktop widths
- [x] Test with a keyboard
- [ ] Listen to the main pages with a screen reader
- [x] Check text contrast and reduced motion
- [x] Check loading speed on a slow phone connection
- [x] Clear the two wrong details noted under Step 6: the phone number for `P063` and the website for `SWK-N06`

**Done when:** the automatic check passes and there are no known problems left to fix.

**How it works now:** `npm run check` looks through the finished site in `dist/`, and every deploy runs it after the build. If it finds a problem, the deploy stops and the live site stays as it was. It's in [`check.js`](check.js), and works out which pages should exist from the seats, not from the build's own list. We broke a copy of the site in five ways to make sure it notices.

**What we tested:**

| Check | Result |
|---|---|
| Widths | All 859 pages at 320 and 1280px, and the main ones at nine widths from 375 to 1920px. Nothing is cut off or runs off the screen. |
| Safari | The homepage, search, a state, missing details, a vacant seat and the suggestion form, in an iPhone simulator |
| Keyboard | Every link and button on eight pages can be reached, with a visible outline. The searches from Step 5 work, and closing a pop-up returns to the button that opened it. |
| Screen reader | Every control has a name and headings are in order, going by what the browser passes on. Nobody has listened to it yet. |
| Contrast | The lowest is 5.28:1. The minimum is 4.5:1. |
| Reduced motion | Nothing animates, and links jump instead of scrolling |
| Slow 4G, slow phone | Text shows in about 1.3 seconds and everything loads in 2.3. The first search takes 1.1 seconds. The live site will be a little slower, as this ran on our own computer. |

**Fixed along the way:**

- "Help out" dropped to a second line in the menu on the smallest phones.
- The logo and the phone menu were smaller than our 44px minimum.
- Keyboard users had to go through the menu, and 16 states on the States page, every time. Both now have a link to skip them.
- In Safari, the hints in the suggestion form were too pale to read.
- The suggestion form started on "Phone number" even when another choice was already picked.
- Long messages disappeared before there was time to read them, and were squeezed on small phones.

**Needs from you:** listen to the homepage, a state and a seat page with VoiceOver (Cmd+F5 on a Mac).

## Step 11: Review and launch

- [ ] You review the full site locally
- [ ] Merge `redesign` into `main`, which puts it live
- [ ] Open a sample of live pages, old links and shared links
- [ ] Submit the new sitemap to Google Search Console
- [ ] If using `whoadunit.my`: register it, connect it to GitHub Pages, and change the site address setting

**Done when:** the new site is live and the sample links work.

**Needs from you:** your go-ahead to merge.

---

## Later

Not part of this build.

- Share image for each seat
- [x] Malay, under `/ms/`: done. Someone who speaks it every day should read [`src/site/text/ms.js`](src/site/text/ms.js) before launch.
- Printable sheet for each state
- Email alerts when a representative changes
- A "find yours" box that other sites can embed
