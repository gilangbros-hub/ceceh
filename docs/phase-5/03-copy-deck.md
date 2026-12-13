# Phase 5 · Copy Deck

Checkpoint 3 dari 5. Teks final yang masuk ke kode. Key shared (HUD, pola chapter, kalah, pause, level up) udah ada di `src/components/career/copy.ts` dan gak diulang. Key Phase 5 nanti tinggal di `src/phases/phase5/copy.ts`. **Surat C2 gak ada di sini**, tempatnya di `src/phases/phase5/letter.md` biar bisa diedit tanpa nyentuh kode.

**[ASLI]** = fakta dari Gilang. **[KARANG]** = karangan gue, coret aja kalau salah. Tanpa em dash. Maksimal satu coretan Cencih per layar.

Tone per babak:

| Babak | Suara | Boleh roast? |
|---|---|---|
| A · Hidup Sekarang | narator Cencih, manja-ngeledek, sedikit Sunda | boleh, ringan |
| B · Flashback | narator Cencih, hangat, kayak buka album foto bareng | gak di B3 dan B5, sisanya jail tipis |
| C · Ucapan | suara Gilang langsung, pelan | **gak sama sekali** |

## Shared baru

### Level up 27

Masuk ke `levelUpBonus` di `src/components/career/copy.ts`.

| Umur | Bonus | Teks bonus | Coretan Cencih |
|---|---|---|---|
| 27 | Mental 100 | Mental full. Ulang tahun pertama jadi istri. | Kadonya tahun lalu udah resmi. Garansinya seumur hidup. |

### Strip HUD Babak A

| Key | Teks |
|---|---|
| `hud.bni` | BNI Finance · Op Risk Specialist [ASLI] |
| `hud.mitsui` | Mitsui Leasing · Risk Management Specialist [ASLI] |

### Strip HUD Babak B (bar dan chip status disembunyikan)

| Key | Kantor | Sub |
|---|---|---|
| `hud.b1` | Bandung | Baru lahir |
| `hud.b2.sd` | Taruna Bakti | SD |
| `hud.b2.smp` | Taruna Bakti | SMP |
| `hud.b2.sma` | Taruna Bakti | SMA |
| `hud.b3` | Unpar | Matematika |
| `hud.b4` | Di Rumah Aja | 2020–2021 |
| `hud.b5` | Bandung | Sebelum kerja |
| `hud.b5.circle` | JobStreet | Hari pertama nyari kerja |

### Hub (`HomeHub`, dipakai A2 dan B4)

| Key | Teks |
|---|---|
| `hub.progress` | {n} dari {total} beres |
| `hub.done` | Beres |
| `hub.replay` | Main lagi |
| `hub.back` | Balik |
| `hub.next` | Lanjut |
| `hub.nextLocked` | Beresin semua dulu ya |

## P5-0 · Email Mitsui

| Key | Teks |
|---|---|
| `p50.from` | HR Mitsui Leasing Capital Indonesia |
| `p50.subject` | Undangan Interview |
| `p50.body` | Yth. Sheilla, kami ingin mengundang Anda untuk sesi interview. Kantor kami berlokasi tepat di depan stasiun MRT. |
| `p50.cencih` | Baca "depan stasiun MRT" aja udah sembuh setengah. |
| `p50.cta` | Lanjut |

## A1 · WA Recruiter + Commute

### WA

| Key | Teks |
|---|---|
| `a1.name` | Tawaran dari Seberang Stasiun |
| `a1.contact` | Recruiter Mitsui Leasing Capital Indonesia |
| `a1.contactSub` | online |
| `a1.howto` | Baca chatnya. Pilih jawabanmu. |
| `a1.howto.sub` | Pilihannya ada dua. Secara teknis. |
| `a1.chat` | Selamat siang, Bu Sheilla. · Kami ingin menawarkan posisi Risk Management Specialist. · Kompensasinya kami sesuaikan. Naiknya lumayan. · Kantor kami persis di depan stasiun MRT. Keluar pintu, nyebrang, sampai. |
| `a1.salaryLabel` | Gaji baru |
| `a1.salaryBlur` | Rp ██.███.███ |
| `a1.chartLabel` | Grafik gaji |
| `a1.chartRoof` | Tembus atap |
| `a1.accept` | Ambil! |
| `a1.reject` | Tolak |
| `a1.rejectFlee` | Tombolnya kabur. · Kabur lagi. · Udah, dia gak mau ditekan. |
| `a1.accepted` | Deal. HUD-mu ganti kantor. |
| `a1.cencih` | Gak ada yang nolak kantor depan MRT, Ceh. Moal aya. |

Angka gaji gak pernah ditulis. `a1.salaryBlur` cuma blok kotak, dikasih efek blur.

### Commute (1 stage)

| Key | Teks |
|---|---|
| `a1.commute.howto` | Tap kanan buat jalan. |
| `a1.commute.step1` | Keluar pintu MRT. |
| `a1.commute.step2` | Nyebrang. |
| `a1.commute.step3` | Masuk lobi. |
| `a1.commute.done` | Udah? Gitu doang? |
| `a1.commute.cencih` | Gak ada lubang. Gak ada ujan. Gak ada driver yang nyasar. Aneh ya. |

### Hasil

| Key | Teks |
|---|---|
| `a1.result.joke` | Ojol langganan kehilangan pelanggan setia. Turut berduka. |
| `a1.result.delta` | Saldo +20 · Mental +20 |
| `a1.badge` | Pensiun dari Commute Neraka |

## A2 · Hari-Hari Kita (HomeHub, skin HP)

| Key | Teks |
|---|---|
| `a2.name` | Hari-Hari Kita |
| `a2.intro` | Hidup sekarang. Gak lagi lari ngejar ojol, dramanya pindah ke rumah. |
| `a2.howto` | Tap app mana aja. Beresin semua, baru lanjut. |
| `a2.howto.sub` | Urutannya bebas. Kayak hari Sabtu. |
| `a2.wallpaper` | Sabtu, 10.12 |

Nama app di home screen:

| id | Label app |
|---|---|
| `gofood` | GoMakan |
| `movie` | Nonton |
| `laundry` | Cucian |
| `maze` | Jalan Tikus |
| `travel` | Jalan-Jalan |

### a. GoMakan

| Key | Teks |
|---|---|
| `gofood.howto` | Masukin ayam favoritmu ke keranjang. Buang yang aneh-aneh. |
| `gofood.menu` | Ayam Geprek Selero [ASLI] · Ayam Richeese satu ekor [ASLI] · Ayam Jeniper [ASLI] |
| `gofood.junk` | Es Teh Daun Bawang · Salad Tanpa Sambal · Nasi Goreng Tanpa Nasi [KARANG] |
| `gofood.cart` | Keranjang |
| `gofood.trash` | Buang |
| `gofood.wrong` | Itu bukan ayam, Ceh. |
| `gofood.lose` | Salah pesen tiga kali. Perut protes, Cencih ikut ngambek. |
| `gofood.win` | Pesanan meluncur. Driver bilang "ayam semua, Kak?" Iya. |
| `gofood.delta` | Saldo turun · Kenyang naik |
| `gofood.hint` | Fokus ke ayam aja. Yang bukan ayam, buang. |

### b. Nonton

| Key | Teks |
|---|---|
| `movie.howto` | Pilih film. Siapin snack. Tahan melek selama mungkin. |
| `movie.shelf` | Misteri Remote Sofa · Tukang Tidur di Malam Minggu · Bucin Sebelum Jam 10 [KARANG] |
| `movie.snack` | Tap snacknya ke meja |
| `movie.sleepy` | Ngantuk |
| `movie.end` | Filmnya belum abis. Dua-duanya udah tidur. |
| `movie.cencih` | Besok nonton ulang dari menit ke-15. Kayak biasa. |

### c. Opera Sabun

| Key | Teks |
|---|---|
| `laundry.howto` | Masukin baju. Angkat pas jarumnya di area ijo, sebelum mesin keburu dipake orang. |
| `laundry.setting` | Jam 10 malem. Ujan lagi. Jemuran gak kering-kering. [KARANG] |
| `laundry.round` | Ronde {n} dari 3 |
| `laundry.ready` | Siap angkat! |
| `laundry.late` | Telat. Tetangga udah nungguin di belakang. |
| `laundry.lose` | Mesinnya keburu diambil tetangga. Cucian nginep lagi. |
| `laundry.win` | Semua kering. Besok bisa pake baju yang ada di lemari, bukan di kursi. |
| `laundry.hint` | Tap pas jarumnya masuk area ijo. Jangan nunggu bunyi. |

### d. Jalan Tikus

| Key | Teks |
|---|---|
| `maze.howto` | Tap petak sebelah buat jalan. Sampai kantor, mampir beli sarapan, jangan kena macet. |
| `maze.avoid1` | Perempatan Bangke [ASLI] |
| `maze.avoid2` | Sekolah Pembangunan Jaya [ASLI] |
| `maze.avoid2.sub` | Jam masuk sekolah |
| `maze.budget` | Budget sarapan Rp10.000 [ASLI] |
| `maze.breakfast` | Nasi uduk Rp8.000 · Lontong sayur Rp10.000 · Roti bakar Rp12.000 · Bubur ayam komplit Rp15.000 [KARANG] |
| `maze.noBreakfast` | Belum sarapan. Perutnya nanti bunyi pas rapat. |
| `maze.lose.jam` | Kejebak di Perempatan Bangke. Motor gak gerak, umur nambah. |
| `maze.lose.school` | Masuk zona Pembangunan Jaya jam tujuh. Salah sendiri. |
| `maze.lose.budget` | Kelewat Rp10.000. Menteri Keuangan rumah tangga gak setuju. |
| `maze.win` | Sampai. Perut kenyang, dompet utuh, gak ketemu satu pun mobil jemputan. |
| `maze.hint` | Cari gang kecil yang jauh dari sekolah. Sarapan maksimal sepuluh ribu. |

### e. Jalan-Jalan

| Key | Teks |
|---|---|
| `travel.howto` | Tap kartunya satu-satu. |
| `travel.bsd` | BSD [ASLI] · Jauh dikit, tapi jalannya lebar. Bisa ngobrol tanpa teriak. [KARANG] |
| `travel.north` | Jakarta Utara [ASLI] · Angin laut, panas, tapi berdua jadi gak kerasa. [KARANG] |
| `travel.east` | Jakarta Timur [ASLI] · Nyasar dikit. Gak papa, ngobrolnya jadi lebih lama. [KARANG] |
| `travel.west` | Jakarta Barat [ASLI] · Jajan lagi. Padahal tadi udah jajan. [KARANG] |
| `travel.south` | Jakarta Selatan [ASLI] · Pulangnya pegel. Besok mau lagi. [KARANG] |
| `travel.end` | Satu Jakarta udah dikelilingin. Tinggal satu Indonesia. |

### Hasil A2

| Key | Teks |
|---|---|
| `a2.result.joke` | Rumah tangga resmi berjalan. Rapat direksi tiap malem di sofa. |
| `a2.result.delta` | Kenyang +15 · Saldo −10 · Mental +15 |
| `a2.badge` | Co-CEO Rumah Tangga |

## A3 · Surprise Ultah Cencih

### Bagian 1 · Jangan sampai ketahuan

| Key | Teks |
|---|---|
| `a3.name` | Operasi 22 Oktober |
| `a3.date` | Cencih ulang tahun. Sekarang giliran kamu yang ngerencanain. [ASLI] |
| `a3.howto` | Tahan "Siapin" buat nyiapin kejutan. Pintu goyang, langsung lepas. |
| `a3.howto.sub` | Dulu kamu yang dikerjain. Sekarang gantian. |
| `a3.hold` | Siapin |
| `a3.meter` | Persiapan {n}% |
| `a3.warn` | Cencih mau lewat! |
| `a3.safe` | Aman. Dia cuma ambil minum. |
| `a3.caught` | Cencih: "Loh, itu kotak apaan?" |
| `a3.lose` | Ketahuan tiga kali. Surprise-nya bocor. Cencih pura-pura kaget, tapi jelek aktingnya. |
| `a3.win` | Siap semua. Cencih gak curiga sama sekali. Polos pisan. |
| `a3.hint` | Lepas pas pintu mulai goyang. Jangan nunggu Cencih masuk. |

### Bagian 2 · Dua stop

| Key | Teks |
|---|---|
| `a3.map.title` | Rencananya dua stop |
| `a3.map.howto` | Tap pinnya. |
| `a3.pbtp.name` | Lunch di PBTP [ASLI] |
| `a3.pbtp.body` | Cencih kira cuma makan siang biasa. Ternyata udah dipesenin semua. [KARANG] |
| `a3.aviary.name` | Nginep di Hotel Aviary [ASLI] |
| `a3.aviary.body` | Kopernya udah disiapin dari kemarin. Cencih baru sadar pas di lobi. [KARANG] |
| `a3.map.cencih` | Makasih ya, Ceh. Ini ulang tahun paling niat yang pernah aku punya. |

### Hasil A3

| Key | Teks |
|---|---|
| `a3.result.joke` | Rekor baru: surprise yang beneran surprise. |
| `a3.result.delta` | Saldo −15 · Mental +20 |
| `a3.badge` | Istri Paling Niat |

## Rewind

| Key | Teks |
|---|---|
| `rewind.line1` | Tapi tunggu... |
| `rewind.line2` | kita mundur dulu. Jauh banget. |
| `rewind.skip` | tap buat lanjut |

## B1 · Lahir Kembar

| Key | Teks |
|---|---|
| `b1.name` | Bandung, 5 Januari 1999 [ASLI] |
| `b1.intro` | Dua bayi lahir di Bandung. Mirip banget. [ASLI] |
| `b1.howto` | Pita kecil nandain kamu. Ikutin keranjangnya, terus tap. |
| `b1.howto.sub` | Satu Sheilla, satu Sheilly. Jangan ketuker. |
| `b1.round` | Ronde {n} dari 3 |
| `b1.pick` | Yang mana kamu? |
| `b1.wrong` | Itu Ajik. Ajiknya senyum doang. |
| `b1.lose` | Ketuker sama Ajik. Tenang, orang lain juga sering. |
| `b1.win` | Selamat, kamu kenal kembaran sendiri. |
| `b1.hint` | Ikutin satu keranjang dari awal. Gak usah liat dua-duanya. |
| `b1.result.joke` | Sheilla dan Sheilly, Ici dan Ajik. Satu paket dari lahir. [ASLI] |
| `b1.badge` | Kembar Identik |

## B2 · Taruna Bakti (Yearbook)

| Key | Teks |
|---|---|
| `b2.name` | Buku Tahunan Taruna Bakti [ASLI] |
| `b2.howto` | Tap buat buka halaman berikutnya. |
| `b2.sd.title` | SD Taruna Bakti |
| `b2.sd.body` | Tas lebih gede dari badannya. Rambutnya udah panjang dari dulu. [KARANG] |
| `b2.smp.title` | SMP Taruna Bakti |
| `b2.smp.body` | Mulai rajin. Mulai punya pulpen warna-warni buat nyatet. [KARANG] |
| `b2.sma.title` | SMA Taruna Bakti |
| `b2.sma.body` | Geng yang sampai sekarang masih ada. [KARANG] |
| `b2.dewi` | Dewi [ASLI] · Yang paling sabar dengerin cerita. [KARANG] |
| `b2.ades` | Ades [ASLI] · Yang selalu bawa bekal lebih, buat dibagi. [KARANG] |
| `b2.raras` | Raras [ASLI] · Yang paling semangat ngajak foto bareng. [KARANG] |
| `b2.friendsHint` | Tap kartunya satu-satu. |
| `b2.cencih` | Aku belum ada di halaman mana pun. Tapi aku seneng liatnya. |
| `b2.badge` | Alumni Taruna Bakti |

## B3 · Matematika Unpar (tulus)

### Teman

| Key | Teks |
|---|---|
| `b3.name` | Matematika Unpar [ASLI] |
| `b3.intro` | Kuliah Matematika. Iya, Matematika. Yang angkanya pake huruf. |
| `b3.gika` | Gika [ASLI] · Partner ngerjain soal sampai lupa makan. [KARANG] |
| `b3.cory` | Cory [ASLI] · Yang catatannya paling rapi sekelas. [KARANG] |
| `b3.monik` | Monik [ASLI] · Yang paling bisa bikin ketawa pas lagi pusing. [KARANG] |
| `b3.edwin` | Edwin [ASLI] · Yang selalu bilang "gampang kok" dan ternyata emang gampang buat dia. [KARANG] |

### Lattice

| Key | Teks |
|---|---|
| `b3.lattice.title` | Bikin pohon harganya |
| `b3.lattice.howto` | Tap titik yang kedip. Pilih naik atau turun. |
| `b3.lattice.up` | Naik |
| `b3.lattice.down` | Turun |
| `b3.lattice.step` | Langkah {n} dari 3 |
| `b3.lattice.nudge` | Coba cabang yang satunya. |
| `b3.lattice.done` | Pohonnya lengkap. |

### Paper Award

| Key | Teks |
|---|---|
| `b3.award.label` | Paper Award |
| `b3.award.to` | Diberikan kepada Sheilla |
| `b3.award.title` | Valuing Employee Stock Options (ESOs) for Stock Price which Considers the Existence of Dividend Payments and Non-Constant Interest Rates Using Lattice Method [ASLI] |
| `b3.award.cencih` | Judulnya aku tulis lengkap. Karena kamu pantes. |
| `b3.badge` | Matematikawan Beneran |

`b3.award.title` disalin persis dari Gilang dan dikunci unit test. Jangan diedit, jangan dipotong, gak boleh ada elipsis di layar SE (teksnya boleh turun ukuran).

## B4 · Di Rumah Aja (HomeHub, skin kamar)

| Key | Teks |
|---|---|
| `b4.name` | Di Rumah Aja |
| `b4.intro` | Semua orang disuruh di rumah aja. Untung di rumah rame. |
| `b4.howto` | Tap mana aja. Beresin semua, baru lanjut. |

Label aktivitas di kamar:

| id | Label |
|---|---|
| `samyang` | Samyang |
| `jogging` | Jogging |
| `study` | Belajar |
| `bike` | Sepedaan |

### a. Samyang sama Dik

| Key | Teks |
|---|---|
| `samyang.howto` | Tap mangkok buat makan. Tap gelas sebelum pedesnya meledak. |
| `samyang.sub` | Makan bareng Dik. Dik kuat, kamu belum tentu. |
| `samyang.bar` | Kepedesan |
| `samyang.lose` | Mulut keluar api. Minum dulu, ulang. |
| `samyang.win` | Mangkok bersih. Bibir merah, gak pake lipstik. |
| `samyang.hint` | Minum tiap bar pedesnya lewat setengah. |

### b. Jogging sama Ajik

| Key | Teks |
|---|---|
| `jogging.howto` | Tap buat lompat. Hindarin genangan sama kucing. |
| `jogging.sub` | Masker on. Jalanan sepi, cuma kalian berdua sama kucing. |
| `jogging.trip` | Kesandung. Ajik nungguin. |
| `jogging.lose` | Kesandung tiga kali. Ajik bilang "udah, jalan aja." |
| `jogging.win` | Satu putaran komplek. Rekor pribadi era pandemi. |

### c. Belajar malem sama Jik

| Key | Teks |
|---|---|
| `study.howto` | Matanya mulai nutup? Tap biar melek. |
| `study.sub` | Lampu meja, dua buku, satu kembaran. |
| `study.clock` | {jam} |
| `study.doze` | Ketiduran dikit. Jik nyenggol. |
| `study.win` | Udah subuh. Belajarnya beres, berdua. |

Belajar gak bisa kalah. Ini callback buat surat, jadi gak ada roast di sini.

### d. Sepedaan sama Bu Ance

| Key | Teks |
|---|---|
| `bike.howto` | Tap buat pindah jalur. Ambil yang ada di jalan. |
| `bike.sub` | Pagi-pagi, sama Bu Ance. [ASLI] |
| `bike.items` | Botol minum · Gorengan anget · Bunga di pinggir jalan [KARANG] |
| `bike.win` | Pulang keringetan. Kata Bu Ance, "isukan deui nya." |

### Hasil B4

| Key | Teks |
|---|---|
| `b4.result.joke` | Dua tahun di rumah. Gak ada yang bosen, cuma Samyangnya yang abis. |
| `b4.badge` | Survivor Lockdown |

## B5 · Hal-Hal yang Ceceh Sayang (tulus)

| Key | Teks |
|---|---|
| `b5.name` | Hal-Hal yang Ceceh Sayang |
| `b5.intro` | Sebelum mulai cari kerja, ini yang paling kamu sayang. |
| `b5.howto` | Tap buat buka. |
| `b5.cake.name` | Rainbow cake, Disini Bakery [ASLI] |
| `b5.cake.body` | Lapis demi lapis. Tiap ke Bandung, pasti mampir. [KARANG] |
| `b5.bolu.name` | Bolu ketan hitam [ASLI] |
| `b5.bolu.body` | Masih anget, langsung abis setengah. [KARANG] |
| `b5.polo.name` | VW Polo putih [ASLI] |
| `b5.polo.body` | Makasih udah nganter kemana-mana, Polo. [ASLI] |

Polo jalan pelan, mengecil, hilang. Gak ada teks lain di layar itu.

### Lingkaran tertutup

| Key | Teks |
|---|---|
| `b5.circle.jobstreet` | Cari lowongan… |
| `b5.circle.line` | ...dan sisanya kamu udah tau. |
| `b5.badge` | Yang Paling Disayang |

Badge B5 ganti dari "Sebelum 2021" (state machine) ke "Yang Paling Disayang". State machine diupdate pas build.

## C1 · Koleksi Badge

| Key | Teks |
|---|---|
| `c1.line` | Semua yang udah kamu lewatin, dari awal sampai hari ini. |
| `c1.count` | {n} stiker |
| `c1.medal` | 28 |
| `c1.cta` | Lanjut |
| `c1.phase1Badge` | Lolos Verifikasi Ceceh |

`c1.phase1Badge` ditambahin di depan karena Phase 1 gak nulis ke ledger. Gak ada coretan Cencih di layar ini.

## C2 · Surat

Isinya di `src/phases/phase5/letter.md`. Yang di sini cuma teks di sekitar surat.

| Key | Teks |
|---|---|
| `c2.tap` | tap pelan-pelan |
| `c2.photoAlt` | Ceceh dan Cencih |
| `c2.voice` | Dengerin suara aku |
| `c2.voiceStop` | Berhenti |
| `c2.end` | Lanjut |

`c2.tap` cuma muncul di baris pertama, lalu hilang.

## C3 · Penutup

| Key | Teks |
|---|---|
| `c3.hold` | Tahan buat tiup lilin |
| `c3.blowing` | Pelan-pelan... |
| `c3.final1` | Selamat ulang tahun, Ceceh. |
| `c3.final2` | Sampai ketemu di level 29. |
| `c3.restart` | Main Lagi dari Awal |
| `c3.restartConfirm` | Semua progres dihapus, mulai lagi dari Phase 1. Yakin? |
| `c3.restartYes` | Mulai lagi |
| `c3.restartNo` | Nanti dulu |

`c3.restartConfirm` ditambahin biar gak kepencet pas lagi nangis.
