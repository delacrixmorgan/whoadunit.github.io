// The words on the site in English. ms.js has the same list in Malay, so change them
// together. `npm run check` notices if one has something the other doesn't.
//
// States are passed in under the names the data uses, such as "Penang".
import { NOT_TNB, SWCORP } from './places.js'

const who = (seat) => seat.name ?? 'Vacant seat'

const longDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const shortDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

const number = (n) => n.toLocaleString('en')

// The names the spreadsheet uses for each kind of detail, as they read in a sentence
const DETAILS = { Phone: 'phone', Email: 'email', Address: 'office address', Website: 'website' }

// The federal territories' councils have names of their own
const COUNCILS = {
  'Kuala Lumpur': 'Kuala Lumpur City Hall (DBKL)',
  Putrajaya: 'Putrajaya Corporation (PPj)',
  Labuan: 'Labuan Corporation',
}
const council = (state) => COUNCILS[state] ?? 'Your local council'

const list = (items) => new Intl.ListFormat('en-GB').format(items)

const place = (seat) => `${seat.seat} (${seat.stateCode ?? seat.federalCode}), ${seat.state}`

const text = {
  role: { mp: 'MP', adun: 'ADUN' },
  stateName: (state) => state,
  party: (party) => party,

  // Each page's title and description, for browser tabs, search engines and shared links
  pages: {
    home: {
      title: 'Whoadunit: find your MP and ADUN in Malaysia',
      description: 'Type your neighbourhood to see who your MP and ADUN are, and how to contact them.',
    },
    states: {
      title: 'Every MP and ADUN in Malaysia, by state',
      description: ({ mps, aduns }) => `Pick a state to see all of its seats and who holds them: ${mps} MPs and ${aduns} ADUNs.`,
    },
    state: {
      title: ({ state, mps, aduns }) => {
        if (aduns) return `${state}: every MP and ADUN`
        return mps > 1 ? `${state}: every MP` : `${state}: its one MP`
      },
      description: ({ state, mps, aduns }) => {
        const mpSeats = mps > 1 ? `${mps} MP seats` : 'one MP seat'
        return aduns
          ? `See who holds each of the ${mpSeats} and ${aduns} ADUN seats in ${state}, and how to contact them.`
          : `See who holds the ${mpSeats} in ${state}, and how to contact them. Federal territories have no ADUN.`
      },
    },
    seat: {
      // For search engines, which don't know our short forms
      job: { mp: 'Member of Parliament (MP)', adun: 'State assembly member (ADUN)' },
      assembly: { mp: () => 'Parliament of Malaysia', adun: (state) => `${state} State Legislative Assembly` },
      title: (seat) =>
        seat.name ? `${seat.name}, ${text.role[seat.level]} for ${place(seat)}` : `${place(seat)}: no ${text.role[seat.level]} right now`,
      // `known` is the kinds of contact detail we have
      description: (seat, { known, related }) => {
        const holder = text.profile.holder(seat)
        if (!seat.name) return `${holder}${related ? ' See who else represents the area.' : ''}`
        const names = { phone: 'phone number', email: 'email', address: 'office address' }
        return known.length
          ? `${holder} Find their ${list(known.map((kind) => names[kind]))}.`
          : `${holder} We don’t have their contact details yet. Can you help?`
      },
    },
    data: {
      title: 'Download data on every MP and ADUN in Malaysia',
      name: 'Every MP and ADUN in Malaysia', // What the data itself is called
      description: ({ seats }) => `Free CSV and JSON files covering all ${seats} seats: names, parties, contact details, neighbourhoods and sources.`,
    },
    updates: {
      title: 'What changed recently',
      description: 'New representatives, vacant seats, corrected names and contact details added to Whoadunit.',
    },
    help: {
      title: 'Help fill in missing contact details',
      description: 'Know an MP’s or ADUN’s phone number, email or office address? Pick a state and add what’s missing.',
    },
    stateHelp: {
      title: (state) => `Missing contact details in ${state}`,
      description: (state, missing) =>
        missing
          ? `We’re missing ${missing} contact ${missing === 1 ? 'detail' : 'details'} for representatives in ${state}. Add one you know.`
          : `We have a phone number, email and office address for every representative in ${state}.`,
    },
    about: {
      title: 'What MPs and ADUNs do, and where our data comes from',
      description: 'The difference between an MP and an ADUN, and how Whoadunit collects and checks its data.',
    },
    notFound: { title: 'Page not found' },
  },

  nav: {
    label: 'Main',
    skip: 'Skip the menu',
    who: 'Who to call',
    updates: 'Updates',
    states: 'States',
    help: 'Help out',
  },

  footer:
    'Whoadunit is run by volunteers and isn’t connected to any party or government body. Profiles show their sources and when they were last checked, where we have them.',

  ticket: {
    role: { mp: 'MP, in Parliament', adun: 'ADUN, in the state assembly' },
    empty: 'This seat is empty',
    call: 'Call',
    email: 'Email',
    addContact: 'Add contact',
    share: 'Share',
  },

  home: {
    title: 'Who speaks for you?',
    lead: 'Type your neighbourhood. We’ll print your two tickets: your MP and your ADUN.',
    welcomeBack: 'Welcome back.',
    savedLead: ({ mp, adun }) =>
      mp.name && adun?.name
        ? `Here are the two people who speak for ${adun.seat}. Looking for someone else?`
        : `Here’s the latest for ${(adun ?? mp).seat}. Looking for someone else?`,
    orTry: 'Or try',
    territories:
      'Kuala Lumpur, Putrajaya and Labuan have MPs but no ADUNs. Search there by seat name, as we don’t have their neighbourhoods yet.',

    tickets: 'Tickets',
    showing: ({ mp, adun }) => `Showing ${[mp, adun].filter(Boolean).map(text.home.person).join(', and ')}`,
    person: (seat) => `${who(seat)}, ${text.role[seat.level]} for ${seat.seat}`,
    whichPart: (mp) => `Which part of ${mp.seat} are you in? Pick one to print your ADUN’s ticket.`,
    noAdun: (mp) => `${mp.state} is a federal territory, so it has no ADUN. Your MP is your one representative.`,

    isThisYou: 'Is this you?',
    remember: 'Remember my reps',
    isSaved: 'Saved on this device.',
    forget: 'Forget them',
    saved: 'Saved. They’ll be here next time.',
    forgotten: 'Forgotten',
    saveBlocked: 'This browser blocks saving',
    savedFailed: 'We couldn’t load your saved reps. Check your connection, then reload.',

    browse: (seats) => `Browse all ${seats} seats`,
    browseLead: 'Pick a state to see every seat and who holds it.',
  },

  // Checked against public sources on 31 December 2026. They are listed under Step 8 in Plan.md.
  who: {
    title: 'Not sure which one to call?',
    lead: 'Pick the problem. Some things reach the right desk faster if you start with the council or agency.',
    problem: 'Problem',
    // `first` is who to contact before the representative, `why` is the reason, and
    // `next` is when to go to the representative. Some depend on the visitor's state.
    problems: {
      drain: { label: 'Blocked drain', first: council, why: 'Drains on local streets are usually the council’s job. If this one isn’t, ask who looks after it.' },
      road: {
        label: 'Pothole',
        first: (state) => `${council(state)}, or JKR`,
        why: 'Councils look after neighbourhood streets. JKR looks after main state and federal roads. If you’re not sure whose it is, the MyJalan app passes reports on.',
      },
      rubbish: {
        label: 'Rubbish not collected',
        first: (state) => (SWCORP.includes(state) ? 'SWCorp' : council(state)),
        why: (state) =>
          SWCORP.includes(state)
            ? `SWCorp is the federal agency in charge of rubbish collection in ${state}.`
            : 'The council or its waste contractor runs collection.',
      },
      light: {
        label: 'Street light out',
        first: (state) => `${council(state)}, or ${NOT_TNB.includes(state) ? 'the power company' : 'TNB on 15454'}`,
        why: (state) =>
          NOT_TNB.includes(state)
            ? 'Note the number on the lamp post before you call.'
            : 'If the post is concrete with a TNB logo, call TNB. Note the number on it first.',
      },
      water: { label: 'No water', first: 'Your water company or department', why: 'Check for a planned cut first, then report it.' },
      land: {
        label: 'Land or property title',
        first: (state) => (COUNCILS[state] ? 'The land office for your territory' : 'Your state land office'),
        why: (state) =>
          COUNCILS[state] ? 'In federal territories, land is handled by the federal government.' : 'Land is a state matter, handled by the Pejabat Tanah.',
      },
      flood: {
        label: 'Flooding',
        first: '999, if anyone is in danger',
        why: 'Then the district office or Welfare Department (JKM) for shelter and aid.',
        next: 'Still waiting for help? Contact them straight away.',
      },
      school: { label: 'School problem', first: 'The school, then the district education office', why: 'Schools are run by the federal Ministry of Education.' },
      clinic: { label: 'Clinic or hospital', first: 'The hospital or clinic', why: 'Public healthcare is run by the federal Ministry of Health.' },
      prices: {
        label: 'Prices and taxes',
        first: 'KPDN, if a shop is overcharging',
        why: 'KPDN is the federal ministry that handles price complaints.',
        next: 'Taxes and subsidies are decided by the federal government, so take those straight to your MP.',
      },
      internet: { label: 'Poor internet coverage', first: 'Your provider, then MCMC', why: 'MCMC is the federal regulator. It asks you to try your provider first.' },
      mykad: { label: 'MyKad or citizenship', first: 'The National Registration Department (JPN)', why: 'Identity and citizenship are federal matters.' },
    },
    next: 'No answer after two weeks? Contact them, with your report number if you have one.',
    yours: (level) => `your ${text.role[level]}`,
    unknown: 'Your ADUN',
    choose: (mp) => `Choose your part of ${mp.seat} at the top of this page to see who that is.`,
    vacant: (level) => `Your ${text.role[level]} seat is empty`,
    vacantAdvice: (other) =>
      other
        ? `Until someone is elected, try your ${text.role[other]}, or go to the agency directly.`
        : 'Until someone is elected, go to the ministry or agency directly.',
    noAdun: 'Federal territories have no ADUN, so your MP takes this up.',
    showing: ({ seat, state }) => `Showing who to call in ${seat === state ? state : `${seat}, ${state}`}.`,
    change: 'Change area',
    order: (steps) => steps.map((step, i) => `${i + 1}. ${step}.`).join(' '),
  },

  updates: {
    title: 'What changed recently',
    lead: 'New representatives, empty seats, corrected names and added contact details are all listed here, so you can see how fresh the data is.',
    number,
    added: (date) => `contact details added in our latest update, on ${longDate(date)}.`,
    all: 'See every change',

    back: 'Back',
    every: 'Every change',
    dates: 'For new representatives, the date is election day. For everything else, it’s the day we last worked on the data.',
    date: shortDate,

    // Each follows a linked name or place
    vacant: ({ level }) => ` has no ${text.role[level]}`,
    vacantNote: ({ was, state }) => `Last held by ${was}. ${state}.`,
    new: ({ level, seat }) => ` is the new ${text.role[level]} for ${seat}`,
    newNote: ({ was, state }) => `${was ? `Previously ${was}` : 'The seat was empty before'}. ${state}.`,
    spelling: () => ': name corrected',
    spellingNote: ({ was, level, seat, state }) => `Was ${was}. ${text.role[level]} for ${seat}, ${state}.`,
    contact: ({ details }) => `: ${number(details)} contact ${details === 1 ? 'detail' : 'details'} added`,
    contactNote: ({ seats }) => `Across ${seats} ${seats === 1 ? 'profile' : 'profiles'}.`,
  },

  help: {
    title: 'Know a missing number?',
    lead: (total) => `${number(total)} phone numbers, emails and addresses are still missing. Choose a state and add one you know.`,
    missing: (n) => (n ? `${n} missing` : 'Nothing missing'),

    allStates: 'All states',
    state: ': missing contact details',
    how: 'Pick the kind of detail you know, then the seat it belongs to.',
    total: (n) => (n === 1 ? 'detail missing' : 'details missing'),
    kind: 'Kind of detail',
    one: { phone: 'phone number', email: 'email address', address: 'office address' },
    many: { phone: 'phone numbers', email: 'email addresses', address: 'office addresses' },
    isMissing: ' missing',
    have: (n, of) => `We have ${n} of ${of}`,
    whose: (kind) => `Whose ${text.help.one[kind]} do you know?`,
    seats: { mp: (n) => (n === 1 ? '1 MP seat' : `${n} MP seats`), adun: (n) => (n === 1 ? '1 ADUN seat' : `${n} ADUN seats`) },
    add: (kind) => `, add ${text.help.one[kind]}`,
    complete: (kind, state) => `We have every ${text.help.one[kind]} in ${state}.`,
    another: 'Pick another kind above.',
    allComplete: 'Nothing is missing here. Thank you to everyone who helped.',
  },

  data: {
    title: 'Download the data',
    lead: ({ seats }) => `Every MP and ADUN in Malaysia in one file. All ${seats} seats are included, even the empty ones.`,
    files: {
      title: 'Pick a file',
      csv: 'Download CSV',
      json: 'Download JSON',
      body: ({ updatedOn }) => [
        'CSV opens in Excel, Numbers and Google Sheets. JSON is for code. Both hold the same details.',
        `Last updated ${longDate(updatedOn)}. The addresses of the files won’t change.`,
      ],
    },
    inside: {
      title: 'What’s inside',
      items: [
        'The seat, its code and its state',
        'Who holds it, their party and when they were elected',
        'Phone numbers, emails, office address and social media',
        'The neighbourhoods in each ADUN seat',
        'Where the contact details came from, and when we last checked them',
      ],
    },
    care: {
      title: 'Before you use it',
      body: ({ seats, checked, mps, mpsUnchecked, missingTotal }) => [
        `We have checked the contact details of ${checked} of the ${seats} seats.${mpsUnchecked ? ` ${mpsUnchecked} of the ${mps} MP seats are still to be checked.` : ''} Seats we haven’t checked have no date.`,
        `${number(missingTotal)} phone numbers, emails and office addresses are missing. We leave those blank.`,
      ],
      link: 'Help fill the gaps',
    },
    reuse: {
      title: 'Using it in your own work',
      body: [
        'The data is free to reuse under the GPL v3 licence. Please link to Whoadunit and say which date your copy is from.',
        'If you use an AI assistant, give it the address of our guide for AI tools. It explains the pages and the files.',
      ],
      link: 'Open the guide for AI tools',
    },
  },

  about: {
    title: 'About Whoadunit',
    lead: 'Everyone in Malaysia lives in an MP’s area, and most people have an ADUN’s area too. We help you find yours and get in touch.',

    mp: {
      title: 'What your MP does',
      name: 'Member of Parliament',
      facts: ({ mps }) => [
        `One of ${mps} in Parliament, in Kuala Lumpur.`,
        'Votes on national laws, taxes and the federal budget.',
        'Can question ministers about how the country is run.',
      ],
      ask: 'Go to them about prices and taxes, or about schools, hospitals and MyKad if the office in charge hasn’t helped.',
    },
    adun: {
      title: 'What your ADUN does',
      name: 'Ahli Dewan Undangan Negeri, or state assembly member',
      facts: ({ aduns }) => [
        `One of ${aduns}, each in one of the 13 state assemblies.`,
        'Votes on state laws and the state budget.',
        'Can press the state government and local council to act.',
      ],
      ask: 'Go to them about land, drains, local roads or rubbish collection, if the council or land office hasn’t helped.',
    },
    together: {
      title: 'How they fit together',
      body: [
        'Each MP’s area is split into smaller ADUN areas, usually two or three. Kuala Lumpur, Putrajaya and Labuan are federal territories with no state assembly, so people there have an MP only.',
        'Both represent everyone in their area, whoever you voted for.',
      ],
      link: 'See who to call',
    },

    sources: {
      title: 'Where our data comes from',
      body: [
        'Names, parties and election dates come from the election results on Wikipedia. We update them when a seat changes hands.',
        'Contact details come from state government and assembly websites, public directories such as MyMP, MyPoV and Wikidata, and representatives’ own pages. Where we have a link to the source, it’s on the seat’s page.',
      ],
      link: 'Download the data',
    },
    checks: {
      title: 'How we check it',
      body: ({ checked, mps, aduns, checkedOn, mpsUnchecked }) => [
        `We have checked ${checked} of ${mps + aduns} seats for contact details, most recently on ${longDate(checkedOn)}.${mpsUnchecked ? ` ${mpsUnchecked} of the ${mps} MP seats are still to be checked.` : ''}`,
        'We leave out a mobile number unless a public source lists it.',
      ],
      link: 'See every change',
    },
    mistakes: {
      title: 'What’s missing or wrong',
      body: ({ missingTotal }) => [
        `${number(missingTotal)} phone numbers, emails and office addresses are still missing, and some of what we have may be out of date.`,
        'If you spot a mistake, open that seat’s page and choose “Suggest a change”.',
      ],
      link: 'Add a missing detail',
    },
    reuse: {
      title: 'Who runs this',
      body: [
        'Volunteers. We aren’t connected to any party or government body, and every party is treated the same.',
        'The code and data are free to reuse under the GPL v3 licence.',
      ],
      link: 'See it on GitHub',
    },
  },

  profile: {
    home: 'Back to the counter',
    state: (state) => `All seats in ${state}`,

    contact: 'Get in touch',
    kinds: { phone: 'Phone', email: 'Email', address: 'Office' },
    copy: 'Copy',
    copied: 'Copied',
    missing: {
      phone: 'We don’t have a phone number yet.',
      email: 'We don’t have an email yet.',
      address: 'We don’t have an office address yet.',
    },
    add: 'Add it',
    alsoOn: 'Also on',
    sites: { facebook: 'Facebook', instagram: 'Instagram', x: 'X', website: 'their website' },
    another: {
      facebook: 'another Facebook page',
      instagram: 'another Instagram account',
      x: 'another X account',
      website: 'another website',
    },
    suggest: 'Suggest a change',
    share: 'Share this profile',

    vacant: 'Nobody holds this seat',
    vacantName: 'Vacant',
    vacantAdvice: (seat, related) => {
      const start = `There is no ${text.role[seat.level]} for ${seat.seat} right now.`
      if (!related.length) return `${start} Federal territories have no ADUN either, so contact the ministry or agency directly until the seat is filled.`
      if (!related.some((other) => other.name)) return `${start} Contact the ministry or agency directly until the seat is filled.`
      return seat.level === 'mp'
        ? `${start} For local problems your ADUN can still help. For federal ones, contact the ministry directly.`
        : `${start} Your MP can point you to the right office until the seat is filled.`
    },

    mp: 'Your MP here',
    aduns: 'ADUNs in this area',
    noAdun: 'No ADUN here',
    noAdunReason: 'Federal territories have no state assembly.',

    // One sentence that makes sense on its own, wherever it's quoted
    holder: (seat) =>
      seat.name
        ? `${seat.name} (${seat.party === 'IND' ? 'independent' : seat.party}) is the ${text.role[seat.level]} for ${place(seat)}.`
        : `The ${text.role[seat.level]} seat for ${place(seat)} is vacant.`,

    record: 'About this record',
    elected: (date) => `Elected ${longDate(date)}.`,
    checked: (date) => `Last checked ${longDate(date)}.`,
    unchecked: 'Contact details not rechecked yet.',
    sources: 'Sources',
    details: (names) => {
      const all = list(names.map((name) => DETAILS[name] ?? name))
      return all[0].toUpperCase() + all.slice(1)
    },
    note: (note) => note,
    archived: 'saved copy',
    sameAs: (seat) => `same as their ${seat.seat} seat`,
    areas: 'Areas covered',
  },

  search: {
    label: 'Your neighbourhood, seat or representative',
    placeholder: 'Try “SS 3” or “Skudai”',
    results: 'Matches',
    count: (n) => (n === 1 ? '1 match' : `${n} matches`),
    loading: 'Getting the list of seats…',
    failed: 'We couldn’t load the list of seats. Check your connection, then try again.',
    none: (typed) =>
      `No match for “${typed}”. Try a nearby town, or your seat name from your voter record. In Kuala Lumpur, Putrajaya and Labuan, only seat names work for now.`,

    // The second line of each suggestion
    seat: (seat) => `${seat.level === 'mp' ? 'Parliament' : 'State'} seat ${seat.code.split('-').at(-1)}, ${seat.state}`,
    code: (seat) => `${text.role[seat.level]} seat, ${seat.state}`,
    name: (seat) => `${text.role[seat.level]} for ${seat.seat}, ${seat.state}`,
    area: (seat) => `in ${seat.seat}, ${seat.state}`,
  },

  plan: {
    label: 'States',
    mine: ', your state',
    mps: (n) => (n === 1 ? ' MP' : ' MPs'),
    aduns: ' ADUNs',
    keyMps: 'MPs',
    keyAduns: 'ADUNs',
  },

  states: {
    skip: (state) => `Skip to the seats in ${state}`,
    title: 'Every MP and ADUN, by state',
    stateTitle: ({ state, mps, aduns }) => {
      if (aduns) return `MPs and ADUNs in ${state}`
      return mps > 1 ? `MPs in ${state}` : `The MP for ${state}`
    },
    // Shown until a state is picked
    skipOverview: 'Skip to the totals',
    overview: 'All of Malaysia',
    overviewLead: ({ mps, aduns }) =>
      `Malaysia has ${mps} MP seats and ${aduns} ADUN seats, across 13 states and 3 federal territories. Pick one to see who holds them.`,
    empty: 'Empty right now',
    emptySeat: (seat) => `${text.role[seat.level]} seat, ${seat.state}`,
    filter: 'Show',
    both: 'Both',
    mps: (n) => `${n} MPs`,
    aduns: (n) => `${n} ADUNs`,
    noAduns: 'Federal territory, so no ADUNs',
    vacant: 'Vacant',
    showing: (state) => `Showing ${state}`,
  },

  notFound: {
    title: 'We skipped number 404',
    lead: 'There’s no page at this address. The link may be mistyped or out of date. Take another number and we’ll call a real seat.',
    home: 'Find my MP and ADUN',
    states: 'Browse by state',

    serving: 'Now serving',
    take: 'Take another number',
    called: (seat) => `Now serving ${seat.code}: ${seat.seat}, ${seat.state}`,
    failed: 'We couldn’t call a number. Check your connection and try again.',

    yours: 'Your number',
    nobody: 'Nobody’s coming',
    ahead: 'Nobody ahead of you. No page, either.',
    seat: { mp: 'MP seat', adun: 'ADUN seat' },
    see: 'See this seat',
  },

  close: 'Close',
  copyBlocked: 'Copy is blocked here. Select the text instead.',

  share: {
    title: 'Share this profile',
    seat: (seat) => `${text.role[seat.level]} for ${seat.seat}, ${seat.state}`,
    empty: 'Seat vacant',
    copy: 'Copy link',
    copied: 'Link copied',
    whatsapp: 'Send on WhatsApp',
    note: 'This link belongs to the seat, so it still works when someone new is elected.',
    message: (seat) =>
      seat.name
        ? `${seat.name} is the ${text.role[seat.level]} for ${seat.seat}. Find yours:`
        : `${seat.seat} has no ${text.role[seat.level]} right now. Find yours:`,
  },

  suggest: {
    title: 'Suggest a change',
    seat: (seat) => `${who(seat)}, ${text.role[seat.level]} for ${seat.seat}`,
    kind: 'What should change?',
    kinds: {
      phone: 'Phone number',
      email: 'Email',
      address: 'Office address',
      name: 'Name or party',
      other: 'Something else',
    },
    detail: 'The correct detail',
    detailHint: 'Type or paste it here',
    source: 'Where did you find it?',
    sourceHint: 'A link, or “called the office”',
    send: 'Continue on GitHub',
    note: 'Opens a filled-in GitHub issue for you to check and post. You need a free GitHub account, and issues are public.',
  },
}

export default text
