# Handoff: Buat Ceceh

Catatan ini buat agent yang ngelanjutin project. Baca sampai habis sebelum nyentuh kode.

## Project ini apa

Game web mobile (target utama iPhone Safari) sebagai kado ulang tahun ke-28 Sheilla (panggilan **Ceceh**), istri Gilang. Dibuat oleh Gilang, yang di dalam game muncul sebagai **Cencih**. Sheilla lahir di Bandung, 5 Jan 1999. Kadonya dibuka **5 Jan 2027**. Penontonnya cuma satu orang, jadi fakta (tanggal, umur, nama, jabatan) harus persis.

Ceritanya: jalur karier Sheilla = cerita mereka berdua, dibagi per Phase.

| Phase | Isi | Status |
|---|---|---|
| 1 | Troll identitas + JobStreet 2021 → diterima BCA Finance | selesai |
| 2 | Era BCA Finance (Nov 2021 sampai Dec 2022) | selesai |
| 3 | JobStreet lagi → BAF (ketemu Gilang) sampai jadian 2 Jun 2024 | selesai |
| 4 | Pacaran, Kreditplus, lamaran, nikah 29 Nov 2025, honeymoon, hari pertama BNI Finance 8 Dec 2025 | selesai (disetujui Gilang) |
| 5 | Sekarang (Mitsui Jan 2026, hari-hari, surprise ultah Cencih 22 Okt) → flashback 1999–2021 → surat dan lilin 28 | **build selesai, belum direview Gilang** |

## Status sekarang (13 Dec 2026)

- Branch kerja: `claude/lucid-meitner-mwb30v`.
- Phase 5 lagi di **checkpoint 4 (build)**, nunggu review Gilang. Habis itu tinggal checkpoint 5 (test plan seluruh game + hosting).
- Semua tes lewat: 72 unit test, `tsc`, build, smoke Phase 5 dari awal sampai akhir di iPhone 13 dan iPhone SE (`scripts/smoke-p5.cjs`), smoke Phase 4 sampai email Phase 5, tanpa page error.
- Surat ada di `src/phases/phase5/letter.md` (2 versi, Gilang edit sendiri). Foto/voice note opsional: `public/p5/kita.jpg`, `public/p5/surat.m4a`.
- Di mesin Gilang (Windows) Playwright gak terinstall global. Smoke jalan pakai paket dari cache npx plus `CHROME=<path chrome.exe di ms-playwright>`; berlaku buat semua smoke script (lihat `scripts/smoke-lib.cjs`).

## Cara kerja dengan Gilang (wajib)

Tiap Phase lewat 5 checkpoint. **Berhenti di tiap checkpoint** dan tunggu Gilang review:

1. Beat sheet (`docs/phase-N/01-beat-sheet.md`)
2. State machine (`02-state-machine.md`)
3. Copy deck (`03-copy-deck.md`), semua teks final
4. Build
5. Test plan. Ini dibuat **sekali untuk seluruh game** di akhir, bareng keputusan hosting.

Gaya komunikasi Gilang: Bahasa Indonesia santai, langsung ke jawaban, tanpa basa-basi, tanpa em dash, kasih satu rekomendasi (bukan daftar opsi). Kalau dia bilang "sisanya kamu atur", isi sendiri dengan detail generik dan tandai `[KARANG]` di beat sheet.

Git: commit di branch kerja, push ke branch itu. Jangan push ke `main` atau bikin PR tanpa izin eksplisit untuk kerjaan itu (izin sebelumnya gak otomatis berlaku lagi).

## Aturan konten (jangan dilanggar)

- Gak ada lirik lagu dan gak ada audio lagu berhak cipta. Musik disintesis sendiri (`src/components/rhythm/song.ts`).
- Gak ada logo brand asli. Nama tempat boleh, logo digambar ulang sebagai SVG dengan teks biasa.
- Gak ada unsur ritual atau ibadah agama (Gilang pernah koreksi framing Ramadan dan kata "insyaallah").
- Penghulu (Ch8): anonim, siluet tanpa wajah, tanpa nama, tanpa detail yang nunjuk orang. Dijaga unit test di `phase4.test.ts`.
- Ch7 (jatuh di trotoar): yang lucu situasinya, bukan sakitnya. Gak ada visual cedera.
- Ch11: lagu kebangsaan gak pernah diputar, diparodikan, atau dijadikan bahan bercanda. Bercandanya cuma ngantuk dan pegel.
- Ch2, Ch4, Ch5, Ch9 harus tulus, jangan di-roast.
- Teman-teman Sheilla (Bunga, Sisi, Anggita) gak ada yang "heboh".
- Umur dan tanggal harus konsisten dengan lahir 5 Jan 1999. Umur cuma dihitung di `src/core/age.ts` (`getAge`).

## Fakta yang sering kepake

- Jabatan: Kreditplus "Op Risk Junior Specialist", BNI Finance "Op Risk Specialist". Di BAF: Risk Management Junior Specialist, divisi RMC.
- Ortu Sheilla: Pak Odoy dan Bu Ance.
- Tanggal Phase 4: jadian 2 Jun 2024, lamaran personal di Bogor 7 Sep 2024, Pestapora 22 Sep 2024 (lagu "Dara" kebuka), ngomong ke ortu 1 Dec 2024, lamaran 5 Apr 2025, jatuh di trotoar Jl. Sapta Taruna 20 May 2025 (kursi roda sampai sebelum nikah), konflik penghulu Nov 2025, nikah di BEC Sabtu 29 Nov 2025, Singapore 2 sampai 3 Dec, Malaysia 3 sampai 6 Dec, BNI hari pertama Senin 8 Dec 2025.
- Rute commute BNI: motor sama Cencih → MRT Lebak Bulus → Dukuh Atas → ojol ke Rasuna Said.
- Foto Sheilla: `public/ceceh.jpg` (HUD kartu karyawan dan rapor). Avatar gambar: rambut panjang bergelombang coklat kemerahan, kacamata bulat pink transparan, kardigan biru motif bunga kuning.
- Detail lengkap ada di `docs/phase-*/01-beat-sheet.md`. Itu sumber kebenaran, bukan catatan ini.

## Stack dan arsitektur

- Vite 8, Preact, TypeScript, GSAP, canvas-confetti, vitest. Struktur folder dijelaskan di `README.md`.
- Tiap Phase adalah `PhaseModule { id, Component }` dengan props `{ onComplete, resumed }`, didaftarkan di `src/phases/registry.ts`.
- Simpanan: localStorage key `ceceh:v1`, isinya `slots` per phase (`app`, `p4`, `career`, ...). `?reset=1` menghapus progres.
- `career` slot: ledger idempoten (`record`, `computeStats`) untuk bar Kenyang/Saldo/Mental dan stiker. Key Phase 4 diawali `p4.`; level-up pakai `levelUp-N`.
- Timeline: `planSteps(timeline, startAge)` nyisipin level-up otomatis di tanggal ulang tahun. `validateTimeline` minta tanggal naik terus dan gak ada tanggal presisi bulan di Januari.
- `ChapterShell` (`src/components/career/`): title → opening → howto → playing ⇄ paused → lost/won → result. Kesulitan turun otomatis: 0 sampai 1 gagal normal, 2 sampai 3 easy, 4+ easiest. Tombol skip muncul dari gagal ke-3. Hint muncul di layar kalah setelah gagal 2 kali.
- Komponen bersama baru di Phase 4: `RhythmGame` + `song.ts` (`src/components/rhythm/`) dan `Cutscene` (`src/components/cutscene/`, panel tap/hold/button). BossFight, MapCollection, CommuteRunner tinggal di file chapter masing-masing (Ch8, Ch10, Ch11).
- Phase 4: status hubungan dan ikon kursi roda **diturunkan dari ledger** (`src/phases/phase4/status.ts`), gak disimpan. Semua teks di `src/phases/phase4/copy.ts`.

## Aturan desain

- Palet: ink `#1B2A4A`, merah `#D62839`, ungu `#4A3B9C`, kuning `#FFC53D`, hijau `#2E9E6B`.
- Weight 800 cuma untuk stempel. Grid 4px. Gak ada italic. Gak ada emoji sebagai ikon (pakai SVG). Target sentuh minimal 44px. Animasi pakai transform.
- **CSS itu global.** Semua file `src/styles/phaseN.css` di-load bareng, jadi nama class yang sama antar phase saling bocor. Phase 4 sempat rusak gara-gara `.bowl`, `.ask`, `.board`, `.pin`, `.field`, `.rain`. Sebelum bikin class baru, grep dulu di `src/styles/` dan `src/components/*/`. `.tray`, `.btn3d`, `.chip`, `.stamp`, `.lives`, `.quiz__counter` memang sengaja dipakai ulang.
- Arena yang pakai `cqw`/`cqh` harus punya `container-type: size`.
- Layar terkecil yang dicek: iPhone SE (320×568). Kalau gak muat, pakai `@media (max-height: 600px)` atau `(max-width: 359px)`.

## Tes

```bash
npm test             # vitest
npm run typecheck
npm run build
```

Smoke test (Playwright + Chromium dengan emulasi iPhone, **bukan Safari asli**). Butuh `dist` terbaru dan preview server:

```bash
npm run build
```

```bash
npx vite preview --port 4173
```

```bash
NODE_PATH=$(npm root -g) node scripts/smoke-p4.cjs http://localhost:4173 /path/ke/folder-screenshot
```

```bash
DEVICE="iPhone SE" WEATHER=hujan NODE_PATH=$(npm root -g) node scripts/smoke-p4.cjs http://localhost:4173 /path/ke/folder-screenshot-se
```

- `smoke-p4.cjs` main otomatis tiap chapter, sengaja kalah sekali di Ch1, refresh di titik aman (Ch3 unlock, setelah jatuh di Ch7, setelah upacara Ch11), nge-log HUD tiap langkah, dan screenshot tiap layar. Satu run sekitar 5 menit. Env: `DEVICE`, `REDUCED=1`, `WEATHER=hujan|panas`.
- Ada juga `smoke.cjs`, `smoke-p2.cjs`, `smoke-p3.cjs`, `smoke-p5.cjs` untuk phase lain. Browser, screenshot, tap, dan error ada di `smoke-lib.cjs` (env `DEVICE`, `REDUCED=1`, `CHROME`).
- Kalau ganti nama class, update selector di smoke script juga.
- Playwright sudah terinstall global. Jangan `playwright install`.
- Cara cepat lihat hasil: gabungin screenshot pakai `montage` (ImageMagick) jadi contact sheet, lalu periksa.

## Yang masih harus dikerjain

1. **Tunggu review Gilang untuk build Phase 4.** Kirim screenshot kalau dia minta. Revisi sesuai feedback.
2. **Konfirmasi artis lagu "Dara".** Sekarang diasumsikan Bilal Indrajaya (link Spotify/YouTube berupa URL search di `src/phases/phase4/copy.ts`). Belum diverifikasi Gilang.
3. **Phase 5** (setelah Phase 4 disetujui): Mitsui Leasing (Feb 2026, kantor depan stasiun MRT, commute gampang, kebalikan dari BNI) sampai ulang tahun ke-28 di 5 Jan 2027. Mulai dari checkpoint 1 (beat sheet) dan minta fakta ke Gilang. Placeholder sekarang di `src/phases/phase5/index.tsx`; Rapor Phase 4 berakhir dengan notif email undangan interview Mitsui yang ngarah ke sana.
4. **Test plan seluruh game** (checkpoint 5), wajib mencakup: iPhone Safari pakai data seluler, satu orang main tanpa dikasih tahu apa-apa (blind playtest), cek umur di HUD, urutan status hubungan, timing ikon kursi roda (muncul setelah Ch7, hilang sebelum nikah), link Spotify/YouTube kebuka.
5. **Keputusan hosting.** Set `SITE_URL` saat build supaya preview WhatsApp keluar (lihat `README.md`).

## Riwayat keputusan Phase 4 yang perlu diingat

Ringkasan di `docs/phase-4/02-state-machine.md`, bagian "Keputusan checkpoint 2" dan "Perubahan saat build". Yang paling penting:

- Ch6 jadi opening Ch7, tapi punya entri ledger sendiri (`p4.ch6`).
- Jatuh di Ch7 cuma diputar sekali, setelah itu selalu mulai dari kursi roda.
- Cuaca Ch11 diundi ulang tiap kalah, tetap sama tiap refresh. Bisa dipaksa pakai `?weather=hujan|panas`.
- Mental Ch11 diisi penuh lagi tiap stage (awalnya satu bar buat 4 stage, ternyata mustahil dimenangin saat panas).
- Skip di Ch7 dan Ch11 menangin satu chapter penuh.
