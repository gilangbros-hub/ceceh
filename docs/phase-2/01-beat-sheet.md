# Phase 2 · Era BCA Finance · Beat Sheet

Checkpoint 1 dari 5. Copy di sini masih draf arah; copy final ada di copy deck (checkpoint 3). Yang ditandai **[GILANG]** butuh fakta dari lo sebelum copy deck.

## Fakta & timeline

Semua umur dihitung lewat satu fungsi, `getAge(tanggal)`, dengan tanggal lahir 5 Januari 1999. Gak ada angka umur yang ditulis manual, termasuk angka 28 di Phase 1 (nanti di-refactor saat build).

| Kejadian | Tanggal in-game | Umur (getAge) | Status |
|---|---|---|---|
| Lamar ke BCA Finance (Phase 1) | Selasa, 5 Oktober 2021 | 22 | pasti |
| Offering | akhir Oktober 2021 | 22 | pasti |
| Ch1 · Hari pertama | November 2021 | 22 | bulan pasti, tanggal **[GILANG]** |
| Ch2 · Ketemu mantan | Desember 2021 (usulan) | 22 | **[GILANG]** |
| Ch3 · Mie ayam | Desember 2021 (usulan) | 22 | **[GILANG]** |
| Interlude · Level up 23 | Rabu, 5 Januari 2022 | 23 | pasti |
| Ch4 · Nyari kost | Februari 2022 (usulan) | 23 | **[GILANG]** |
| Interlude · Level up 24 | Kamis, 5 Januari 2023 | 24 | cuma kalau pindah ke BAF setelah tanggal ini |
| Ch5 · Badminton | **[GILANG]** | 23 atau 24 | ikut tanggalnya |
| Rapor · Keluar dari BCA Finance | **[GILANG]** bulan & tahun pindah ke BAF | 23 atau 24 | |

**Aturan tanggal:**
- Tiap chapter disimpan dengan tanggal lengkap (ISO) buat dihitung `getAge`. Kalau harinya belum pasti, HUD cuma nampilin bulan dan tahun ("Nov 2021"), gak pernah ngarang hari.
- Chapter gak boleh ditaruh di 1–4 Januari kalau harinya gak pasti, karena "Januari 2022" bisa berarti 22 atau 23 tahun. Validator di build bakal nolak data chapter yang ambigu kayak gini.
- Urutan tanggal chapter harus naik. Level up muncul otomatis kalau tanggal chapter berikutnya ngelewatin 5 Januari, bukan ditaruh manual.

## Sistem lintas chapter

### HUD

```
┌───────────────────────────────────────────┐
│ (S) Sheilla, 22 th        Nov 2021        │
│ Kenyang ▓▓▓▓▓░░  Saldo ▓▓▓░░░░  Mental ▓▓▓▓▓▓░ │
└───────────────────────────────────────────┘
```

- **Kartu karakter:** inisial di lingkaran + "Sheilla, {getAge} th". Pas umur berubah, angkanya nge-tick naik.
- **Tanggal:** chip di kanan. Pindah chapter, tanggalnya muter maju (pakai animasi kalender dari Phase 1, versi kecil).
- **Bar:** Kenyang, Saldo, Mental. Nilainya 0–100, mulai dari Kenyang 60, Saldo 50, Mental 70. Tiap perubahan muncul angka melayang (+10 / −5) di samping bar.
- **Bar gak pernah bikin kalah.** Minimum dikunci di 10. Mentok di 10 → coretan Cencih: "Mentalnya disubsidi Cencih dulu".
- **Saat mini-game jalan,** HUD menciut jadi satu baris tipis (umur + tanggal), biar area main gak kepotong. Bar balik penuh di layar hasil chapter.

### Badge (stiker)

Tiap chapter yang menang dapat 1 stiker. Stiker nempel di kartu karakter HUD dengan animasi "plok" (pakai komponen Stamp dari Phase 1). Semua stiker dikumpulin di Rapor.

### Kalah & retry

- Kalah = layar lucu + tombol "Coba lagi". Bar gak di-reset.
- Kalah 2x di chapter yang sama → difficulty turun satu tingkat + coretan Cencih ("Udah Cencih gampangin, jangan bilang siapa-siapa").
- **Usulan tambahan:** kalah 3x → muncul tombol kecil "Skip aja, Cencih ikhlas". Ini jaring pengaman buat kriteria blind playtest "selesai tanpa dibantu". Badge tetap dapat, tapi versi "(dibantu)".

### Pola tiap chapter

1. **Kartu judul** (2 dtk): nama chapter + tanggal + umur. Contoh: "Chapter 1 · Hari Pertama · Nov 2021 · 22 th".
2. **Instruksi satu baris + ikon tangan animasi** (≤ 3 dtk). Ini cara memenuhi "dimengerti dalam 5 detik". Gak ada paragraf tutorial.
3. **Mini-game** (30–60 dtk main).
4. **Hasil** (4–6 dtk): stiker plok, bar berubah, 1 baris lelucon, tombol "Lanjut".

## Beat

Legenda risiko: 🟢 aman · 🟡 perlu batas · 🔴 rawan.

### P2-0 · Masuk Phase 2 🟢

- **Trigger:** tap "Masuk kantor" di surat penawaran (Phase 1).
- **Copy:** "Phase 2 · Era BCA Finance" + HUD muncul pertama kali.
- **Animasi:** HUD turun dari atas, bar ngisi dari 0 ke nilai awal satu per satu.
- **Target reaksi:** "oh, ini jadi game beneran".
- **Durasi:** 4 dtk.

### Ch1 · Hari Pertama, Dianter Pak Odoy & Bu Ance 🟡

**[GILANG]** Pak Odoy & Bu Ance itu siapa buat Sheilla, dan 3–5 wejangan khas mereka (versi asli lebih lucu dari karangan gue).

- **Tanggal & umur:** Nov 2021 · 22 th.
- **Opening sinematik (6 dtk, bisa di-tap buat skip):** tampak samping mobil jalan, Lebak Bulus di papan jalan, dua siluet di kursi depan. Gak ada wajah, cuma bentuk.
- **Mekanik: "Iya-iyain Wejangan".** Gelembung wejangan muncul dari kursi depan dan naik pelan. Tap gelembung = jawab "Iya, Pak" / "Iya, Bu" → gelembung pecah. Progress bar = jalan menuju kantor. Sampai kantor = menang.
- **Instruksi:** "Tap wejangannya sebelum numpuk".
- **Kalah:** 5 gelembung numpuk di atas → "Wejangan jilid 2 dimulai" → coba lagi.
- **Difficulty turun:** gelembung muncul lebih jarang dan naik lebih lambat.
- **Kenapa bukan "masukin barang ke tas":** yang jadi inti chapter ini Pak Odoy & Bu Ance, bukan isi tas. Satu mekanik aja biar gak lewat 60 dtk.
- **Hasil:** Mental +10, Kenyang +15 ("dibekelin"). Stiker: **[GILANG]** tergantung siapa mereka (contoh kalau orang tua: "Anak Kesayangan, Dianter Sampai Lobi").
- **Target reaksi:** hangat + senyum, ngerasa diledek tapi disayang.
- **Durasi:** 45–60 dtk.

### Ch2 · Ketemu Mantan 🔴

**[GILANG]** Kejadian aslinya apa: ketemu di mana, kira-kira kapan, dan Sheilla tahu gak kalau lo bakal masukin ini.

- **Tanggal & umur:** usulan Des 2021 · 22 th.
- **Aturan keras:**
  - Gak ada nama, foto, inisial, ciri fisik, pekerjaan, atau agama mantan di layar mana pun. Dia cuma muncul sebagai file `mantan.exe`.
  - Gak ada kata "agama" atau simbol agama apa pun.
  - Yang diledek: keadaannya (sistem panik berlebihan) dan Cencih yang cemburu dari masa depan. Bukan Sheilla, bukan mantannya.
- **Mekanik: "Lari dari mantan.exe".** Mini endless-runner 3 jalur. Sheilla jalan terus ke atas layar; tap sisi kiri/kanan layar buat pindah jalur. Yang harus dihindari: popup bertuliskan "mantan.exe", "Pesan baru: 'hai'", "Story kamu dilihat", "Ngopi yuk?". Tap, bukan swipe, karena swipe di Safari sering ketuker sama scroll dan back.
- **Sistem makin lebay:** tiap 8 dtk, overlay warning naik level: kuning "Peringatan: mantan.exe terdeteksi" → oranye + sirene "Yakin mau lanjut?" dengan tombol "Ya" super kecil → merah "SISTEM HATI KRITIS" (cuma visual, gak bisa di-tap, gak ngehalangin jalur).
- **Kena popup:** layar goyang + Mental −5. Kena 3x = kalah: "Sistem crash. Restart hati…".
- **Difficulty turun:** jalur jadi 2, popup lebih jarang.
- **Menang (25 dtk bertahan):** layar biru antivirus "Firewall Hati Aktif". Coretan Cencih: "Antivirus ini dipasang dari masa depan oleh: Cencih".
- **Usulan metafora:** di layar menang ada keterangan kecil "Alasan diblokir: versi tidak kompatibel". Ini nyinggung situasinya tanpa nyebut apa-apa. **[GILANG]** Pakai atau buang? Kalau ragu, buang. Lelucon tanpa baris itu tetap jalan.
- **Hasil:** Mental +15. Stiker: "Firewall Hati Aktif".
- **Target reaksi:** ngakak di eskalasi warning-nya, terus "ih Cencih cemburu" di akhir. Jangan sampai canggung.
- **Durasi:** 45–60 dtk.
- **Cadangan:** kalau lo baca ini dan merasa ragu, chapter ini paling aman dipotong (lihat prioritas di bawah).

### Ch3 · Mie Ayam Depan BCA Finance 🟢

**[GILANG]** Nama warung (kalau ada), pesanan favoritnya, topping yang dia gak suka, harga kira-kira di 2021.

- **Tanggal & umur:** usulan Des 2021 · 22 th.
- **Mekanik: "Tangkap topping".** Kartu pesanan di atas layar ("Mie ayam + bakso, sambel 2, no sayur" sebagai placeholder). Topping jatuh dari atas; geser mangkok kiri-kanan pakai jari. Tangkap yang ada di pesanan, hindari yang gak.
- **Instruksi:** "Geser mangkok, tangkap yang dipesan".
- **Menang:** pesanan lengkap (misal 8 topping benar). Salah tangkap = topping nyemplung + coretan ("Sayurnya diumpetin ke pinggir aja").
- **Kalah:** 4 salah tangkap → "Pesanan ketuker sama meja sebelah" → coba lagi.
- **Difficulty turun:** jatuhnya lebih pelan, topping salah lebih jarang.
- **Hasil:** Kenyang +30, Saldo −10 (muncul "−Rp[harga]"). Stiker: "Langganan Tetap Mie Ayam" (atau nama warungnya).
- **Target reaksi:** "ih bener itu pesenan aku", ketawa liat topping yang dibenci.
- **Durasi:** 40–60 dtk.

### Interlude · LEVEL UP 23 🟢

- **Trigger:** otomatis saat chapter berikutnya bertanggal setelah 5 Januari 2022.
- **Copy:** "LEVEL UP!" → "Sheilla sekarang 23" → bonus.
- **Animasi:** layar gelap, kolom cahaya ala RPG, angka umur di HUD muter 22 → 23 (dari `getAge`), kue kecil dengan lilin. Tap kue = tiup lilin (gak pakai mikrofon). Lalu bonus: bar Mental ngisi penuh.
- **Bonus:** Mental 100.
- **Target reaksi:** senyum, ini momen manis di tengah ledekan.
- **Durasi:** 8–10 dtk. Reduced motion: angka langsung ganti, kue tanpa animasi api.
- **Komponen shared:** interlude yang sama dipakai buat 24 (kalau timeline lewat 5 Januari 2023) dan di phase berikutnya (25, 26, 27, 28). Angka dan bonus diisi dari data, bukan ditulis manual.

### Ch4 · Nyari Kost di Jaksel 🟡 (chapter terbesar)

**[GILANG]** Kapan dia nyari kost, dan ada cerita asli per lokasi? Ciri kost Sapta Taruna yang akhirnya dipilih (warna pager, ibu kost, apa aja yang khas).

- **Tanggal & umur:** usulan Feb 2022 · 23 th.
- **Mekanik: peta + "swipe kost".**
  1. Peta ilustrasi Jaksel dengan 5 pin berurutan: Pondok Pinang → Rempoa → Blok A → Haji Nawi → Sapta Taruna. Yang aktif cuma pin berikutnya (berdenyut 3 kali).
  2. Tap pin → animasi ojol jalan di rute (2 dtk), Saldo −4 ("ongkos ojol").
  3. Kartu iklan kost muncul: ilustrasi kamar, harga, fasilitas. Dua tombol: "Ambil" / "Skip".
  4. Tap "Ambil" di 4 kost pertama → alasan absurd muncul, distempel "DITOLAK", otomatis lanjut. Tap "Skip" juga lanjut, dengan satu baris ledekan. Jadi gak ada pilihan salah, cuma beda lelucon.
  5. Sapta Taruna: "Ambil" → stempel **KOST DITEMUKAN** + confetti kecil.
- **Instruksi:** "Tap pin berikutnya".
- **Arah alasan absurd (karang, khas daerah, perlu lo cek biar gak salah sasaran):**
  - Pondok Pinang: deket tol, "fasilitas: suara klakson 24 jam, gratis".
  - Rempoa: masuk gang 7 tikungan, "Google Maps nyerah di tikungan ke-4".
  - Blok A: harga Jaksel, ukuran kamar mandi, "dekat MRT (jalan kaki 40 menit)".
  - Haji Nawi: parkiran motor masuk kamar, atau ibu kost yang wawancaranya lebih susah dari HRD BCA Finance.
- **Kalah:** gak ada. Ini chapter cerita, nadanya "petualangan", bukan tantangan skill.
- **Hasil:** Saldo turun total ~20 dari ojol, Mental +20 di akhir. Stiker: "Anak Kost Jaksel".
- **Target reaksi:** ngangguk-ngangguk "iya bener nyari kost tuh gini", ketawa di alasan absurdnya.
- **Durasi:** 75–90 dtk. Ini paling panjang, jadi kartunya harus bisa dibaca dalam 5 dtk (judul, harga, 3 fasilitas, 1 alasan).

### Interlude · LEVEL UP 24 (bersyarat) 🟢

- Sama persis dengan level up 23, angka 24, bonus beda (usulan: Saldo +30, "THR cair").
- Cuma muncul kalau tanggal badminton atau tanggal pindah BAF ada setelah 5 Januari 2023.

### Ch5 · Badminton 🟢

**[GILANG]** Main sama siapa (temen kantor, komunitas, lo?) dan kapan.

- **Tanggal & umur:** **[GILANG]** · 23 atau 24 th (otomatis).
- **Mekanik: "Rally timing".** Tampak atas lapangan. Kok terbang ke arah Sheilla; ada zona hijau di dekat raket. Tap waktu kok masuk zona = pukul balik. Tiap pukulan, kok makin cepat.
- **Instruksi:** "Tap pas kok masuk lingkaran hijau".
- **Menang:** 8 pukulan berturut-turut gak harus. Hitungannya total 8 pukulan masuk sebelum 3 kali miss.
- **Kalah:** 3 miss → "Kok-nya nyangkut di net. Alasan klasik." → coba lagi.
- **Difficulty turun:** zona hijau lebih besar, kecepatan naik lebih pelan. Waktu respons tap di iPhone kadang telat sedikit, jadi zona dari awal dibikin longgar.
- **Hasil:** Mental +10, Kenyang −10 ("capek"). Stiker: "Smash Dulu, Mikir Belakangan".
- **Target reaksi:** kompetitif dikit, puas pas menang.
- **Durasi:** 40–60 dtk.

### P2-R · Rapor Karyawan BCA Finance 🟢

- **Trigger:** selesai Ch5.
- **Copy:** dokumen gaya rapor sekolah dikawinin sama penilaian kinerja:
  - Nama: Sheilla · Jabatan: Risk Management Officer
  - Masa kerja: November 2021 – [bulan pindah] · Umur masuk 22 → keluar [getAge]
  - Koleksi stiker (5 atau kurang, yang "dibantu" diberi tanda kecil)
  - Status akhir: 3 bar
  - "Catatan HRD" dengan tulisan tangan Cencih: 1–2 baris manis-ngeledek
- **Animasi:** rapor naik dari bawah, stiker nempel satu per satu dengan "plok".
- **Hook ke Phase 3:** notifikasi HP muncul dari atas: "JobStreet: Ada lowongan baru yang cocok buat kamu" → tombol "Buka JobStreet". Rasanya kayak "loh, cerita belum selesai".
- **Target reaksi:** bangga + penasaran ke BAF (tempat kalian ketemu).
- **Durasi:** 15–20 dtk.

## Anggaran waktu

| Bagian | Durasi |
|---|---|
| Masuk Phase 2 | 0:04 |
| Ch1 + judul + hasil | 1:00 |
| Ch2 | 1:00 |
| Ch3 | 0:55 |
| Level up 23 | 0:10 |
| Ch4 | 1:30 |
| Level up 24 (kalau ada) | 0:10 |
| Ch5 | 0:55 |
| Rapor | 0:20 |
| **Total jalur mulus** | **±6 menit** |
| Dengan 2–3 kali kalah | ±7,5 menit |

Masih di bawah batas 8 menit, tapi gak ada ruang buat nambah chapter tanpa motong yang lain.

## Prioritas build (kalau waktu mepet)

| Prioritas | Bagian | Kalau dipotong |
|---|---|---|
| Wajib | HUD, `getAge`, level up, badge, Rapor | gak bisa dipotong, ini kerangka yang dipakai Phase 3 dst |
| Wajib | Ch1 Hari pertama | jangkar emosional Phase 2 |
| Wajib | Ch4 Kost | chapter terbesar dan paling khas |
| Bisa jadi cutscene | Ch3 Mie ayam | 8 dtk animasi mangkok + stiker, ceritanya tetap utuh |
| Bisa jadi cutscene | Ch5 Badminton | 8 dtk rally otomatis + stiker, lalu Rapor |
| Bisa dipotong total | Ch2 Mantan | paling berisiko canggung; cerita gak bolong tanpa dia |

## Pertanyaan buat Gilang (urut dari yang paling ngeblok)

1. **Bulan & tahun pindah ke BAF.** Ini nentuin ada level up 24 atau gak, umur di badminton, dan masa kerja di Rapor.
2. **Pak Odoy & Bu Ance** itu siapa buat Sheilla, plus 3–5 wejangan khas mereka.
3. **Mantan:** kejadian aslinya, dan baris "versi tidak kompatibel" dipakai atau dibuang.
4. **Mie ayam:** nama warung, pesanan favorit, topping yang dibenci, harga kira-kira.
5. **Kost:** bulan nyari kost, cerita asli per lokasi, ciri kost Sapta Taruna.
6. **Badminton:** main sama siapa, kapan.
7. **Tanggal Ch2 dan Ch3:** usulan gue Desember 2021. Bener?
