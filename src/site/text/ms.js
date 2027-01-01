// The words on the site in Malay, in the same order as en.js. Change them together.
//
// States are passed in under the names the data uses, such as "Penang", and shown
// with stateName().
import { NOT_TNB, SWCORP } from './places.js'

const STATE_NAMES = { Penang: 'Pulau Pinang', Malacca: 'Melaka' }
const stateName = (state) => STATE_NAMES[state] ?? state

const who = (seat) => seat.name ?? 'Kerusi kosong'

const longDate = (date) =>
  new Date(date).toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const shortDate = (date) =>
  new Date(date).toLocaleDateString('ms-MY', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

const number = (n) => n.toLocaleString('ms-MY')

// The names the spreadsheet uses for each kind of detail, as they read in a sentence
const DETAILS = { Phone: 'telefon', Email: 'e-mel', Address: 'alamat pejabat', Website: 'laman web' }

// The notes some sources have in the spreadsheet
const NOTES = {
  'third-party directory': 'direktori pihak ketiga',
  'third-party list': 'senarai pihak ketiga',
  'state office for this seat; page does not name the new representative':
    'pejabat negeri bagi kerusi ini; halaman itu tidak menamakan wakil rakyat baharu',
}

// The federal territories' councils have names of their own
const COUNCILS = {
  'Kuala Lumpur': 'Dewan Bandaraya Kuala Lumpur (DBKL)',
  Putrajaya: 'Perbadanan Putrajaya (PPj)',
  Labuan: 'Perbadanan Labuan',
}
const council = (state) => COUNCILS[state] ?? 'Majlis tempatan anda'

const list = (items) => new Intl.ListFormat('ms-MY').format(items)

const place = (seat) => `${seat.seat} (${seat.stateCode ?? seat.federalCode}), ${stateName(seat.state)}`

const text = {
  role: { mp: 'MP', adun: 'ADUN' },
  stateName,
  party: (party) => (party === 'IND' ? 'Bebas' : party),

  // Each page's title and description, for browser tabs, search engines and shared links
  pages: {
    home: {
      title: 'Whoadunit: cari MP dan ADUN anda di Malaysia',
      description: 'Taip nama taman, kampung atau bandar anda untuk tahu siapa MP dan ADUN anda, dan cara menghubungi mereka.',
    },
    states: {
      title: 'Semua MP dan ADUN di Malaysia, mengikut negeri',
      description: ({ mps, aduns }) => `Pilih negeri untuk melihat semua kerusi dan wakilnya: ${mps} MP dan ${aduns} ADUN.`,
    },
    state: {
      title: ({ state, mps, aduns }) => {
        if (aduns) return `${stateName(state)}: semua MP dan ADUN`
        return mps > 1 ? `${stateName(state)}: semua MP` : `${stateName(state)}: satu-satunya MP`
      },
      description: ({ state, mps, aduns }) =>
        aduns
          ? `Lihat siapa wakil bagi ${mps} kerusi MP dan ${aduns} kerusi ADUN di ${stateName(state)}, dan cara menghubungi mereka.`
          : `Lihat siapa wakil bagi ${mps} kerusi MP di ${stateName(state)}, dan cara menghubungi mereka. Wilayah Persekutuan tiada ADUN.`,
    },
    seat: {
      // For search engines, which don't know our short forms
      job: { mp: 'Ahli Parlimen (MP)', adun: 'Ahli Dewan Undangan Negeri (ADUN)' },
      assembly: { mp: () => 'Parlimen Malaysia', adun: (state) => `Dewan Undangan Negeri ${stateName(state)}` },
      title: (seat) =>
        seat.name ? `${seat.name}, ${text.role[seat.level]} ${place(seat)}` : `${place(seat)}: tiada ${text.role[seat.level]} buat masa ini`,
      // `known` is the kinds of contact detail we have
      description: (seat, { known, related }) => {
        const holder = text.profile.holder(seat)
        if (!seat.name) return `${holder}${related ? ' Lihat siapa lagi yang mewakili kawasan ini.' : ''}`
        const names = { phone: 'nombor telefon', email: 'e-mel', address: 'alamat pejabat' }
        return known.length
          ? `${holder} Dapatkan ${list(known.map((kind) => names[kind]))} di sini.`
          : `${holder} Kami belum ada maklumat hubungannya. Boleh anda bantu?`
      },
    },
    data: {
      title: 'Muat turun data semua MP dan ADUN di Malaysia',
      name: 'Semua MP dan ADUN di Malaysia', // What the data itself is called
      description: ({ seats }) => `Fail CSV dan JSON percuma bagi semua ${seats} kerusi: nama, parti, maklumat hubungan, kawasan dan sumbernya.`,
    },
    updates: {
      title: 'Perubahan terkini',
      description: 'Wakil rakyat baharu, kerusi kosong, nama yang dibetulkan dan maklumat hubungan yang ditambah di Whoadunit.',
    },
    help: {
      title: 'Bantu lengkapkan maklumat hubungan',
      description: 'Tahu nombor telefon, e-mel atau alamat pejabat MP atau ADUN? Pilih negeri dan tambah maklumat yang tiada.',
    },
    stateHelp: {
      title: (state) => `Maklumat hubungan yang tiada di ${stateName(state)}`,
      description: (state, missing) =>
        missing
          ? `Kami masih memerlukan ${missing} maklumat hubungan wakil rakyat di ${stateName(state)}. Tambah yang anda tahu.`
          : `Kami ada nombor telefon, e-mel dan alamat pejabat setiap wakil rakyat di ${stateName(state)}.`,
    },
    about: {
      title: 'Tugas MP dan ADUN, dan sumber data kami',
      description: 'Beza antara MP dengan ADUN, dan cara Whoadunit mengumpul dan menyemak datanya.',
    },
    notFound: { title: 'Halaman tidak dijumpai' },
  },

  nav: {
    label: 'Utama',
    skip: 'Langkau menu',
    who: 'Hubungi siapa',
    updates: 'Terkini',
    states: 'Negeri',
    help: 'Bantu',
  },

  footer:
    'Whoadunit dikendalikan oleh sukarelawan dan tiada kaitan dengan mana-mana parti atau badan kerajaan. Setiap profil menunjukkan sumbernya dan tarikh ia terakhir disemak, jika ada.',

  ticket: {
    role: { mp: 'MP, di Parlimen', adun: 'ADUN, di Dewan Undangan Negeri' },
    empty: 'Kerusi ini kosong',
    call: 'Telefon',
    email: 'E-mel',
    addContact: 'Tambah maklumat',
    share: 'Kongsi',
  },

  home: {
    title: 'Siapa wakil anda?',
    lead: 'Taip nama taman, kampung atau bandar anda. Kami akan cetak dua tiket: MP anda dan ADUN anda.',
    welcomeBack: 'Selamat kembali.',
    savedLead: ({ mp, adun }) =>
      mp.name && adun?.name
        ? `Inilah dua orang yang mewakili ${adun.seat}. Mahu cari orang lain?`
        : `Ini maklumat terkini untuk ${(adun ?? mp).seat}. Mahu cari orang lain?`,
    orTry: 'Atau cuba',
    territories:
      'Kuala Lumpur, Putrajaya dan Labuan ada MP tetapi tiada ADUN. Untuk kawasan ini, cari dengan nama kerusi, kerana kami belum ada nama taman dan kampungnya.',

    tickets: 'Tiket',
    showing: ({ mp, adun }) => `Memaparkan ${[mp, adun].filter(Boolean).map(text.home.person).join(', dan ')}`,
    person: (seat) => `${who(seat)}, ${text.role[seat.level]} ${seat.seat}`,
    whichPart: (mp) => `Anda di bahagian mana dalam ${mp.seat}? Pilih satu untuk mencetak tiket ADUN anda.`,
    noAdun: (mp) => `${stateName(mp.state)} ialah Wilayah Persekutuan, jadi tiada ADUN di sini. MP anda ialah satu-satunya wakil anda.`,

    isThisYou: 'Ini kawasan anda?',
    remember: 'Ingat wakil saya',
    isSaved: 'Disimpan pada peranti ini.',
    forget: 'Lupakan',
    saved: 'Disimpan. Wakil anda akan dipaparkan apabila anda kembali.',
    forgotten: 'Tidak lagi disimpan',
    saveBlocked: 'Pelayar ini tidak membenarkan simpanan',
    savedFailed: 'Kami tidak dapat memuatkan wakil yang anda simpan. Semak sambungan internet anda, kemudian muat semula.',

    browse: (seats) => `Lihat semua ${seats} kerusi`,
    browseLead: 'Pilih negeri untuk melihat setiap kerusi dan wakilnya.',
  },

  // The sources for this advice are listed under Step 8 in Plan.md
  who: {
    title: 'Tidak pasti siapa patut dihubungi?',
    lead: 'Pilih masalahnya. Ada perkara yang lebih cepat sampai ke meja yang betul jika anda mula dengan majlis tempatan atau agensi.',
    problem: 'Masalah',
    // `first` is who to contact before the representative, `why` is the reason, and
    // `next` is when to go to the representative. Some depend on the visitor's state.
    problems: {
      drain: { label: 'Longkang tersumbat', first: council, why: 'Longkang di jalan tempatan biasanya tanggungjawab majlis tempatan. Jika bukan, tanya siapa yang menjaganya.' },
      road: {
        label: 'Jalan berlubang',
        first: (state) => `${council(state)}, atau JKR`,
        why: 'Majlis tempatan menjaga jalan di kawasan perumahan. JKR menjaga jalan utama negeri dan jalan persekutuan. Jika tidak pasti, aplikasi MyJalan akan menyampaikan aduan anda.',
      },
      rubbish: {
        label: 'Sampah tidak dikutip',
        first: (state) => (SWCORP.includes(state) ? 'SWCorp' : council(state)),
        why: (state) =>
          SWCORP.includes(state)
            ? `SWCorp ialah agensi persekutuan yang bertanggungjawab atas kutipan sampah di ${stateName(state)}.`
            : 'Kutipan sampah diuruskan oleh majlis tempatan atau kontraktornya.',
      },
      light: {
        label: 'Lampu jalan rosak',
        first: (state) => `${council(state)}, atau ${NOT_TNB.includes(state) ? 'syarikat elektrik' : 'TNB di 15454'}`,
        why: (state) =>
          NOT_TNB.includes(state)
            ? 'Catat nombor pada tiang lampu sebelum menelefon.'
            : 'Jika tiangnya konkrit dan ada logo TNB, telefon TNB. Catat nombor pada tiang itu dahulu.',
      },
      water: { label: 'Tiada air', first: 'Syarikat atau jabatan air anda', why: 'Semak dahulu jika ada gangguan bekalan berjadual, kemudian buat aduan.' },
      land: {
        label: 'Geran tanah atau rumah',
        first: (state) => (COUNCILS[state] ? 'Pejabat tanah wilayah anda' : 'Pejabat tanah negeri anda'),
        why: (state) =>
          COUNCILS[state] ? 'Di Wilayah Persekutuan, hal tanah diuruskan oleh Kerajaan Persekutuan.' : 'Tanah ialah urusan negeri, di bawah Pejabat Tanah.',
      },
      flood: {
        label: 'Banjir',
        first: '999, jika ada sesiapa dalam bahaya',
        why: 'Kemudian pejabat daerah atau Jabatan Kebajikan Masyarakat (JKM) untuk tempat perlindungan dan bantuan.',
        next: 'Masih menunggu bantuan? Hubungi wakil anda segera.',
      },
      school: { label: 'Masalah sekolah', first: 'Pihak sekolah, kemudian pejabat pendidikan daerah', why: 'Sekolah diuruskan oleh Kementerian Pendidikan di peringkat persekutuan.' },
      clinic: { label: 'Klinik atau hospital', first: 'Hospital atau klinik itu', why: 'Kesihatan awam diuruskan oleh Kementerian Kesihatan di peringkat persekutuan.' },
      prices: {
        label: 'Harga dan cukai',
        first: 'KPDN, jika kedai mengenakan harga berlebihan',
        why: 'KPDN ialah kementerian persekutuan yang mengendalikan aduan harga.',
        next: 'Cukai dan subsidi ditentukan oleh Kerajaan Persekutuan, jadi terus bawa hal itu kepada MP anda.',
      },
      internet: { label: 'Liputan internet lemah', first: 'Syarikat internet anda, kemudian MCMC', why: 'MCMC ialah badan kawal selia persekutuan. Anda diminta menghubungi syarikat internet anda dahulu.' },
      mykad: { label: 'MyKad atau kewarganegaraan', first: 'Jabatan Pendaftaran Negara (JPN)', why: 'Pengenalan diri dan kewarganegaraan ialah urusan persekutuan.' },
    },
    next: 'Tiada jawapan selepas dua minggu? Hubungi wakil anda, dan sertakan nombor aduan anda jika ada.',
    yours: (level) => `${text.role[level]} anda`,
    unknown: 'ADUN anda',
    choose: (mp) => `Pilih bahagian anda dalam ${mp.seat} di bahagian atas halaman ini untuk tahu siapa orangnya.`,
    vacant: (level) => `Kerusi ${text.role[level]} anda kosong`,
    vacantAdvice: (other) =>
      other
        ? `Sementara menunggu pilihan raya, cuba ${text.role[other]} anda, atau terus hubungi agensi berkenaan.`
        : 'Sementara menunggu pilihan raya, terus hubungi kementerian atau agensi berkenaan.',
    noAdun: 'Wilayah Persekutuan tiada ADUN, jadi MP anda yang menguruskan hal ini.',
    showing: ({ seat, state }) =>
      `Memaparkan siapa patut dihubungi di ${seat === state ? stateName(state) : `${seat}, ${stateName(state)}`}.`,
    change: 'Tukar kawasan',
    order: (steps) => steps.map((step, i) => `${i + 1}. ${step}.`).join(' '),
  },

  updates: {
    title: 'Perubahan terkini',
    lead: 'Wakil rakyat baharu, kerusi kosong, nama yang dibetulkan dan maklumat hubungan yang ditambah semuanya disenaraikan di sini, supaya anda tahu sejauh mana data ini terkini.',
    number,
    added: (date) => `maklumat hubungan ditambah dalam kemas kini terbaharu kami, pada ${longDate(date)}.`,
    all: 'Lihat semua perubahan',

    back: 'Kembali',
    every: 'Semua perubahan',
    dates: 'Bagi wakil rakyat baharu, tarikhnya ialah hari pilihan raya. Bagi yang lain, tarikhnya ialah hari terakhir kami mengemas kini data.',
    date: shortDate,

    // Each follows a linked name or place
    vacant: ({ level }) => ` tiada ${text.role[level]}`,
    vacantNote: ({ was, state }) => `Wakil terakhir ialah ${was}. ${stateName(state)}.`,
    new: ({ level, seat }) => ` ialah ${text.role[level]} baharu ${seat}`,
    newNote: ({ was, state }) => `${was ? `Sebelum ini ${was}` : 'Kerusi ini kosong sebelum ini'}. ${stateName(state)}.`,
    spelling: () => ': nama dibetulkan',
    spellingNote: ({ was, level, seat, state }) => `Sebelum ini ${was}. ${text.role[level]} ${seat}, ${stateName(state)}.`,
    contact: ({ details }) => `: ${number(details)} maklumat hubungan ditambah`,
    contactNote: ({ seats }) => `Dalam ${seats} profil.`,
  },

  help: {
    title: 'Tahu nombor yang tiada?',
    lead: (total) => `${number(total)} nombor telefon, e-mel dan alamat masih belum ada. Pilih negeri dan tambah satu yang anda tahu.`,
    missing: (n) => (n ? `${n} belum ada` : 'Sudah lengkap'),

    allStates: 'Semua negeri',
    state: ': maklumat hubungan yang tiada',
    how: 'Pilih jenis maklumat yang anda tahu, kemudian kerusinya.',
    total: () => 'maklumat diperlukan',
    kind: 'Jenis maklumat',
    one: { phone: 'nombor telefon', email: 'alamat e-mel', address: 'alamat pejabat' },
    many: { phone: 'nombor telefon', email: 'alamat e-mel', address: 'alamat pejabat' },
    isMissing: ' belum ada',
    have: (n, of) => `Kami ada ${n} daripada ${of}`,
    whose: (kind) => `Anda tahu ${text.help.one[kind]} siapa?`,
    seats: { mp: (n) => `${n} kerusi MP`, adun: (n) => `${n} kerusi ADUN` },
    add: (kind) => `, tambah ${text.help.one[kind]}`,
    complete: (kind, state) => `Kami ada setiap ${text.help.one[kind]} di ${stateName(state)}.`,
    another: 'Pilih jenis lain di atas.',
    allComplete: 'Semuanya lengkap di sini. Terima kasih kepada semua yang membantu.',
  },

  data: {
    title: 'Muat turun data',
    lead: ({ seats }) => `Setiap MP dan ADUN di Malaysia dalam satu fail. Semua ${seats} kerusi disertakan, termasuk yang kosong.`,
    files: {
      title: 'Pilih fail',
      csv: 'Muat turun CSV',
      json: 'Muat turun JSON',
      body: ({ updatedOn }) => [
        'CSV boleh dibuka dalam Excel, Numbers dan Google Sheets. JSON sesuai untuk kod. Kedua-duanya mengandungi maklumat yang sama, dalam bahasa Inggeris.',
        `Terakhir dikemas kini pada ${longDate(updatedOn)}. Alamat fail ini tidak akan berubah.`,
      ],
    },
    inside: {
      title: 'Apa yang ada di dalamnya',
      items: [
        'Kerusi, kodnya dan negerinya',
        'Siapa wakilnya, partinya dan tarikh dipilih',
        'Nombor telefon, e-mel, alamat pejabat dan media sosial',
        'Kawasan dalam setiap kerusi ADUN',
        'Sumber maklumat hubungan, dan tarikh kami terakhir menyemaknya',
      ],
    },
    care: {
      title: 'Sebelum anda menggunakannya',
      body: ({ seats, checked, mps, mpsUnchecked, missingTotal }) => [
        `Kami telah menyemak maklumat hubungan bagi ${checked} daripada ${seats} kerusi.${mpsUnchecked ? ` ${mpsUnchecked} daripada ${mps} kerusi MP masih belum disemak.` : ''} Kerusi yang belum disemak tidak mempunyai tarikh semakan.`,
        `${number(missingTotal)} nombor telefon, e-mel dan alamat pejabat masih belum ada. Kami biarkan ruangnya kosong.`,
      ],
      link: 'Bantu lengkapkan maklumat',
    },
    reuse: {
      title: 'Menggunakannya dalam kerja anda',
      body: [
        'Data ini bebas digunakan semula di bawah lesen GPL v3. Sila sertakan pautan ke Whoadunit dan nyatakan tarikh salinan anda.',
        'Jika anda menggunakan pembantu AI, berikan alamat panduan kami untuk alat AI. Panduan itu, dalam bahasa Inggeris, menerangkan halaman dan fail kami.',
      ],
      link: 'Buka panduan untuk alat AI',
    },
  },

  about: {
    title: 'Tentang Whoadunit',
    lead: 'Semua orang di Malaysia tinggal di kawasan seorang MP, dan kebanyakannya di kawasan seorang ADUN juga. Kami bantu anda mencari dan menghubungi mereka.',

    mp: {
      title: 'Apa tugas MP anda',
      name: 'Ahli Parlimen',
      facts: ({ mps }) => [
        `Seorang daripada ${mps} ahli di Parlimen, Kuala Lumpur.`,
        'Mengundi undang-undang negara, cukai dan belanjawan persekutuan.',
        'Boleh menyoal menteri tentang cara negara ditadbir.',
      ],
      ask: 'Hubungi MP anda tentang harga dan cukai, atau tentang sekolah, hospital dan MyKad jika pejabat berkenaan belum membantu.',
    },
    adun: {
      title: 'Apa tugas ADUN anda',
      name: 'Ahli Dewan Undangan Negeri',
      facts: ({ aduns }) => [
        `Seorang daripada ${aduns} ahli, dalam salah satu daripada 13 Dewan Undangan Negeri.`,
        'Mengundi undang-undang negeri dan belanjawan negeri.',
        'Boleh mendesak kerajaan negeri dan majlis tempatan supaya bertindak.',
      ],
      ask: 'Hubungi ADUN anda tentang tanah, longkang, jalan tempatan atau kutipan sampah, jika majlis tempatan atau pejabat tanah belum membantu.',
    },
    together: {
      title: 'Kaitan antara keduanya',
      body: [
        'Kawasan setiap MP dibahagikan kepada kawasan ADUN yang lebih kecil, biasanya dua atau tiga. Kuala Lumpur, Putrajaya dan Labuan ialah Wilayah Persekutuan yang tiada Dewan Undangan Negeri, jadi penduduknya hanya ada MP.',
        'Kedua-duanya mewakili semua orang di kawasan mereka, tidak kira siapa yang anda undi.',
      ],
      link: 'Lihat siapa patut dihubungi',
    },

    sources: {
      title: 'Dari mana data kami datang',
      body: [
        'Nama, parti dan tarikh pilihan raya diambil daripada keputusan pilihan raya di Wikipedia. Kami mengemas kininya apabila wakil sesuatu kerusi bertukar.',
        'Maklumat hubungan diambil daripada laman web kerajaan negeri dan Dewan Undangan Negeri, direktori awam seperti MyMP, MyPoV dan Wikidata, serta halaman wakil rakyat sendiri. Jika kami ada pautan kepada sumbernya, pautan itu ada pada halaman kerusi berkenaan.',
      ],
      link: 'Muat turun data',
    },
    checks: {
      title: 'Cara kami menyemaknya',
      body: ({ checked, mps, aduns, checkedOn, mpsUnchecked }) => [
        `Kami telah menyemak maklumat hubungan bagi ${checked} daripada ${mps + aduns} kerusi, kali terakhir pada ${longDate(checkedOn)}.${mpsUnchecked ? ` ${mpsUnchecked} daripada ${mps} kerusi MP masih belum disemak.` : ''}`,
        'Kami tidak memaparkan nombor telefon bimbit melainkan ia disenaraikan oleh sumber awam.',
      ],
      link: 'Lihat semua perubahan',
    },
    mistakes: {
      title: 'Apa yang tiada atau salah',
      body: ({ missingTotal }) => [
        `${number(missingTotal)} nombor telefon, e-mel dan alamat pejabat masih belum ada, dan sebahagian maklumat yang ada mungkin sudah lapuk.`,
        'Jika anda ternampak kesilapan, buka halaman kerusi itu dan pilih “Cadangkan perubahan”.',
      ],
      link: 'Tambah maklumat yang tiada',
    },
    reuse: {
      title: 'Siapa di sebalik laman ini',
      body: [
        'Sukarelawan. Kami tiada kaitan dengan mana-mana parti atau badan kerajaan, dan semua parti dilayan sama rata.',
        'Kod dan data ini bebas digunakan semula di bawah lesen GPL v3.',
      ],
      link: 'Lihat di GitHub',
    },
  },

  profile: {
    home: 'Kembali ke kaunter',
    state: (state) => `Semua kerusi di ${stateName(state)}`,

    contact: 'Cara menghubungi',
    kinds: { phone: 'Telefon', email: 'E-mel', address: 'Pejabat' },
    copy: 'Salin',
    copied: 'Disalin',
    missing: {
      phone: 'Kami belum ada nombor telefon.',
      email: 'Kami belum ada e-mel.',
      address: 'Kami belum ada alamat pejabat.',
    },
    add: 'Tambah',
    alsoOn: 'Juga di',
    sites: { facebook: 'Facebook', instagram: 'Instagram', x: 'X', website: 'laman web' },
    another: {
      facebook: 'satu lagi halaman Facebook',
      instagram: 'satu lagi akaun Instagram',
      x: 'satu lagi akaun X',
      website: 'satu lagi laman web',
    },
    suggest: 'Cadangkan perubahan',
    share: 'Kongsi profil ini',

    vacant: 'Kerusi ini tiada wakil',
    vacantName: 'Kosong',
    vacantAdvice: (seat, related) => {
      const start = `${seat.seat} tiada ${text.role[seat.level]} buat masa ini.`
      if (!related.length) return `${start} Wilayah Persekutuan juga tiada ADUN, jadi terus hubungi kementerian atau agensi berkenaan sehingga kerusi ini diisi.`
      if (!related.some((other) => other.name)) return `${start} Terus hubungi kementerian atau agensi berkenaan sehingga kerusi ini diisi.`
      return seat.level === 'mp'
        ? `${start} Bagi masalah setempat, ADUN anda masih boleh membantu. Bagi hal persekutuan, terus hubungi kementerian berkenaan.`
        : `${start} MP anda boleh menunjukkan pejabat yang betul sehingga kerusi ini diisi.`
    },

    mp: 'MP anda di sini',
    aduns: 'ADUN di kawasan ini',
    noAdun: 'Tiada ADUN di sini',
    noAdunReason: 'Wilayah Persekutuan tiada Dewan Undangan Negeri.',

    // One sentence that makes sense on its own, wherever it's quoted
    holder: (seat) =>
      seat.name
        ? `${seat.name} (${text.party(seat.party)}) ialah ${text.role[seat.level]} ${place(seat)}.`
        : `Kerusi ${text.role[seat.level]} ${place(seat)} kosong.`,

    record: 'Tentang rekod ini',
    elected: (date) => `Dipilih pada ${longDate(date)}.`,
    checked: (date) => `Terakhir disemak pada ${longDate(date)}.`,
    unchecked: 'Maklumat hubungan belum disemak semula.',
    sources: 'Sumber',
    details: (names) => {
      const all = list(names.map((name) => DETAILS[name] ?? name))
      return all[0].toUpperCase() + all.slice(1)
    },
    note: (note) => NOTES[note] ?? note,
    archived: 'salinan arkib',
    sameAs: (seat) => `sama seperti kerusi ${seat.seat}`,
    areas: 'Kawasan yang diliputi',
  },

  search: {
    label: 'Taman, kampung, kerusi atau wakil rakyat anda',
    placeholder: 'Cuba “SS 3” atau “Skudai”',
    results: 'Padanan',
    count: (n) => `${n} padanan`,
    loading: 'Mendapatkan senarai kerusi…',
    failed: 'Kami tidak dapat memuatkan senarai kerusi. Semak sambungan internet anda, kemudian cuba lagi.',
    none: (typed) =>
      `Tiada padanan untuk “${typed}”. Cuba bandar berdekatan, atau nama kerusi dalam rekod pengundi anda. Di Kuala Lumpur, Putrajaya dan Labuan, hanya nama kerusi boleh dicari buat masa ini.`,

    // The second line of each suggestion
    seat: (seat) => `Kerusi ${seat.level === 'mp' ? 'Parlimen' : 'DUN'} ${seat.code.split('-').at(-1)}, ${stateName(seat.state)}`,
    code: (seat) => `Kerusi ${text.role[seat.level]}, ${stateName(seat.state)}`,
    name: (seat) => `${text.role[seat.level]} ${seat.seat}, ${stateName(seat.state)}`,
    area: (seat) => `dalam ${seat.seat}, ${stateName(seat.state)}`,
  },

  plan: {
    label: 'Negeri',
    mine: ', negeri anda',
    mps: () => ' MP',
    aduns: ' ADUN',
    keyMps: 'MP',
    keyAduns: 'ADUN',
  },

  states: {
    skip: (state) => `Langkau ke kerusi di ${stateName(state)}`,
    title: 'Semua MP dan ADUN, mengikut negeri',
    stateTitle: ({ state, aduns }) => (aduns ? `MP dan ADUN di ${stateName(state)}` : `MP di ${stateName(state)}`),
    // Shown until a state is picked
    skipOverview: 'Langkau ke jumlah kerusi',
    overview: 'Seluruh Malaysia',
    overviewLead: ({ mps, aduns }) =>
      `Malaysia ada ${mps} kerusi MP dan ${aduns} kerusi ADUN, di 13 negeri dan 3 Wilayah Persekutuan. Pilih satu untuk melihat wakilnya.`,
    empty: 'Kosong buat masa ini',
    emptySeat: (seat) => `Kerusi ${text.role[seat.level]}, ${stateName(seat.state)}`,
    filter: 'Papar',
    both: 'Semua',
    mps: (n) => `${n} MP`,
    aduns: (n) => `${n} ADUN`,
    noAduns: 'Wilayah Persekutuan, jadi tiada ADUN',
    vacant: 'Kosong',
    showing: (state) => `Memaparkan ${stateName(state)}`,
  },

  notFound: {
    title: 'Nombor 404 dilangkau',
    lead: 'Tiada halaman di alamat ini. Pautan itu mungkin tersilap taip atau sudah lapuk. Ambil nombor lain dan kami akan panggil kerusi yang memang ada.',
    home: 'Cari MP dan ADUN saya',
    states: 'Lihat mengikut negeri',

    serving: 'Sedang dilayan',
    take: 'Ambil nombor lain',
    called: (seat) => `Sedang dilayan ${seat.code}: ${seat.seat}, ${stateName(seat.state)}`,
    failed: 'Nombor tidak dapat dipanggil. Semak sambungan internet anda dan cuba lagi.',

    yours: 'Nombor giliran anda',
    nobody: 'Tiada siapa di sini',
    ahead: 'Tiada orang di hadapan anda. Halaman pun tiada.',
    seat: { mp: 'Kerusi MP', adun: 'Kerusi ADUN' },
    see: 'Lihat kerusi',
  },

  close: 'Tutup',
  copyBlocked: 'Tidak dapat menyalin di sini. Pilih teks itu secara manual.',

  share: {
    title: 'Kongsi profil ini',
    seat: (seat) => `${text.role[seat.level]} ${seat.seat}, ${stateName(seat.state)}`,
    empty: 'Kerusi kosong',
    copy: 'Salin pautan',
    copied: 'Pautan disalin',
    whatsapp: 'Hantar di WhatsApp',
    note: 'Pautan ini milik kerusi, jadi ia masih berfungsi apabila orang baharu dipilih.',
    message: (seat) =>
      seat.name
        ? `${seat.name} ialah ${text.role[seat.level]} ${seat.seat}. Cari wakil anda:`
        : `${seat.seat} tiada ${text.role[seat.level]} buat masa ini. Cari wakil anda:`,
  },

  suggest: {
    title: 'Cadangkan perubahan',
    seat: (seat) => `${who(seat)}, ${text.role[seat.level]} ${seat.seat}`,
    kind: 'Apa yang perlu diubah?',
    kinds: {
      phone: 'Nombor telefon',
      email: 'E-mel',
      address: 'Alamat pejabat',
      name: 'Nama atau parti',
      other: 'Perkara lain',
    },
    detail: 'Maklumat yang betul',
    detailHint: 'Taip atau tampal di sini',
    source: 'Di mana anda menemuinya?',
    sourceHint: 'Pautan, atau “telefon pejabat”',
    send: 'Teruskan di GitHub',
    note: 'Membuka isu GitHub yang sudah diisi dalam bahasa Inggeris untuk anda semak dan hantar. Anda perlukan akaun GitHub percuma, dan isu boleh dilihat umum.',
  },
}

export default text
