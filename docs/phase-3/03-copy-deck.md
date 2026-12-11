# Phase 3 · Copy Deck

Checkpoint 3 dari 5. Teks final yang masuk ke kode. Key shared (HUD, pola chapter, kalah, pause, level up) udah ada di `src/components/career/copy.ts` dari Phase 2 dan gak diulang di sini. Key Phase 3 tinggal di `src/phases/phase3/copy.ts`, config JobStreet di `src/phases/phase3/jobs.ts`.

Suara sama dengan Phase 2: narator Cencih, manja-ngeledek, tanpa em dash, maksimal satu coretan Cencih per layar. **[ASLI]** = kalimat dari Gilang atau screenshot, gak boleh diubah satu huruf pun. Sisanya karangan gue.

## Tambahan shared · Level up

Bonus per umur (data di `levelUpBonus`), sekarang bisa bawa coretan Cencih sendiri. Kalau gak ada, pakai `levelUp.cencih` bawaan.

| Umur | Bonus | Teks bonus | Coretan Cencih |
|---|---|---|---|
| 24 | Kenyang 100 | Kenyang full. Ditraktir anak RMC. | Satu kantor, beda lantai. Cencih belum kenal kamu, tapi udah ikut seneng. |
| 25 | Mental 100 | Mental full. Jus mangga wortel dibayarin geng. | Cencih udah sekelas sama kamu. Masih belum berani nyapa. |

## P3-0 · JobStreet → BAF

Config `jobstreet2022`:

| Key | Teks |
|---|---|
| `dateLabel` | Desember 2022 |
| `hiredDateLabel` | Desember 2022 |
| `query` | Risk Management |
| `count` | {n} lowongan ditemukan |
| `badge` | Cocok buat kamu |
| `backToast` | Gak bisa balik ke BCA Finance, rapornya udah dibagi |
| `apply` | Lamar sekarang |
| `applying` | Mengirim lamaran… · HRD BAF lagi baca CV kamu… · Di lantai lain, ada yang belum tahu hidupnya bakal berubah… |
| `greeting` | Yth. Sheilla, |
| `hiredStamp` | HIRED |
| `hiredTitle` | Congratulations, You Are Hired! |
| `hiredSub` | Risk Management Junior Specialist, BAF |
| `p3.hired.cta` | Masuk kantor |
| `p3.hudHint` | Kartu baru, kantor baru. Stikernya mulai dari nol lagi. |

Satu-satunya lowongan:

| Bagian | Isi |
|---|---|
| Perusahaan | BAF |
| Posisi | Risk Management Junior Specialist |
| Lokasi | Jakarta |
| Tentang perusahaan | Perusahaan pembiayaan dengan divisi Risk Management & Compliance yang jam pulangnya masih misteri. |
| Tanggung jawab | Memantau profil risiko dan indikator risiko utama tiap bulan. · Menyusun laporan risiko untuk manajemen. · Mereview kepatuhan kebijakan dan SOP. · Memahami singkatan yang dibuat atasan. |
| Kualifikasi | Pengalaman di risk management perusahaan pembiayaan. · Teliti, tahan lembur. · Siap ikut kelas bahasa Inggris kantor. · Gak takut lantai 5. |

## Ch1 · Kamus Singkatan Bro Yuls

| Key | Teks |
|---|---|
| `ch1.name` | Kamus Singkatan Bro Yuls |
| `ch1.howto` | Tap arti singkatannya sebelum waktunya habis |
| `ch1.speaker` | Bro Yuls · Div Head |
| `ch1.laugh` | xixixi (tiap benar, tambah "xi": xixixi → xixixixi → xixixixixi …) |
| `ch1.wrong` | Bukan itu. Bro Yuls kecewa, tapi tetap ketawa. |
| `ch1.timeout` | Kelamaan. Bro Yuls udah bikin singkatan baru. |
| `ch1.lose` | Kamu dikirim training singkatan. Tiga hari. |
| `ch1.win` | Lulus. Bro Yuls bangga sampai bikin singkatan buat kamu. |
| `ch1.result.joke` | SHL: Sheilla Hebat, Lho. Xixixi. |
| `ch1.result.delta` | Saldo +10 (gaji pertama BAF) · Mental −5 (cringe) |
| `ch1.badge` | Lulus Kamus Bro Yuls, Xixixi |

Soal, urutan tetap. Menang = 8 soal selesai dengan salah kurang dari 3. Jawaban benar ditulis tebal.

| # | Singkatan | Pilihan |
|---|---|---|
| 1 | GWS | **Gaskeun Wae, Sist** · Get Well Soon · Gak Wajib Senyum |
| 2 | KPI | **Kita Pasti Imut** · Key Performance Indicator · Kerja Pake Ikhlas |
| 3 | ASAP | **Aku Sayang Anak-anak Pinter** · As Soon As Possible · Abis Sarapan Aja, Pak |
| 4 | RMC | **Rapat Mulu, Cuy** · Risk Management & Compliance · Rame Makan Cilok |
| 5 | FYI | **Fokus Yuk, Imut** · For Your Information · Foto Yang Itu |
| 6 | EOD | **Ekspektasi Oke Deh** · End of Day · Entar Ogah Dikejar |
| 7 | LOH | **Lembur Oh Hore** · **Lembur Oh Hore** · **Lembur Oh Hore** |
| 8 | BAF | **Bismillah Amanah Fatonah** [ASLI] · Bos Anti Fomo · Butuh Asupan Food |

| Key | Teks |
|---|---|
| `ch1.q7.cencih` | Semuanya bener. Kantor ini gak ngasih pilihan. |
| `ch1.q8.stamp` | ASLI, BUKAN KARANGAN |

Jawaban "resmi" (Get Well Soon, Key Performance Indicator, dst) sengaja salah. Leluconnya: di RMC yang bener itu versi Bro Yuls.

## Ch2 · Kelas Bahasa Inggris

| Key | Teks |
|---|---|
| `ch2.name` | Kelas Bahasa Inggris |
| `ch2.howto` | Tahan buat ngelirik. Lepas pas guru balik badan. |
| `ch2.meter` | Penasaran |
| `ch2.board.1` | Present Perfect Tense |
| `ch2.board.2` | Small Talk at the Office |
| `ch2.board.3` | How to Introduce Yourself |
| `ch2.teacher.warn` | Okay, class… |
| `ch2.caught` | Sheilla, what's the answer? |
| `ch2.caughtReply` | Eh… present… perfect? |
| `ch2.nametag` | Cencih |
| `ch2.lose` | Ketahuan ngelirik tiga kali. Disuruh maju ke depan, introduce yourself. |
| `ch2.win` | Kelas selesai. Kalian gak ngobrol. Sama sekali. |
| `ch2.win.twist` | Cencih minjem pulpen. Ke orang lain. |
| `ch2.win.cencih` | Cencih juga ngelirik kok. Dikit. |
| `ch2.result.joke` | Topik hari ini: How to Introduce Yourself. Gak dipraktekin. |
| `ch2.result.delta` | Mental +10 |
| `ch2.badge` | Satu Kelas, Nol Obrolan |

Papan tulis ganti tiap guru balik badan. `ch2.board.3` sengaja terakhir.

## Ch3 · Geng Jus

| Key | Teks |
|---|---|
| `ch3.name` | Geng Jus |
| `ch3.howto` | Inget pesanannya, terus tap buahnya |
| `ch3.vendor` | Abang Jus |
| `ch3.round` | Ronde {n} |
| `ch3.mix` | Mix = tap dua buah |
| `ch3.fruit` | Mangga · Wortel · Alpukat · Jambu · Sirsak · Melon |
| `ch3.wrong` | Abangnya bingung. Kamu juga. |
| `ch3.lose` | Abangnya nyerah. Es teh aja buat semua. |
| `ch3.win` | Semua kebagian. Bendahara pulang tekor. |
| `ch3.result.joke` | Patungannya dibayar minggu depan. Katanya. |
| `ch3.result.delta` | Kenyang +15 · Saldo −10 · Mental +15 |
| `ch3.badge` | Bendahara Geng Jus |

Pesanan per ronde (Sheilla [ASLI], sisanya karangan):

| Ronde | Pesanan |
|---|---|
| 1 | Bunga: "Alpukat, gak pake susu" · Sheilla: "Mangga mix wortel ya, Bang" |
| 2 | Sisi: "Jambu" · Anggita: "Sirsak" · Bunga: "Melon" · Sheilla: "Mangga mix wortel ya, Bang" |
| 3 | Anggita: "Alpukat" · Sisi: "Melon" · Bunga: "Jambu" · Sheilla gak sempet ngomong. Abang: "Mangga wortel kan, Neng? Udah jadi." |

| Key | Teks |
|---|---|
| `ch3.r3.cencih` | Langganan level: abangnya udah hafal. |

## Ch4 · Lembur

| Key | Teks |
|---|---|
| `ch4.name` | Lembur |
| `ch4.howto` | Geser berkasnya: kiri Risk, kanan Compliance |
| `ch4.tray.left` | Risk |
| `ch4.tray.right` | Compliance |
| `ch4.clock` | {hh}.00 |
| `ch4.juice` | Jus mangga wortel |
| `ch4.wrong` | Salah map |
| `ch4.scatter` | Berkasnya berceceran. Ulang dari jam {hh}.00. |
| `ch4.help.bunga` | Bunga: "Sini, aku bantuin" |
| `ch4.help.sisi` | Sisi: "Yang ini aku" |
| `ch4.help.anggita` | Anggita: "Abis ini pulang bareng ya" |
| `ch4.radio` | Radio · Bruno Mars · Locked Out of Heaven |
| `ch4.cry` | Gak apa-apa. Nangis dulu, abis itu pulang. |
| `ch4.cryHint` | tap kalau udah |
| `ch4.rescue` | Bunga, Sisi, Anggita beresin sisanya |
| `ch4.win` | 23.00. Pulang. Besok urusan besok. |
| `ch4.win.cencih` | Cencih belum ada di situ waktu itu. Maaf ya, Ceh. |
| `ch4.result.joke` | Bruno Mars gak salah apa-apa. Lemburnya yang salah. |
| `ch4.result.delta` | Mental +20 (pulang, tidur) · Kenyang −10 |
| `ch4.badge` | Survivor Lembur RMC |

Isi berkas (label kiri/kanan):

| Risk | Compliance |
|---|---|
| Laporan NPF Q3 | Review SOP Penagihan |
| Profil Risiko Bulanan | Temuan Audit Internal |
| Stress Test Portofolio | Regulasi OJK Terbaru |
| KRI Bulanan | Kebijakan APU PPT |
| Risk Appetite 2024 | Checklist Kepatuhan Cabang |

## Ch5 · Chat Modus Sertifikat

| Key | Teks |
|---|---|
| `ch5.name` | Chat Modus Sertifikat |
| `ch5.howto` | Susun chatnya. Jangan sampai ketahuan. |
| `ch5.contact` | Mas Gilang |
| `ch5.status` | online |
| `ch5.meter.left` | Kaku banget |
| `ch5.meter.mid` | Modus aman |
| `ch5.meter.right` | Ketahuan banget |
| `ch5.send` | Kirim |
| `ch5.encrypt` | Pesan dan panggilan terenkripsi end-to-end |
| `ch5.lose` | Chat dihapus. Ganti hari aja. |
| `ch5.win` | Terkirim. Senin ajaaa, katanya. |
| `ch5.result.joke` | Sertifikatnya sampai sekarang gak pernah ditanyain lagi |
| `ch5.result.delta` | Mental +15 |
| `ch5.badge` | Modus Sertifikat, Sukses |

Kepingan asli [ASLI], urutan benar. Digabung pakai spasi harus sama persis dengan pesan 19.38:

1. hi mas Gilang, aku Sheilla dari RMC
2. timnya Ka There.
3. Sorry menghubungi via WA dan diluar jam kerja yaa,
4. kuliat mas teamsnya lagi on leave,
5. izin aku dapet nomor mas dari grup English Class yang dulu 🙏

Kepingan jebakan dan reaksinya:

| Jebakan | Reaksi Sheilla |
|---|---|
| aku udah merhatiin mas dari kelas | HAPUS HAPUS HAPUS |
| mas jomblo kan? | Ya ampun ini jari siapa |
| btw aku suka jus mangga wortel | Gak nyambung, Ceh |

Setelah kirim:

| Key | Teks |
|---|---|
| `ch5.sentAt` | 19.38 |
| `ch5.wait.1` | Belum dibaca |
| `ch5.wait.2` | terakhir dilihat 19.52 |
| `ch5.wait.3` | online… |
| `ch5.wait.4` | terakhir dilihat 20.31 |
| `ch5.wait.cencih` | Maaf, 66 menit. Lagi sok cool. |
| `ch5.reply.gilang` | Hi mba Sheilla, it's okay mba. Ada yang bisa dibantu kah mba? [ASLI] · 20.44 |
| `ch5.reply.sheilla` | tadinya mo nanya sertif english class dimana tapi gajadi urgent mas senin ajaaa hahaha makasii [ASLI] · 20.45 |
| `ch5.end.cencih` | Gak urgent. Tapi nge-WA Jumat malem, nomornya diambil dari grup yang udah bubar. Oke, Ceh. Oke. |

## 9 Hari

| Key | Teks |
|---|---|
| `nine.title` | 9 Hari |
| `nine.call.name` | Mas Gilang |
| `nine.call.status` | Panggilan suara WhatsApp |
| `nine.call.clockStart` | 22.00 |
| `nine.call.clockEnd` | 05.00 |
| `nine.call.cencih` | Sertifikatnya gak dibahas sama sekali. |
| `nine.melek.time` | Selasa, 07.00 |
| `nine.melek.howto` | Tap terus biar melek |
| `nine.melek.peek` | Lantai 5. Meja seberang. |
| `nine.melek.end` | Cencih gak ada meja di lantai 5. Dia tetep duduk di situ. |
| `nine.calendar.hint` | tap buat lanjut hari |
| `nine.next` | Lanjut |

Potongan chat di kalender (karangan, "mba" pelan-pelan jadi "kamu"):

| Tanggal | Potongan |
|---|---|
| Rab, 29 Mei | Mas: "mba Sheilla udah makan siang?" |
| Kam, 30 Mei | Sheilla: "mas jus mangga wortel enak loh" |
| Jum, 31 Mei | Mas: "kamu pulang jam berapa?" |
| Sab, 1 Jun | Sheilla: "besok jadi kan?" |
| Min, 2 Jun | (gak ada chat, langsung Register) |

Tanggal 28 Mei gak dapat potongan karena udah diisi Melek.

## P3-R · Risk Register

| Key | Teks |
|---|---|
| `reg.title` | Risk Register |
| `reg.company` | BAF · Divisi RMC |
| `reg.assessor` | Penilai: Sheilla, Risk Management Junior Specialist |
| `reg.date` | Tanggal penilaian: {date} |
| `reg.row.name` | Nama risiko: Cencih |
| `reg.row.category` | Kategori: Risiko hati |
| `reg.row.likelihood` | Kemungkinan: Tinggi |
| `reg.row.impact` | Dampak: Seumur hidup |
| `reg.row.mitigation` | Mitigasi: Tidak tersedia |
| `reg.row.decision` | Keputusan |
| `reg.stamp` | DITERIMA |
| `reg.footnote` | Waktu penilaian: 9 hari sejak chat pertama. Penilai gak objektif. |
| `reg.badges` | Stiker di BAF |
| `reg.status` | Status |
| `reg.age` | Umur: masuk {ageIn}, sekarang {ageNow} |

## Hook ke Phase 4

| Key | Teks |
|---|---|
| `hook.notif.app` | Email |
| `hook.notif.time` | sekarang |
| `hook.notif.body` | Kreditplus: Offering letter kamu udah siap |
| `hook.cta` | Buka email |
| `hook.cencih` | Baru jadian, langsung pindah kantor. Gak sabar ya, Ceh. |

Placeholder Phase 4:

| Key | Teks |
|---|---|
| `p4placeholder.body` | Offering letter-nya lagi diketik HRD. Balik lagi nanti ya, Ceh. |

## Yang perlu dicek Gilang

1. **Singkatan karangan Bro Yuls** (soal 1–7). Ada yang kelewat cringe atau malah kurang? Ganti bebas.
2. **Potongan chat 9 hari.** Ini paling rawan, karena lo yang tahu chat aslinya. Kalau ada kalimat asli dari 29 Mei–1 Jun yang mau dipakai, kirim aja.
3. **Ch4 `win.cencih`:** "Cencih belum ada di situ waktu itu. Maaf ya, Ceh." Pas Nov 2023 lo udah satu kantor tapi belum kenal. Kalimatnya mau tetap gini, atau lo pengen bilang sesuatu sendiri di situ?
4. **Nama kontak** di WhatsApp Sheilla dulu: "Mas Gilang" atau yang lain?
