import type { JobStreetConfig } from '../../components/jobstreet/types';

// Job ads from the copy deck. Absurd lines are mixed in on purpose; BCA Finance gets only one, last.

const JKT = 'Jakarta Selatan';

export const jobstreet2021: JobStreetConfig = {
  dateLabel: 'Selasa, 5 Oktober 2021',
  hiredDateLabel: 'Akhir Oktober 2021',
  query: 'Risk Management Officer',
  targetId: 'bcaf',
  badgeAfterMs: 45_000,
  copy: {
    searchLabel: 'Cari lowongan',
    count: (n) => `${n} lowongan ditemukan`,
    salary: 'Gaji dirahasiakan',
    posted: 'Diposting 2 hari lalu',
    badge: 'Cocok buat kamu',
    allRejected: 'Tinggal satu yang belum nolak kamu.',
    backToast: 'Gak bisa balik ke 2020, udah lewat.',
    apply: 'Lamar sekarang',
    back: 'Kembali',
    applying: ['Mengirim lamaran…', 'HRD lagi baca CV kamu…', 'HRD senyum-senyum sendiri…'],
    rejectStatus: 'Tidak Lolos',
    rejectAgain: 'Kan udah ditolak. Masih aja. Gigih sih, tapi tetep enggak.',
    rejectCta: 'Cari yang lain',
    rejectSign: (company) => `Hormat kami,\nTim HRD ${company}`,
    greeting: 'Yth. Sheilla,',
    hiredStamp: 'HIRED',
    hiredTitle: 'Congratulations, You Are Hired!',
    hiredSub: 'Risk Management Officer, BCA Finance',
  },
  jobs: [
    {
      id: 'leftgroup',
      company: 'LeftGROUP',
      title: 'Risk Management Officer',
      location: JKT,
      mark: 'LG',
      markColor: '#1F5FA8',
      sections: [
        { heading: 'Tentang perusahaan', text: 'LeftGROUP adalah perusahaan pembiayaan konsumen dengan jaringan cabang di seluruh Indonesia. Kami percaya setiap karyawan berharga, terutama yang sudah pergi.' },
        {
          heading: 'Tanggung jawab',
          items: [
            'Mengidentifikasi, mengukur, dan memantau risiko kredit portofolio pembiayaan konsumen.',
            'Menyusun laporan profil risiko bulanan untuk manajemen.',
            'Memantau rasio NPF dan memberikan rekomendasi mitigasi ke cabang.',
            'Menjaga meja kosong bekas karyawan yang resign, siapa tahu dia balik.',
          ],
        },
        {
          heading: 'Kualifikasi',
          items: [
            'S1 Statistika, Matematika, Ekonomi, atau Manajemen, IPK minimal 3,00.',
            'Fresh graduate dipersilakan melamar.',
            'Menguasai Microsoft Excel (pivot, VLOOKUP).',
            'Gak gampang baper kalau ditinggal.',
          ],
        },
        { heading: 'Benefit', text: 'BPJS, THR, kursi ergonomis (bekas, masih anget).' },
      ],
      rejection:
        'Terima kasih atas lamarannya. Kami memutuskan tidak menerima Anda. Bukan karena kurang, tapi calon suami Anda lagi kerja di sini, dan kalian belum waktunya ketemu. Nanti aja, di kantor lain. (Dia juga belum tau kamu ada. Kasian.)',
    },
    {
      id: 'ngadira',
      company: 'Ngadira Finance',
      title: 'Risk Management Officer',
      location: JKT,
      mark: 'N',
      markColor: '#E08A00',
      sections: [
        { heading: 'Tentang perusahaan', text: 'Ngadira Finance hadir untuk mewujudkan mimpi masyarakat Indonesia, termasuk mimpi yang ngadi-ngadi.' },
        {
          heading: 'Tanggung jawab',
          items: [
            'Menganalisis risiko kredit dan operasional di unit bisnis multiguna.',
            'Mengembangkan dan memantau Key Risk Indicator (KRI).',
            'Melakukan Risk Control Self Assessment (RCSA) bersama unit kerja.',
            'Menjaga NPF tetap 0% dengan kekuatan doa.',
          ],
        },
        {
          heading: 'Kualifikasi',
          items: [
            'S1 semua jurusan, diutamakan Statistika atau Aktuaria.',
            'Pengalaman 0–2 tahun di bidang risk management.',
            'Mampu menjelaskan ke direksi kenapa target yang ngadi-ngadi itu gak tercapai.',
          ],
        },
        { heading: 'Benefit', text: 'Asuransi kesehatan, bonus tahunan (kalau target ngadi-ngadi tercapai).' },
      ],
      rejection: 'Kualifikasi Anda terlalu masuk akal. Kami mencari kandidat yang lebih ngadi-ngadi. Silakan coba lagi setelah Anda cukup ngadi-ngadi.',
    },
    {
      id: 'aceceh',
      company: 'ACeceh Financial Services',
      title: 'Risk Management Officer',
      location: JKT,
      mark: 'AC',
      markColor: '#C2407A',
      sections: [
        { heading: 'Tentang perusahaan', text: 'ACeceh Financial Services. Perusahaan pembiayaan otomotif yang namanya kebetulan mirip kamu. Kebetulan aja. Serius.' },
        {
          heading: 'Tanggung jawab',
          items: [
            'Memantau kualitas portofolio pembiayaan kendaraan.',
            'Menyusun dan mengevaluasi kebijakan risiko sesuai ketentuan OJK.',
            'Berkoordinasi dengan tim kredit dan collection.',
            'Hadir di rapat setiap tanggal 5 Januari. Iya, tanggal itu. Kami gak lupa, beda sama orang-orang tertentu.',
          ],
        },
        {
          heading: 'Kualifikasi',
          items: [
            'S1 Ekonomi, Manajemen, atau Statistika.',
            'Teliti, analitis, dan bisa kerja dengan data besar.',
            'Dipanggil "Teteh" atau "Ceceh" oleh minimal satu orang.',
          ],
        },
        { heading: 'Benefit', text: 'BPJS, THR, makan siang Gyukaku tiap Jumat, Bakso Samrat tiap Senin, Bubur Yuyu buat sarapan, Bakso Gilang (Gilang-nya belum termasuk). Kok tau semua?' },
      ],
      rejection: 'Posisi ini khusus untuk Ceceh. Sistem kami mendeteksi Anda sebagai Raden Gemalla Rachma Dewi Wiratmadja. Ketauan dari KTP.',
    },
    {
      id: 'bcaf',
      company: 'BCA Finance',
      title: 'Risk Management Officer',
      location: 'Lebak Bulus, Jakarta Selatan',
      mark: 'BF',
      markColor: '#0B4EA2',
      sections: [
        { heading: 'Tentang perusahaan', text: 'BCA Finance adalah perusahaan pembiayaan kendaraan bermotor roda empat yang merupakan anak usaha BCA.' },
        {
          heading: 'Tanggung jawab',
          items: [
            'Mengidentifikasi, mengukur, memantau, dan mengendalikan risiko kredit, operasional, dan pasar.',
            'Menyusun laporan profil risiko dan tingkat kesehatan perusahaan secara berkala.',
            'Melakukan analisis portofolio dan stress test kualitas pembiayaan.',
            'Memastikan penerapan manajemen risiko sesuai ketentuan OJK.',
            'Berkoordinasi dengan unit bisnis dan cabang terkait temuan risiko.',
          ],
        },
        {
          heading: 'Kualifikasi',
          items: [
            'S1 Statistika, Matematika, Ekonomi, atau Manajemen, IPK minimal 3,00.',
            'Fresh graduate atau pengalaman maksimal 2 tahun.',
            'Menguasai Microsoft Excel; nilai tambah bila memahami SQL atau Python.',
            'Teliti, analitis, dan mampu bekerja dalam tim.',
            'Bersedia ketemu jodoh di kantor berikutnya.',
          ],
        },
        { heading: 'Benefit', text: 'Kompetitif, sesuai standar perusahaan.' },
      ],
    },
    {
      id: 'tough',
      company: 'TOUGH Finance',
      title: 'Risk Management Officer',
      location: JKT,
      mark: 'T',
      markColor: '#2B2B2B',
      sections: [
        { heading: 'Tentang perusahaan', text: "TOUGH Finance. We don't do soft. We don't do weekends." },
        {
          heading: 'Tanggung jawab',
          items: [
            'Melakukan analisis risiko kredit dan penetapan limit pembiayaan.',
            'Menyusun early warning system untuk debitur bermasalah.',
            'Mempresentasikan temuan risiko langsung ke direksi setiap pagi jam 6.',
            'Lembur 25 jam sehari, 8 hari seminggu.',
          ],
        },
        {
          heading: 'Kualifikasi',
          items: [
            'S1 semua jurusan, IPK minimal 3,90.',
            'Pengalaman minimal 10 tahun (untuk posisi entry level).',
            'Lolos tes fisik: push-up 100x sambil hafalan POJK.',
          ],
        },
        { heading: 'Benefit', text: 'Gaji kompetitif, mental baja (gratis, terbentuk sendiri).' },
      ],
      rejection: 'Mohon maaf, Anda terlalu soft untuk kami. Saat interview Anda tersenyum. Di perusahaan kami, senyum tergolong risiko operasional.',
    },
  ],
};
