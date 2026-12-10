// Every on-screen string of Phase 1. Keys match docs/phase-1/03-copy-deck.md.

import { AGE_NOW } from './facts';

export const copy = {
  global: {
    backToast: ['Eits, mau kabur ke mana, Ceh?', 'Teu bisa mundur. Hirup mah maju.', 'Tombol back-nya lagi cuti'],
    resume: 'Welcome back, Ceceh. Lanjut dari sini ya.',
  },
  welcome: {
    hello: 'Halo Sheilla!',
    titleBefore: 'Congratulations, you are now ',
    titleAfter: ' years old!',
    cta: 'Hehe thanks!',
  },
  identity: {
    title: 'Eits, bentar dulu, ini Sheilla beneran gak?',
    sub: 'Verifikasi keamanan. Formalitas, kata HRD.',
    ceceh: 'Enyaa!! Ini ceceh!!!',
    raden: ['Iya, ini raden gemalla', 'Raden Gemalla Rachma Dewi Wiratmadja', 'Ih, maksa pisan', 'Udah ah, capek'],
    errorTitle: 'Ini bukan ceceh',
    errorBody: 'Ceceh mah gak pernah ngenalin diri pake nama lengkap. Ini mah KTP-nya.',
    errorDismiss: 'tap buat balik',
    okTitle: 'Nah, ini baru Ceceh',
    okSub: 'Verifikasi dikit lagi ya',
  },
  form: {
    title: 'Verifikasi data diri',
    sub: 'Biar yakin ini Ceceh yang itu',
    cityLabel: 'Tempat lahir',
    cityPlaceholder: 'Pilih kota',
    dateLabel: 'Tanggal lahir',
    datePlaceholder: 'Pilih tanggal',
    submit: 'Kirim',
    submitEmpty: 'Isi dulu atuh',
    citySheet: 'Kota di Pulau Jawa',
    dateSheet: 'Tanggal lahir',
    tabs: { day: 'Tgl', month: 'Bulan', year: 'Tahun' },
    confirm: 'Pilih',
    cancel: 'Batal',
    checking: 'Mengecek data…',
  },
  ktp: {
    header: 'KARTU TANDA CECEH',
    name: 'Nama',
    nameValue: 'RADEN GEMALLA RACHMA DEWI WIRATMADJA',
    nick: 'Panggilan',
    nickValue: 'CECEH',
    birth: 'Tempat/Tgl Lahir',
    valid: 'Berlaku Hingga',
    validValue: 'SEUMUR HIDUP',
    jojoNote: 'Jojo?',
  },
  jojo: {
    title: 'ITU JOJO!!',
    sub: '5 Januari mah ultah Jojo. Masa ultah sendiri lupa, Ceh?',
  },
  wrong: {
    date: {
      threeJan: 'Nah itu mah BENERAN ultah Jojo. Kok kamu ikut ketuker sih?',
      near: 'Nyaris. Tapi nyaris gak dapet kado.',
      newYear: 'Itu mah tahun baru, Ceh. Kamu bukan kembang api.',
      generic: ['Ini ultah siapa atuh?', 'Yakin? Kok Cencih gak inget. Eh, Cencih emang gak pernah inget sih.'],
    },
    city: {
      Cimahi: 'Cimahi mah tetangga. Deket, tapi bukan.',
      Sumedang: 'Itu mah tahu, bukan kamu',
      Garut: 'Manis kayak dodol sih, tapi bukan',
      Jakarta: 'Kamu mah kembang, bukan polusi',
      Bogor: 'Bogor kota hujan. Kamu mah bukan hujan, kamu badai.',
      Yogyakarta: 'Istimewa sih. Tapi bukan di situ.',
      Surabaya: 'Jauh amat. Logat kamu teu aya "cak"-nya.',
      Semarang: 'Lumpia enak, tapi bukan',
      generic: 'Sanes atuh. Masa lupa lahir di mana.',
    } as Record<string, string>,
    year: {
      y1998: 'Setahun doang, tapi tetep salah',
      older: 'Tuaan amat. Mau daftar diskon lansia?',
      younger: 'Ngaku-ngaku muda. Ketauan.',
    },
  },
  hint: {
    date: 'Clue: yang tadi dibilang Jojo itu justru bener.',
    dateNoTroll: 'Clue: 2 hari setelah ultah Jojo.',
    city: 'Clue: kota kembang. Yang Persib-nya kamu tau tapi gak peduli.',
    year: `Clue: 2027 dikurang ${AGE_NOW}. Kalkulator boleh.`,
  },
  fake: {
    title: 'SALAH!',
    sub: 'Data tidak cocok dengan sistem',
    retry: 'Coba Lagi',
    skip: 'Data cocok. Ini Ceceh asli.',
  },
  punch: {
    title: 'Eh iya deng, bener.. yang 3 Januari kan Jojo bukan Ceceh',
    sub: 'Maaf ya, Ceh. Cencih emang gitu.',
    subPickedThreeJan: 'Maaf ya, Ceh. Cencih emang gitu. Kamu juga sempet ikut ketuker sih, jodoh emang.',
    cta: 'Lanjutkan',
  },
  story: {
    hmm: 'Hmm.. Oke... Oke..Oke....',
    line: 'kita napak tilas dulu ya',
    cta: 'Next',
    travel: 'Mundur ke 5 Oktober 2021…',
  },
  offer: {
    label: 'Surat Penawaran Kerja',
    date: 'Oktober 2021',
    greeting: 'Yth. Sheilla,',
    body: 'Selamat! Kamu resmi bergabung sebagai Risk Management Officer di BCA Finance, mulai November 2021.',
    teaser: 'Hari pertama kamu dimulai…',
    cta: 'Masuk kantor',
  },
};

export const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
