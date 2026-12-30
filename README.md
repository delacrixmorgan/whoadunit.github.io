# Whoadunit

Find your MP and ADUN in Malaysia, and how to contact them.

**Live site:** https://delacrixmorgan.github.io/whoadunit.github.io/

Type your neighbourhood and Whoadunit shows the two people who speak for you: your Member of Parliament (MP) and your state assembly member (ADUN). It covers all 822 seats: 222 MPs and 600 ADUNs. It's run by volunteers and isn't connected to any party or government body.

![The homepage, with a search box and two tickets: one for the MP and one for the ADUN](screenshots/home.png)

| One state | One seat | Missing details |
|---|---|---|
| ![Every seat in Selangor beside a plan of the states](screenshots/state.png) | ![An ADUN's page with contact details and sources](screenshots/seat.png) | ![Sabah's missing phone numbers, emails and addresses](screenshots/help.png) |

---

## What's on the site

| Address | Page |
|---|---|
| `/` | Search, who to call, latest updates, states and missing details |
| `/states/`, `/states/selangor/` | Every seat in a state |
| `/rep/P161/`, `/rep/JHR-N13/` | One seat: who holds it, how to contact them and where the details came from |
| `/updates/` | Every change to the data |
| `/help/`, `/help/sabah/` | Contact details we're missing |
| `/about/` | What MPs and ADUNs do, and how we collect and check the data |
| `/data/` | The data as CSV and JSON files |

Every page is also in Bahasa Malaysia, under `/ms/`, such as `/ms/states/selangor/`.

A seat's address never changes, even when someone new is elected.

There are also three files for reuse: `/data/representatives.csv`, `/data/representatives.json`, and `/llms.txt`, which explains the site to AI tools. The build makes them from the same data as the pages. Others link to them, so keep their addresses and field names.

---

## Help out

- **Fix or add a contact detail:** open the seat's page and choose "Suggest a change". It fills in a GitHub issue for you to check and post. The [missing details](https://delacrixmorgan.github.io/whoadunit.github.io/help/) page shows what we need most.
- **Work on the code or design:** open an issue or a pull request. Read [`PRODUCT.md`](PRODUCT.md) for who the site is for and [`DESIGN.md`](DESIGN.md) for how it should look.

---

## Run it on your computer

You need [Node.js](https://nodejs.org/) 20.11 or newer.

```bash
git clone https://github.com/delacrixmorgan/whoadunit.github.io.git
cd whoadunit.github.io
npm install
npm run dev
```

Then open http://localhost:5173/whoadunit.github.io/.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site and updates it as you edit |
| `npm run build` | Writes the finished site to `dist/`, with one HTML file for each page |
| `npm run check` | Checks the finished site for missing pages, broken links, wrong addresses, incomplete downloads and missing Malay or English text. Run it after a build |
| `npm run preview` | Shows the finished site the way GitHub Pages will |
| `npm run data:convert` | Turns the newest spreadsheet into the site's data |

Pushing to `main` puts the site live, unless the check finds a problem.

---

## Where things are

```
index.html              The outer HTML every page shares
prerender.js            Makes the pages, downloads, sitemap, robots.txt and 404.html
check.js                Checks the finished site before it goes live
src/
  main.jsx              Makes each page's buttons work in the browser
  data/                 Seats and change log. Made by data:convert, so don't edit by hand
  site/
    config.js           The site's address and languages
    pages.js            Every page
    downloads.js        The CSV and JSON files, and llms.txt
    structuredData.js   Describes each page to search engines
    text/               The words on the site: en.js in English, ms.js in Malay
    language.jsx        Gives each page its words, and keeps links in the same language
    site.css            The look
    oldLinks.js         Sends links from the previous site to the right page
    *.jsx               The pages and their parts
data/
  xlsx/                 The spreadsheets the data comes from
  scripts/              The import, and older scripts kept for reference
  md/, mw/              Notes and Wikipedia sources from the 2022 data
design/                 The prototype and screenshots the site was built from
```

### Common changes

- **Correct or update the data:** see [`data/scripts/README.md`](data/scripts/README.md).
- **Change the wording:** edit both `text/en.js` and `text/ms.js`. Page titles and descriptions are there too, under `pages`. The check stops the deploy if one file has something the other doesn't.
- **Add a page:** add it to `pages.js`, with its title in both languages, then choose what it shows in `Page.jsx`. The sitemap follows the same list. Add its address to `check.js` too, or the check will stop the deploy.
- **Check buttons, tickets and pop-ups together:** run `npm run dev` and open `/whoadunit.github.io/pieces/`. It isn't part of the finished site.
- **Move the site to another address:** change `SITE_URL` in `config.js`.

Built with [React](https://react.dev/) and [Vite](https://vite.dev/).

---

## Sources and licence

Names, parties and election dates come from Wikipedia. Contact details come from state government and assembly websites, public directories such as MyMP, MyPoV and Wikidata, and representatives' own pages. Each seat's page links to its sources where we have them.

The code and data are free to reuse under the [GNU General Public License v3.0](LICENSE.md).
