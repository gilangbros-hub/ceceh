# Phase 5 · Sekarang, Flashback, Ucapan · Beat Sheet

Checkpoint 1 dari 5, revisi 2. Semua fakta dari Gilang sudah masuk (tawaran Mitsui Jan 2026 sebagai Risk Management Specialist, ultah Gilang 22 Okt, Dik = Ajik/kembaran/Sheilly, tempat jalan-jalan BSD + keliling Jakarta, koreksi jabatan Phase 4 ke non-IT Op Risk). Sisa detail kecil yang bukan fakta ditandai **[KARANG]**. Copy di sini masih draf arah; copy final ada di copy deck (checkpoint 3).

Phase 5 menutup seluruh game dengan tiga babak dan tiga tone berbeda:

1. **Babak A · Hidup Sekarang**: kocak, manja-ngeledek, hangat, sehari-hari (palet standar game).
2. **Babak B · Flashback**: nostalgia, hangat, bangga (palet lebih hangat dan pudar seperti foto lama setelah efek rewind VHS).
3. **Babak C · Ucapan**: mellow, pelan, tulus, klimaks emosional seluruh game (tanpa joke dan tanpa roast).

## Fakta & timeline

Semua umur dihitung lewat `getAge()` dengan lahir `1999-01-05`.

### Babak A (maju dari akhir Phase 4)

| Kejadian | Tanggal in-game | Tampil di HUD | Umur | Status hubungan | Sumber |
|---|---|---|---|---|---|
| P5-0 · Bridge email Mitsui | 2025-12-15 | Des 2025 | 26 | Menikah | jembatan dari Rapor P4, hari [KARANG] |
| Interlude · Level up 27 | 2026-01-05 | Senin, 5 Jan 2026 | 27 | Menikah | fakta (ultah ke-1 jadi istri) |
| A1 · WA Recruiter Mitsui + Commute | 2026-01-19 | Jan 2026 | 27 | Menikah | bulan fakta (setelah 5 Jan, pakai `precision: 'day'` + `label: 'Jan 2026'` agar lolos `validateTimeline`), hari [KARANG] |
| A2 · Hari-hari Kita (HomeHub) | 2026-04-10 | Apr 2026 | 27 | Menikah | [KARANG] (rentang pasca masuk Mitsui) |
| A3 · Surprise Ultah Cencih | 2026-10-22 | Kamis, 22 Okt 2026 | 27 | Menikah | fakta (ultah Gilang) |

### Babak B (rewind ke 1999, jalan maju ke awal Phase 1)

| Kejadian | Tanggal in-game | Tampil di HUD | Umur | Sumber |
|---|---|---|---|---|
| Transisi · Rewind VHS | 2026 → 1999-01-05 | 27 → 0 | 27 → 0 | efek mundur |
| B1 · Lahir Kembar | 1999-01-05 | Selasa, 5 Jan 1999 | 0 | fakta |
| B2 · SD Taruna Bakti | 2005-07-18 | Jul 2005 | 6 | [KARANG] bulan masuk SD |
| B2 · SMP Taruna Bakti | 2011-07-18 | Jul 2011 | 12 | [KARANG] bulan masuk SMP |
| B2 · SMA Taruna Bakti | 2014-07-14 | Jul 2014 | 15 | [KARANG] awal SMA |
| B3 · Kuliah Matematika Unpar | 2018-09-10 | Sep 2018 | 19 | [KARANG] masa kuliah & paper |
| B4 · Era Covid "Di Rumah Aja" | 2020-07-15 | Jul 2020 – 2021 | 21 | rentang fakta (2020–2021) |
| B5 · Hal-Hal yang Ceceh Sayang | 2021-08-10 | Agu 2021 | 22 | [KARANG] sebelum JobStreet |
| B5 penutup · Lingkaran Tertutup | 2021-10-05 | Selasa, 5 Okt 2021 | 22 | fakta (awal Phase 1) |

### Babak C (lompat ke hari H)

| Kejadian | Tanggal in-game | Tampil di HUD | Umur | Sumber |
|---|---|---|---|---|
| C1 · Koleksi Badge (Phase 1–5) | 2027-01-05 | Selasa, 5 Jan 2027 | 28 | fakta |
| C2 · Surat Ucapan | – | HUD hilang total | – | fakta |
| C3 · Kue & Lilin 28 + Penutup | – | HUD hilang total | – | fakta |

## Batasan konten & teknis phase ini

- **Tidak ada angka gaji asli** di A1 (angka di-blur dengan efek visual).
- **Tidak ada poster film asli atau logo brand asli** (app makanan A2a, film A2b, Mitsui, hotel/resto, Disini Bakery, VW Polo digambar ulang sebagai SVG original dengan teks biasa).
- **Tidak ada audio/lirik lagu berhak cipta.** Musik penutup (C1–C3) berupa piano/akustik pelan yang disintesis sendiri via WebAudio.
- **Tidak ada foto teman** di B2 (SD–SMA) dan B3 (kuliah); semua pakai avatar ilustrasi SVG (gaya konsisten dengan Phase 3), kecuali Gilang memberi foto sendiri nanti.
- **Tidak ada izin mikrofon** di C3; tiup lilin pakai hold tombol agar tidak memicu popup izin Safari.
- **Tidak ada unsur ritual/ibadah agama.** Doa di surat C2 bernada tulus personal sesuai arahan Gilang.
- **Teks surat C2** disimpan di file terpisah (`letter.md`) supaya bisa diedit tanpa menyentuh kode komponen.
- **Nama kelas CSS** harus dicek agar tidak tabrakan dengan `phase1.css`–`phase4.css` (CSS bersifat global). Layar terkecil tetap iPhone SE (320×568).

## Sistem baru di phase ini

- **Rewind HUD:** saat transisi A → B, HUD Kartu Karyawan menjalankan animasi VHS/glitch singkat (≤ 600 ms agar tidak bikin pusing), umur turun cepat `27 → 0`, strip kantor memudar menjadi era pra-karier, lalu palet halaman bergeser ke warna hangat/vintage.
- **Mode tanpa LevelUp interlude di Babak B:** selama flashback, umur HUD dihitung via `getAge()` untuk tiap sub-jenjang (0 → 6 → 12 → 15 → 19 → 21 → 22), tanpa memutus alur dengan layar LevelUp tiap tahun.
- **Hub urutan bebas (`HomeHub`):** dipakai dua kali dengan skin berbeda: HP rumah tangga modern di A2 (5 app) dan kamar/rumah lockdown hangat di B4 (4 aktivitas). Progres per item tersimpan di localStorage agar aman saat refresh.
- **Hint & difficulty:** semua mini-game yang punya kondisi kalah mengikuti aturan `ChapterShell` (0–1 gagal normal, 2–3 gampang + hint muncul di gagal ke-2, 4+ paling gampang, skip muncul mulai gagal ke-3). Kalah atau salah selalu dibungkus joke ringan lalu coba lagi.

## Ritme & anggaran waktu

Legenda: 🔊 ramai (mini-game penuh) · 🌙 pelan (cutscene/eksplorasi) · ⚖️ campur (game ringan / timing).
Risiko: 🟢 aman · 🟡 perlu batas · 🔴 rawan.

| # | Beat | Babak / Tone | Ritme | Durasi target |
|---|---|---|---|---|
| P5-0 | Bridge email Mitsui | A · kocak | 🌙 | 15 dtk |
| LU | Level up 27 | A · hangat/kocak | 🌙 | 15 dtk |
| A1 | WA Recruiter + Commute 3 langkah | A · kocak | ⚖️ | 50 dtk |
| A2 | HomeHub: Hari-hari Kita (5 app) | A · kocak-hangat | 🔊 | 2 mnt 20 dtk |
| A3 | Surprise Ultah Cencih + PBTP/Aviary | A · kocak-manis | ⚖️ | 55 dtk |
| T | Glitch & Rewind HUD 27 → 0 | A→B · transisi | 🌙 | 10 dtk |
| B1 | Lahir Kembar (ShellGame) | B · nostalgia | ⚖️ | 35 dtk |
| B2 | SD–SMA Taruna Bakti (Yearbook) | B · nostalgia | 🌙 | 40 dtk |
| B3 | Kuliah Unpar + Paper Award (Lattice) | B · bangga | ⚖️ | 50 dtk |
| B4 | HomeHub: Era Covid (4 aktivitas) | B · hangat-absurd | ⚖️ | 1 mnt 25 dtk |
| B5 | Hal-Hal yang Ceceh Sayang + JobStreet | B · haru tipis | 🌙 | 45 dtk |
| C1 | Koleksi Badge Phase 1–5 → Lencana 28 | C · mellow | 🌙 | 25 dtk |
| C2 | Surat Ucapan (`LetterReader`) | C · mellow puncak | 🌙 | 1 mnt 30 dtk |
| C3 | Kue 28 + Hold Tiup Lilin + Confetti | C · haru bahagia | 🌙 | 25 dtk |
| | **Total main lurus** | | | **±10 mnt 40 dtk** |

Dengan 2–3 kali gagal di mini-game, total waktu tetap di bawah plafon **±12 menit**.

---

## Beat per Babak

### BABAK A · HIDUP SEKARANG (Tone: kocak, manja-ngeledek, hangat)

#### P5-0 · Pembuka / Bridge dari Rapor Phase 4 🌙 🟢

- **Trigger:** tap "Buka email" di Rapor Phase 4.
- **Tanggal & umur:** Des 2025 · 26 th (masih di BNI Finance, jabatan `Op Risk Specialist`).
- **Copy arah:** "Undangan interview dari Mitsui Leasing masuk. Prosesnya jalan pelan di akhir tahun, sambil tetap commute BNI."
- **Mekanik:** kartu email pembuka, 1 tap "Lanjut".
- **Animasi:** kartu email slide-up dari bawah.
- **Musik:** hening/SFX ding email masuk.
- **Target reaksi:** nyambung mulus dari akhir Phase 4.
- **Durasi:** 15 dtk.

#### Interlude · Level up 27 🌙 🟢

- **Trigger:** selesai P5-0 (tanggal melewati 5 Jan 2026).
- **Tanggal & umur:** Senin, 5 Jan 2026 · 27 th.
- **Copy arah:** ulang tahun pertama sebagai istri. Callback ke LevelUp 26 ("Tahun lalu kado-nya udah resmi. Ini ulang tahun pertama kita beneran.").
- **Mekanik:** `LevelUp` (shared), tap kue untuk tiup lilin.
- **Animasi:** angka umur naik 26 → 27, kue masuk dari bawah, confetti kecil saat tap.
- **Musik:** SFX `success`, `ding`, `pop`.
- **Target reaksi:** senyum hangat di tengah transisi tahun baru.
- **Durasi:** 15 dtk.
- **Hadiah ledger:** `Mental` set ke `100`.

#### A1 · WA dari Recruiter Mitsui Leasing + Commute Payoff ⚖️ 🟡

- **Trigger:** tap "Lanjut" dari Level up 27.
- **Tanggal & umur:** Jan 2026 (setelah 5 Jan) · 27 th.
- **Copy arah:** chat dari "Recruiter Mitsui Leasing Capital Indonesia" menawarkan posisi **Risk Management Specialist**, gaji naik besar (tanpa angka asli), kantor persis depan stasiun MRT. Di akhir commute: "Udah? Gitu doang?"
- **Mekanik:**
  1. **Bagian 1 · WA Recruiter (adaptasi UI ChatWA Phase 3):** bubble tawaran masuk. Angka gaji di-blur total dengan efek lebay. Dua tombol: `"Tolak"` (kabur tiap disentuh kayak troll Phase 1, maks 3x lalu mengecil/hilang) dan `"Ambil!"` (berkilau). Tap `"Ambil!"` → strip Kartu Karyawan HUD ganti ke **Mitsui Leasing Capital Indonesia**, jabatan **Risk Management Specialist**.
  2. **Bagian 2 · Payoff Commute (1 stage):** adaptasi `CommuteRunner` Phase 4 dalam 1 stage super singkat: keluar pintu MRT, jalan 3 langkah (tap kanan 3x / tahan sebentar), langsung sampai lobi kantor Mitsui. Tanpa lubang, tanpa hujan, tanpa cari driver ojol.
- **Animasi:** simbol uang/koin SVG berjatuhan dan grafik naik menembus atap bubble; tombol `"Tolak"` kabur cepat (≤ 250 ms); di commute, karakter melangkah santai langsung masuk lobi.
- **Musik:** SFX ding WA, pop koin saat ambil tawaran, langkah ringan + ding sampai kantor.
- **Target reaksi:** ngakak karena kontras ekstrem sama neraka commute BNI Finance di Phase 4.
- **Durasi:** 50 dtk.
- **Badge:** `"Pensiun dari Commute Neraka"`.
- **Hadiah ledger:** `Saldo +20`, `Mental +20`.

#### A2 · Hari-Hari Kita (`HomeHub` · Skin Rumah Tangga Modern) 🔊 🟡

- **Trigger:** selesai A1.
- **Tanggal & umur:** Apr 2026 [KARANG] · 27 th · Mitsui Leasing.
- **Copy arah:** "Hidup sekarang. Gak lagi lari-larian kejar ojol, urusannya pindah ke rumah."
- **Mekanik Hub:** layar HP (`HomeHub`) dengan 5 ikon app original. Pemain bebas pilih urutan mana dulu. App yang sudah selesai mendapat centang hijau. Semua 5 selesai → tombol `"Lanjut"` aktif.
  - **a. Pesen GoFood (App plesetan: `"GoMakan"`, ~30 dtk):** pilih & susun pesanan sesuai menu favorit (**Ayam Geprek Selero**, **Ayam Richeese satu ekor**, **Ayam Jeniper**) ke keranjang, buang item jebakan absurd (*Es Teh Daun Bawang*, *Salad Tanpa Sambal*, *Nasi Goreng Tanpa Nasi*). Kalah jika 3 item jebakan masuk ("Salah pesen. Perut protes, Cencih ikut ngambek."). Hint gagal ke-2: `"Fokus ke ayam favorit Ceceh aja."`
  - **b. Movie Night (~25 dtk):** pilih 1 dari 3 film di rak (judul karangan plesetan, bukan poster/judul film asli: *"Misteri Remote Sofa"*, *"Tukang Tidur di Malam Minggu"*, *"Bucin Sebelum Jam 10"*), tap cepat siapin snack, lalu bar **"Ngantuk"** pelan-pelan naik sambil nonton. Gak bisa kalah; selesai saat salah satu ketiduran.
  - **c. Opera Sabun Malem-Malem (~30 dtk):** latar malam hujan terus, baju kotor numpuk. Mini-game timing 3 ronde: tap masukin baju ke mesin, tunggu bar siklus masuk zona hijau ("Siap Angkat!"), tap sebelum waktu habis / keduluan penghuni lain. Kalah jika telat angkat 2x ("Mesinnya keburu diambil tetangga. Cucian nginep lagi."). Hint gagal ke-2: `"Tap pas jarumnya masuk area hijau, jangan nunggu bunyi."`
  - **d. Jalan Tikus Pagi (`MazeRoute`, ~35 dtk):** peta grid top-down (tap panah/petak sebelah) dari rumah ke tujuan pagi. **HINDARI** blokade merah **"Perempatan Bangke"** dan zona **"Sekolah Pembangunan Jaya"**. Di tengah jalan wajib ambil 1 sarapan dengan **budget maks Rp10.000**; masuk titik macet atau pilih sarapan > Rp10.000 = roast & kalah ("Kejebak di Perempatan Bangke" / "Kelewat budget Rp10.000! Menteri Keuangan rumah tangga gak setuju."). Hint gagal ke-2: `"Cari gang kecil yang jauh dari sekolah, terus pilih sarapan maks sepuluh ribu."`
  - **e. Jalan-Jalan (~20 dtk):** montase 5 kartu rute kenangan berdua yang dibuka dengan tap: **Ke BSD** + **Keliling Jakarta** (**Utara**, **Timur**, **Barat**, **Selatan**). Setiap kartu menampilkan landmark/nuansa simpel original [KARANG] dan catatan singkat perjalanan berdua.
- **Animasi:** ikon app membal saat di-tap; di GoMakan saldo turun & kenyang naik tiap item; di Movie Night lampu meredup & kelopak mata turun; di Opera Sabun garis hujan tipis di jendela malam; di Jalan Tikus marker kendaraan meluncur per petak; di Jalan-Jalan marker rute pindah antar penjuru mata angin.
- **Musik:** ketukan ringan playful khas game casual; rintik hujan lembut di Opera Sabun (WebAudio noise halus).
- **Target reaksi:** ketawa karena relate banget sama rutinitas berdua (menu ayam, ketiduran pas nonton, drama cucian hujan, Perempatan Bangke, keliling BSD dan 4 penjuru Jakarta).
- **Durasi:** 2 mnt 20 dtk total (5 app).
- **Badge:** `"Co-CEO Rumah Tangga"`.
- **Hadiah ledger:** `Kenyang +15`, `Saldo −10`, `Mental +15`.

#### A3 · Surprise Ultah Cencih ⚖️ 🟡

- **Trigger:** tap `"Lanjut"` dari HomeHub A2.
- **Tanggal & umur:** Kamis, 22 Okt 2026 (fakta ultah Gilang) · 27 th.
- **Copy arah:** "Giliran Cencih yang dibikin bingung. Jangan sampai ketahuan."
- **Mekanik:**
  1. **Bagian 1 · Jangan Sampai Ketahuan (~30 dtk):** peran dibalik dari Kelas Bahasa Inggris Phase 3. Tahan tombol `"Siapin"` untuk mengisi meter persiapan kado/kue sampai 100%. Saat muncul aba-aba pintu/langkah (`"Cencih mau lewat!"`), lepas tombol supaya Sheilla pura-pura santai. Kalah jika ketahuan 3x ("Cencih: 'Loh, itu kotak apaan?' Surprise bocor!"). Hint gagal ke-2: `"Lepas begitu pintu mulai goyang, jangan tunggu Cencih masuk."`
  2. **Bagian 2 · 2 Stop Kenangan (~25 dtk):** kartu ala `MapCollection`: Stop 1 **Lunch di PBTP**, Stop 2 **Nginep di Hotel Aviary**. Tap masing-masing pin untuk membuka kartu kenangan hangat-lucu.
- **Animasi:** meter persiapan naik halus saat ditahan, animasi pintu bergetar sebagai aba-aba, pin jalan dan kartu flip di PBTP & Hotel Aviary.
- **Musik:** ketukan pelan mengendap di Bagian 1 (berhenti saat aba-aba muncul), nada hangat santai di Bagian 2.
- **Target reaksi:** senyum manis, ngerasa diapresiasi karena usaha surprise-nya diingat.
- **Durasi:** 55 dtk.
- **Badge:** `"Istri Paling Niat"`.
- **Hadiah ledger:** `Saldo −15`, `Mental +20`.

---

### TRANSISI · REWIND KE MASA KECIL 🌙 🟢

- **Trigger:** tap `"Lanjut"` dari hasil A3.
- **Tanggal & umur:** `2026` → mundur ke `Selasa, 5 Jan 1999` (HUD `27 → 0`).
- **Copy arah:** `"Tapi tunggu... kita mundur dulu, jauh banget."`
- **Mekanik:** sekuens transisi otomatis singkat (tap untuk percepat setelah teks muncul).
- **Animasi:** layar berhenti sebentar, efek glitch VHS singkat (≤ 600 ms agar tidak pusing), angka umur HUD berputar mundur cepat `27 → 0`, strip kantor memudar menjadi `"Bandung"`, lalu palet halaman bergeser ke warna hangat pudar seperti album foto lama.
- **Musik:** musik Babak A berhenti mendadak saat glitch (efek tape-stop WebAudio), hening 0,5 dtk, masuk melodi nostalgia lembut bertempo lebih lambat.
- **Target reaksi:** penasaran dan langsung hanyut ke suasana masa kecil.
- **Durasi:** 10 dtk.

---

### BABAK B · FLASHBACK (Tone: nostalgia, hangat, bangga)

#### B1 · Lahir Kembar (`ShellGame`) ⚖️ 🟡

- **Trigger:** selesai transisi Rewind VHS.
- **Tanggal & umur:** Selasa, 5 Jan 1999 · 0 th · Bandung.
- **Copy arah:** `"Dua bayi di Bandung. Yang mana kembaranmu?"` · Menang: `"Selamat, kamu kenal kembaran sendiri."` · Kalah: `"Ketuker sama Ajik. Bu Ance dulu juga butuh 3 detik buat bedain."`
- **Mekanik:** `ShellGame` — 2 keranjang/selimut bayi identik (Sheilla & **Sheilly / Ici / Ajik**) berdampingan. Tiap ronde (3 ronde), tanda kecil muncul sebentar di bayi target, lalu disembunyikan dan keduanya bertukar posisi makin cepat tiap ronde. Salah pilih 2x → kalah lucu + coba lagi. Hint gagal ke-2: `"Ikutin satu keranjang aja dari awal, gak usah liat dua-duanya."`
- **Animasi:** swap keranjang melengkung halus (GSAP/CSS transform), pita kecil berkedip di awal ronde.
- **Musik:** nada kotak musik / lullaby pelan yang tetap ringan.
- **Target reaksi:** ketawa gemes, hangat dari detik pertama flashback.
- **Durasi:** 35 dtk.
- **Badge:** `"Kembar Identik"`.

#### B2 · SD sampai SMA Taruna Bakti (`Yearbook`) 🌙 🟢

- **Trigger:** selesai B1.
- **Tanggal & umur:** Jul 2005 (6 th) → Jul 2011 (12 th) → Jul 2014 (15 th).
- **Copy arah:** catatan singkat tiap jenjang SD–SMP–SMA Taruna Bakti + 1 baris positif per teman geng SMA (**Dewi, Ades, Raras**) [KARANG].
- **Mekanik:** `Yearbook` interaktif, **tanpa kalah**. Pemain tap untuk membuka halaman per jenjang (SD → SMP → SMA). Tiap pergantian jenjang, umur di HUD otomatis naik sesuai tahun masuknya (`6 → 12 → 15`). Di halaman SMA, tap kartu profil Dewi, Ades, dan Raras (avatar SVG original, bukan foto).
- **Animasi:** transisi lipat/geser halaman buku tahunan, kartu menempel dengan sudut sedikit miring dan selotip kertas.
- **Musik:** instrumen akustik lembut bertempo santai.
- **Target reaksi:** nostalgia hangat ("ih masih inget Dewi, Ades, Raras").
- **Durasi:** 40 dtk.
- **Badge:** `"Alumni Taruna Bakti"`.

#### B3 · Kuliah Matematika Unpar (`LatticeBuilder`) ⚖️ 🟢

- **Trigger:** selesai B2.
- **Tanggal & umur:** Sep 2018 [KARANG] · 19 th (masa kuliah Unpar).
- **Copy arah:** kartu teman kuliah (**Gika, Cory, Monik, Edwin**) dengan 1 baris hangat; lalu pengantar tugas akhir dan sertifikat **"Paper Award"** dengan judul asli lengkap (momen bangga, **tanpa roast**).
- **Mekanik:**
  1. **Teman Kuliah:** tap lihat kartu profil **Gika, Cory, Monik, Edwin** (avatar SVG original).
  2. **Mini-game Paper Award (`LatticeBuilder`):** susun pohon binomial (lattice) 3 langkah dari kiri ke kanan (1 → 2 → 3 → 4 node). Pemain cukup tap node berkedip / tombol cabang `↑` `↓` untuk menghubungkan pohon harga. Gak perlu ngerti matematika, dan gak ada kalah yang mengulang dari nol (salah cabang cuma goyang pelan).
  3. **Sertifikat Paper Award:** tampil utuh dengan judul asli persis: `"Valuing Employee Stock Options (ESOs) for Stock Price which Considers the Existence of Dividend Payments and Non-Constant Interest Rates Using Lattice Method"`.
- **Animasi:** garis node pohon menyambung satu per satu dengan kilau halus; sertifikat muncul slide-up dengan bingkai rapi.
- **Musik:** nada hangat naik pelan, kilau lembut (`ding` bersih) saat sertifikat muncul.
- **Target reaksi:** bangga dan tersenyum haru ("judul paperku ditulis lengkap beneran").
- **Durasi:** 50 dtk.
- **Badge:** `"Matematikawan Beneran"`.

#### B4 · Era Covid "Di Rumah Aja" (`HomeHub` · Skin Kamar/Rumah) ⚖️ 🟡

- **Trigger:** selesai B3.
- **Tanggal & umur:** Jul 2020 – 2021 · 21–22 th.
- **Copy arah:** `"Semua orang disuruh di rumah aja. Untung di rumah rame."`
- **Mekanik Hub:** memakai ulang `HomeHub` dengan skin meja/kamar rumah lockdown (warna hangat, bukan HP modern). 4 aktivitas bebas urutan, selesai semua = lanjut:
  - **a. Makan Samyang sama Dik (~25 dtk):** Dik = **Ajik / Sheilly** (kembaran Sheilla). Tap mangkok Samyang untuk makan bareng Dik, bar **"Kepedesan"** naik cepat; tap gelas air/susu sebelum meledak. Kalah jika kepedesan mentok ("Mulut keluar api. Minum dulu, ulang."). Hint gagal ke-2: `"Minum tiap bar pedesnya udah lewat setengah."`
  - **b. Jogging sama Ajik (~20 dtk):** side-scroller santai berdua pakai masker, tap untuk lompat menghindari genangan air dan kucing lewat. Kalah ringan jika kesandung 3x → ulang singkat.
  - **c. Belajar malem-malem sama Jik (~25 dtk):** meja belajar hangat bareng kembaran, jam dinding jalan cepat 21.00 → 05.00 subuh. Kelopak mata mulai nutup; tap untuk tetap melek sampai subuh (gak ada kalah keras, kalau merem cuma bangun lagi di jam terakhir). Callback untuk surat Babak C.
  - **d. Sepedaan sama Bu Ance (~20 dtk):** side-scroller gowes berdua, tap pindah jalur/lompat ngumpulin item hangat di jalan (botol minum, jajanan pagi, angin segar). Tanpa kondisi kalah.
- **Animasi:** uap pedas di mangkok Samyang, jalan berdua bersebelahan di Jogging & Sepedaan, cahaya lampu meja + putaran jarum jam cepat di Belajar Malem.
- **Musik:** lo-fi akustik lembut (WebAudio chord hangat + ketukan pelan).
- **Target reaksi:** senyum nostalgia masa lockdown yang absurd tapi hangat bareng keluarga.
- **Durasi:** 1 mnt 25 dtk total (4 aktivitas).
- **Badge:** `"Survivor Lockdown"`.

#### B5 · Hal-Hal yang Ceceh Sayang + Penutup Lingkaran 🌙 🟢

- **Trigger:** tap `"Lanjut"` dari HomeHub B4.
- **Tanggal & umur:** Agu 2021 → Selasa, 5 Okt 2021 · 22 th → lompat ke Selasa, 5 Jan 2027 · 28 th.
- **Copy arah:** `"Sebelum mulai cari kerja waktu itu, ada beberapa hal yang paling disayang."` · Di VW Polo: `"Makasih udah nganter kemana-mana, Polo."` · Penutup: `"...dan sisanya kamu udah tau."`
- **Mekanik:**
  1. **Galeri Kenangan (`MemoryGallery`, ~30 dtk):** 3 kartu dibuka satu per satu dengan tap: **Rainbow cake dari Disini Bakery, Bandung**, **Bolu ketan hitam**, dan **VW Polo putih kesayangan (yang udah dijual)**.
  2. **Lingkaran Tertutup (~15 dtk):** tanggal HUD bergerak ke **Selasa, 5 Okt 2021** (umur 22 th) + kilasan layar JobStreet Phase 1 → teks `"...dan sisanya kamu udah tau."` → fade to black → hening **2 detik** → HUD muncul sebentar menunjukkan **Selasa, 5 Jan 2027 · Umur 28**, lalu memudar hilang masuk Babak C.
- **Animasi:** rainbow cake muncul layer warna demi warna dari bawah ke atas; bolu ketan hitam mengeluarkan uap hangat; VW Polo SVG berjalan pelan melintas lalu mengecil ke kejauhan.
- **Musik:** musik flashback melambat pelan dan berhenti total saat fade to black (hening 2 detik).
- **Target reaksi:** haru tipis dan sadar bahwa cerita dari Phase 1 sampai Phase 5 menutup satu lingkaran penuh.
- **Durasi:** 45 dtk.

---

### BABAK C · UCAPAN (Tone: mellow, pelan, tulus, tanpa roast)

#### C1 · Koleksi Badge 🌙 🟢

- **Trigger:** selesai hening 2 detik di akhir B5.
- **Tanggal & umur:** Selasa, 5 Jan 2027 · 28 th (HUD tampil sebentar lalu digantikan panggung badge).
- **Copy arah:** `"Semua jalan yang udah kamu lewatin, dari awal sampai hari ini."`
- **Mekanik:** layar pamer koleksi seluruh badge Phase 1–5 (milestone Phase 1 `"Lolos Verifikasi Ceceh"` + semua stiker dari `career.ledger` Phase 2, 3, 4, dan 5). Setelah semua muncul, tap `"Lanjut"` (atau otomatis menyatu setelah selesai tampil).
- **Animasi:** badge muncul satu per satu dengan fade-scale pelan membentuk lingkaran cahaya, lalu menyatu melebur ke tengah menjadi satu lencana emas besar **`28`**.
- **Musik:** masuk instrumen **piano/akustik pelan** yang disintesis sendiri via WebAudio (tempo lambat, hangat, orisinal).
- **Target reaksi:** bangga dan mulai terasa emosional melihat perjalanan panjang selama 5 phase.
- **Durasi:** 25 dtk.

#### C2 · Surat Ucapan (`LetterReader`) 🌙 🟢

- **Trigger:** lencana `28` memudar masuk ke kertas surat.
- **Tanggal & umur:** tanpa HUD (semua elemen game hilang).
- **Copy arah:** suara Gilang ("aku/kamu"), Indo santai dengan sentuhan ringan Sunda, mellow dan tulus, **nol joke dan nol roast** (maks 1 senyum kecil). Memuat callback konkret (lahir kembar di Bandung, begadang belajar sama Ajik, paper award, commute hujan-panas MRT-ojol, kursi roda di Sapta Taruna, 1 month notice & chat sertifikat, senyum di kantor BAF), pengakuan hari-hari berat, doa ulang tahun ke-2 sebagai istri, pengakuan bangga, dan janji menemani. Teks dibaca dari file terpisah (`letter.md`), dengan 2 versi disiapkan di Checkpoint 3.
- **Mekanik:** **tap untuk lanjut** baris per baris (kalimat pendek, **bukan auto-scroll**), supaya Sheilla bisa berhenti kapanpun. Sebelum kalimat `"Aku bangga jadi suami kamu."` ada jeda hening lebih panjang (~1,2 dtk sebelum tap berikutnya aktif). Opsional di akhir surat: slot 1 foto asli berdua + tombol putar voice note Gilang (hanya bunyi setelah tap).
- **Animasi:** latar kertas surat lembut, cahaya hangat di sudut, partikel debu cahaya bergerak sangat pelan (menghormati `reducedMotion`), tiap baris teks fade-in halus.
- **Musik:** piano/akustik pelan WebAudio berlanjut (otomatis mengecil/pause saat tombol voice note diputar jika ada).
- **Target reaksi:** nangis bahagia, ngerasa dipahami dan dicintai utuh.
- **Durasi:** ~1 mnt 30 dtk (mengikuti kecepatan baca Sheilla).

#### C3 · Penutup (`CandleEnding`) 🌙 🟢

- **Trigger:** tap selesai membaca surat di akhir C2.
- **Tanggal & umur:** tanpa HUD (layar penutup utuh).
- **Copy arah:** tombol hold `"Tahan buat tiup lilin"` → teks akhir: **`"Selamat ulang tahun, Ceceh. Sampai ketemu di level 29."`** → tombol `"Main Lagi dari Awal"`.
- **Mekanik:** kue ulang tahun hangat dengan lilin angka **`28`** menyala. Tiup lilin pakai **hold tombol** (tanpa izin mikrofon). Saat ditahan penuh (~2 dtk), lilin padam pelan. Tombol `"Main Lagi dari Awal"` mereset semua progress `ceceh:v1` dan mengembalikan game ke awal Phase 1.
- **Animasi:** api lilin bergoyang mengecil saat tombol ditahan → padam dengan kepulan asap tipis → layar gelap 0,8 dtk → **confetti terbesar di seluruh game** meledak berlapis-lapis dengan warna palet.
- **Musik:** piano berhenti pelan saat lilin padam, hening singkat, lalu chord penutup hangat bersama confetti.
- **Target reaksi:** lega, senyum di tengah air mata, menutup kado dengan manis.
- **Durasi:** 25 dtk.

---

## Prioritas build

Kalau waktu mepet, ini urutan prioritas pengerjaan di Checkpoint 4:

| Prioritas | Beat | Bentuk | Komponen |
|---|---|---|---|
| 1 (Wajib) | C1, C2, C3, Transisi Rewind | klimaks & penutup | `LetterReader`, `CandleEnding`, layar Koleksi Badge |
| 2 (Wajib) | B1, B2, B3, B5 penutup | inti flashback | `ShellGame`, `Yearbook`, `LatticeBuilder` + Paper Award |
| 3 (Inti A) | P5-0, LevelUp 27, A1, A3 | alur utama sekarang | adaptasi `ChatWA`, 1-stage `CommuteRunner`, adaptasi `MapCollection` |
| 4 (Bisa diringkas) | A2 (5 app), B4 (4 aktivitas), B5 galeri | hub mini-game | `HomeHub`, `MazeRoute`, `MemoryGallery` |

Jika terpaksa memotong di Prioritas 4:
- **A2** bisa diringkas menjadi 2–3 app inti (GoFood + Jalan Tikus + Opera Sabun) dan sisanya jadi kartu cutscene singkat.
- **B4** bisa diringkas menjadi 4 kartu tap/cutscene hangat tanpa side-scroller penuh.
- **B5 galeri** tetap ringan (3 kartu tap dengan animasi sederhana).
