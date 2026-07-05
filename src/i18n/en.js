// English translation bundle. Single source of truth.
//
// Conventions:
//   - Keys read via `useT()` from i18n/LanguageContext.jsx (dot paths supported).
//   - Where a value needs interpolation, it's a function (e.g. `back: (label) => '...'`).
//   - Where an array of objects holds prose, the entire array is one key — translators
//     edit fields in place without reordering. Visual fields (tone, icon, dot, href) are
//     intentionally duplicated across en.js / ms.js so each entry stays self-contained.
//   - Email template bodies are stored as arrays of prose segments + a parallel `slots`
//     array. Invariant: body.length === slots.length + 1. See lib/emailTemplates.js
//     for how they're re-interleaved at render time.

const en = {
  // ──── nav ──────────────────────────────────────────────────────────────────
  nav: {
    learn: 'Learn',
    find: 'Find',
    methodology: 'Methodology',
    volunteer: 'Volunteer',
    cta: 'Find yours →',
    tagline: 'Your rep, your voice. Jom kenal.',
  },

  // ──── footer ───────────────────────────────────────────────────────────────
  footer: {
    copyright: '© 2026 Whoadunit. Data from Wikipedia & community volunteers.',
    sources: 'Sources',
    licence: 'Licence',
  },

  // ──── common ───────────────────────────────────────────────────────────────
  common: {
    loading: 'Loading…',
    error: 'Something went wrong loading the data.',
    back: '← Back',
    copy: 'Copy',
    copied: '✓ Copied',
    not_available: 'Not yet available',
    service_centre: 'Service centre',
    menu: 'Menu',
    language: 'Language',
  },

  // ──── roles ────────────────────────────────────────────────────────────────
  roles: {
    mp: 'MP',
    mp_long: 'Member of Parliament',
    adun: 'ADUN',
    adun_long: 'Dewan Undangan Negeri member',
  },

  // ──── search ───────────────────────────────────────────────────────────────
  search: {
    placeholder: 'Try a name, seat code, or place…',
    button: 'Search',
    quick_label: 'Try one of these',
    no_results_title: 'No matches yet',
    no_results_body: 'Try a place, a seat code (P001), or part of a representative\'s name.',
  },

  // ──── meta ─────────────────────────────────────────────────────────────────
  meta: {
    home_title: 'Whoadunit — Who Represents You?',
    home_desc: 'Find your Malaysian MP and ADUN, learn what they do, and contact them. Built on open data.',
    find_title: 'Find Your Representative — Whoadunit',
    find_desc: 'Search and filter every MP and ADUN in Malaysia by party, election year, and gender.',
    learn_title: 'How Malaysian Democracy Works — Whoadunit',
    learn_desc: 'Learn the difference between an MP and an ADUN, how Parliament works, and when each one is the right person to call.',
    methodology_title: 'Our Data, In Plain View — Whoadunit',
    methodology_desc: 'Where every name, party affiliation, and election result on Whoadunit comes from. Sources, gaps, licence.',
    volunteer_title: 'Help Fill the Gaps — Whoadunit',
    volunteer_desc: 'Help us keep Malaysian representative data accurate. Suggest a missing email, phone number, or office address.',
    rep_title_fallback: 'Representative — Whoadunit',
    rep_desc_fallback: 'Representative profile on Whoadunit.',
    notFound_title: 'Page not found',
    notFound_desc: 'The page you were looking for doesn\'t exist. Find your representative instead.',
  },

  // ──── home ─────────────────────────────────────────────────────────────────
  home: {
    eyebrow: 'Search · 222 federal seats · 576 state seats',
    title_lead: 'Who represents',
    title_kw: 'you?',
    sub: 'Type anything — your town, a polling district, a name, or a seat code. We\'ll show you who represents you in Parliament and your State Assembly, and how to reach them.',
    step1: 'YOUR AREA',
    step2: 'YOUR MP — FEDERAL',
    step3: 'YOUR ADUNS — STATE',
    step4: 'REACH OUT',
    step5: 'SPREAD THE WORD',
    section_divider: {
      showing_for: 'Showing results for',
    },
    step2_mp: {
      headline_lead: 'Meet your',
      headline_kw: 'Member of Parliament.',
      explainer_q: 'What does your MP do?',
      explainer_a: 'Your MP votes on national laws at Parliament in Kuala Lumpur. They raise questions directly to ministers and shape policy that affects every Malaysian — not just your area.',
      chips: [
        { tone: 'rose',   label: '🧾 GST & national tax' },
        { tone: 'leaf',   label: '🏫 Education curriculum' },
        { tone: 'violet', label: '📶 Internet regulation' },
        { tone: 'gold',   label: '⚖️ Federal crime law' },
      ],
      stat_label: 'Did you know?',
      stat_caption: "MPs represent Malaysia's 222 federal constituencies in Dewan Rakyat.",
    },
    step3_aduns: {
      headline_lead: 'Meet your',
      headline_kw: 'ADUNs.',
      ft_title: 'Federal Territory — no state assembly',
      ft_body: (seatName) => `${seatName} is in a Federal Territory (KL, Putrajaya, or Labuan), which is administered by the federal government rather than a state. There are no ADUNs here — your MP handles both federal and local matters.`,
      explainer_q: 'What does your ADUN do?',
      explainer_a: 'Your ADUN sits in the state assembly and handles local governance — the neighbourhood-level things you actually see and feel every day.',
      chips: [
        { tone: 'rose',   label: '🚰 Blocked drains' },
        { tone: 'leaf',   label: '🌳 Park & road maintenance' },
        { tone: 'violet', label: '🏗️ Local development' },
        { tone: 'gold',   label: '📋 State land matters' },
      ],
    },
    step4_contact: {
      headline_lead: 'Now',
      headline_kw: 'contact them.',
      sub: 'Copy what you need. Then actually send that message. Your representative is accountable to you — not the other way around.',
    },
    step5_share: {
      card_title_lead: 'Now share it with',
      card_title_kw: 'the people around you.',
      card_body: 'You now know who represents you. Most Malaysians still don\'t. A message from you is more powerful than any campaign. Share Whoadunit and help build a more accountable democracy.',
      share_text: (seatName) => `Most of us can't name our MP — and we each have an ADUN too. Found both for ${seatName} in 30 seconds:`,
      share_text_ft: (seatName) => `Most Malaysians can't name their MP. Found mine for ${seatName} in 10 seconds — try yours:`,
      whatsapp_btn: 'Share on WhatsApp →',
      native_share_btn: 'Share →',
      copy_link: 'Copy link',
      copy_link_copied: '✓ Link copied',
      deeper_label: 'Want to go deeper?',
      cta_learn: 'Full civic explainer →',
      cta_volunteer: 'Help improve the data →',
    },
    template_expl: {
      cost: {
        title: '🧾 Cost of Living & Taxes',
        desc: 'Rising prices, GST/SST concerns, household expenses. Your MP sits in Parliament and can raise questions to the Minister of Finance, propose amendments, and table motions on behalf of constituents.',
        boxes: [
          { label: 'What your MP can do', text: 'Ask oral or written parliamentary questions · Table a motion · Raise during Budget debate · Meet with the relevant minister' },
          { label: 'Related issues', text: 'RON95 price, BR1M/BSH assistance, electricity tariffs, housing loan rates, school fees' },
        ],
        tips: [
          { icon: '✏️', strong: 'Fill the brackets',  rest: ' — replace every [...] with your real situation before sending.' },
          { icon: '📎', strong: 'Be specific',         rest: ' — "groceries are 40% more expensive since March" is stronger than "prices are high".' },
          { icon: '📬', strong: 'Expect 1–2 weeks',    rest: ' for a reply. Follow up politely if you don\'t hear back after 14 days.' },
        ],
      },
      edu: {
        title: '🏫 Education Policy',
        desc: "MPs on the Education Committee have real leverage. Specific issues — a school's crumbling roof, PTPTN changes, exam policy — get faster traction than vague complaints.",
        boxes: [
          { label: 'What your MP can do', text: 'Question the Education Minister · Raise in committee · Request site visit · Advocate for school funding allocation' },
          { label: 'Tip',                 text: 'Name the school, the policy change, and the specific impact. Vague complaints are easy to dismiss.' },
        ],
        tips: [
          { icon: '✏️', strong: 'Fill the brackets',  rest: ' — be specific about which policy changed and who it affects.' },
          { icon: '🏫', strong: 'Name the school',    rest: ' — include the full school name and town for faster action.' },
        ],
      },
      net: {
        title: '📶 Internet & Digital Access',
        desc: 'MCMC (Malaysian Communications and Multimedia Commission) is the regulator. MPs can table written questions and push for the JENDELA broadband rollout in specific areas.',
        boxes: [
          { label: 'What your MP can do', text: 'Question MCMC in Parliament · Advocate for JENDELA targets · Flag dead zones · Push for affordable data plan regulation' },
          { label: 'Tip',                 text: 'Include your postcode and village name. MCMC tracks coverage by location — specific data gets results.' },
        ],
        tips: [
          { icon: '📍', strong: 'Include your postcode', rest: ' — MCMC maps coverage by location, so exact details matter.' },
          { icon: '📎', strong: 'Note the impact',       rest: ' — working from home or children schooling online are compelling examples.' },
        ],
      },
      health: {
        title: '⚕️ Healthcare Access',
        desc: 'Healthcare delivery is a federal matter — hospitals, clinics, and medicine supply fall under the Health Ministry. Your MP is the right person to escalate these concerns.',
        boxes: [
          { label: 'What your MP can do', text: 'Raise in Parliament · Request Health Ministry briefing · Advocate for clinic upgrade · Flag specialist shortages' },
          { label: 'Related issues',      text: 'Long waiting times, medicine out of stock, no specialist in district hospital, rural clinic closures' },
        ],
        tips: [
          { icon: '🏥', strong: 'Name the facility',         rest: ' — include the hospital or clinic name and the specific gap.' },
          { icon: '📬', strong: 'Describe the human impact', rest: ' — elderly or chronically ill patients with no nearby specialist is a strong case.' },
        ],
      },
      law: {
        title: '⚖️ Law & Public Safety',
        desc: "Federal law, the police (PDRM), and the judiciary are under Parliament's purview. Your MP can ask questions, push for law reform, and request Royal Police deployment reviews.",
        boxes: [
          { label: 'What your MP can do', text: 'Raise in Parliament · Question the Home Minister · Push for law amendments · Request PDRM deployment review' },
          { label: 'Tip',                 text: 'Be specific about the crime type, frequency, and who it affects — vague safety concerns are harder to action.' },
        ],
        tips: [
          { icon: '📊', strong: 'Use numbers where possible', rest: ' — "3 snatch thefts on the same road in 2 months" is actionable.' },
          { icon: '📬', strong: 'Suggest a concrete ask',     rest: ' — "request PDRM patrol increase" is better than "do something".' },
        ],
      },
    },
  },

  // ──── find ─────────────────────────────────────────────────────────────────
  find: {
    eyebrow: 'Search · 222 federal seats · 576 state seats',
    title_lead: 'Find your',
    title_kw: 'representative.',
    sub: 'Search by area, seat code, party, or representative name. Use the filters to narrow it down.',
    filter_party: 'All parties',
    filter_year: 'All years',
    filter_gender: 'All genders',
    filter_type: 'MP & ADUN',
    filter_state: 'All states',
    type_mp: 'MP only',
    type_adun: 'ADUN only',
    gender_m: 'Male',
    gender_f: 'Female',
    clear: 'Clear filters',
    filter: 'Filter',
    placeholder_fallback: 'e.g. Hannah Yeoh, PAS, Padang Besar, P001…',
    placeholder_tpl: (a, b, c, d) => `e.g. ${a}, ${b}, ${c}, ${d}…`,
    col_labels: {
      name: 'Name',
      party: 'Party',
      seatName: 'Constituency',
      state: 'State',
    },
    view: 'View',
    not_yet: 'Not yet available',
    results_word: (n) => (n === 1 ? 'representative' : 'representatives'),
    results_count: (n) => `${n} ${n === 1 ? 'representative' : 'representatives'}`,
  },

  // ──── learn ────────────────────────────────────────────────────────────────
  learn: {
    hero: {
      eyebrow: 'Civic education · MP · ADUN · Parliament',
      title_lead: 'How Malaysian',
      title_kw: 'democracy works.',
      sub: 'Learn who represents you, what they actually do, and why it matters. No textbook walls of text.',
    },
    toc: [
      { id: 'mp-vs-adun',     label: 'MP vs ADUN' },
      { id: 'real-scenarios', label: 'Real scenarios' },
      { id: 'parliament',     label: 'Parliament' },
      { id: 'elections',      label: 'Elections' },
      { id: 'faq',            label: 'FAQ' },
    ],
    toc_aria: 'Sections',
    mp_vs_adun: {
      eyebrow: 'The core distinction',
      title_lead: 'MP vs',
      title_kw: 'ADUN.',
      sub: 'Malaysia has two tiers of elected representatives. You have both. Each does different things. Here\'s the simple version.',
      mp_card: {
        label: 'Federal',
        title: 'Member of Parliament (MP)',
        body: 'Sits in Dewan Rakyat in Kuala Lumpur. Votes on national laws, budgets, and federal policies that apply to all 32 million Malaysians.',
        num: '222',
        num_label: 'Federal constituencies',
      },
      adun_card: {
        label: 'State',
        title: 'ADUN (Dewan Undangan Negeri member)',
        body: 'Sits in the State Assembly in your state capital. Handles local governance — roads, drains, land, councils — the everyday stuff in your neighbourhood.',
        num: '576',
        num_label: 'State constituencies',
      },
      compare_mp: 'MP',
      compare_adun: 'ADUN',
      compare_rows: [
        ['Sits in',  'Dewan Rakyat, Kuala Lumpur',                'State Assembly, state capital'],
        ['Handles',  'National laws, federal budget, foreign policy', 'State land, local councils, state services'],
        ['How many', '222 across Malaysia',                        '576 across 11 states (not FTs)'],
        ['Election', 'General Election (GE) — federal',            'State Election — can differ from GE'],
        ['Term',     '5 years maximum',                            '5 years maximum (state cycle)'],
      ],
    },
    scenarios_section: {
      eyebrow: 'Real-life situations',
      title_lead: 'When to call',
      title_kw: 'which one.',
      sub: 'Stop guessing. Here are 8 real situations every Malaysian faces — and who you should actually contact.',
    },
    scenarios: [
      { tone: 'leaf',   icon: '🚰', who: 'Contact your ADUN', situation: 'The drain outside your house has been blocked for weeks',           why: 'Local infrastructure is managed by state councils, which the ADUN liaises with.' },
      { tone: 'violet', icon: '💸', who: 'Contact your MP',   situation: 'Fuel prices rose after the latest budget announcement',             why: 'Subsidies and fuel pricing are federal policies. Your MP voted on the budget.' },
      { tone: 'leaf',   icon: '🌳', who: 'Contact your ADUN', situation: 'Trees in your taman haven\'t been trimmed and are blocking streetlights', why: 'Park and road maintenance is coordinated by the state and local council.' },
      { tone: 'violet', icon: '🏫', who: 'Contact your MP',   situation: 'Your child\'s school has 50 students per class',                    why: 'National education policy, teacher allocation, and school budgets are set federally.' },
      { tone: 'rose',   icon: '🏗️', who: 'Contact your ADUN', situation: 'A new development started near your house with no community notice', why: 'Land use and development approval is a state matter — your ADUN can raise it.' },
      { tone: 'violet', icon: '📶', who: 'Contact your MP',   situation: 'A new internet regulation is being debated that affects online speech', why: 'Communications and broadcasting laws are federal. Your MP can debate or vote against them.' },
      { tone: 'gold',   icon: '🏠', who: 'Contact your ADUN', situation: 'You need to apply for state housing assistance',                    why: 'State housing schemes and land titles are administered at state level.' },
      { tone: 'violet', icon: '⚖️', who: 'Contact your MP',   situation: 'A federal law change would affect how your business is taxed',     why: 'Company and income tax law is federal. Lobby your MP before the bill passes.' },
    ],
    parliament: {
      eyebrow: 'The structure',
      title_lead: 'How Malaysia\'s',
      title_kw: 'parliament works.',
      sub: 'Malaysia is a constitutional monarchy with a bicameral parliament. Here\'s the stack, from top to bottom.',
      tiers: [
        { tone: 'king',   num: '1',   title: 'Yang di-Pertuan Agong (King)',             body: 'Constitutional monarch, elected by the Conference of Rulers on a 5-year rotation from the 9 royal state rulers.' },
        { tone: 'senate', num: '70',  title: 'Dewan Negara (Senate)',                    body: 'Upper house. 44 appointed by the King, 26 elected by state assemblies. Can delay but not block bills.' },
        { tone: 'dewan',  num: '222', title: 'Dewan Rakyat (House of Representatives)',  body: 'Lower house. 222 elected MPs. The dominant chamber — forms the government and passes laws. Your MP sits here.' },
        { tone: 'state',  num: '576', title: 'Dewan Undangan Negeri (State Assemblies)', body: '11 state assemblies across Peninsular Malaysia, Sabah and Sarawak. 576 ADUNs represent constituencies within each state.' },
      ],
    },
    elections_section: {
      eyebrow: 'How you vote',
      title_lead: 'Malaysian',
      title_kw: 'elections, explained.',
      sub: 'Two types of elections. You vote in both. Here\'s what happened recently and what to expect next.',
      sources_note_lead: 'Sources for every line above are cited on the',
      sources_note_link: 'methodology page',
      sources_note_tail: '.',
      voter_card: {
        eyebrow: 'Automatic voter registration',
        title: 'Malaysia introduced automatic voter registration in 2021',
        body: 'All citizens aged 18 and above are automatically registered. No action needed — just check your registration status at the SPR website before the next election.',
      },
    },
    elections: [
      { dot: 'violet', tag: 'SE',   year: 'Nov & Dec 2021', title: '2021 State Elections (Sarawak & Malacca)',     body: 'First state polls held during the COVID period. GPS won decisively in Sarawak; BN regained Malacca.' },
      { dot: 'violet', tag: 'SE',   year: 'March 2022',     title: '2022 Johor State Election',                    body: 'BN swept 40 of 56 seats, signalling momentum that fed into GE15 later that year.' },
      { dot: 'rose',   tag: 'GE15', year: 'November 2022',  title: 'General Election 15 (Federal)',                body: '222 MPs elected. No coalition won outright majority. Unity Government formed under PM Anwar Ibrahim (PKR) with Pakatan Harapan, BN, GPS and GRS.' },
      { dot: 'violet', tag: 'SE',   year: 'November 2022',  title: '2022 State Elections (Perlis, Pahang, Perak)', body: 'Three state assemblies dissolved alongside GE15. Mixed results: PN swept Perlis, BN held Pahang, Perak hung.' },
      { dot: 'leaf',   tag: 'SE',   year: 'August 2023',    title: '2023 State Elections (six states)',            body: 'Kedah, Kelantan, Negeri Sembilan, Penang, Selangor, Terengganu. PN dominated the north; PH retained Selangor, Negeri Sembilan and Penang.' },
      { dot: 'violet', tag: 'SE',   year: 'November 2025',  title: '2025 Sabah State Election',                    body: 'Sabah\'s first state poll since 2020. The GRS-led coalition continued to lead state politics.' },
      { dot: 'gold',   tag: 'GE16', year: 'By 2027',        title: 'Next General Election (GE16)',                 body: 'Must be called by 2027. The sitting government can dissolve Parliament at any time before then. Register to vote now if you haven\'t yet.' },
    ],
    faq_section: {
      eyebrow: 'Common questions',
      title_lead: 'Frequently',
      title_kw: 'asked.',
    },
    faqs: [
      { q: 'Can I contact my MP even if I didn\'t vote for them?',
        a: 'Yes — absolutely. Your MP represents every constituent in the federal seat, regardless of how they voted. They are paid by public funds and accountable to all voters in their area. Don\'t let political affiliation stop you from reaching out.' },
      { q: 'What\'s the difference between a service centre and Parliament?',
        a: 'Service centres (pusat khidmat) are local offices your MP or ADUN sets up in the constituency for residents to visit. Parliament and the State Assembly are where they vote on laws. For local problems, go to the service centre. For national policy, write to Parliament.' },
      { q: 'My area has 3 ADUNs but only 1 MP. Why?',
        a: 'Federal constituencies are larger than state constituencies. One federal seat (P001, P002…) covers multiple state seats (N01, N02, N03…). So you\'ll always have exactly one MP, but you may have 2–4 ADUNs depending on how many state seats fall inside your federal seat.' },
      { q: 'What if my MP or ADUN never responds?',
        a: 'Try multiple channels: email, phone, social media, and in person at the service centre. If you still get no response, document it — this is valuable information for elections. You can also raise it publicly via local community groups or journalists.' },
      { q: 'Can Federal Territory residents vote in state elections?',
        a: 'No. Kuala Lumpur, Putrajaya and Labuan are Federal Territories — they are administered by the federal government, not a state government. Residents do not have ADUNs or a State Assembly. They vote only in the General Election for their MP.' },
      { q: 'What is a by-election?',
        a: 'A by-election is called when a seat becomes vacant mid-term — due to the representative\'s death, resignation, or disqualification. Only the voters in that specific constituency vote. By-elections are sometimes used as political barometers between general elections.' },
    ],
    final_cta: {
      title_lead: 'Now you know.',
      title_kw: 'Go find yours.',
      body: 'You\'ve seen what MPs and ADUNs do. Now take 10 seconds to find the specific person who represents you — and get their contact details.',
      cta: 'Find my representative →',
    },
  },

  // ──── methodology ──────────────────────────────────────────────────────────
  methodology: {
    hero: {
      eyebrow: 'How this site is built',
      title_lead: 'Our data, in plain',
      title_kw: 'view',
      title_tail: '.',
      sub_a: 'Whoadunit doesn\'t claim to be perfect.',
      sub_strong: 'It claims to be transparent.',
      sub_b: 'Every name, party affiliation, and election result here came from a public source. Below: which sources, what\'s missing, and how to challenge anything you spot.',
    },
    principles: {
      eyebrow: 'Four things we promise',
      title_lead: 'Sourced, sourced,',
      title_kw: 'sourced.',
      sub: 'Four commitments, in priority order. Number one matters more than the rest combined.',
      lead: {
        eyebrow: 'Principle 01',
        title: 'Sourced, always.',
        body: 'Every record points back to a published page. If we can\'t cite it, we don\'t publish it.',
      },
      ann_card: {
        num: '02 · Politically neutral',
        title: 'Same treatment, every party.',
        body: 'A PAS ADUN from Kelantan and a DAP MP from Penang get the same completeness score, the same wording, the same place on the page.',
      },
      ann_licence: {
        num: '03 · Open licence',
        title: 'Reuse it. Build on it. Keep it open.',
        body_a: 'All data here is published under',
        pill: 'GPL v3',
        body_b: '.',
        cta: 'View licence',
      },
      ann_block: {
        num: '04 · Honestly incomplete',
        title: 'A 60% profile says 60%.',
        body: 'We surface missing fields rather than hide them. Honest gaps are more useful than a false impression of completeness.',
      },
    },
    sources_section: {
      eyebrow: 'Where the records come from',
      title_lead: 'Sources, in',
      title_kw: 'order',
      title_tail: '.',
      sub: 'Eight Wikipedia pages and the MyMP.org.my directory cover everything we publish about seats, parties, election results, and MP contact details. Each entry below shows what we use it for, and links straight to the source.',
      source_chip: 'Wikipedia',
    },
    sources: [
      { dot: 'gold',   tag: 'REF',  year: 'Ongoing reference', title: 'List of Malaysian electoral districts',                  purpose: 'The 222 federal seat codes (P001 through P222) and which state seats fall inside each. The structural backbone of every page on this site.',                                                href: 'https://en.wikipedia.org/w/index.php?title=List_of_Malaysian_electoral_districts&useskin=vector' },
      { dot: 'violet', tag: 'SE',   year: 'December 2021',     title: '2021 Sarawak state election',                            purpose: '82 ADUN seats in Sarawak\'s Dewan Undangan Negeri. Names, parties, and constituency margins.',                                                                                          href: 'https://en.wikipedia.org/wiki/Results_of_the_2021_Sarawak_state_election?useskin=vector#Full_result' },
      { dot: 'violet', tag: 'SE',   year: 'November 2021',     title: '2021 Malacca state election',                            purpose: '28 ADUN seats in Melaka. We use the by-parliamentary-constituency breakdown to map state seats to their parent federal seat.',                                                          href: 'https://en.wikipedia.org/wiki/2021_Malacca_state_election?useskin=vector#By_parliamentary_constituency' },
      { dot: 'violet', tag: 'SE',   year: 'March 2022',        title: '2022 Johor state election',                              purpose: '56 ADUN seats in Johor. The first state poll of 2022 and a leading indicator for GE15 later that year.',                                                                                  href: 'https://en.wikipedia.org/wiki/Results_of_the_2022_Johor_state_election?useskin=vector' },
      { dot: 'rose',   tag: 'GE15', year: 'November 2022',     title: '15th Malaysian general election',                        purpose: 'All 222 federal seats. Every MP currently shown on this site is sourced from this page (subject to defections and by-elections, see Limitations).',                                       href: 'https://en.wikipedia.org/wiki/Results_of_the_2022_Malaysian_general_election_by_parliamentary_constituency?useskin=vector' },
      { dot: 'violet', tag: 'SE',   year: 'November 2022',     title: '2022 state elections (Perlis, Pahang, Perak)',           purpose: 'Three state assemblies dissolved alongside GE15. Their ADUN line-ups are sourced from the consolidated by-constituency results page.',                                                  href: 'https://en.wikipedia.org/wiki/Results_of_the_2022_Malaysian_state_elections_by_constituency?useskin=vector' },
      { dot: 'leaf',   tag: 'SE',   year: 'August 2023',       title: '2023 state elections (six states)',                      purpose: 'Kedah, Kelantan, Negeri Sembilan, Penang, Selangor, Terengganu. The biggest single source of ADUN records on the site.',                                                                  href: 'https://en.wikipedia.org/wiki/Results_of_the_2023_Malaysian_state_elections_by_constituency?useskin=vector' },
      { dot: 'violet', tag: 'SE',   year: 'November 2025',     title: '2025 Sabah state election',                              purpose: '73 ADUN seats in Sabah. Sourced via the by-parliamentary-constituency results, which keeps the federal-to-state mapping consistent with everything else here.',                            href: 'https://en.wikipedia.org/wiki/2025_Sabah_state_election?useskin=vector#By_parliamentary_constituency' },
      { dot: 'gold',   tag: 'MP',   year: 'Ongoing reference', title: 'MyMP.org.my — MP profiles & contact details',            purpose: 'Office addresses, phone numbers, email addresses, and social media links for every sitting MP. We crawl each profile to keep our contact records current.',                               href: 'https://mymp.org.my', chip: 'MyMP' },
    ],
    gaps_section: {
      eyebrow: 'What we don\'t have',
      title_lead: 'The list of',
      title_kw: 'honest gaps',
      title_tail: '.',
      sub: 'If you find something stale here, it almost certainly falls under one of these. Spot one, and the volunteer page can fix it.',
      pull_eyebrow: 'Our policy',
      pull_quote: 'We\'d rather show a 60% profile than fake a 100%.',
      cta: 'Help fix a gap →',
    },
    gaps: [
      { title: 'By-elections.',                          body: 'Vacancies filled between general or state elections aren\'t yet reflected for every seat.' },
      { title: 'Defections and party changes mid-term.', body: 'A representative who switched parties since the last election may still appear under their original party.' },
      { title: 'Resignations and disqualifications.',    body: 'Seats vacated for legal or personal reasons may not have a replacement listed yet.' },
      { title: 'Service-centre contact details.',        body: 'Whose parties don\'t publish a service centre, or whose centre changed location, often have phone or office gaps.' },
    ],
    closing: {
      title_lead: 'You\'ve seen the receipts.',
      title_kw: 'Go find yours.',
      body: 'The point of all this transparency is what you do next. Pull up your seat, get the contact details, and send the message.',
      cta: 'Find my representative →',
    },
  },

  // ──── volunteer ────────────────────────────────────────────────────────────
  volunteer: {
    hero: {
      eyebrow: 'Open data · Community · Civic tech',
      title_lead: 'Help us',
      title_kw: 'fill the gaps.',
      sub: 'Our data is incomplete — and we\'re honest about that. Every contact detail a volunteer adds makes the whole site more useful for every Malaysian.',
    },
    why_section: {
      eyebrow: 'Why volunteer',
      title_lead: 'Good data is a',
      title_kw: 'civic act.',
      sub: 'When someone finds their ADUN\'s phone number here at 9pm because their drain is flooding, that number came from a volunteer. Here\'s why it matters.',
    },
    why_cards: [
      { icon: '📞', title: 'Real contact, real impact', body: 'Every phone number, email or office address you add is a direct connection between a citizen and their representative. That\'s not a statistic — that\'s accountability.' },
      { icon: '🌱', title: 'Grow from the ground up',   body: 'Government portals don\'t do this. Wikipedia misses details. We\'re filling the gap nobody else will — one constituency at a time, together.' },
      { icon: '🔓', title: 'Open forever',              body: 'All the data you contribute stays open. No paywalls. No login required to read it. Democracy data belongs to everyone.' },
    ],
    how_section: {
      eyebrow: 'How to help',
      title_lead: 'Four ways to',
      title_kw: 'contribute.',
      sub: 'You don\'t need to be a developer or a political science grad. You just need to know where to look — and a few minutes.',
    },
    contrib_steps: [
      { title: 'Find the ADUN\'s contact from their party website',     body: 'Most parties (PKR, DAP, PAS, UMNO etc.) list service centre details on their website. Search "[ADUN name] pejabat khidmat" or "[party] [seat name]" and you\'ll often find an address or phone.' },
      { title: 'Check their Facebook or Instagram page',                body: 'Many ADUNs have active social media pages with their office address in the bio, or a contact number pinned as a post. Screenshots help — include the URL when you submit.' },
      { title: 'Open the rep\'s profile and click Suggest a correction', body: 'On any representative\'s page, the Suggest a correction button opens a pre-filled GitHub issue. Add the value you found and a source link. We verify before merging.' },
      { title: 'If you\'re technical — open a pull request',            body: 'The dataset is structured JSON. PRs with sourced data are welcome. See the data schema and contribution guide in the repository README.' },
    ],
    submit_section: {
      eyebrow: 'Where to submit',
      title_lead: 'Found a gap?',
      title_kw: 'Fix it in two clicks.',
      sub_a: 'Open any representative\'s page and use',
      sub_strong: 'Suggest a correction',
      sub_b: '. It opens a pre-filled GitHub issue with the rep, the field, and your suggested value — we verify against your source and merge.',
      cta_browse: 'Browse representatives →',
      cta_issues: 'View open issues ↗',
    },
    philosophy_section: {
      eyebrow: 'Our principles',
      title_lead: 'Open data,',
      title_kw: 'always.',
      sub: 'Whoadunit is built on a few principles we won\'t compromise on.',
    },
    phil_points: [
      { tone: 'gold',   icon: '🔓', title: 'Always free to access',   body: 'No paywall. No login required to find your representative. The data belongs to the public.' },
      { tone: 'leaf',   icon: '✅', title: 'Every change is sourced', body: 'We don\'t publish unverified data. Every contact detail has a source link on record, even if we don\'t show it publicly.' },
      { tone: 'rose',   icon: '⚖️', title: 'Politically neutral',     body: 'We cover all parties equally. A PAS ADUN from Kelantan gets the same completeness score and treatment as a DAP MP from Penang.' },
      { tone: 'violet', icon: '📊', title: 'Transparent about gaps',  body: 'We\'d rather show a 20% completeness score than hide the missing fields. Honest incompleteness is more useful than a false impression of completeness.' },
    ],
    licence_cards: [
      {
        eyebrow: 'Data licence',
        title: 'GPL v3',
        body: 'This project is free software — you can redistribute and modify it under the terms of the GNU General Public License v3. Source code must remain open.',
        cta: 'View licence',
        href: 'https://github.com/delacrixmorgan/whoadunit.github.io/blob/main/LICENSE.md',
      },
      {
        eyebrow: 'Code & data',
        title: 'Open source on GitHub',
        body: 'The full dataset, schema, and site code are available. File issues, open PRs, or fork the whole thing.',
        cta: 'View repository',
        href: 'https://github.com/delacrixmorgan/whoadunit-www',
      },
    ],
    final_cta: {
      title_lead: 'Ready to help?',
      title_kw: 'Start with one ADUN.',
      body: 'You don\'t have to fill in the whole country. Find one ADUN near you who\'s missing their email. That\'s enough to start.',
      cta: 'Find an ADUN to help →',
    },
  },

  // ──── representative ───────────────────────────────────────────────────────
  representative: {
    not_found_title: 'Representative not found',
    not_found_body: 'We couldn\'t find this representative. Try searching again.',
    search_again: 'Search again →',
    back_home: 'Back to home →',
    meta_title: (name, role, seatLabel) => `${name} — ${role} ${seatLabel} · Whoadunit`,
    meta_desc: (name, roleLong, seatLabel, state) => `Contact details and profile for ${name}, ${roleLong} for ${seatLabel}, ${state}.`,
    role_mp: 'Member of Parliament · Federal',
    role_adun: 'ADUN · State Assembly',
    elected: (year) => `Elected ${year}`,
    rep_card_role_mp: 'Member of Parliament',
    rep_card_role_adun: 'ADUN',
    contact_card_role_mp: 'Member of Parliament',
    contact_card_role_adun: 'ADUN',
    contact_card_labels: {
      email: 'Email',
      phone: 'Phone',
      service_centre: 'Service centre',
      facebook: 'Facebook',
      twitter: 'X / Twitter',
      instagram: 'Instagram',
      website: 'Website',
    },
    scorecard: {
      profile_pct: (pct) => `Profile score: ${pct}%`,
      sub: (done, total) => `${done} of ${total} fields complete`,
      fields: {
        email: 'Email',
        phone: 'Phone',
        service_centre: 'Service centre',
        facebook: 'Facebook',
        twitter: 'X / Twitter',
        instagram: 'Instagram',
        website: 'Website',
      },
    },
    contact_section: {
      eyebrow: 'Contact details',
      reach_lead: 'Reach',
      sub_mp: 'Copy any detail and send your message. Email is best for formal requests; phone for urgent matters.',
      sub_adun: 'Copy any detail and send your message. For local issues like roads and drains, the office phone is often fastest.',
      suggest_cta: 'Suggest a correction',
    },
    suggest_modal: {
      title: 'Suggest a correction',
      close_aria: 'Close',
      success_title: 'Thanks for the tip!',
      success_body: 'Your suggestion is on its way. We\'ll review and update the data soon.',
      done: 'Done',
      label_field: 'Field to correct *',
      select_placeholder: 'Select a field…',
      label_value: 'Suggested value *',
      placeholder_value: 'Enter the correct value',
      label_source: 'Source / evidence',
      optional: '(optional)',
      placeholder_source: 'URL or brief description of your source',
      label_email: 'Your email',
      placeholder_email: 'so we can follow up if needed',
      open_github: 'Open GitHub Issue',
      send_email: 'Send Email',
    },
    editable_fields: [
      { value: 'name',        label: 'Name' },
      { value: 'party',       label: 'Party' },
      { value: 'gender',      label: 'Gender' },
      { value: 'address',     label: 'Service centre' },
      { value: 'email',       label: 'Email' },
      { value: 'phoneNumber', label: 'Phone number' },
      { value: 'facebook',    label: 'Facebook' },
      { value: 'twitter',     label: 'X / Twitter' },
      { value: 'instagram',   label: 'Instagram' },
      { value: 'website',     label: 'Website' },
    ],
    templates_section: {
      eyebrow_mp: 'Email templates · National topics',
      eyebrow_adun: 'Email templates · Local topics',
      title_lead: 'Not sure what to',
      title_kw: 'write?',
      sub_mp: 'Pick a topic, fill in the gold fields, then copy or open in your mail app. Each template covers a real issue your MP can act on.',
      sub_adun: 'Your ADUN handles local, everyday issues. Pick a topic, fill in the gold fields, then copy or open in your mail app.',
      new_message: 'New Message',
      to: 'To',
      from: 'From',
      subject: 'Subject',
      from_placeholder: 'your.email@example.com',
      email_not_listed: (name) => `${name} — email not listed`,
      ready_to_send: 'Ready to send',
      pct_ready: (pct) => `${pct}% ready`,
      copy_btn: '📋 Copy template',
      copied: '✓ Copied!',
      open_in_mail: '📨 Open in mail',
      choose_topic: 'Choose a topic',
    },
    related_section: {
      eyebrow: 'Related representatives',
      title_mp: 'ADUNs under',
      title_adun: 'Others in',
      sub_mp: 'These state assembly members serve constituencies that fall within this federal seat. They handle local matters — drains, parks, roads — at state level.',
      sub_adun: 'Your MP covers the full federal constituency. The other ADUNs below share the same federal seat.',
      view_mp: 'View MP profile →',
      view_profile: 'View profile →',
      mp_badge_suffix: '· MP',
      adun_badge_suffix: '· ADUN',
      party_year: (party, year) => `${party} · Elected ${year}`,
    },
  },

  // ──── notFound (404) ───────────────────────────────────────────────────────
  // The bilingual eyebrow ("Dewan Kosong · Chamber Empty") intentionally shows both
  // languages on this page regardless of active locale — it's a stylistic flourish
  // that signals the site's bilingual identity. `fact_body` uses the segments pattern
  // (`{ t: 'text' | 'bold', v: '...' }`) so word order can rearrange across languages.
  notFound: {
    eyebrow_bm: 'Dewan Kosong',
    eyebrow_en: 'Chamber Empty',
    chair_aria: '404, with a vacant seat in place of the zero',
    headline: 'This seat skipped the session.',
    body: 'The page you wanted didn\'t show up today. Maybe it got stuck in traffic on the Federal Highway.',
    cta_home: 'Take me home',
    cta_browse: 'Browse the directory',
    fact_label: 'Fun fact',
    fact_body: [
      { t: 'text', v: 'In ' },
      { t: 'bold', v: 'GE15 (2022)' },
      { t: 'text', v: ', Malaysia had ' },
      { t: 'bold', v: '222 federal seats' },
      { t: 'text', v: ' and ' },
      { t: 'bold', v: '576 state seats' },
      { t: 'text', v: ' up for grabs. This page, sadly, was not one of them.' },
    ],
  },

  // ──── emailTemplates ───────────────────────────────────────────────────────
  // Each template stores `topic`, `hint`, `subject` (with {name}/{seatName} placeholders),
  // a `body` array of prose strings, and a parallel `slots` array of slot labels.
  // Segments alternate starting with text, so body.length must equal slots.length
  // (template ends with a slot) or slots.length + 1 (ends with text). Keep ms.js
  // perfectly aligned with en.js position-for-position, or the slot-tied form state
  // on RepresentativePage will associate values with the wrong slots after switching.
  emailTemplates: {
    hint_copy: 'Gold = empty · Solid = filled in',
    home_choose_topic: 'Choose a topic',
    home_about_template: 'About this template',
    mp: {
      cost: {
        topic: 'Cost of Living & Taxes',
        hint: 'Rising prices, GST/SST, household expenses',
        subject: 'Concern regarding rising cost of living in {seatName}',
        body: [
          'Dear YB {name},\n\nI am writing to express concern about the rising cost of living affecting families in {seatName}.\n\nSince ',
          ', my household has experienced ',
          '.\n\nI urge you to raise this issue in Parliament and push for ',
          '.\n\nA reply will be highly appreciated.\n\nSincerely,\n',
        ],
        slots: [
          'recent policy/price change',
          'specific impact — groceries, fuel, bills',
          'specific measure — tax relief, subsidy',
          'Your name',
        ],
      },
      edu: {
        topic: 'Education Policy',
        hint: 'Curriculum, school funding, university access',
        subject: 'Regarding education policy in {seatName}',
        body: [
          'Dear YB {name},\n\nI am a ',
          ' in {seatName}, writing regarding ',
          '.\n\nThe recent ',
          ' has affected ',
          '.\n\nI would like you to raise this in Parliament.\n\nSincerely,\n',
        ],
        slots: [
          'parent / student / teacher',
          'specific education issue',
          'policy/change',
          'who and how',
          'Your name',
        ],
      },
      net: {
        topic: 'Internet & Digital Access',
        hint: 'Broadband coverage, digital equity',
        subject: 'Inadequate internet connectivity in {seatName}',
        body: [
          'Dear YB {name},\n\nI am writing about inadequate internet connectivity in ',
          '.\n\nResidents here face ',
          ', which affects ',
          '.\n\nI urge you to raise this with MCMC.\n\nSincerely,\n',
        ],
        slots: [
          'area within constituency',
          'slow speeds / no coverage',
          'work / school / daily services',
          'Your name',
        ],
      },
      health: {
        topic: 'Healthcare Access',
        hint: 'Hospital capacity, medicine shortages, clinics',
        subject: 'Healthcare access concerns in {seatName}',
        body: [
          'Dear YB {name},\n\nI am writing to raise concerns about healthcare access in {seatName}, specifically ',
          '.\n\nThis affects ',
          ' in our community.\n\nI request that you bring this matter to the Health Ministry.\n\nSincerely,\n',
        ],
        slots: [
          'long waits / medicine shortage',
          'elderly / children / patients',
          'Your name',
        ],
      },
      law: {
        topic: 'Law & Public Safety',
        hint: 'Federal crime law, police, justice issues',
        subject: 'Concern about public safety in {seatName}',
        body: [
          'Dear YB {name},\n\nI am concerned about ',
          ' in our constituency.\n\n',
          '.\n\nI urge you to raise this in Parliament.\n\nSincerely,\n',
        ],
        slots: [
          'specific safety/legal issue',
          'Describe the situation and impact',
          'Your name',
        ],
      },
    },
    adun: {
      drain: {
        topic: 'Blocked Drain or Flooding',
        hint: 'Blocked drains, flooding, stagnant water',
        subject: 'Blocked drain in {seatName}',
        body: [
          'Dear YB {name},\n\nI am a resident of ',
          ' in {seatName}, writing about a blocked drain at ',
          '.\n\nThe blockage has caused ',
          ' and has been unresolved for ',
          '.\n\nI request the drain be cleared.\n\nSincerely,\n',
        ],
        slots: [
          'your area',
          'location',
          'flooding / mosquitoes',
          'duration',
          'Your name',
        ],
      },
      road: {
        topic: 'Road Damage or Potholes',
        hint: 'Potholes, road damage, dangerous junctions',
        subject: 'Road damage in {seatName}',
        body: [
          'Dear YB {name},\n\nI am writing to report a road condition issue at ',
          '.\n\nThe ',
          ' poses a danger to ',
          '.\n\nI urge you to arrange repair.\n\nSincerely,\n',
        ],
        slots: [
          'road / junction',
          'pothole / damage',
          'motorists / pedestrians',
          'Your name',
        ],
      },
      park: {
        topic: 'Park or Green Space',
        hint: 'Park maintenance, overgrown vegetation',
        subject: 'Park condition in {seatName}',
        body: [
          'Dear YB {name},\n\nI am writing about the condition of ',
          ' in ',
          '.\n\nThe facility has ',
          ' which makes it unsafe.\n\nI request maintenance be arranged.\n\nSincerely,\n',
        ],
        slots: [
          'park name',
          'area',
          'broken equipment / overgrown',
          'Your name',
        ],
      },
      light: {
        topic: 'Street Lighting',
        hint: 'Streetlight outages, dark roads at night',
        subject: 'Street lighting issues in {seatName}',
        body: [
          'Dear YB {name},\n\nSeveral streetlights along ',
          ' have been out for ',
          ', making the area unsafe at night for ',
          '.\n\nI request that you coordinate with TNB to restore lighting.\n\nSincerely,\n',
        ],
        slots: [
          'road / area',
          'duration',
          'residents / school children',
          'Your name',
        ],
      },
      dev: {
        topic: 'Local Development Issue',
        hint: 'New construction, land use, community impact',
        subject: 'Development concern in {seatName}',
        body: [
          'Dear YB {name},\n\nI am a resident of ',
          ' and I am concerned about ',
          ' at ',
          '.\n\nThe project has caused ',
          ' affecting our community.\n\nSincerely,\n',
        ],
        slots: [
          'area',
          'development project',
          'location',
          'noise / dust / traffic',
          'Your name',
        ],
      },
    },
  },
}

export default en
