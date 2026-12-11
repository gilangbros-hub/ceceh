import type { JobStreetConfig } from '../../components/jobstreet/types';

// Phase 3 entry: one opening only, BAF (docs/phase-3/03-copy-deck.md).
export const jobstreet2022: JobStreetConfig = {
  dateLabel: 'Desember 2022',
  hiredDateLabel: 'Desember 2022',
  query: 'Risk Management',
  targetId: 'baf',
  badgeAfterMs: 8_000,
  copy: {
    searchLabel: 'Cari lowongan',
    count: (n) => `${n} lowongan ditemukan`,
    salary: 'Gaji dirahasiakan',
    posted: 'Diposting kemarin',
    badge: 'Cocok buat kamu',
    allRejected: 'Tinggal satu, dan ini yang paling cocok',
    backToast: 'Gak bisa balik ke BCA Finance, rapornya udah dibagi',
    apply: 'Lamar sekarang',
    back: 'Kembali',
    applying: ['Mengirim lamaran…', 'HRD BAF lagi baca CV kamu…', 'Di lantai lain, ada yang belum tahu hidupnya bakal berubah…'],
    rejectStatus: 'Tidak Lolos',
    rejectAgain: '',
    rejectCta: 'Cari yang lain',
    rejectSign: (company) => `Hormat kami,\nTim HRD ${company}`,
    greeting: 'Yth. Sheilla,',
    hiredStamp: 'HIRED',
    hiredTitle: 'Congratulations, You Are Hired!',
    hiredSub: 'Risk Management Junior Specialist, BAF',
  },
  jobs: [
    {
      id: 'baf',
      company: 'BAF',
      title: 'Risk Management Junior Specialist',
      location: 'Jakarta',
      mark: 'BAF',
      markColor: '#0B6E4F',
      sections: [
        { heading: 'Tentang perusahaan', text: 'Perusahaan pembiayaan dengan divisi Risk Management & Compliance yang jam pulangnya masih misteri.' },
        {
          heading: 'Tanggung jawab',
          items: [
            'Memantau profil risiko dan indikator risiko utama tiap bulan.',
            'Menyusun laporan risiko untuk manajemen.',
            'Mereview kepatuhan kebijakan dan SOP.',
            'Memahami singkatan yang dibuat atasan.',
          ],
        },
        {
          heading: 'Kualifikasi',
          items: [
            'Pengalaman di risk management perusahaan pembiayaan.',
            'Teliti, tahan lembur.',
            'Siap ikut kelas bahasa Inggris kantor.',
            'Gak takut lantai 5.',
          ],
        },
      ],
    },
  ],
};
