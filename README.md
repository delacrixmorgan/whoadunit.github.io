# Whoadunit - Malaysia ADUN and MP Directory 🇲🇾

> Your rep, your voice. Jom kenal 💪

Whoadunit helps you find your MP and ADUN, understand what they actually do, and contact them. It's built for people who've heard of these roles but don't really know the difference—and are mildly skeptical that it matters. The goal is simple: you arrive clueless, you leave with a name, a contact, and the confidence to use it.

Built on open data sourced from Wikipedia. Maintained by volunteers. Approachable, empowering, playful—like a knowledgeable friend explaining democracy, not a professor or a civil servant.

![Whoadunit Homepage](/screenshots/0_homepage.png)
![Whoadunit Learn](/screenshots/1_learn.png)
![Whoadunit Adun](/screenshots/2_adun.png)
![Whoadunit Contact](/screenshots/3_contact.png)

---

## 👥 Who is this for?

- **Young adults, students, first-time voters** — You've heard of MPs and ADUNs but don't know what they actually do or how to reach them.
- **School teachers** — Use this site in civic education lessons on a projector, with the whole class following along.
- **Curious citizens** — On a phone, skeptical this topic is relevant to you, definitely not reading a wall of text.

If you've ever wondered "Who represents me?" or "What's the difference between federal and state?" — this is for you.

---

## ✨ What You Can Do

### 1. Find → Your Representatives
Search by constituency to discover **your** MP and ADUN. Democracy is abstract until it has a name and a face.

### 2. Understand → What They Do
Learn through real examples, not definitions:
- **Blocked drain?** That's your ADUN.
- **GST changed your grocery bill?** That's your MP.

Interactive, visual, bite-sized explanations—not a textbook.

### 3. Act → Contact Them
Every path ends with action: an email address, a phone number, a door to knock on. Copy it. Use it.

### 4. Contribute → Make It Better
Help fill in missing contact details, improve translations, or contribute code. This is built by volunteers, for citizens.

---

## 🎨 Design Principles

Whoadunit isn't built like a government portal or a Wikipedia article. It's designed as a **civic playground**—a museum you walk through, with the energy of a science centre.

1. **Show, don't lecture.** Every explanation is interactive, visual, or bite-sized. If it reads like a textbook paragraph, we rewrite it as a chart, a step, or a callout.

2. **Make it personal fast.** Democracy is abstract until it has a name and a face. The first thing you do is find *your* representative—not learn a definition.

3. **Teach through examples, not definitions.** Abstract roles become real through concrete situations. Every role explanation includes at least three real-life issue examples.

4. **Action at the end of every path.** Learning is not the goal; doing something is. Every flow ends with a clear, copyable action: an email address, a phone number, a door to knock on.

5. **Museum, not manual.** Information arrives in discrete, discoverable moments—cards, scroll-driven reveals, charts with personality—not as a document to read top-to-bottom.

6. **Radically accessible.** Works on a projector in a classroom, on a five-year-old Android phone on a slow connection, and for users who need screen readers or high contrast. Bilingual-ready (Bahasa Malaysia and English) from the start, not bolted on later.

---

## 🛠 Tech Stack

- **React 18** — Component-based UI
- **Vite 6** — Fast build tool and dev server
- **Tailwind CSS 4** — Utility-first styling with custom design system
- **React Router 6** — Client-side routing
- **Recharts** — Data visualization
- **Lucide React** — Icon system
- **Cheerio & XLSX** — Data scraping and conversion

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (with npm)

### Installation

```bash
# Clone the repository
git clone https://github.com/delacrixmorgan/whoadunit-www.git
cd whoadunit-www

# Install dependencies
npm install
```

### Development

```bash
# Start the development server (default: http://localhost:5173)
npm run dev
```

### Build & Preview

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## 📁 Project Structure

```
whoadunit-www/
├── src/
│   ├── components/     # Reusable UI components (RepCard, ContactCard, etc.)
│   ├── pages/          # Route pages (HomePage, FindPage, RepresentativePage, etc.)
│   ├── hooks/          # Custom React hooks (useRepresentatives, usePageMeta)
│   ├── i18n/           # Internationalization (English & Bahasa Malaysia)
│   ├── lib/            # Utilities (search, email templates)
│   └── styles/         # Global CSS and Tailwind config
├── data/
│   ├── md/             # Documentation and data notes
│   ├── mw/             # MediaWiki source files
│   ├── scripts/        # Data processing scripts
│   └── xlsx/           # Excel source files
├── public/
│   └── data/           # JSON files served to the app
└── DESIGN.md           # Design system documentation
```

---

## 📊 Data Pipeline

The project includes several scripts to maintain and update representative data:

```bash
# Convert Excel (.xlsx) to JSON
npm run data:convert

# Split JSON by election year
npm run data:split

# Generate data manifest
npm run data:manifest

# Crawl MyMP.org for updated data
npm run data:crawl-mymp

# Generate sitemap.xml
npm run data:sitemap
```

### Data Flow

1. **Source** — Wikipedia articles and MyMP.org
2. **Intermediate** — `.mw` (MediaWiki) and `.xlsx` files in `data/`
3. **Scripts** — Node.js scripts process and transform data
4. **Output** — JSON files in `public/data/` served to the React app

See [`data/scripts/README.md`](data/scripts/README.md) for detailed documentation.

---

## 🤝 Contributing

This site is built by volunteers, for citizens. We'd love your help.

**Ways to contribute:**

- **📋 Data Quality** — Noticed a missing phone number or outdated email? Help us fill the gaps and verify accuracy. Every representative profile you improve helps someone reach their elected official.

- **🌏 Translations** — Our Bahasa Malaysia translations can always be clearer, more natural, or more inclusive. If you speak both languages, your voice matters.

- **💻 Code** — Fix bugs, add features, improve performance or accessibility. Check out open issues or propose something new.

- **🎨 Design** — Found something confusing or hard to use? Have ideas for making the site more delightful? Suggest UI/UX improvements—just make sure they align with our design system (see below).

**Want to help?** Open an issue, submit a pull request, or check out [`PRODUCT.md`](PRODUCT.md) to understand the product vision first.

---

## 🎯 Accessibility

Whoadunit is designed to be **radically accessible**:

- **WCAG AA minimum** — Sufficient color contrast, keyboard navigation, screen reader support
- **Classroom projectors** — Works at large display resolutions (1280px+), readable from 3+ meters away
- **Old phones** — Mobile-first layout, works on five-year-old Android phones on slow connections
- **Reduced motion** — Respects `prefers-reduced-motion` for users sensitive to animation
- **Bilingual from the start** — English and Bahasa Malaysia aren't bolted on; they're part of the design system

If you notice an accessibility issue, please report it. This site is meant to serve everyone.

---

## 🎨 Design System

Before making visual changes, review [`DESIGN.md`](DESIGN.md) for the full design system. Quick reference:

- **Four-colour system** — Rose (discovery), Leaf (knowledge/MP), Violet (state/ADUN), Gold (action)
- **Typography** — Plus Jakarta Sans only. 800-weight headlines, 400-weight body. No serifs, no italics.
- **Shadows** — Hard shadows only (`box-shadow: 0 4px 0 [colour]`), no diffuse ambient shadows
- **Motion** — Scroll-driven reveals, orchestrated entrances. Animate with `opacity` + `transform` only, never layout properties
- **Components** — Rep cards, stat blocks, explainer panels, rainbow chips, decorative blobs

The design system isn't optional—it's how we maintain a coherent, accessible, and delightful experience across the entire site.

---

## 📄 License

This project is licensed under the **GNU General Public License v3.0**.

See [`LICENSE.md`](LICENSE.md) for the full text.

---

## 🙏 Acknowledgments

- **Data Sources** — Wikipedia contributors, MyMP.org
- **Volunteers** — Everyone who helps maintain this project
- **Users** — Malaysian citizens learning about their representatives

---

**Built with ❤️ for Malaysian democracy.**
