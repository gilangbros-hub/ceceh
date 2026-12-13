import type { JobStreetConfig, JobStreetCopy } from '../../components/jobstreet/types';

// Phase 4 has two single-opening JobStreets: Kreditplus at the start, BNI Finance in Ch11
// (docs/phase-4/03-copy-deck.md). Job titles are facts from Gilang.

const base: Omit<JobStreetCopy, 'backToast' | 'applying' | 'hiredSub'> = {
  searchLabel: 'Cari lowongan',
  count: (n) => `${n} lowongan ditemukan`,
  salary: 'Gaji dirahasiakan',
  posted: 'Diposting kemarin',
  badge: 'Cocok buat kamu',
  allRejected: 'Tinggal satu, dan ini yang paling cocok',
  apply: 'Lamar sekarang',
  back: 'Kembali',
  rejectStatus: 'Tidak Lolos',
  rejectAgain: '',
  rejectCta: 'Cari yang lain',
  rejectSign: (company) => `Hormat kami,\nTim HRD ${company}`,
  greeting: 'Yth. Sheilla,',
  hiredStamp: 'HIRED',
  hiredTitle: 'Congratulations, You Are Hired!',
};

export const jobstreet2024: JobStreetConfig = {
  dateLabel: 'Juni 2024',
  hiredDateLabel: 'Juni 2024',
  query: 'Op Risk',
  targetId: 'kreditplus',
  badgeAfterMs: 8_000,
  copy: {
    ...base,
    backToast: 'Gak bisa balik ke BAF, Risk Register-nya udah ditutup',
    applying: ['Mengirim lamaran…', 'HRD Kreditplus lagi baca CV kamu…', 'Di HP kamu, ada yang chat "udah makan belum" tiap jam…'],
    hiredSub: 'Op Risk Junior Specialist, Kreditplus',
  },
  jobs: [
    {
      id: 'kreditplus',
      company: 'Kreditplus',
      title: 'Op Risk Junior Specialist',
      location: 'Jakarta',
      mark: 'K+',
      markColor: '#C8102E',
      sections: [
        { heading: 'Tentang perusahaan', text: 'Perusahaan pembiayaan yang operasionalnya harus rapi, karena karyawan barunya sering senyum-senyum sendiri liat HP.' },
        {
          heading: 'Tanggung jawab',
          items: ['Mengidentifikasi risiko operasional.', 'Memantau insiden dan kontrol operasional.', 'Menyusun laporan risiko operasional untuk manajemen.', 'Gak bales chat pacar di jam rapat.'],
        },
        {
          heading: 'Kualifikasi',
          items: ['Pengalaman di risk management perusahaan pembiayaan.', 'Paham proses dan kontrol operasional.', 'Bisa bagi fokus antara kerja dan pacaran.'],
        },
      ],
    },
  ],
};

export const jobstreet2025: JobStreetConfig = {
  dateLabel: 'Desember 2025',
  hiredDateLabel: 'Desember 2025',
  query: 'Op Risk',
  targetId: 'bni',
  badgeAfterMs: 8_000,
  copy: {
    ...base,
    backToast: 'Gak bisa balik, surat resign-nya udah kebaca',
    applying: ['Mengirim lamaran…', 'HRD BNI Finance lagi baca CV kamu…', 'Status di CV: Menikah. Baru seminggu.'],
    hiredSub: 'Op Risk Specialist, BNI Finance',
  },
  jobs: [
    {
      id: 'bni',
      company: 'BNI Finance',
      title: 'Op Risk Specialist',
      location: 'Jakarta Selatan',
      mark: 'BF',
      markColor: '#E55B13',
      sections: [
        { heading: 'Tentang perusahaan', text: 'Perusahaan pembiayaan di Rasuna Said. Gedungnya bagus. Jalan ke sananya cerita lain.' },
        {
          heading: 'Tanggung jawab',
          items: ['Mengelola risiko operasional.', 'Memantau insiden dan efektivitas kontrol.', 'Mendampingi audit internal.', 'Sampai kantor tepat waktu.'],
        },
        { heading: 'Kualifikasi', items: ['Pengalaman di operational risk perusahaan pembiayaan.', 'Tahan MRT jam sibuk.', 'Bisa berdiri lama.'] },
      ],
    },
  ],
};
