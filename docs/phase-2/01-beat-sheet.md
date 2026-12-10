# Phase 2 · Era BCA Finance · Beat Sheet

Checkpoint 1 dari 5, revisi 2 (sudah diisi jawaban Gilang). Copy di sini masih draf arah; copy final ada di copy deck (checkpoint 3). Yang ditandai **[KARANG]** adalah karangan gue atas izin Gilang, bukan fakta.

## Fakta & timeline

Semua umur dihitung lewat satu fungsi, `getAge(tanggal)`, dengan tanggal lahir 5 Januari 1999. Gak ada angka umur yang ditulis manual, termasuk angka 28 di Phase 1 (nanti di-refactor saat build).

| Kejadian | Tanggal in-game | Tampil di HUD | Umur (getAge) | Sumber |
|---|---|---|---|---|
| Lamar ke BCA Finance (Phase 1) | 2021-10-05 | Selasa, 5 Okt 2021 | 22 | fakta |
| Ch1 · Hari pertama | 2021-11-01 | Nov 2021 | 22 | bulan fakta, hari belum pasti |
| Ch2 · Ketemu mantan | 2021-12-17 | Des 2021 | 22 | [KARANG] |
| Ch3 · Mie ayam | 2021-12-30 | Akhir Des 2021 | 22 | [KARANG] |
| Interlude · Level up 23 | 2022-01-05 | Rabu, 5 Jan 2022 | 23 | fakta |
| Ch4 · Nyari kost | 2022-04-11 | Ramadan 2022 | 23 | [KARANG] |
| Ch5 · Badminton | 2022-09-24 | Sep 2022 | 23 | [KARANG] |
| Rapor · Pindah ke BAF | 2022-12-01 | Des 2022 | 23 | bulan fakta |

**Konsekuensi pindah Desember 2022:**
- Level up 24 **gak terjadi di Phase 2**. Sheilla keluar dari BCA Finance masih 23. Level up 24 (5 Januari 2023) jadi momen pertama di Phase 3, pas dia udah di BAF. Malah lebih manis: ultah pertamanya di kantor tempat kalian ketemu.
- Rapor nampilin "Umur masuk 22 → keluar 23".

**Aturan tanggal:**
- Tiap chapter disimpan dengan tanggal lengkap (ISO) buat dihitung `getAge`. Kalau harinya gak pasti, HUD cuma nampilin bulan dan tahun, gak pernah ngarang hari.
- Chapter gak boleh ditaruh di 1–4 Januari kalau harinya gak pasti, karena "Januari" bisa berarti dua umur berbeda. Validator di build bakal nolak data chapter yang ambigu.
- Urutan tanggal chapter harus naik. Level up muncul otomatis kalau tanggal chapter berikutnya ngelewatin 5 Januari, bukan ditaruh manual. Dengan timeline di atas, cuma level up 23 yang muncul.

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
- Kalah 3x → muncul tombol kecil "Skip aja, Cencih ikhlas". Jaring pengaman buat blind playtest. Badge tetap dapat, tapi versi "(dibantu)".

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

### Ch1 · Hari Pertama, Dianter Pak Odoy & Bu Ance 🟢

Pak Odoy & Bu Ance = bapak & ibunya Sheilla.

- **Tanggal & umur:** Nov 2021 · 22 th.
- **Opening sinematik (6 dtk, bisa di-tap buat skip):** tampak samping mobil jalan, papan jalan "Lebak Bulus", dua siluet di kursi depan. Gak ada wajah, cuma bentuk.
- **Mekanik: "Iya-iyain Wejangan".** Gelembung wejangan muncul dari kursi depan dan naik pelan. Tap gelembung = jawab "Iya, Pak" / "Iya, Bu" → gelembung pecah. Progress bar = jalan menuju kantor. Sampai kantor = menang.
- **Isi gelembung (asli dari Gilang):**
  - "Sehat-sehat yah"
  - "Sok atuh"
  - "Jangan isi pertamax atuh"
  - "Kerja di Pertamina aja atuh"
  - Gelembung yang sama boleh muncul berulang. Sengaja: wejangan orang tua emang diulang-ulang, itu bagian leluconnya. Gelembung ke-3 dan seterusnya dari jenis yang sama dikasih label kecil "(diulang)".
- **Puncak:** di 5 dtk terakhir muncul satu gelembung jumbo "Kerja di Pertamina aja atuh" yang butuh 3 tap. Pecah → jawaban Sheilla: "Iya, Bu… tapi ini udah keterima di BCA Finance, Bu".
- **Instruksi:** "Tap wejangannya sebelum numpuk".
- **Kalah:** 5 gelembung numpuk di atas → "Wejangan jilid 2 dimulai" → coba lagi.
- **Difficulty turun:** gelembung muncul lebih jarang dan naik lebih lambat; gelembung jumbo jadi 1 tap.
- **Hasil:** Mental +10, Kenyang +15 ("dibekelin"). Stiker: "Anak Kesayangan, Dianter Sampai Lobi".
- **Target reaksi:** ketawa karena kenal banget suaranya, terus hangat.
- **Durasi:** 45–60 dtk.

### Ch2 · Ketemu Mantan 🔴

Fakta dari Gilang: mantannya ngedeketin lagi, red flag total. Ciri yang dikasih: suka batu akik, suka tenis meja, perhitungan, gak bisa nyetir jadi minta disetirin, tonggos, plus namanya.

**Keputusan gue (rekomendasi, lo yang final):**
- **Pakai** kebiasaannya: batu akik, tenis meja, perhitungan, minta disetirin. Ini red flag perilaku, lucu, dan gak nyerang badan orang.
- **Buang** "tonggos" dan **buang nama aslinya**. Alasannya brief lo sendiri ("gak pakai nama, foto, atau ciri fisik") dan kriteria "bikin ketawa bukan canggung". Ngeledek fisik itu yang paling gampang bikin Sheilla meringis, bukan ketawa. Plus game ini nanti ada di link publik.
- Di layar dia cuma muncul sebagai file `mantan.exe`.
- Baris "versi tidak kompatibel" **dibuang**, digantiin daftar red flag di bawah yang lebih lucu dan gak nyenggol agama sama sekali.

- **Tanggal & umur:** Des 2021 · 22 th.
- **Mekanik: "Lari dari mantan.exe".** Mini endless-runner 3 jalur. Sheilla jalan terus ke atas layar; tap sisi kiri/kanan layar buat pindah jalur. Tap, bukan swipe, karena swipe di Safari sering ketuker sama scroll dan back.
- **Rintangan (popup yang harus dihindari):**
  - "Pesan baru: 'hai'"
  - "Ngopi yuk? (bayar masing-masing)"
  - "Mau liat koleksi akik aku gak?"
  - "Main tenis meja yuk" (nyambung ke Ch5: Sheilla tim badminton)
  - "Jemput aku dong, kamu yang nyetir"
- **Sistem makin lebay (antivirus scan berjalan di atas layar):** tiap 6 dtk, satu ancaman baru terdeteksi dan warning naik level:
  1. Kuning: "⚠️ Ancaman terdeteksi: Batu.Akik.Trojan"
  2. Kuning: "⚠️ Ancaman terdeteksi: Patungan.Parkir.Worm (ngitung sampai Rp500)"
  3. Oranye + sirene: "⚠️ Ancaman terdeteksi: Minta.Disetirin.exe" + popup "Yakin mau lanjut?" dengan tombol "Ya" super kecil dan "TIDAK" super besar
  4. Merah: "SISTEM HATI KRITIS · 4 red flag ditemukan" (cuma visual, gak ngehalangin jalur)
- **Kena popup:** layar goyang + Mental −5. Kena 3x = kalah: "Sistem crash. Restart hati…".
- **Difficulty turun:** jalur jadi 2, popup lebih jarang.
- **Menang (25 dtk bertahan):** layar biru antivirus "Firewall Hati Aktif · 4 ancaman dikarantina". Coretan Cencih: "Antivirus ini dipasang dari masa depan oleh: Cencih (bisa nyetir, gak koleksi akik)".
- **Hasil:** Mental +15. Stiker: "Firewall Hati Aktif".
- **Target reaksi:** ngakak di daftar ancamannya karena spesifik banget, terus "ih Cencih cemburu" di akhir.
- **Durasi:** 45–60 dtk.
- **Cadangan:** masih chapter paling aman dipotong kalau pas playtest kerasa canggung.

### Ch3 · Mie Ayam Depan BCA Finance 🟢

- **Tanggal & umur:** akhir Des 2021 · 22 th.
- **Nama warung:** gak ada, pakai "Mie Ayam Depan Kantor".
- **Mekanik: "Tangkap topping".** Kartu pesanan di atas layar: "Mie ayam. Kecap banyakin. Kerupuk banyakin. JANGAN daun bawang." Topping jatuh dari atas; geser mangkok kiri-kanan pakai jari.
  - Tangkap: botol kecap, kerupuk.
  - Hindari: daun bawang.
  - Hiasan netral (gak ngaruh): ayam, sawi, pangsit, biar layar gak sepi.
- **Instruksi:** "Geser mangkok. Kecap & kerupuk masuk, daun bawang jangan".
- **Menang:** meteran "kecap" dan "kerupuk" dua-duanya penuh (masing-masing 5).
- **Salah tangkap daun bawang:** daun bawang nyemplung + coretan Cencih bergiliran: "Sayurnya diumpetin ke pinggir aja", "Bilang aja itu rumput laut".
- **Kalah:** 4 daun bawang masuk → "Mangkoknya udah jadi taman" → coba lagi.
- **Difficulty turun:** jatuhnya lebih pelan, daun bawang lebih jarang, mangkok lebih lebar.
- **Hasil:** Kenyang +30, Saldo −10 (muncul "−Rp15.000" [KARANG]). Stiker: "Kecap Lover, Daun Bawang Hater".
- **Target reaksi:** "ih bener itu pesenan aku", ketawa liat daun bawang dikejar-kejar.
- **Durasi:** 40–60 dtk.

### Interlude · LEVEL UP 23 🟢

- **Trigger:** otomatis karena Ch4 bertanggal setelah 5 Januari 2022.
- **Copy:** "LEVEL UP!" → "Sheilla sekarang 23" → bonus.
- **Animasi:** layar gelap, kolom cahaya ala RPG, angka umur di HUD muter 22 → 23 (dari `getAge`), kue kecil dengan lilin. Tap kue = tiup lilin (gak pakai mikrofon). Lalu bar Mental ngisi penuh.
- **Bonus:** Mental 100.
- **Target reaksi:** senyum, ini momen manis di tengah ledekan.
- **Durasi:** 8–10 dtk. Reduced motion: angka langsung ganti, kue tanpa animasi api.
- **Komponen shared:** interlude yang sama dipakai di Phase 3 dst (24, 25, 26, 27, 28). Angka dan bonus diisi dari data.

### Ch4 · Nyari Kost di Jaksel 🟡 (chapter terbesar)

Semua di chapter ini [KARANG] atas izin Gilang. Yang perlu lo cek cuma satu: alasan absurd per daerah jangan sampai nyenggol hal yang beneran sensitif buat Sheilla.

- **Tanggal & umur:** April 2022, pas **Ramadan** · 23 th. Nyari kost jam 2 siang sambil puasa, panas Jaksel, Saldo tipis jelang THR. Ini sumber absurdnya.
  - ⚠️ Ini asumsi Sheilla puasa. Kalau salah, ganti ke "musim hujan Februari 2022" dan lelucon takjil diganti lelucon banjir.
- **Mekanik: peta + kartu kost.**
  1. Peta ilustrasi Jaksel dengan 5 pin berurutan: Pondok Pinang → Rempoa → Blok A → Haji Nawi → Sapta Taruna. Yang aktif cuma pin berikutnya (berdenyut 3 kali).
  2. Tap pin → animasi ojol jalan di rute (2 dtk), Saldo −4 ("ongkos ojol"), dan jam di pojok maju ("14.10 · 4 jam lagi buka").
  3. Kartu iklan kost muncul: ilustrasi kamar, harga, 3 fasilitas. Dua tombol: "Ambil" / "Skip".
  4. 4 kost pertama: "Ambil" → alasan absurd + stempel "DITOLAK". "Skip" → satu baris ledekan. Dua-duanya lanjut, gak ada pilihan salah.
  5. Sapta Taruna: "Ambil" → stempel **KOST DITEMUKAN** + confetti kecil + azan maghrib (sfx pendek) + "Pas buka. Takjil dari ibu kost."
- **Kartu kost [KARANG]:**
  - **Pondok Pinang** · Rp1,4 jt · "Dekat tol, AC, WiFi" · Ditolak: "Fasilitas tambahan: suara klakson 24 jam, gratis. Sahur dibangunin truk."
  - **Rempoa** · Rp900 rb · "Murah, tenang, asri" · Ditolak: "Masuk gang 7 tikungan. Google Maps nyerah di tikungan ke-4. Ojolnya ikut nangis."
  - **Blok A** · Rp3,2 jt · "Dekat MRT, view kota" · Ditolak: "Dekat MRT (jalan kaki 40 menit). Kamar 2×3, harga kayak cicilan rumah di Bandung."
  - **Haji Nawi** · Rp1,6 jt · "Parkir luas, dapur bersama" · Ditolak: "Parkir luas karena motornya masuk kamar. Ibu kost minta CV, KTP, dan surat rekomendasi RT."
  - **Sapta Taruna** · Rp1,5 jt · "Bersih, ibu kost baik, dekat kantor" · KOST DITEMUKAN.
- **Instruksi:** "Tap pin berikutnya".
- **Kalah:** gak ada. Ini chapter petualangan, bukan tantangan skill.
- **Hasil:** Saldo turun total ~20 dari ojol, Mental +20 di akhir. Stiker: "Anak Kost Jaksel, Lulus Ramadan".
- **Target reaksi:** "iya bener nyari kost tuh gini", ketawa di alasan absurdnya.
- **Durasi:** 75–90 dtk. Kartu harus bisa dibaca dalam 5 dtk (judul, harga, 3 fasilitas, 1 alasan).

### Ch5 · Badminton Sama Orang Kantor 🟢

- **Tanggal & umur:** Sep 2022 · 23 th. [KARANG] bulan, hari Sabtu.
- **Mekanik: "Rally timing".** Tampak atas lapangan, Sheilla lawan siluet "Orang Kantor". Kok terbang ke arah Sheilla; ada zona hijau di dekat raket. Tap waktu kok masuk zona = pukul balik. Tiap pukulan, kok makin cepat.
- **Instruksi:** "Tap pas kok masuk lingkaran hijau".
- **Menang:** total 8 pukulan masuk sebelum 3 kali miss (gak harus berturut-turut).
- **Kalah:** 3 miss → "Kok-nya nyangkut di net. Alasan klasik." → coba lagi.
- **Difficulty turun:** zona hijau lebih besar, kecepatan naik lebih pelan. Zona dari awal dibikin longgar karena tap di iPhone kadang telat sedikit.
- **Callback Ch2:** pas menang, coretan Cencih: "Badminton > tenis meja. Udah, itu aja."
- **Hasil:** Mental +10, Kenyang −10 ("capek"). Stiker: "Smash Dulu, Mikir Belakangan".
- **Target reaksi:** kompetitif dikit, puas pas menang, nyengir di callback.
- **Durasi:** 40–60 dtk.

### P2-R · Rapor Karyawan BCA Finance 🟢

- **Trigger:** selesai Ch5.
- **Copy:** dokumen gaya rapor sekolah dikawinin sama penilaian kinerja:
  - Nama: Sheilla · Jabatan: Risk Management Officer
  - Masa kerja: November 2021 – Desember 2022 · Umur masuk 22 → keluar 23 (dua-duanya dari `getAge`)
  - Koleksi stiker (5 atau kurang, yang "dibantu" diberi tanda kecil)
  - Status akhir: 3 bar
  - "Catatan HRD" tulisan tangan Cencih: 1–2 baris manis-ngeledek (final di copy deck)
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
| Ch5 | 0:55 |
| Rapor | 0:20 |
| **Total jalur mulus** | **±6 menit** |
| Dengan 2–3 kali kalah | ±7,5 menit |

## Prioritas build (kalau waktu mepet)

| Prioritas | Bagian | Kalau dipotong |
|---|---|---|
| Wajib | HUD, `getAge`, level up, badge, Rapor | gak bisa dipotong, ini kerangka yang dipakai Phase 3 dst |
| Wajib | Ch1 Hari pertama | jangkar emosional Phase 2 |
| Wajib | Ch4 Kost | chapter terbesar dan paling khas |
| Bisa jadi cutscene | Ch3 Mie ayam | 8 dtk animasi mangkok + stiker |
| Bisa jadi cutscene | Ch5 Badminton | 8 dtk rally otomatis + stiker, lalu Rapor |
| Bisa dipotong total | Ch2 Mantan | paling berisiko canggung; cerita gak bolong tanpa dia |

## Sisa yang perlu Gilang konfirmasi

1. Nama & "tonggos" dibuang dari Ch2. Setuju?
2. Ch4 pakai Ramadan 2022, artinya asumsi Sheilla puasa. Bener?
