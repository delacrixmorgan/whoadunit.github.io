# Redesign: design reference

What the new Whoadunit should look like, page by page, with the values to build it from. Use it alongside [Plan.md](../Plan.md).

- **Design:** Ticket counter, with Open room as the States page and "What do you know" for missing details. Colours are the original set ("Control").
- **Captured:** 31 December 2026, from the [Ticket counter prototype](https://claude.ai/artifact/XEKMZGuyDiVuip9UmomWG2) (private link).
- **Not the same as [`DESIGN.md`](../DESIGN.md) in the main folder.** That one holds the rules for the site as built. This one records what the prototype looked like, so where the two disagree, follow that one.

## Using the screenshots

They are in `design/screenshots/`, with the same file names under `desktop/` and `phone/`.

| | Page width | Image scale |
|---|---|---|
| Desktop | 1280px | 1 image pixel = 1 CSS pixel, so you can measure straight off the image |
| Phone | 375px | 2 image pixels = 1 CSS pixel |

Long pages are cut off at the bottom. Names and contact details are examples only: real content always comes from the site data.

### Don't copy these from the screenshots

| Where | What you see | Build this instead |
|---|---|---|
| Footer, every page | "Prototype A, using the January 2027 spreadsheet." | Leave that sentence out |
| 20, share | `whoadunit.my/rep/…` and the "Prototype:" note | The real site address, with no note. On phones, use the phone's own share menu where there is one |
| 16, empty seat | "For local problems your ADUN can still help", on a Kuala Lumpur seat | Federal territories have no ADUN, so leave that sentence out for them |
| 06, who to call | The advice for each problem | It is a draft. Someone who knows local government must check it first |
| 11, 20, 21 | A thick black outline on one button | That is the keyboard focus ring. It shows only when someone is using a keyboard |

### Not designed yet

- **About:** no screenshot. Agree the wording and layout together in Step 8.
- **`/help/` as its own page:** use the homepage section (09) as the starting point.

---

## Foundations

### Colour

| Name | Value | Used for |
|---|---|---|
| Rose | `#e8614a` | Page background: homepage hero and every inner page |
| Rose dark | `#a93520` | The large number in Updates |
| Leaf | `#2d9e6b` | MPs: seat counts, artwork |
| Leaf light | `#d4f0e4` | MPs: tickets and seat lists |
| Leaf dark | `#17633f` | MPs: artwork only |
| Violet | `#5b5bd6` | ADUNs: seat counts, artwork |
| Violet light | `#e0e0fa` | ADUNs: tickets and seat lists. Also the homepage states section |
| Violet dark | `#3e3eb0` | ADUNs: artwork only |
| Gold | `#e8a320` | "Who to call" section, "Add it" buttons, the chosen counter, progress bars, artwork |
| Gold light | `#fef4d6` | Highlighted search result, and the visitor's own state on the plan |
| Paper | `#fffdfa` | Panels, and the Updates section |
| Ink | `#1a1714` | Text, main buttons, the "Help out" section, footer |
| Soft ink | `#4a4540` | Second-level text |
| Empty seat | `#efe9e2` | Ticket for a vacant seat |

**Rules**

- Green always means MP and violet always means ADUN. Never use either for anything else on a list, count or ticket, and always show the word as well as the colour.
- Text is ink on every colour except solid violet and ink, where it is white. Solid green takes ink text.
- Text contrast in the prototype was 5.28:1 or better on the pages measured. Keep it at 4.5:1 or above.

### Type

Two Google fonts: **Gabarito** for headings, seat names and numbers, and **Figtree** for everything else.

| Text | Font and weight | Size |
|---|---|---|
| Homepage heading | Gabarito 800 | 42 to 74px, `clamp(42px, 5.6vw, 74px)` |
| Section heading | Gabarito 800 | 32 to 50px, `clamp(32px, 3.8vw, 50px)` |
| "All states" heading | Gabarito 800 | 34 to 50px, `clamp(34px, 3.8vw, 50px)` |
| Open state's name | Gabarito 800 | 30 to 42px, `clamp(30px, 3.2vw, 42px)` |
| Name on a ticket | Gabarito 800 | 23 to 33px, `clamp(23px, 2.5vw, 33px)` |
| Panel heading | Gabarito 800 | 26px |
| Seat name in a list | Gabarito 700 | 17.5px, or 19px for the MP seat that leads a row |
| Representative in a list | Figtree 400 | 14.5px |
| Body | Figtree 400 | 17px, line height 1.5 (16px on phones) |
| Buttons and links in lists | Figtree 700 | 15 to 17px |

Headings use letter spacing of -0.015em and a line height of 1.04. Everything is in sentence case, with no all-capital labels.

### Space and shape

- **Page width:** up to 1200px, with side padding of 4% of the screen and never less than 20px.
- **Homepage sections:** 48 to 88px of space above and below, `clamp(48px, 6vw, 88px)`.
- **Corners:** 20px for tickets and panels, 14px for buttons, 10 to 12px for small blocks.
- **Flat:** no shadows, except under the search results.
- **Touch targets:** at least 44px high, and 48px for main buttons.

### Screen sizes

| Width | What changes |
|---|---|
| 1000px and below | The open state moves below the plan |
| 900px and below | Homepage and seat pages become one column |
| 560px and below | Phone layout: the menu gets its own row, and ticket buttons move to the bottom of the ticket |

### Motion

- Tickets slide down 34px and fade in over 0.55 seconds, the second 0.12 seconds after the first, like a printer.
- Buttons shrink very slightly when pressed.
- Short messages, such as "Link copied", fade in at the bottom of the screen for about two seconds.
- Menu links scroll smoothly to their section. Nothing else moves.
- All of this switches off when the visitor's device asks for reduced motion.

---

## Shared pieces

### Ticket

The main piece of the design. From left to right: artwork, details, then a stub with the buttons.

- **Order of text:** role ("MP, in Parliament" or "ADUN, in the state assembly"), name, seat and state, party as plain text.
- **Artwork:** 24% of the width, between 96 and 168px. On phones, 92px.
- **Stub:** 148px wide, behind a 3px dashed line with a 13px half-circle cut out at the top and bottom. On phones it becomes a row along the bottom, with no cut-outs.
- **Buttons:** Call, Email, Share. The first contact button is solid ink and the rest are outlined. Leave out Call or Email when we don't have it. If we have neither, show "Add contact".
- **Empty seat:** beige ticket, "This seat is empty", and only the Share button.

### Tile artwork

Each seat has its own pattern, so there are no photos. One quarter is drawn from the seat code, then mirrored four ways. The same code always gives the same pattern, even when someone new is elected. MPs use the greens with gold and paper, and ADUNs use the violets with gold and paper. A shape never takes the colour of what it sits on, and the light shade and paper never sit on each other. The drawing code is the `tile` function in the prototype's `index.html`.

### Buttons

- **Main:** ink background, white text, 48px high, 14px corners.
- **Second:** same size, 2px ink outline, no fill.
- **Add:** gold, with ink text. Only for filling in something missing.

---

## Homepage

Sections in order: tickets, who to call, updates, states, help out. The whole page on desktop is in [00-home-full.png](screenshots/desktop/00-home-full.png).

### Tickets

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/01-home-tickets.png" width="560" alt="Homepage with the search box and two tickets, on desktop"> | <img src="screenshots/phone/01-home-tickets.png" width="190" alt="Homepage with the search box and two tickets, on a phone"> |


- The search box is the first thing to use: 66px high with a 3px ink border.
- The tickets sit beside it on desktop and below it on phones.
- "Remember my reps" saves the choice on the visitor's own device.

### Search

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/02-home-search.png" width="560" alt="Search suggestions for SS 2, on desktop"> | <img src="screenshots/phone/02-home-search.png" width="190" alt="Search suggestions for SS 2, on a phone"> |


- Suggestions appear after two characters, seven at most.
- Each shows the place first, then its seat and state.
- With no match, it suggests trying a nearby town or the seat name on the voter record.

### Choosing an area

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/03-home-choose-area.png" width="560" alt="An MP ticket with a choice of three ADUN areas, on desktop"> | <img src="screenshots/phone/03-home-choose-area.png" width="190" alt="An MP ticket with a choice of three ADUN areas, on a phone"> |


When someone picks an MP seat, show the MP's ticket and ask which part they live in. Choosing one prints the ADUN's ticket.

### No ADUN

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/04-home-no-adun.png" width="560" alt="A Putrajaya MP ticket with a note that there is no ADUN, on desktop"> | <img src="screenshots/phone/04-home-no-adun.png" width="190" alt="A Putrajaya MP ticket with a note that there is no ADUN, on a phone"> |


For Kuala Lumpur, Putrajaya and Labuan, say plainly that there is no ADUN. This example also shows "Add contact", because we have no phone or email for this MP.

### Coming back

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/05-home-saved.png" width="560" alt="Homepage welcoming back someone who saved their representatives, on desktop"> | <img src="screenshots/phone/05-home-saved.png" width="190" alt="Homepage welcoming back someone who saved their representatives, on a phone"> |


The heading becomes "Welcome back." and the saved tickets are already there. The state they live in turns light gold on the plan.

### Who to call

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/06-home-who-to-call.png" width="560" alt="Problems to choose from, with who to contact first and second, on desktop"> | <img src="screenshots/phone/06-home-who-to-call.png" width="190" alt="Problems to choose from, with who to contact first and second, on a phone"> |


- One problem is always chosen, starting with "Blocked drain".
- Step 1 is the council or agency, and step 2 is the representative. If there is no step 1, the representative is the only step.
- The number beside the representative is green for an MP and violet for an ADUN.

### Updates

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/07-home-updates.png" width="560" alt="Recent changes with a large count of contact details added, on desktop"> | <img src="screenshots/phone/07-home-updates.png" width="190" alt="Recent changes with a large count of contact details added, on a phone"> |


### States

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/08-home-states.png" width="560" alt="Plan of all states with MP and ADUN counts, on desktop"> | <img src="screenshots/phone/08-home-states.png" width="190" alt="Plan of all states with MP and ADUN counts, on a phone"> |


The plan is a fixed layout of 16 rooms, not a map. Each shows the state's name, MPs in green and ADUNs in violet. Federal territories show MPs only.

### Help out

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/09-home-help-out.png" width="560" alt="States listed by how many details are missing, on desktop"> | <img src="screenshots/phone/09-home-help-out.png" width="190" alt="States listed by how many details are missing, on a phone"> |


States missing the most come first. The bar shows how much we already have.

---

## States

### One state

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/10-state-selangor.png" width="560" alt="Selangor open beside the plan of states, on desktop"> | <img src="screenshots/phone/10-state-selangor.png" width="190" alt="Selangor open beside the plan of states, on a phone"> |


- **The seat name comes first and is the strongest text.** The representative is second.
- Each row is one area: its MP seat in green, then its ADUN seats in violet, three to a line.
- On phones the MP seat sits on top, with its ADUN seats below, two to a line.
- On desktop the plan stays in view while the list scrolls. The open state is black on the plan.
- With no state chosen, open the visitor's saved state, or Selangor if they have none.
- Empty seats show "Vacant" in italics.

### Filtered

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/11-state-adun-filter.png" width="560" alt="Selangor showing only ADUN seats, on desktop"> | <img src="screenshots/phone/11-state-adun-filter.png" width="190" alt="Selangor showing only ADUN seats, on a phone"> |


Both, MPs or ADUNs. Choosing one kind gives an even grid, three across on desktop and two on phones.

### No ADUNs

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/12-state-no-aduns.png" width="560" alt="Kuala Lumpur with MP seats only, on desktop"> | <img src="screenshots/phone/12-state-no-aduns.png" width="190" alt="Kuala Lumpur with MP seats only, on a phone"> |


Federal territories show a short note where the filters would be.

---

## Seat pages

### MP

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/13-seat-mp.png" width="560" alt="An MP's page with contact details and the ADUNs in the area, on desktop"> | <img src="screenshots/phone/13-seat-mp.png" width="190" alt="An MP's page with contact details and the ADUNs in the area, on a phone"> |


### ADUN

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/14-seat-adun.png" width="560" alt="An ADUN's page with contact details, their MP and areas covered, on desktop"> | <img src="screenshots/phone/14-seat-adun.png" width="190" alt="An ADUN's page with contact details, their MP and areas covered, on a phone"> |


- The ticket is at the top, then two columns: contact details on the left, and related seats and the record on the right.
- Every contact detail has a Copy button, and phone numbers and emails are links.
- "About this record" shows the election date, when it was last checked, the source, and the areas covered.

### Something missing

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/15-seat-missing-detail.png" width="560" alt="A page with a missing email and an Add it button, on desktop"> | <img src="screenshots/phone/15-seat-missing-detail.png" width="190" alt="A page with a missing email and an Add it button, on a phone"> |


Say what we don't have, with a gold "Add it" button. Never show "N/A" or a blank line.

### Empty seat

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/16-seat-vacant.png" width="560" alt="A page for a seat that nobody holds, on desktop"> | <img src="screenshots/phone/16-seat-vacant.png" width="190" alt="A page for a seat that nobody holds, on a phone"> |


See the correction near the top of this file about the wording for federal territories.

---

## Updates page

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/17-updates-all.png" width="560" alt="The full list of changes, on desktop"> | <img src="screenshots/phone/17-updates-all.png" width="190" alt="The full list of changes, on a phone"> |


Order: empty seats, contact details added by state, corrected spellings, then new representatives.

---

## Missing details

### One state

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/18-missing-sabah.png" width="560" alt="Sabah with three counters and the seats missing an email, on desktop"> | <img src="screenshots/phone/18-missing-sabah.png" width="190" alt="Sabah with three counters and the seats missing an email, on a phone"> |


- Three counters: phone numbers, email addresses and office addresses. The kind missing most is chosen first.
- The chosen counter is gold with an ink outline.
- Below it, only the seats that need that detail: MP seats in green, then ADUN seats in violet, seat name first.
- The whole seat is the button, not just the plus sign.

### Nothing missing

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/19-missing-none-left.png" width="560" alt="Perlis with every office address filled in, on desktop"> | <img src="screenshots/phone/19-missing-none-left.png" width="190" alt="Perlis with every office address filled in, on a phone"> |


---

## Pop-ups

### Share

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/20-share.png" width="560" alt="Share pop-up with a link, copy button and WhatsApp, on desktop"> | <img src="screenshots/phone/20-share.png" width="190" alt="Share pop-up with a link, copy button and WhatsApp, on a phone"> |


The link belongs to the seat, so it still works when someone new is elected.

### Suggest a change

| Desktop | Phone |
|---|---|
| <img src="screenshots/desktop/21-suggest-change.png" width="560" alt="Suggestion form with Email already chosen, on desktop"> | <img src="screenshots/phone/21-suggest-change.png" width="190" alt="Suggestion form with Email already chosen, on a phone"> |


- Opened from a missing detail, the form already has the right kind chosen.
- "Continue on GitHub" opens a filled-in issue for the visitor to check and post.
