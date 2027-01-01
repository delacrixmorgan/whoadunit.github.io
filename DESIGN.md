---
name: Whoadunit
description: A ticket counter that hands you your MP and your ADUN.
colors:
  rose: "#e8614a"
  rose-dark: "#a93520"
  leaf: "#2d9e6b"
  leaf-light: "#d4f0e4"
  leaf-dark: "#17633f"
  violet: "#5b5bd6"
  violet-light: "#e0e0fa"
  violet-dark: "#3e3eb0"
  gold: "#e8a320"
  gold-light: "#fef4d6"
  paper: "#fffdfa"
  ink: "#1a1714"
  ink-soft: "#4a4540"
  empty: "#efe9e2"
typography:
  display:
    fontFamily: "Gabarito, system-ui, sans-serif"
    fontSize: "clamp(42px, 5.6vw, 74px)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Gabarito, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.8vw, 50px)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Gabarito, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  small: "10px"
  button: "14px"
  panel: "20px"
components:
  button:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "10px 20px"
  button-add:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "10px 20px"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "26px"
  ticket-mp:
    backgroundColor: "{colors.leaf-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  ticket-adun:
    backgroundColor: "{colors.violet-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
---

# Design System: Whoadunit

The values here come from [`src/site/site.css`](src/site/site.css). If the two ever disagree, the CSS is right. For how each page was designed, with screenshots, see [`design/Design.md`](design/Design.md).

## 1. Overview

**Creative North Star: "The Ticket Counter"**

You say where you live, and the counter prints two tickets: your MP and your ADUN. The page is a bold rose, the tickets are the brightest things on it, and everything else stays out of their way. It should feel quick and cheerful, never official.

- Flat shapes, solid colours and round corners.
- Heavy headings in sentence case, with short text below.
- Every seat has its own tile artwork, in place of photos.
- One thing to do first on every page.

**Layout.** Content is up to 1200px wide, with side padding of 4% of the screen and never less than 20px. The layout changes at 1000px (the open state moves below the plan), 900px (one column) and 560px (phone).

**Motion.** Tickets feed out of a slot like a printer, over 0.7 seconds, the ADUN's just after the MP's. As each one comes out, its artwork unfolds from the centre, and the line under the tickets fades in. Buttons shrink slightly when pressed, and short messages fade in at the bottom. When someone changes language, the old page fades into the new one over 0.4 seconds, with the same tickets already in place. Links to a section scroll smoothly. On the page for a wrong address, the queue display counts 401, 402, 403, 405 over 2 seconds, and each new slip feeds out like a ticket. Nothing else moves, and all of it stops when someone asks for reduced motion.

## 2. Colors

### Seats
- **Leaf** (green): MPs. The light shade fills tickets and seat lists, the main shade is for counts and artwork, and the dark shade is for artwork only.
- **Violet**: ADUNs, used the same way. Violet light is also the background of the homepage's states section.
- **Empty** (beige): the ticket for a vacant seat.

### Page
- **Rose**: the page background. Rose dark is for the large number in Updates.
- **Paper**: panels, the open state and the Updates section.
- **Ink**: text, main buttons, the "Help out" section and the footer. Ink soft is for second-level text.

### Attention
- **Gold**: "Add it" buttons, the chosen counter, progress bars, the "Who to call" section and artwork. Gold light marks the highlighted search result and the visitor's own state.

### Named Rules

**The Green and Violet Rule.** On a ticket, list or count, green always means MP and violet always means ADUN. Always write the word as well.

**The Ink Text Rule.** Text is ink on every colour except solid violet and ink, where it is white. Keep contrast at 4.5:1 or above.

**The No Party Colours Rule.** Party is plain text. Never use a colour, logo or order that favours one.

## 3. Typography

**Headings, seat names and numbers:** Gabarito, 700 and 800.
**Everything else:** Figtree, 400, 600 and 700.

- **Display:** the page's main heading.
- **Headline:** homepage sections and the heading of the States pages.
- **Name on a ticket:** Gabarito 800, `clamp(23px, 2.5vw, 33px)`.
- **Title:** panel and pop-up headings.
- **Seat name in a list:** Gabarito 700, 17.5px, or 19px for the MP seat that leads a row.
- **Body:** 17px, or 16px on phones. Second-level text is 14 to 16.5px.

### Named Rules

**The Sentence Case Rule.** Headings, buttons and labels are all in sentence case. No all-capital labels.

**The Order Rule.** The representative comes first on tickets and seat pages. The seat comes first in state lists and missing details.

## 4. Elevation

Flat. Colour and round corners separate things, not shadows. The one shadow is under the search results, because they sit on top of the page.

A 3px ink outline shows what is chosen or being pointed at, such as a counter or a state on the plan. Keyboard focus is a 3px ink outline too, or white on ink.

## 5. Components

### Ticket
Artwork, then details, then a stub with the buttons behind a dashed line, with a half circle cut out at each end. On phones the stub becomes a row along the bottom, without the cut-outs. The details read: role, name, seat and state, party.

The first contact button is solid and the rest are outlined. If we don't have a phone number or an email, leave that button out. If we have neither, show "Add contact". A vacant seat gets the beige ticket with "This seat is empty" and only Share.

### Queue machine
Only on the page for a wrong address. An ink panel with "Now serving" and a large gold number, which counts up and skips 404. The slip under its slot is a ticket: beige for the missing page, then green or violet for each seat called. "Take another number" calls any seat that somebody holds, and the slip links to it. It names the seat, not the person.

### Tile artwork
Drawn from the seat's code and mirrored four ways, in green or violet with gold and paper. The same code always gives the same pattern, so it stays when someone new is elected. A shape never takes the colour of what it sits on, and the light shade and paper never sit on each other, so every pattern is easy to see.

### Logo
A tile with two green petals for MPs and two violet ones for ADUNs, on gold, beside the name in Gabarito 800. The corners are paper when the tile sits on rose, as in the header and the share image, and rose everywhere else, as in the browser and phone icons. It never changes, unlike the tiles on tickets.

### Buttons
- **Main:** ink with white text, at least 48px high.
- **Second:** ink outline, no fill.
- **Add:** gold. Only for filling in something missing.
- **Small:** 44px high, inside tickets and lists.

### Search
A 66px box with a 3px ink border. Suggestions appear after two characters, with the place first and its seat and state below.

### Language link
At the end of the header, after a short line. It names the other language in that language, and leads to the same page. At 760px and below, the menu moves to its own row and the link sits beside the logo.

### Skip links
The first Tab press on any page shows "Skip the menu". The States page has a second one that goes past the plan to the seats. Both look like main buttons and stay hidden until the keyboard reaches them.

### Floor plan
The 16 states as rooms in a fixed layout, not a map. Each shows its MPs in green and its ADUNs in violet. The open state is ink, and the visitor's own is light gold. Until a state is picked, the panel beside it shows the country's totals and any empty seats.

### Panel
Paper, with 20px corners and 26px of padding. Holds anything that isn't a ticket.

### Pop-ups
Share and Suggest a change. Both are the browser's own dialog, so Escape closes them and focus returns to where it was.

## 6. Do's and Don'ts

### Do
- **Do** make every button and link in a list at least 44px high.
- **Do** say what is missing, with a way to add it.
- **Do** put new wording in `src/site/text/`, in both English and Malay, not in the page.
- **Do** check new work at 320px wide, on a projector-sized screen and with a keyboard.

### Don't
- **Don't** use green or violet for anything but MPs and ADUNs on a ticket, list or count.
- **Don't** add photos, party colours or logos.
- **Don't** add shadows, gradients or decoration behind text.
- **Don't** show "N/A" or an empty line.
- **Don't** animate anything that isn't listed under Motion.
