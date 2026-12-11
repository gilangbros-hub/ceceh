# Phase 4 · Copy Deck

Checkpoint 3 dari 5. Teks final yang masuk ke kode. Key shared (HUD, pola chapter, kalah, pause, level up) udah ada di `src/components/career/copy.ts` dan gak diulang. Key Phase 4 nanti tinggal di `src/phases/phase4/copy.ts`, config JobStreet di `src/phases/phase4/jobs.ts`.

Suara sama dengan Phase 2 dan 3: narator Cencih, manja-ngeledek, sedikit Sunda, tanpa em dash, maksimal satu coretan Cencih per layar. **[ASLI]** = fakta dari Gilang. **[KARANG]** = karangan gue, coret aja kalau salah.

**Chapter tulus: Ch2, Ch4, Ch5 bagian B, Ch9.** Di empat tempat ini gak ada roast. Jokenya boleh di layar howto atau pembuka, gak di klimaks.

## Shared baru

### Status hubungan (chip HUD)

| Key | Teks |
|---|---|
| `rel.label` | Status |
| `rel.dating` | Pacaran |
| `rel.proposed` | Udah Dilamar Personal |
| `rel.engaged` | Tunangan |
| `rel.married` | Menikah |
| `rel.wheelchair` | Mode Kursi Roda (label aksesibilitas ikon) |
| `rel.walk` | Udah bisa jalan lagi |

### Hint (layar kalah, mulai gagal ke-2)

| Key | Teks |
|---|---|
| `shell.hintLabel` | Bisikan Cencih |

### Level up 26

| Umur | Bonus | Teks bonus | Coretan Cencih |
|---|---|---|---|
| 26 | Mental 100 | Mental full. Ulang tahun pertama yang dirayain bareng. [KARANG] | Tahun depan kadonya udah resmi. |

## P4-0 · JobStreet → Kreditplus

Config `jobstreet2024`:

| Key | Teks |
|---|---|
| `dateLabel` | Juni 2024 |
| `hiredDateLabel` | Juni 2024 |
| `query` | IT Risk |
| `count` | {n} lowongan ditemukan |
| `badge` | Cocok buat kamu |
| `backToast` | Gak bisa balik ke BAF, Risk Register-nya udah ditutup |
| `apply` | Lamar sekarang |
| `applying` | Mengirim lamaran… · HRD Kreditplus lagi baca CV kamu… · Di HP kamu, ada yang chat "udah makan belum" tiap jam… |
| `greeting` | Yth. Sheilla, |
| `hiredStamp` | HIRED |
| `hiredTitle` | Congratulations, You Are Hired! |
| `hiredSub` | IT Op Risk Junior Specialist, Kreditplus [ASLI] |
| `p4.hired.title` | Era Kreditplus |
| `p4.hired.body` | Kantor baru, pacar baru. Bulan yang sibuk ya, Ceh. |
| `p4.hired.cta` | Masuk kantor |
| `p4.hudHint` | Ada baris baru di kartumu. Liat bawah nama. |

Satu-satunya lowongan:

| Bagian | Isi |
|---|---|
| Perusahaan | Kreditplus |
| Posisi | IT Op Risk Junior Specialist [ASLI] |
| Lokasi | Jakarta |
| Tentang perusahaan | Perusahaan pembiayaan yang sistemnya harus aman, karena karyawan barunya sering senyum-senyum sendiri liat HP. |
| Tanggung jawab | Mengidentifikasi risiko operasional TI. · Memantau insiden dan kontrol sistem. · Menyusun laporan risiko TI untuk manajemen. · Gak bales chat pacar di jam rapat. |
| Kualifikasi | Pengalaman di risk management perusahaan pembiayaan. · Paham proses dan kontrol TI. · Bisa bagi fokus antara kerja dan pacaran. |

## Ch1 · Bakso Samrat

| Key | Teks |
|---|---|
| `ch1.name` | Bakso Samrat |
| `ch1.howto` | Tap baksonya buat makan. Tap sendok yang nyelonong buat nepis. |
| `ch1.howto.sub` | Cencih udah habis duluan. Mangkokmu kelihatan lebih enak. |
| `ch1.steal` | Kecolong. Cencih ngunyah sambil liatin langit. |
| `ch1.swat` | Tak! |
| `ch1.lose` | Pacaran baru sebulan udah berani nyolong bakso. |
| `ch1.win` | Mangkok bersih. Cencih pesen satu porsi lagi, buat dia sendiri. |
| `ch1.result.joke` | Bakso Samrat resmi jadi Makanan Resmi Era Pacaran. Banding ditolak. |
| `ch1.result.delta` | Kenyang +20 · Saldo −5 |
| `ch1.badge` | Makanan Resmi Era Pacaran |
| `ch1.hint` | Sendoknya goyang dulu sebelum nyolong. Liatin pinggir mangkok. |

## Ch2 · Propose di Bogor (tulus)

| Key | Teks |
|---|---|
| `ch2.name` | Bogor, Hujan Rintik |
| `ch2.p1` | Cencih ngajak ke Bogor. Alasannya "pengen liat ijo-ijo". [KARANG] |
| `ch2.p1.cencih` | Alasan paling gak meyakinkan tahun ini. |
| `ch2.p2` | Hujannya kecil. Udaranya dingin. Cencih dari tadi diem, padahal biasanya gak bisa diem. |
| `ch2.p3` | Dia ngeluarin kotak kecil. |
| `ch2.hold` | Tahan buat buka |
| `ch2.q1` | Ceh. |
| `ch2.q2` | Aku gak pinter ngomong yang beginian. |
| `ch2.q3` | Tapi dari semua hari yang udah lewat, yang paling aku suka itu yang ada kamunya. |
| `ch2.q4` | Kamu mau nikah sama aku? |
| `ch2.yes` | Iya |
| `ch2.after` | Hujannya masih kecil. Kali ini gak ada yang kedinginan. |
| `ch2.stamp` | UDAH DILAMAR PERSONAL |
| `ch2.result.delta` | Mental +20 |
| `ch2.badge` | Udah Dilamar (Personal) |

`ch2.q1`–`q4` [KARANG]. Ini kalimat yang paling layak diganti pakai kata-kata lo sendiri kalau lo inget.

## Ch3 · Pestapora

| Key | Teks |
|---|---|
| `ch3.name` | Pestapora |
| `ch3.date` | Minggu malam. Bilal naik panggung. |
| `ch3.howto` | Tap jalurnya pas bulatan nyentuh garis. Lightstick-mu ikut nyala tiap kena. |
| `ch3.howto.sub` | Lagunya bikinan game ini. Yang asli tunggu di akhir. |
| `ch3.start` | Mulai |
| `ch3.count` | 1 · 2 · 3 · 4 |
| `ch3.hit` | Pas! |
| `ch3.miss` | Lewat |
| `ch3.combo` | Combo {n} |
| `ch3.accuracy` | Akurasi {n}% |
| `ch3.lose` | Kamu goyang, tapi beatnya pergi duluan. |
| `ch3.win` | Crowd-nya ikut nyanyi. Cencih ikut nyanyi juga, nadanya salah semua. |
| `ch3.unlock.kicker` | Lagu baru terbuka |
| `ch3.unlock.title` | Dara |
| `ch3.unlock.artist` | Bilal Indrajaya [KARANG, belum dicek] |
| `ch3.unlock.note` | Masuk playlist. Gak keluar-keluar lagi. |
| `ch3.unlock.spotify` | Buka di Spotify |
| `ch3.unlock.youtube` | Buka di YouTube |
| `ch3.unlock.next` | Lanjut |
| `ch3.result.joke` | Dari penonton biasa jadi fans garis keras dalam satu malam. |
| `ch3.result.delta` | Mental +15 · Saldo −10 (tiket) |
| `ch3.badge` | Sekarang Suka Dara |
| `ch3.hint` | Tap pas bulatannya nyentuh garis, bukan pas baru muncul. |

Link (bisa diganti link asli lagunya kapan aja):
- Spotify: `https://open.spotify.com/search/Dara%20Bilal%20Indrajaya`
- YouTube: `https://www.youtube.com/results?search_query=Dara+Bilal+Indrajaya`

## Ch4 · Ngomong ke Ortu

| Key | Teks |
|---|---|
| `ch4.name` | Ruang Tamu Pak Odoy |
| `ch4.howto` | Cencih grogi. Tap dia buat nenangin, pilih bisikan yang bener. |
| `ch4.howto.sub` | Kalau meternya mentok, Cencih kabur ke toilet. |
| `ch4.meter` | Grogi |
| `ch4.calm` | Usap punggung |
| `ch4.sweat` | Keringetan |
| `ch4.lose` | Cencih pamit ke toilet. Udah 20 menit. |
| `ch4.hint` | Jawaban yang jujur selalu yang paling aman. |

Tiga pertanyaan [KARANG]. Pilihan benar ditulis tebal.

| # | Yang nanya | Pertanyaan | Bisikan |
|---|---|---|---|
| 1 | Bu Ance | Gimana, Kasep, sehat? | **Bilang sehat, terus tanya balik.** · Bilang lagi diet. · Diem aja, senyum. |
| 2 | Pak Odoy | Jadi ada perlu apa nih jauh-jauh ke sini? | **Bilang mau serius sama Teteh.** · Bilang kebetulan lewat. · Bilang mau numpang wifi. |
| 3 | Pak Odoy | Udah yakin? | **Bilang yakin, terus jelasin kenapa.** · Bilang gajinya naik tahun depan. · Bilang "liat nanti aja, Pak" sambil liat HP. |

Ending (pelan, tanpa kalah):

| Key | Teks |
|---|---|
| `ch4.end1` | Pak Odoy diem lama. Cencih juga diem. Jam dinding kedengeran banget. |
| `ch4.end2` | Pak Odoy: "Sok atuh." [callback Phase 2] |
| `ch4.end3` | Bu Ance: "Sing akur, sehat-sehat yah." [callback Phase 2] |
| `ch4.end4` | Meternya turun sampai nol. Kamu baru sadar dari tadi kamu yang megang tangan dia. |
| `ch4.result.delta` | Mental +20 |
| `ch4.badge` | Restu |

## Interlude · Level up 26

Pakai komponen LevelUp, data di tabel "Shared baru" di atas.

## Ch5 · Lamaran

Bagian A (game):

| Key | Teks |
|---|---|
| `ch5.name` | Lamaran |
| `ch5.howto` | Seret barang yang pantas ke nampan. Barang aneh buang ke keranjang. |
| `ch5.howto.sub` | Keluarga besar dateng jam 10. Sekarang 09.20. |
| `ch5.timer` | Sisa {s} dtk |
| `ch5.ok` | Pas. |
| `ch5.bad` | Ini bukan seserahan. |
| `ch5.lose` | Seserahannya ada kalkulatornya. Keluarga besar mulai bisik-bisik. |
| `ch5.trayDone` | Nampan lengkap. Bel pintu bunyi. |
| `ch5.hint` | Barang buat kerja dan barang bekas makan bukan seserahan. |

Barang [KARANG]:

| Pantas | Aneh (buang) |
|---|---|
| Tas · Sepatu · Skincare · Kain · Kue · Buah | Kalkulator · Struk cicilan · Bakso dalam plastik · Sendok bekas nyolong bakso |

Bagian B (tulus):

| Key | Teks |
|---|---|
| `ch5.b1` | Dua keluarga duduk berhadapan. Ruangannya mendadak kecil. |
| `ch5.b2` | Cencih pakai batik yang disetrika tiga kali. |
| `ch5.b3` | Kamu udah gak inget orang-orang ngomong apa. Kamu cuma inget dia senyum terus. |
| `ch5.hold` | Tahan buat pasang cincin |
| `ch5.b4` | Pas. Ukurannya pas. |
| `ch5.stamp` | TUNANGAN |
| `ch5.result.delta` | Saldo −20 · Mental +15 |
| `ch5.badge` | Tunangan |

## Ch6 + Ch7 · Hidup Normal → Insiden Trotoar Sapta Taruna

Pembuka (kartu judul "Chapter 6"):

| Key | Teks |
|---|---|
| `ch6.name` | Hidup Normal |
| `ch6.body` | Kerja, pulang, makan bakso. Gak ada sendok nyelonong. |
| `ch6.tap` | Makan |
| `ch6.done` | Kenyang full. Saatnya jalan pulang. |

Bagian A:

| Key | Teks |
|---|---|
| `ch7.name` | Insiden Trotoar Sapta Taruna |
| `ch7.howto` | Tap buat loncatin yang ngalangin di trotoar. |
| `ch7.howto.sub` | Kekenyangan. Loncatnya agak telat. |
| `ch7.sign` | Jl. Sapta Taruna |
| `ch7.obstacles` | Lubang · Ubin copot · Kucing tidur · Tukang parkir · Gerobak · Kabel · Genangan · Pot bunga |
| `ch7.lose` | Kesandung {obstacle}. Bangun, coba lagi, pura-pura gak ada yang liat. |
| `ch7.last.warn` | Tinggal satu trotoar lagi. Gampang. |
| `ch7.slowmo` | NOOOOOOOOO |
| `ch7.failed` | MISSION FAILED |
| `ch7.failed.sub` | Trotoar Sapta Taruna 1, Sheilla 0 |
| `ch7.failed.cencih` | Itu trotoar emang dendam dari jaman kost. |
| `ch7.unlocked` | Mode Kursi Roda: Unlocked |
| `ch7.hint` | Loncat lebih awal. Kamu kekenyangan. |

Bagian B (kursi roda):

| Key | Teks |
|---|---|
| `ch7.b.howto` | Cencih yang dorong. Kamu yang nyetir. |
| `ch7.b.left` | Kiri |
| `ch7.b.right` | Kanan |
| `ch7.b.bump` | Pelan-pelan atuh! |
| `ch7.b.bump2` | Itu polisi tidur, bukan jalan tol. |
| `ch7.b.bump3` | Kalau aku jatuh lagi, kamu yang tanggung. |
| `ch7.win` | Sampai. Supirnya sopan, cuma bawelnya yang duduk. |
| `ch7.result.joke` | Nyetir dari kursi roda: skill baru, gak masuk CV. |
| `ch7.result.delta` | Kenyang full · Mental −5 |
| `ch7.badge` | Mode Kursi Roda |

Batas copy: gak ada kata luka, darah, patah, atau gips.

## Ch8 · Boss Fight: Penghulu Misterius

| Key | Teks |
|---|---|
| `ch8.walk` | Udah bisa jalan lagi. Pas buat urusan berkas. |
| `ch8.name` | Boss Fight: Penghulu Misterius |
| `ch8.howto` | Tap bukti yang bersinar. Pecahin gelembung yang nutupin. |
| `ch8.howto.sub` | Kumpulin 5 bukti, isi form, kirim. |
| `ch8.boss` | PENGHULU MISTERIUS |
| `ch8.bubble` | Syarat tambahan! · Berkas kurang! · Jadwal digeser! · Balik minggu depan! |
| `ch8.items` | Berkas · Tanda terima · Jadwal tertulis · Tangkapan layar chat · Catatan tanggal |
| `ch8.found` | Bukti {n}/5 |
| `ch8.lose` | Berkas belum lengkap. Silakan kembali minggu depan. |
| `ch8.form.title` | Form Laporan |
| `ch8.form.f1` | Jenis laporan: Pelayanan · Jadwal · Persyaratan |
| `ch8.form.f2` | Bukti: 5 dilampirkan |
| `ch8.form.f3` | Tanggal kejadian: November 2025 |
| `ch8.form.submit` | Kirim laporan |
| `ch8.hit` | LAPORAN DITERIMA |
| `ch8.down` | Penghulu Misterius pergi tanpa ninggalin syarat tambahan. |
| `ch8.out1` | Beberapa hari kemudian, Kepala Penghulu dateng ke rumah. |
| `ch8.out2` | Kepala Penghulu: "Pak Odoy, kalau nanti ada masalah, Bapak jadi saksinya ya." |
| `ch8.out3` | (Gak ada masalah.) |
| `ch8.result.joke` | Boss dikalahin pakai form. RPG paling birokratis sedunia. |
| `ch8.result.delta` | Mental +10 |
| `ch8.badge` | Pelapor Teladan |
| `ch8.hint` | Pecahin gelembungnya dulu, baru ambil buktinya. |

Batas copy: gak ada nama orang, nama KUA, atau nama daerah. Gak ada tuduhan spesifik (uang, pungutan). Dicek unit test.

## Ch9 · Nikah di BEC (tulus)

| Key | Teks |
|---|---|
| `ch9.name` | 29 November |
| `ch9.p1` | Sabtu pagi di BEC. Kelopak bunga di mana-mana. |
| `ch9.p2` | Pak Odoy pakai jas. Bu Ance udah nangis dari subuh. |
| `ch9.p3` | Bunga, Sisi, Anggita dateng. Yang paling heboh tetep Anggita. [KARANG] |
| `ch9.p4` | Cencih udah nunggu. Kali ini gak ada kotak kecil, gak ada alasan "liat ijo-ijo". |
| `ch9.hold` | Tahan |
| `ch9.sah` | SAH |
| `ch9.stamp` | MENIKAH |
| `ch9.levelup` | Level up: Istri Cencih |
| `ch9.close1` | Dari chat sertifikat yang gak penting, |
| `ch9.close2` | sampai hari ini. |
| `ch9.close3` | Makasih udah chat duluan, Ceh. |
| `ch9.result.delta` | Semua bar full |
| `ch9.badge` | Menikah |

`ch9.close*` nge-callback Ch5 Phase 3 (Sheilla yang chat duluan). [KARANG] untuk kalimat Anggita; ganti nama kalau yang paling heboh orang lain.

## Ch10 · Honeymoon

Bagian A:

| Key | Teks |
|---|---|
| `ch10.name` | Food Tour Singapore |
| `ch10.howto` | Tap tempat di peta. Kumpulin semua kartunya. |
| `ch10.howto.sub` | Agenda honeymoon: makan. Udah. |
| `ch10.hub` | Mi Bencoolen |
| `ch10.collected` | {n}/4 kartu |

Kartu [rating KARANG]:

| Tempat | Item | Rating | Komentar |
|---|---|---|---|
| Mr Coconut | Es kelapa | 9,5/10 | Seger sampai lupa kalau ini negara orang. |
| Great Nanyang | Kopi + roti | 10/10 | Cencih pesen dua kali, pura-pura yang pertama gak kehitung. |
| Oriental Kopi | Bolo bun | 10/10 | Mentega dinginnya bikin diem sebentar. |
| Oriental Kopi | Kaya toast | 11/10 | Nangis dikit. Bukan karena kangen rumah. |

| Key | Teks |
|---|---|
| `ch10.done` | Food tour selesai. Celana mulai protes. |
| `ch10.badge` | Food Tour Selesai |

Bagian B:

| Key | Teks |
|---|---|
| `ch10.b.passport` | Tap paspornya |
| `ch10.b.stamp` | MALAYSIA · 3 DES 2025 |
| `ch10.b.body` | Lanjut ke Malaysia. Tiga hari, kaki pegel, gak nyesel. |
| `ch10.result.delta` | Kenyang +30 · Saldo −30 · Mental +20 |

## Ch11 · BNI Finance

Pembuka:

| Key | Teks |
|---|---|
| `ch11.resign.title` | Kepada HRD Kreditplus |
| `ch11.resign.body` | Dengan ini saya mengajukan pengunduran diri. Terima kasih untuk semuanya. Saya mau nikah dulu. |
| `ch11.resign.send` | Kirim |
| `ch11.resign.sent` | Terkirim. Cuti seminggu, abis itu kerja lagi. |

Config `jobstreet2025`:

| Key | Teks |
|---|---|
| `dateLabel` | Desember 2025 |
| `hiredSub` | IT Op Risk Specialist, BNI Finance [ASLI] |
| `applying` | Mengirim lamaran… · HRD BNI Finance lagi baca CV kamu… · Status di CV: Menikah. Baru seminggu. |
| `backToast` | Gak bisa balik, surat resign-nya udah kebaca |
| `p4.bni.title` | Era BNI Finance |
| `p4.bni.body` | Naik jabatan: dari Junior jadi Specialist. Kantornya di Rasuna Said. Rumahnya, ya, jauh. |

Lowongan:

| Bagian | Isi |
|---|---|
| Perusahaan | BNI Finance |
| Posisi | IT Op Risk Specialist [ASLI] |
| Lokasi | Jakarta Selatan |
| Tentang perusahaan | Perusahaan pembiayaan di Rasuna Said. Gedungnya bagus. Jalan ke sananya cerita lain. |
| Tanggung jawab | Mengelola risiko operasional TI. · Memantau insiden dan efektivitas kontrol. · Mendampingi audit TI. · Sampai kantor tepat waktu. |
| Kualifikasi | Pengalaman di IT risk perusahaan pembiayaan. · Tahan MRT jam sibuk. · Bisa berdiri lama. |

Bagian A, upacara:

| Key | Teks |
|---|---|
| `ch11.name` | Senin Pertama |
| `ch11.c.howto` | Tahan tombolnya biar tetap tegap. Kantuknya dateng gelombang. |
| `ch11.c.hold` | Tegap |
| `ch11.c.meter` | Fokus |
| `ch11.c.sleepy` | Kelopak mata: berat. |
| `ch11.c.done` | Upacara selesai. Kaki: pegel. Hari: baru mulai. |
| `ch11.c.lose` | Kamu ketiduran sambil berdiri. Talenta langka, tapi bukan hari ini. |
| `ch11.c.hint` | Tahan terus. Kantuknya lewat sendiri. |

Batas copy: gak nyebut lagu kebangsaan, gak ada teks lagu, joke cuma ngantuk dan pegel.

Bagian B, commute:

| Key | Teks |
|---|---|
| `ch11.w.rain` | Cuaca hari ini: Hujan. Jas hujan on, kontrol licin. |
| `ch11.w.hot` | Cuaca hari ini: Panas. Mental turun lebih cepat. |
| `ch11.meter` | Mental |
| `ch11.s1.name` | Stage 1 · Dianter Cencih ke Lebak Bulus |
| `ch11.s1.howto` | Geser kiri kanan. Hindari lubang, genangan, angkot ngetem. |
| `ch11.s1.cencih` | Pegangan, Ceh. Aku ngebut dikit. |
| `ch11.s2.name` | Stage 2 · MRT Lebak Bulus |
| `ch11.s2.howto` | Tap pas ada celah di pintu. |
| `ch11.s2.missed` | Pintu ketutup. Kereta berikutnya 5 menit. |
| `ch11.s3.name` | Stage 3 · Lebak Bulus → Dukuh Atas |
| `ch11.s3.howto` | Tahan pegangan, geser biar gak oleng. |
| `ch11.s3.stations` | Lebak Bulus · Fatmawati · Cipete Raya · Haji Nawi · Blok A · Blok M · ASEAN · Senayan · Istora · Bendungan Hilir · Setiabudi · Dukuh Atas |
| `ch11.s4.name` | Stage 4 · Ojol ke Rasuna Said |
| `ch11.s4.search` | Cari driver |
| `ch11.s4.searching` | Mencari driver… · Masih mencari… · Driver membatalkan. Mencari lagi… |
| `ch11.s4.found` | Driver ditemukan. Plat nomornya beda sama yang di app. |
| `ch11.lose` | Mental habis di {stage}. Duduk dulu, napas, ulang dari sini. |
| `ch11.hint.s1` | Genangan kelihatan dari jauh. Geser duluan. |
| `ch11.hint.s2` | Tap pas pintunya kebuka lebar, jangan nunggu kosong. Ini Jakarta. |
| `ch11.hint.s3` | Geser lawan arah goyangan, jangan searah. |
| `ch11.hint.s4` | Tap terus. Rezeki ojol itu soal kegigihan. |
| `ch11.win` | SAMPAI BNI. Besok gini lagi. |
| `ch11.result.joke` | Commute 2 jam, kerja 8 jam, pulang 2 jam. Cencih nunggu di Lebak Bulus. |
| `ch11.result.delta` | Saldo −5 (ongkos) · Mental −20 |
| `ch11.badge` | Sampai BNI |

Nama stasiun MRT di `s3.stations` itu urutan jalur Utara-Selatan; dicek ulang pas build.

## Rapor Phase 4

| Key | Teks |
|---|---|
| `rapor.title` | Rapor Phase 4 |
| `rapor.period` | Juni 2024 – Desember 2025 |
| `rapor.rows` | Status: Menikah · Kantor: BNI Finance · Jabatan: IT Op Risk Specialist · Umur: 26 · Stiker: {n} |
| `rapor.note` | Catatan wali kelas: Banyak kemajuan. Jatuh sekali, bangun lebih kuat. Nikah. Nilai A. |
| `rapor.cencih` | Phase paling rame. Phase paling aku suka. |
| `hook.title` | Mitsui Leasing |
| `hook.body` | Undangan interview. Kantornya depan stasiun MRT. [KARANG] |
| `hook.cta` | Buka email |

`rapor.period` pakai en dash biasa di rentang tanggal, bukan em dash.
