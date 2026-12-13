// Shared career copy (docs/phase-2/03-copy-deck.md). Reused by every phase from 2 on.

export const careerCopy = {
  hud: {
    name: (age: number) => `Sheilla, ${age} th`,
    relLabel: 'Status',
    wheelchair: 'Mode Kursi Roda',
    stat: { full: 'Kenyang', money: 'Saldo', mental: 'Mental' },
    floor: {
      mental: 'Mentalnya disubsidi Cencih dulu',
      full: 'Kenyangnya ditalangin Cencih dulu',
      money: 'Saldonya dipinjemin Cencih dulu. Gak usah dibalikin.',
    },
  },
  chapter: {
    title: (n: number, name: string) => `Chapter ${n} · ${name}`,
    meta: (date: string, age: number) => `${date} · ${age} th`,
    next: 'Lanjut',
    skipOpening: 'tap buat skip',
    resultBadge: 'Stiker baru',
    assisted: '(dibantu)',
  },
  lose: {
    retry: 'Coba lagi',
    easier: 'Udah Cencih gampangin, jangan bilang siapa-siapa',
    easiest: 'Ini udah mode bayi. Cencih percaya kamu bisa.',
    skip: 'Skip aja, Cencih ikhlas',
    skipConfirm: 'Beneran? Stikernya tetap dapet kok, cuma ada tanda kecilnya.',
    skipYes: 'Skip',
    skipNo: 'Gak, aku bisa',
    hintLabel: 'Bisikan Cencih:',
  },
  pause: {
    title: 'Lagi main nih',
    resume: 'Lanjut',
    restart: 'Ulang chapter',
  },
  resume: {
    chapter: (n: number) => `Lanjut dari Chapter ${n} ya, Ceh`,
    levelUp: 'Lanjut tiup lilin dulu ya, Ceh',
  },
  levelUp: {
    title: 'LEVEL UP!',
    age: (age: number) => `Sheilla sekarang ${age}`,
    cakeHint: 'Tap kuenya, tiup lilinnya',
    bonus: (b: string) => `Bonus: ${b}`,
    cencih: 'Selamat ulang tahun, Ceh. Cencih belum kenal kamu, tapi udah ikut seneng.',
  },
};

/** Level-up rewards by the age reached. Later phases add their own ages here. */
export const levelUpBonus: Record<number, { text: string; cencih?: string; set?: { full?: number; money?: number; mental?: number }; deltas?: { full?: number; money?: number; mental?: number } }> = {
  23: { text: 'Mental full. Umur baru, mental baru.', set: { mental: 100 } },
  24: { text: 'Kenyang full. Ditraktir anak RMC.', set: { full: 100 }, cencih: 'Satu kantor, beda lantai. Cencih belum kenal kamu, tapi udah ikut seneng.' },
  25: { text: 'Mental full. Jus mangga wortel dibayarin geng.', set: { mental: 100 }, cencih: 'Cencih udah sekelas sama kamu. Masih belum berani nyapa.' },
  26: { text: 'Mental full. Ulang tahun pertama yang dirayain bareng.', set: { mental: 100 }, cencih: 'Tahun depan kadonya udah resmi.' },
  27: { text: 'Mental full. Ulang tahun pertama jadi istri.', set: { mental: 100 }, cencih: 'Kadonya tahun lalu udah resmi. Garansinya seumur hidup.' },
};
