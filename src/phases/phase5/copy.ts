// Phase 5 copy (docs/phase-5/03-copy-deck.md). Edit text here, not in components.
// The birthday letter is not here: it lives in letter.md so Gilang can edit it without touching code.

export const PAPER_TITLE =
  'Valuing Employee Stock Options (ESOs) for Stock Price which Considers the Existence of Dividend Payments and Non-Constant Interest Rates Using Lattice Method';

export const copy = {
  bni: { company: 'BNI Finance', role: 'Op Risk Specialist' },
  mitsui: { company: 'Mitsui Leasing', role: 'Risk Management Specialist' },
  married: 'Menikah',
  hudB: {
    b1: { company: 'Bandung', role: 'Baru lahir' },
    sd: { company: 'Taruna Bakti', role: 'SD' },
    smp: { company: 'Taruna Bakti', role: 'SMP' },
    sma: { company: 'Taruna Bakti', role: 'SMA' },
    b3: { company: 'Unpar', role: 'Matematika' },
    b4: { company: 'Di Rumah Aja', role: '2020–2021' },
    b5: { company: 'Bandung', role: 'Sebelum kerja' },
    circle: { company: 'JobStreet', role: 'Hari pertama nyari kerja' },
  },
  hub: {
    progress: (n: number, total: number) => `${n} dari ${total} beres`,
    done: 'Beres',
    back: 'Balik',
    next: 'Lanjut',
    nextLocked: 'Beresin semua dulu ya',
  },
  tapHint: 'tap buat lanjut',

  p50: {
    app: 'Email',
    from: 'HR Mitsui Leasing Capital Indonesia',
    subject: 'Undangan Interview',
    body: 'Yth. Sheilla, kami ingin mengundang Anda untuk sesi interview. Kantor kami berlokasi tepat di depan stasiun MRT.',
    cencih: 'Baca "depan stasiun MRT" aja udah sembuh setengah.',
    cta: 'Lanjut',
  },

  a1: {
    name: 'Tawaran dari Seberang Stasiun',
    howto: 'Baca chatnya. Pilih jawabanmu.',
    sub: 'Pilihannya ada dua. Secara teknis.',
    contact: 'Recruiter Mitsui Leasing Capital Indonesia',
    contactSub: 'online',
    chat: [
      'Selamat siang, Bu Sheilla.',
      'Kami ingin menawarkan posisi Risk Management Specialist.',
      'Kompensasinya kami sesuaikan. Naiknya lumayan.',
      'Kantor kami persis di depan stasiun MRT. Keluar pintu, nyebrang, sampai.',
    ],
    salaryLabel: 'Gaji baru',
    salaryBlur: 'Rp ██.███.███',
    chartLabel: 'Grafik gaji',
    chartRoof: 'Tembus atap',
    accept: 'Ambil!',
    reject: 'Tolak',
    rejectFlee: ['Tombolnya kabur.', 'Kabur lagi.', 'Udah, dia gak mau ditekan.'],
    accepted: 'Deal. HUD-mu ganti kantor.',
    cencih: 'Gak ada yang nolak kantor depan MRT, Ceh. Moal aya.',
    commute: {
      howto: 'Tap kanan buat jalan.',
      steps: ['Keluar pintu MRT.', 'Nyebrang.', 'Masuk lobi.'],
      walk: 'Jalan',
      done: 'Udah? Gitu doang?',
      cencih: 'Gak ada lubang. Gak ada ujan. Gak ada driver yang nyasar. Aneh ya.',
      station: 'MRT',
      office: 'Mitsui Leasing',
    },
    result: {
      joke: 'Ojol langganan kehilangan pelanggan setia. Turut berduka.',
      delta: 'Saldo +20 · Mental +20',
      badge: 'Pensiun dari Commute Neraka',
    },
  },

  a2: {
    name: 'Hari-Hari Kita',
    howto: 'Tap app mana aja. Beresin semua, baru lanjut.',
    intro: 'Hidup sekarang. Gak lagi lari ngejar ojol, dramanya pindah ke rumah.',
    sub: 'Urutannya bebas. Kayak hari Sabtu.',
    wallpaper: 'Sabtu, 10.12',
    apps: { gofood: 'GoMakan', movie: 'Nonton', laundry: 'Cucian', maze: 'Jalan Tikus', travel: 'Jalan-Jalan' },
    result: {
      joke: 'Rumah tangga resmi berjalan. Rapat direksi tiap malem di sofa.',
      delta: 'Kenyang +15 · Saldo −10 · Mental +15',
      badge: 'Co-CEO Rumah Tangga',
    },
  },

  gofood: {
    howto: 'Masukin ayam favoritmu ke keranjang. Buang yang aneh-aneh.',
    menu: ['Ayam Geprek Selero', 'Ayam Richeese satu ekor', 'Ayam Jeniper'],
    junk: ['Es Teh Daun Bawang', 'Salad Tanpa Sambal', 'Nasi Goreng Tanpa Nasi'],
    cart: 'Keranjang',
    trash: 'Buang',
    wrong: 'Itu bukan ayam, Ceh.',
    tossed: 'Lho, itu kan ayam. Nanti muncul lagi.',
    counter: (n: number) => `Ayam ${n}/3`,
    lose: 'Salah pesen tiga kali. Perut protes, Cencih ikut ngambek.',
    win: 'Pesanan meluncur. Driver bilang "ayam semua, Kak?" Iya.',
    delta: 'Saldo turun · Kenyang naik',
    hint: 'Fokus ke ayam aja. Yang bukan ayam, buang.',
  },

  movie: {
    howto: 'Pilih film. Siapin snack. Tahan melek selama mungkin.',
    shelf: ['Misteri Remote Sofa', 'Tukang Tidur di Malam Minggu', 'Bucin Sebelum Jam 10'],
    pick: 'Pilih filmnya',
    snack: 'Tap snacknya ke meja',
    snacks: ['Keripik', 'Popcorn', 'Teh anget'],
    sleepy: 'Ngantuk',
    tapAwake: 'tap biar melek',
    end: 'Filmnya belum abis. Dua-duanya udah tidur.',
    cencih: 'Besok nonton ulang dari menit ke-15. Kayak biasa.',
  },

  laundry: {
    howto: 'Masukin baju. Angkat pas jarumnya di area ijo, sebelum mesin keburu dipake orang.',
    setting: 'Jam 10 malem. Ujan lagi. Jemuran gak kering-kering.',
    round: (n: number) => `Ronde ${n} dari 3`,
    load: 'Masukin baju',
    lift: 'Angkat',
    ready: 'Siap angkat!',
    late: 'Telat. Tetangga udah nungguin di belakang.',
    lose: 'Mesinnya keburu diambil tetangga. Cucian nginep lagi.',
    win: 'Semua kering. Besok bisa pake baju yang ada di lemari, bukan di kursi.',
    hint: 'Tap pas jarumnya masuk area ijo. Jangan nunggu bunyi.',
  },

  maze: {
    howto: 'Tap petak sebelah buat jalan. Sampai kantor, mampir beli sarapan, jangan kena macet.',
    home: 'Rumah',
    office: 'Kantor',
    avoid1: 'Perempatan Bangke',
    avoid2: 'Sekolah Pembangunan Jaya',
    avoid2Sub: 'Jam masuk sekolah',
    budget: 'Budget sarapan Rp10.000',
    breakfast: [
      { name: 'Nasi uduk', price: 8000 },
      { name: 'Lontong sayur', price: 10000 },
      { name: 'Roti bakar', price: 12000 },
      { name: 'Bubur ayam komplit', price: 15000 },
    ],
    rp: (n: number) => `Rp${n / 1000}rb`,
    bought: (name: string) => `Sarapan: ${name}`,
    noBreakfast: 'Belum sarapan. Perutnya nanti bunyi pas rapat.',
    loseJam: 'Kejebak di Perempatan Bangke. Motor gak gerak, umur nambah.',
    loseSchool: 'Masuk zona Pembangunan Jaya jam tujuh. Salah sendiri.',
    loseBudget: 'Kelewat Rp10.000. Menteri Keuangan rumah tangga gak setuju.',
    win: 'Sampai. Perut kenyang, dompet utuh, gak ketemu satu pun mobil jemputan.',
    hint: 'Cari gang kecil yang jauh dari sekolah. Sarapan maksimal sepuluh ribu.',
  },

  travel: {
    howto: 'Tap kartunya satu-satu.',
    cards: [
      { id: 'bsd', place: 'BSD', note: 'Jauh dikit, tapi jalannya lebar. Bisa ngobrol tanpa teriak.' },
      { id: 'north', place: 'Jakarta Utara', note: 'Angin laut, panas, tapi berdua jadi gak kerasa.' },
      { id: 'east', place: 'Jakarta Timur', note: 'Nyasar dikit. Gak papa, ngobrolnya jadi lebih lama.' },
      { id: 'west', place: 'Jakarta Barat', note: 'Jajan lagi. Padahal tadi udah jajan.' },
      { id: 'south', place: 'Jakarta Selatan', note: 'Pulangnya pegel. Besok mau lagi.' },
    ],
    end: 'Satu Jakarta udah dikelilingin. Tinggal satu Indonesia.',
  },

  a3: {
    name: 'Operasi 22 Oktober',
    howto: 'Tahan "Siapin" buat nyiapin kejutan. Pintu goyang, langsung lepas.',
    date: 'Cencih ulang tahun. Sekarang giliran kamu yang ngerencanain.',
    sub: 'Dulu kamu yang dikerjain. Sekarang gantian.',
    hold: 'Siapin',
    meter: (n: number) => `Persiapan ${n}%`,
    warn: 'Cencih mau lewat!',
    safe: 'Aman. Dia cuma ambil minum.',
    caught: 'Cencih: "Loh, itu kotak apaan?"',
    lose: 'Ketahuan tiga kali. Surprise-nya bocor. Cencih pura-pura kaget, tapi jelek aktingnya.',
    win: 'Siap semua. Cencih gak curiga sama sekali. Polos pisan.',
    hint: 'Lepas pas pintu mulai goyang. Jangan nunggu Cencih masuk.',
    mapTitle: 'Rencananya dua stop',
    mapHowto: 'Tap pinnya.',
    stops: [
      { id: 'pbtp', name: 'Lunch di PBTP', body: 'Cencih kira cuma makan siang biasa. Ternyata udah dipesenin semua.' },
      { id: 'aviary', name: 'Nginep di Hotel Aviary', body: 'Kopernya udah disiapin dari kemarin. Cencih baru sadar pas di lobi.' },
    ],
    close: 'Simpan',
    mapCencih: 'Makasih ya, Ceh. Ini ulang tahun paling niat yang pernah aku punya.',
    next: 'Lanjut',
    result: {
      joke: 'Rekor baru: surprise yang beneran surprise.',
      delta: 'Saldo −15 · Mental +20',
      badge: 'Istri Paling Niat',
    },
  },

  rewind: { line1: 'Tapi tunggu...', line2: 'kita mundur dulu. Jauh banget.', skip: 'tap buat lanjut' },

  b1: {
    name: 'Bandung, 5 Januari 1999',
    howto: 'Pita kecil nandain kamu. Ikutin keranjangnya, terus tap.',
    intro: 'Dua bayi lahir di Bandung. Mirip banget.',
    sub: 'Satu Sheilla, satu Sheilly. Jangan ketuker.',
    round: (n: number) => `Ronde ${n} dari 3`,
    pick: 'Yang mana kamu?',
    watch: 'Liatin...',
    wrong: 'Itu Ajik. Ajiknya senyum doang.',
    right: 'Itu kamu.',
    lose: 'Ketuker sama Ajik. Tenang, orang lain juga sering.',
    win: 'Selamat, kamu kenal kembaran sendiri.',
    hint: 'Ikutin satu keranjang dari awal. Gak usah liat dua-duanya.',
    result: { joke: 'Sheilla dan Sheilly, Ici dan Ajik. Satu paket dari lahir.', delta: '', badge: 'Kembar Identik' },
  },

  b2: {
    name: 'Buku Tahunan Taruna Bakti',
    howto: '',
    pages: [
      { id: 'sd', title: 'SD Taruna Bakti', body: 'Tas lebih gede dari badannya. Rambutnya udah panjang dari dulu.' },
      { id: 'smp', title: 'SMP Taruna Bakti', body: 'Mulai rajin. Mulai punya pulpen warna-warni buat nyatet.' },
      { id: 'sma', title: 'SMA Taruna Bakti', body: 'Geng yang sampai sekarang masih ada.' },
    ],
    friends: [
      { name: 'Dewi', line: 'Yang paling sabar dengerin cerita.' },
      { name: 'Ades', line: 'Yang selalu bawa bekal lebih, buat dibagi.' },
      { name: 'Raras', line: 'Yang paling semangat ngajak foto bareng.' },
    ],
    friendsHint: 'Tap kartunya satu-satu.',
    turn: 'Halaman berikutnya',
    done: 'Tutup buku',
    result: { joke: 'Aku belum ada di halaman mana pun. Tapi aku seneng liatnya.', delta: '', badge: 'Alumni Taruna Bakti' },
  },

  b3: {
    name: 'Matematika Unpar',
    howto: '',
    intro: 'Kuliah Matematika. Iya, Matematika. Yang angkanya pake huruf.',
    friends: [
      { name: 'Gika', line: 'Partner ngerjain soal sampai lupa makan.' },
      { name: 'Cory', line: 'Yang catatannya paling rapi sekelas.' },
      { name: 'Monik', line: 'Yang paling bisa bikin ketawa pas lagi pusing.' },
      { name: 'Edwin', line: 'Yang selalu bilang "gampang kok" dan ternyata emang gampang buat dia.' },
    ],
    friendsHint: 'Tap kartunya satu-satu.',
    next: 'Lanjut',
    latticeTitle: 'Bikin pohon harganya',
    latticeHowto: 'Tap titik yang kedip. Tiap titik numbuh cabang naik dan turun.',
    step: (n: number) => `Langkah ${n} dari 3`,
    nudge: 'Coba titik yang kedip.',
    latticeDone: 'Pohonnya lengkap.',
    awardLabel: 'Paper Award',
    awardTo: 'Diberikan kepada Sheilla',
    awardTitle: PAPER_TITLE,
    awardCencih: 'Judulnya aku tulis lengkap. Karena kamu pantes.',
    result: { joke: 'Judulnya aku tulis lengkap. Karena kamu pantes.', delta: '', badge: 'Matematikawan Beneran' },
  },

  b4: {
    name: 'Di Rumah Aja',
    howto: 'Tap mana aja. Beresin semua, baru lanjut.',
    intro: 'Semua orang disuruh di rumah aja. Untung di rumah rame.',
    apps: { samyang: 'Samyang', jogging: 'Jogging', study: 'Belajar', bike: 'Sepedaan' },
    result: { joke: 'Dua tahun di rumah. Gak ada yang bosen, cuma Samyangnya yang abis.', delta: '', badge: 'Survivor Lockdown' },
  },

  samyang: {
    howto: 'Tap mangkok buat makan. Tap gelas sebelum pedesnya meledak.',
    sub: 'Makan bareng Dik. Dik kuat, kamu belum tentu.',
    bar: 'Kepedesan',
    eaten: 'Abis',
    bowl: 'Makan',
    glass: 'Minum',
    lose: 'Mulut keluar api. Minum dulu, ulang.',
    win: 'Mangkok bersih. Bibir merah, gak pake lipstik.',
    hint: 'Minum tiap bar pedesnya lewat setengah.',
  },

  jogging: {
    howto: 'Tap buat lompat. Hindarin genangan sama kucing.',
    sub: 'Masker on. Jalanan sepi, cuma kalian berdua sama kucing.',
    trip: 'Kesandung. Ajik nungguin.',
    lose: 'Kesandung tiga kali. Ajik bilang "udah, jalan aja."',
    win: 'Satu putaran komplek. Rekor pribadi era pandemi.',
    hint: 'Lompat pas genangannya udah deket kaki.',
  },

  study: {
    howto: 'Matanya mulai nutup? Tap biar melek.',
    sub: 'Lampu meja, dua buku, satu kembaran.',
    doze: 'Ketiduran dikit. Jik nyenggol.',
    win: 'Udah subuh. Belajarnya beres, berdua.',
    tap: 'tap biar melek',
  },

  bike: {
    howto: 'Tap buat pindah jalur. Ambil yang ada di jalan.',
    sub: 'Pagi-pagi, sama Bu Ance.',
    items: ['Botol minum', 'Gorengan anget', 'Bunga di pinggir jalan'],
    got: (n: number) => `Kekumpul ${n}`,
    win: 'Pulang keringetan. Kata Bu Ance, "isukan deui nya."',
  },

  b5: {
    name: 'Hal-Hal yang Ceceh Sayang',
    howto: '',
    intro: 'Sebelum mulai cari kerja, ini yang paling kamu sayang.',
    tap: 'Tap buat buka.',
    items: [
      { id: 'cake', name: 'Rainbow cake, Disini Bakery', body: 'Lapis demi lapis. Tiap ke Bandung, pasti mampir.' },
      { id: 'bolu', name: 'Bolu ketan hitam', body: 'Masih anget, langsung abis setengah.' },
      { id: 'polo', name: 'VW Polo putih', body: 'Makasih udah nganter kemana-mana, Polo.' },
    ],
    close: 'Simpan',
    open: 'Buka',
    saved: 'Disimpan',
    next: 'Lanjut',
    result: { joke: 'Rainbow cake, bolu ketan hitam, Polo. Aku inget semuanya.', delta: '', badge: 'Yang Paling Disayang' },
  },

  circle: { search: 'Cari lowongan…', line: '...dan sisanya kamu udah tau.' },

  c1: { line: 'Semua yang udah kamu lewatin, dari awal sampai hari ini.', count: (n: number) => `${n} stiker`, medal: '28', cta: 'Lanjut', phase1Badge: 'Lolos Verifikasi Ceceh' },

  c2: { tap: 'tap pelan-pelan', photoAlt: 'Ceceh dan Cencih', voice: 'Dengerin suara aku', voiceStop: 'Berhenti', end: 'Lanjut' },

  c3: {
    hold: 'Tahan buat tiup lilin',
    blowing: 'Pelan-pelan...',
    final1: 'Selamat ulang tahun, Ceceh.',
    final2: 'Sampai ketemu di level 29.',
    restart: 'Main Lagi dari Awal',
    restartConfirm: 'Semua progres dihapus, mulai lagi dari Phase 1. Yakin?',
    restartYes: 'Mulai lagi',
    restartNo: 'Nanti dulu',
  },
};

export type ChapterId = 'a1' | 'a2' | 'a3' | 'b1' | 'b2' | 'b3' | 'b4' | 'b5';

/** Ledger rewards (docs/phase-5/02-state-machine.md, "Hadiah ledger"). Flashback chapters only add a badge. */
export const rewards: Record<ChapterId, { deltas?: { full?: number; money?: number; mental?: number } }> = {
  a1: { deltas: { money: 20, mental: 20 } },
  a2: { deltas: { full: 15, money: -10, mental: 15 } },
  a3: { deltas: { money: -15, mental: 20 } },
  b1: {},
  b2: {},
  b3: {},
  b4: {},
  b5: {},
};
