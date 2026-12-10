# Phase 1 · Beat Sheet

Checkpoint 1 dari 5. Copy di sini masih draf kerja; copy final ada di checkpoint 3 (copy deck).

## Fakta yang dikunci

| Fakta | Nilai | Catatan |
|---|---|---|
| Nama | Sheilla, panggilan Ceceh (dari "Teteh") | |
| Lahir | Bandung, Selasa 5 Januari 1999 | |
| Umur di hari H | 28 (5 Januari 2027, juga hari Selasa) | 2027 − 1999 = 28 |
| Jojo | 3 Januari | sumber troll utama |
| Tanggal JobStreet | Selasa, 5 Oktober 2021 | |
| Posisi | Risk Management Officer | |
| Lowongan | LeftGROUP, Ngadira, ACeceh, TOUGH, BCA Finance | 4 plesetan + 1 asli |
| Nama lengkap | Raden Gemalla Rachma Dewi Wiratmadja | versi KTP, dipakai di troll B3 |
| Offering BCA Finance | akhir Oktober 2021 | tanggal persis gak dipakai |
| Mulai kerja BCA Finance | November 2021 | |

## Aturan main buat semua troll

Troll yang lucu itu yang cepat selesai. Batasnya:

1. **Satu tap untuk keluar.** Tiap troll yang disengaja harus selesai dalam maksimal 1 tap atau 10 detik, mana yang duluan.
2. **Troll gak boleh diulang.** Tiap troll scripted cuma jalan sekali per perangkat, flag-nya disimpan di localStorage. Kalau Ceceh refresh, dia gak kena troll yang sama dua kali.
3. **Error palsu gak boleh mirip error asli.** Error palsu (troll) mengunci form dan cuma punya satu tombol. Error asli (dia beneran salah isi) form-nya tetap bisa diedit dan ada hint. Kalau dua-duanya kelihatan sama, dia bakal ngira dia yang salah lalu ganti jawaban yang udah benar.
4. **Goyangan pendek.** Shake ≤ 400 ms, flash merah ≤ 200 ms, glitch ≤ 600 ms. Lebih lama dari itu udah bukan lucu, tapi bikin pusing di layar HP.
5. **Hint setelah 2x salah** di field yang sama (detail di state machine).

## Beat

Legenda risiko: 🟢 aman · 🟡 perlu batas · 🔴 rawan nyebelin, batasnya wajib.

### B0 · Link masuk WhatsApp 🟢

- **Trigger:** Gilang kirim link.
- **Copy:** preview netral, misal judul "Ada titipan buat Ceceh", deskripsi "Buka pas lagi santai ya." Tanpa kata ulang tahun, kerja, atau JobStreet.
- **Animasi:** – (OG image statis: amplop/paket, warna brand game).
- **Target reaksi:** penasaran, sedikit curiga.
- **Durasi:** –

### B1 · Welcome 🟢

- **Trigger:** halaman dibuka (atau lanjut dari progress tersimpan).
- **Copy:** "Halo Sheilla!, Congratulations, you are now 28 years old!" + tombol 3D "Hehe thanks!"
- **Animasi:** "Halo Sheilla!" masuk per huruf; angka 28 naik dari 0 kayak odometer (±1,2 dtk); tombol 3D muncul terakhir dengan bounce kecil, lalu napas pelan (scale 1 → 1,03) biar kelihatan bisa ditekan.
- **Target reaksi:** senyum, "aww" tipis. Sengaja dibikin terlalu manis biar B2 lebih nendang.
- **Durasi:** 4–8 dtk.
- **Teknis:** tap tombol ini sekalian membuka kunci audio (unlock). Bunyi pertama: "ding" manis.

### B2 · Interupsi "Eits" 🟢

- **Trigger:** tap "Hehe thanks!"
- **Copy:** "Eits, bentar dulu, ini Sheilla beneran gak?"
- **Animasi:** setelah "ding", jeda 500 ms, lalu efek piringan hitam nge-rem (record scratch). Layar meredup, popup naik dari bawah (bottom sheet), sedikit miring lalu lurus.
- **Target reaksi:** "lah?", ketawa kecil. Ini sinyal pertama bahwa game ini ngeledek.
- **Durasi:** 2–3 dtk.

### B3 · Pilih identitas 🟡

- **Trigger:** popup B2 tampil.
- **Copy:** dua tombol: "Enyaa!! Ini ceceh!!!" dan "Iya, ini raden gemalla".
- **Path benar:** tap "Enyaa!!" → centang hijau + "Oke Ceceh, verifikasi dikit ya" (800 ms) → B4.
- **Path salah (troll):**
  1. Tap "raden gemalla" → layar error merah: flash 150 ms, shake 400 ms, teks glitch "Ini bukan ceceh". Bisa ditutup dengan tap di mana saja setelah 1 dtk, atau otomatis kembali setelah 2,5 dtk.
  2. Balik ke pilihan. Sekarang tombol "raden gemalla" kabur tiap kali disentuh: geser ke posisi acak dalam 250 ms. Di HP gak ada hover, jadi pemicunya sentuhan, bukan jari mendekat.
  3. Setelah 3x kabur, tombolnya mengecil, jatuh keluar layar, dan "Enyaa!!" membesar 1,1x sambil berdenyut.
- **Angle lelucon:** "Raden Gemalla Rachma Dewi Wiratmadja" itu nama lengkapnya, versi KTP dan undangan resmi. Ceceh asli gak bakal ngenalin diri pakai gelar menak lengkap. Jadi errornya nadanya: "Ini mah KTP-nya, bukan Ceceh-nya."
- **Target reaksi:** ketawa, ngeyel nyoba ngejar tombolnya. Ceceh tipe yang bakal sengaja nyoba path salah, jadi path ini harus ada isinya.
- **Durasi:** benar 3 dtk; troll maksimal ±10 dtk.
- **Batas:** maksimal 1 layar error + 3x kabur, lalu tombol salah hilang permanen. Gak ada loop.

### B4 · Form tempat & tanggal lahir 🟡

- **Trigger:** lolos B3.
- **Copy:** judul semacam "Verifikasi data diri dulu ya, Ceceh"; field: Kota lahir, Tanggal, Bulan, Tahun; tombol "Kirim".
- **Kartu Tanda Ceceh:** kartu mirip e-KTP di atas form (nama lengkap, panggilan CECEH, berlaku hingga SEUMUR HIDUP) yang ngisi sendiri tiap Ceceh milih. Jadi elemen utama layar ini.
- **Animasi:** field muncul satu per satu (stagger 80 ms). Picker kota dan tanggal berupa bottom sheet custom, isinya grid yang bisa di-tap, bukan roda bawaan iOS.
- **Path salah** (detail di state machine, copy di copy deck):
  - Kota salah → ledekan per kota.
  - **Pilih 5 Januari (benar) → "ITU JOJO!!"** langsung saat tanggal dikonfirmasi di picker. Gilang yang ketuker, bukan Ceceh. Gak mengunci: setelah 1,5 dtk layar balik, tanggal 5 Januari tetap terisi, dan di Kartu Tanda Ceceh tanggalnya dicoret pulpen ungu dengan coretan "Jojo?". Cuma sekali.
  - Pilih 3 Januari → "Nah itu mah BENERAN ultah Jojo" (salah asli, dihitung).
  - Tahun salah → ledekan umur ("tuaan amat", "ngaku-ngaku muda").
  - Setelah 2x salah di field yang sama → hint muncul.
- **Target reaksi:** "apaan sih" sambil senyum; pas dia milih tanggal lahirnya sendiri terus dibilang Jojo, ngakak.
- **Durasi:** 20–60 dtk.
- **Catatan:** error asli di beat ini form-nya tetap bisa diedit dan field yang salah ditandai. Beda jelas dengan B5.

### B5 · "SALAH!" palsu padahal benar 🔴

- **Trigger:** submit Bandung + 5 Januari 1999.
- **Copy:** "SALAH!" + tombol "Coba Lagi" → popup "Eh iya deng, bener.. yang 3 Januari kan Jojo bukan Ceceh" + "Lanjutkan".
- **Animasi:** jeda loading palsu 600 ms ("Mengecek data…"), lalu flash merah + shake + "SALAH!" dicap besar. Isian Ceceh tetap kelihatan di belakang (dikunci, sedikit blur) supaya dia lihat sendiri jawabannya benar: "loh, bener kok."
- **Target reaksi:** protes 2 detik, lalu ngakak di punchline Jojo. Bagian self-roast Gilang ada di sini.
- **Durasi:** ±5 dtk.
- **Batas (wajib):**
  - "Coba Lagi" aktif setelah 800 ms. Tap → langsung popup punchline. Form gak di-reset, gak ada loop.
  - Field dikunci selama layar SALAH, supaya dia gak ganti jawaban yang benar.
  - Cuma sekali seumur perangkat. Kalau refresh setelah ini, langsung lanjut ke B6.
  - **Busur Jojo:** B4 (picker bilang 5 Januari itu Jojo) → B5 (SALAH!) → punchline ("Eh iya deng… yang 3 Januari kan Jojo"). Satu lelucon dengan setup, eskalasi, dan pengakuan. Risikonya: dua troll beruntun nyerang jawaban yang benar, jadi troll di B4 wajib pendek dan gak mengunci.
  - Kalau dia sempat percaya dan milih 3 Januari, punchline dapat tambahan: "…dan kamu sempet ikut ketuker juga."

### B6 · "Hmm.. Oke... Oke..Oke...." → napak tilas 🟢

- **Trigger:** tap "Lanjutkan".
- **Copy:** "Hmm.. Oke... Oke..Oke...." lalu "kita napak tilas dulu ya" + tombol "Next".
- **Animasi:** efek mesin ketik dengan jeda di tiap titik (ritme orang mikir). Setelah tap Next: tanggal di layar mundur dari 5 Jan 2027 ke 5 Okt 2021 (kalender berputar balik, ±1,5 dtk), lalu masuk ke JobStreet.
- **Target reaksi:** "eh mau ke mana nih?" Ini peralihan dari mode troll ke mode cerita.
- **Durasi:** 6–9 dtk. Kalau dibuka ulang, bisa di-skip dengan tap.

### B7 · Daftar lowongan JobStreet 🟡

- **Trigger:** animasi mundur tanggal selesai.
- **Copy:** header tanggal "Selasa, 5 Oktober 2021"; kolom pencarian sudah terisi "Risk Management Officer"; "5 lowongan ditemukan".
- **Animasi:** kartu masuk berurutan (stagger). Urutan: LeftGROUP, Ngadira, ACeceh, **BCA Finance**, TOUGH. BCA di posisi ke-4 supaya dia lewatin lelucon dulu, tapi tetap kelihatan setelah satu scroll.
- **Target reaksi:** mengenali momen 2021 ("ini kan pas aku nyari kerja"), lalu ketawa baca nama-nama plesetannya.
- **Durasi:** 15–30 dtk.
- **Anti-stuck:** kalau 45 dtk gak ada aksi, atau setelah 2x ditolak perusahaan plesetan, kartu BCA dapat badge "Cocok buat kamu" dan berdenyut halus.

### B8 · Detail lowongan (opsional, ×5) 🟢

- **Trigger:** tap kartu.
- **Copy:** JD realistis + 1–2 baris absurd per perusahaan:
  - LeftGROUP: kantor yang ditinggal Gilang.
  - Ngadira: ngadi-ngadi.
  - ACeceh: kok namanya Ceceh, curiga.
  - TOUGH: syaratnya terlalu keras.
  - BCA Finance: JD paling serius dan meyakinkan, dengan 1 baris absurd yang paling halus.
- **Animasi:** detail geser masuk dari kanan; back (tombol dan gesture) balik ke posisi scroll yang sama.
- **Target reaksi:** ketawa kecil per baris absurd, nyari-nyari baris aneh di JD BCA.
- **Durasi:** 10–30 dtk per detail, gak wajib.

### B8b · Apply ke perusahaan plesetan → ditolak (usulan) 🟢

- **Trigger:** tap "Lamar" di 4 perusahaan plesetan.
- **Copy:** surat penolakan yang ngenye dan ngehe, 1 per perusahaan, gaya HRD sok formal tapi nyelekit (misal TOUGH: "Maaf, kamu terlalu soft buat kami").
- **Animasi:** layar hasil versi "ditolak" (stempel abu-abu, bukan merah, supaya gak kerasa dimarahin).
- **Target reaksi:** ketawa, terus balik nyari yang benar.
- **Durasi:** 3–5 dtk.
- **Status:** disetujui Gilang.
- **Kenapa:** komponen "hasil" dapat dua status (ditolak/diterima), dan nanti dipakai lagi di Phase 3. Kalau tombol "Lamar" di 4 perusahaan cuma mati, rasanya kayak bug.

### B9 · Apply BCA Finance → Hired 🟢

- **Trigger:** tap "Lamar" di BCA Finance.
- **Copy:** loading "Mengirim lamaran…" → "HRD lagi baca CV kamu…" → "Congratulations, You Are Hired!"
- **Animasi:** progress bar 2–2,5 dtk dengan teks berganti, tanggal di header loncat dari 5 Oktober ke "akhir Oktober 2021" (waktu offering asli); lalu stempel "HIRED" dicap, confetti dua sisi, bunyi tepuk tangan.
- **Target reaksi:** klimaks, senang dan bangga. Ini satu-satunya momen di Phase 1 yang tulus tanpa troll.
- **Durasi:** 5–7 dtk.
- **Reduced motion:** confetti diganti fade-in stempel + 1 kali kilau.

### B10 · Hook ke Phase 2 🟡

- **Trigger:** 2 dtk setelah confetti mereda.
- **Copy:** kartu "Surat Penawaran Kerja": Posisi Risk Management Officer, BCA Finance, tertanggal Oktober 2021, mulai bergabung November 2021. Di bawahnya: "Hari pertama kamu dimulai…" + tombol "Masuk kantor →".
- **Animasi:** kartu surat naik dari bawah; tombol baru muncul setelah surat terbaca (±2 dtk).
- **Target reaksi:** "terus terus?" Harus terasa seperti hari pertama kerja, bukan tamat.
- **Durasi:** 4–6 dtk.
- **Risiko:** kalau Phase 2 belum siap saat playtest, "Masuk kantor →" harus mengarah ke placeholder yang tetap terasa bagian cerita, bukan halaman kosong. Contoh: "Kartu akses kamu lagi dicetak HRD. Balik lagi nanti ya." Progress tetap tersimpan.

## Ringkasan durasi

| Path | Perkiraan |
|---|---|
| Lurus tanpa eksplorasi | ±2,5 menit |
| Tipikal (buka 2–3 detail, nyoba troll) | 4–6 menit |
| Eksplor semua (5 detail, 4 penolakan, semua path salah) | ±8 menit |

## Keputusan Gilang (checkpoint 1)

1. Raden Gemalla Rachma Dewi Wiratmadja = nama lengkap Ceceh. Troll B3 jadi "KTP vs Ceceh".
2. Offering akhir Oktober 2021, masuk November 2021.
3. "Congratulation" dibenerin jadi "Congratulations".
4. B8b jalan: penolakan yang ngenye dan ngehe.

## Keputusan Gilang (checkpoint 2)

1. "ITU JOJO!!" muncul saat dia milih **5 Januari** (tanggal yang benar), bukan 3 Januari.
2. "Main lagi dari awal" gak ada di Phase 1, dipindah ke phase terakhir.
