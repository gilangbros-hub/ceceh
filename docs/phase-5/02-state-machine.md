# Phase 5 · State Machine

Checkpoint 2 dari 5. Dasarnya beat sheet revisi 2 (`01-beat-sheet.md`). Phase 5 jalan di atas mesin yang sama dengan Phase 2–4 (`ChapterShell`, slot `career` dengan `ledger`, `planSteps`, difficulty tiga tingkat, `useBackHandler`), ditambah mode hub bebas urutan (`HomeHub`), rewind HUD ke masa kecil, palet per babak, dan penutup tanpa HUD (`C2`–`C3`).

## Yang baru dibanding Phase 4

- **Tiga mode tampilan di satu phase:**
  - **Babak A (`p5_0` → `a3`):** HUD penuh (sama dengan Phase 4, status `"Menikah"`, kantor BNI Finance → Mitsui Leasing).
  - **Babak B (`rewind` → `b5`):** palet hangat/vintage (`--vintage`), strip kantor berganti konteks masa kecil/sekolah/kuliah/rumah, bar Kenyang/Saldo/Mental dan chip status `"Menikah"` disembunyikan, umur di HUD tetap dihitung lewat `getAge()` untuk tiap tanggal flashback.
  - **Babak C (`c1` → `c3`):** `c1` tampil transisi 28 th sebentar lalu masuk panggung lencana; `c2` dan `c3` jalan **tanpa HUD sama sekali** dengan latar kertas surat hangat / gelap penutup (`--mellow`).
- **Hub urutan bebas (`HomeHub`):** dipakai di `a2` (5 app, skin HP rumah tangga) dan `b4` (4 aktivitas, skin kamar lockdown). Progres per item disimpan langsung di `p5.progress` begitu satu aktivitas selesai.
- **Rewind HUD & dua timeline:** `timelineA` memakai `planSteps` untuk menyisipkan `levelUp-27` otomatis di `2026-01-05`. `timelineB` (1999–2021) divalidasi terpisah oleh `validateTimeline` tanpa melewati `planSteps` supaya tidak muncul layar `LevelUp` di tiap tahun masa kecil.
- **Reset penuh (`Main Lagi dari Awal`):** tombol di akhir `c3` memanggil `resetAll()` (`ceceh:v1` terhapus total) dan mengembalikan `App` ke `p1` (`welcome`) tanpa sisa state di memori.

## Diagram: phase

```mermaid
stateDiagram-v2
  [*] --> p5_0: dari Rapor Phase 4 "Buka email"
  p5_0 --> levelUp_27: tap "Lanjut" (lewat 5 Jan 2026)
  levelUp_27 --> a1: tiup lilin & tap "Lanjut"
  a1 --> a2: selesai WA + Commute 3 langkah
  a2 --> a3: 5 app HomeHub selesai
  a3 --> rewind: selesai ngumpet + PBTP & Aviary
  rewind --> b1: glitch VHS & HUD 27 → 0 selesai
  b1 --> b2: menang tebak kembaran
  b2 --> b3: SD-SMP-SMA selesai dibuka
  b3 --> b4: Lattice & Paper Award selesai
  b4 --> b5: 4 aktivitas Covid selesai
  b5 --> c1: Galeri & kilasan JobStreet + 2s hening
  c1 --> c2: Koleksi Badge menyatu jadi "28"
  c2 --> c3: Surat selesai dibaca
  c3 --> [*]: tap "Main Lagi dari Awal" → resetAll() ke Phase 1
```

Urutan langkah penuh (`order`):

`p5_0 → levelUp-27 → a1 → a2 → a3 → rewind → b1 → b2 → b3 → b4 → b5 → c1 → c2 → c3`

## Timeline & perhitungan umur

Semua tanggal memakai `getAge()` (`src/core/age.ts`, lahir `1999-01-05`).

### `timelineA` (melewati `planSteps`, `START_AGE = getAge('2025-12-15') = 26`)

| id | date | precision | label override | HUD tampil | Umur |
|---|---|---|---|---|---|
| `p5_0` (bridge) | `2025-12-15` | `month` | – | Des 2025 | 26 |
| `levelUp-27` (disisipkan `planSteps`) | `2026-01-05` | `day` | – | Senin, 5 Jan 2026 | 27 |
| `a1` | `2026-01-19` | `day` | `Jan 2026` | Jan 2026 | 27 |
| `a2` | `2026-04-10` | `month` | – | Apr 2026 | 27 |
| `a3` | `2026-10-22` | `day` | – | Kamis, 22 Okt 2026 | 27 |

*Catatan `a1`:* `validateTimeline` menolak `precision: 'month'` di bulan Januari agar tidak ambigu sebelum/sesudah ulang tahun. Karena tawaran Mitsui terjadi di Januari 2026 setelah 5 Jan (`2026-01-19`), `a1` memakai `precision: 'day'` dan `label: 'Jan 2026'` (sama dengan pola `label` di `timeline.ts`), sehingga lolos `validateTimeline` dan memicu `levelUp-27` tepat sebelum `a1`.

### `timelineB` (divalidasi terpisah oleh `validateTimeline`, tanpa `planSteps`)

| id | date | precision | label override | HUD tampil | Umur |
|---|---|---|---|---|---|
| `b1` | `1999-01-05` | `day` | – | Selasa, 5 Jan 1999 | 0 |
| `b2` (awal, SD) | `2005-07-18` | `month` | – | Jul 2005 | 6 |
| `b2` (SMP, via `onDate`) | `2011-07-18` | `month` | – | Jul 2011 | 12 |
| `b2` (SMA, via `onDate`) | `2014-07-14` | `month` | – | Jul 2014 | 15 |
| `b3` | `2018-09-10` | `month` | – | Sep 2018 | 19 |
| `b4` | `2020-07-15` | `month` | `Jul 2020 – 2021` | Jul 2020 – 2021 | 21 |
| `b5` (galeri) | `2021-08-10` | `month` | – | Agu 2021 | 22 |
| `b5` (penutup, via `onDate`) | `2021-10-05` | `day` | – | Selasa, 5 Okt 2021 | 22 |

### `timelineC`

| id | date | precision | HUD tampil | Umur |
|---|---|---|---|---|
| `c1` | `2027-01-05` | `day` | Selasa, 5 Jan 2027 (transisi) | 28 |
| `c2`, `c3` | `2027-01-05` | `day` | **HUD disembunyikan total** | – |

## Status turunan (tanpa field terpisah di storage)

Sama seperti Phase 4, kantor, jabatan, status hubungan, bar HUD, dan tema visual **diturunkan** dari `step`, `progress`, dan `ledger`:

| Kondisi (`step` / `progress`) | Strip kantor HUD | Jabatan / sub HUD | Bar & chip "Menikah" | Tema layar |
|---|---|---|---|---|
| `p5_0`, `levelUp-27` | `BNI Finance` | `Op Risk Specialist` | tampil | default |
| `a1` sebelum ambil tawaran | `BNI Finance` | `Op Risk Specialist` | tampil | default |
| `a1` sesudah `progress.a1 === 'commute'`, `a2`, `a3` | `Mitsui Leasing` | `Risk Management Specialist` | tampil | default |
| `rewind` | animasi pudar → `Bandung` | pudar | sembunyi setelah glitch | default → `--vintage` |
| `b1` | `Bandung` | `Lahir Kembar` | sembunyi | `--vintage` |
| `b2` | `Taruna Bakti` | `SD` / `SMP` / `SMA` | sembunyi | `--vintage` |
| `b3` | `Unpar` | `Matematika` | sembunyi | `--vintage` |
| `b4` | `Di Rumah Aja` | `2020–2021` | sembunyi | `--vintage` |
| `b5` | `Bandung` → `JobStreet` | `Sebelum Kerja` → `5 Okt 2021` | sembunyi | `--vintage` → hitam 2 dtk |
| `c1` | – | – | sembunyi | `--mellow` |
| `c2`, `c3` | **HUD tidak dirender** | – | – | `--mellow` |

## Rewind HUD (`rewind`)

```mermaid
stateDiagram-v2
  [*] --> glitch: masuk step rewind
  glitch --> countdown: 550ms efek VHS + tape-stop (atau fade jika reducedMotion)
  countdown --> settled: angka umur 27 → 0 + tanggal mundur ke 5 Jan 1999
  settled --> [*]: 1.2s jeda atau tap → b1
```

- **Durasi glitch:** maksimal 550 ms (di bawah batas 600 ms aturan anti-pusing Phase 1).
- **Reduced motion:** glitch dan putaran angka diganti fade halus, langsung menampilkan `Sheilla, 0 th · Selasa, 5 Jan 1999`.
- **Refresh di `rewind`:** karena belum pindah ke `b1`, memutar ulang transisi dari awal lalu lanjut ke `b1`.

## Diagram: hub urutan bebas (`a2` dan `b4`)

`HomeHub` menerima daftar item, status selesai (`doneIds`), dan komponen mini-game aktif.

```mermaid
stateDiagram-v2
  [*] --> grid: buka HomeHub (tampilkan semua ikon + status ✓)
  grid --> app: tap salah satu ikon aktivitas
  app --> grid: tap "Kembali" (belum selesai, progress sub-game direset lokal)
  app --> markDone: syarat menang mini-game terpenuhi
  markDone --> grid: simpan id ke a2Done/b4Done + toast ✓
  grid --> won: semua item selesai & tap "Lanjut"
```

### Perilaku hub A2 (5 app)

| id | App | Bisa kalah? | Fails counter | Titik aman |
|---|---|---|---|---|
| `gofood` | GoMakan | ya (3 item jebakan) | `p5.fails['a2.gofood']` | masuk `a2Done` saat selesai |
| `movie` | Movie Night | gak | – | masuk `a2Done` saat selesai |
| `laundry` | Opera Sabun | ya (2x telat angkat) | `p5.fails['a2.laundry']` | masuk `a2Done` saat selesai |
| `maze` | Jalan Tikus (`MazeRoute`) | ya (macet / > Rp10rb) | `p5.fails['a2.maze']` | masuk `a2Done` saat selesai |
| `travel` | Jalan-Jalan (BSD + Jkt) | gak | – | masuk `a2Done` saat selesai |

### Perilaku hub B4 (4 aktivitas)

| id | Aktivitas | Bisa kalah? | Fails counter | Titik aman |
|---|---|---|---|---|
| `samyang` | Samyang sama Dik | ya (kepedesan mentok) | `p5.fails['b4.samyang']` | masuk `b4Done` saat selesai |
| `jogging` | Jogging sama Ajik | ya (3x kesandung) | `p5.fails['b4.jogging']` | masuk `b4Done` saat selesai |
| `study` | Belajar malem sama Jik | gak (ketiduran → bangun di jam terakhir) | – | masuk `b4Done` saat selesai |
| `bike` | Sepedaan sama Bu Ance | gak | – | masuk `b4Done` saat selesai |

- **App yang sudah selesai (`✓`):** boleh di-tap ulang kalau Ceceh mau main lagi, tapi tidak menambah duplikat ke `a2Done`/`b4Done` dan tidak menggandakan reward `ledger`.
- **Back / background saat di dalam mini-game hub:**
  - Mini-game dengan timer/aksi real-time (`gofood`, `laundry`, `samyang`, `jogging`, `study`) di-pause otomatis (atau overlay jeda lokal).
  - Mini-game turn-based/tenang (`movie`, `maze`, `travel`, `bike`) tidak perlu overlay pause paksa, cukup tombol kembali ke grid Hub jika mau keluar.
- **Skip jaring pengaman di mini-game hub:** jika sebuah app gagal ≥ 3x (`fails >= 3`), tombol `"Skip aja, Cencih ikhlas"` muncul di layar kalah sub-game tersebut dan langsung menandai app itu selesai (`assisted`).

## Diagram per chapter lainnya

| Step | `opening` | `howto` | Bisa kalah? | Pause otomatis | Titik aman di `p5.progress` |
|---|---|---|---|---|---|
| `p5_0` | – | gak | gak | gak | – |
| `a1` | – | ya (sebelum commute) | gak (tombol Tolak kabur maks 3x) | gak | `a1: 'wa' \| 'commute'` |
| `a2` | – | ya | per sub-app | per sub-app | `a2Done: string[]` |
| `a3` | – | ya | ya (Bagian 1: 3x ketahuan) | ya (Bagian 1) | `a3: 'hide' \| 'map'` |
| `b1` | – | ya | ya (2x salah pilih bayi) | gak | – |
| `b2` | – | gak | gak | gak | `b2Page: 'sd' \| 'smp' \| 'sma'` |
| `b3` | – | gak (pengantar teman dulu) | gak | gak | `b3: 'friends' \| 'lattice' \| 'award'` |
| `b4` | – | ya | per sub-aktivitas | per sub-aktivitas | `b4Done: string[]` |
| `b5` | – | gak | gak | gak | `b5: 'gallery' \| 'circle'` |
| `c1` | – | gak | gak | gak | – |
| `c2` | – | gak | gak | gak | `c2Line: number` |
| `c3` | – | gak | gak | gak | – |

### Detail mesin per chapter

1. **`a1` (WA + Commute):**
   - `wa`: chat masuk, tombol `"Tolak"` kabur saat disentuh (maks 3x, lalu mengecil hilang). Tap `"Ambil!"` → simpan `progress.a1 = 'commute'`, HUD langsung ganti ke `Mitsui Leasing` + `Risk Management Specialist`.
   - `commute`: 1 stage `CommuteRunner` mini (3 langkah dari pintu MRT ke lobi Mitsui), lalu menang dan tampil layar hasil dengan badge `"Pensiun dari Commute Neraka"`.
2. **`a3` (Surprise Cencih):**
   - `hide`: meter persiapan (0–100%). Tahan tombol `"Siapin"` untuk naik; saat state bahaya aktif (aba-aba pintu goyang ~700 ms lalu Cencih melongok), jika masih ditahan → ketahuan +1 (3x = kalah).
   - `map`: `progress.a3 = 'map'` disimpan setelah `hide` selesai. Tampil 2 pin (`PBTP` & `Hotel Aviary`). Kedua kartu dibuka → menang.
3. **`b2` (Yearbook):**
   - `sd` → `smp` → `sma`. Tiap pindah tab/halaman, memanggil `onDate` (`2005-07-18` → `2011-07-18` → `2014-07-14`) agar umur HUD naik `6 → 12 → 15`. Di `sma`, 3 kartu teman (`Dewi`, `Ades`, `Raras`) dibuka semua → tombol `"Lanjut"` aktif.
4. **`b3` (Unpar + Lattice + Paper Award):**
   - `friends`: lihat 4 kartu teman (`Gika`, `Cory`, `Monik`, `Edwin`) → lanjut ke `lattice` (`progress.b3 = 'lattice'`).
   - `lattice`: bangun pohon 3 langkah (6 cabang sederhana). Selesai → `award` (`progress.b3 = 'award'`), tampil sertifikat Paper Award penuh dengan judul asli.
5. **`b5` (MemoryGallery + Lingkaran Tertutup):**
   - `gallery`: buka 3 kenangan (Rainbow cake Disini Bakery, Bolu ketan hitam, VW Polo pergi pelan) → `circle` (`progress.b5 = 'circle'`).
   - `circle`: `onDate('2021-10-05')` → kilasan layar JobStreet Phase 1 → `"...dan sisanya kamu udah tau."` → fade to black + hening 2 detik → HUD 28 th (`2027-01-05`) muncul 1,5 dtk → lanjut ke `c1`.
6. **`c1` (Koleksi Badge):**
   - Mengumpulkan `[PHASE1_BADGE, ...career.ledger.filter(e => e.badge)]`.
   - Phase 1 tidak menulis ke `career.ledger`, jadi satu badge milestone Phase 1 (`"Lolos Verifikasi Ceceh"`) ditambahkan di awal daftar.
   - Semua badge tampil berurutan → menyatu jadi lencana `28` → mulai audio piano/akustik WebAudio → tap `"Lanjut"` (atau selesai animasi + tombol muncul) ke `c2`.
7. **`c2` (Surat Ucapan / `LetterReader`):**
   - Sumber teks: file terpisah `src/phases/phase5/letter.md` (di-import via `?raw`, di-parse per baris/paragraf).
   - State internal: indeks baris `lineIdx` (disimpan ke `progress.c2Line` setiap kali maju).
   - **Jeda klimaks:** baris `[jeda]` di `letter.md` (dipasang sebelum "Aku bangga."), input tap dikunci selama `1200 ms` (teks jeda halus, bukan error) agar ritme emosionalnya terjaga.
   - **Akhir surat:** tampil slot foto berdua (opsional, disembunyikan otomatis jika gambar gagal load / belum ada) dan tombol putar voice note (opsional; memelankan musik latar piano saat diputar, hanya dimulai setelah tap).
8. **`c3` (Penutup / `CandleEnding`):**
   - State: `lit` → `blowing` (hold pointer, 0–100% dalam 2 detik; lepas = turun pelan) → `dark` (800 ms setelah 100%) → `celebrate` (confetti multi-burst + teks akhir + tombol `"Main Lagi dari Awal"`).
   - Tidak pernah meminta izin mikrofon.

## Slot `p5` dan recovery saat refresh

Key `ceceh:v1` -> `slots.p5`:

```ts
export interface Progress {
  a1?: 'wa' | 'commute';
  a2Done?: ('gofood' | 'movie' | 'laundry' | 'maze' | 'travel')[];
  a3?: 'hide' | 'map';
  b2Page?: 'sd' | 'smp' | 'sma';
  b3?: 'friends' | 'lattice' | 'award';
  b4Done?: ('samyang' | 'jogging' | 'study' | 'bike')[];
  b5?: 'gallery' | 'circle';
  c2Line?: number;
}

export interface Saved {
  step: string;
  fails: Record<string, number>;
  progress: Progress;
}
```

| Titik refresh | Perilaku setelah halaman dimuat ulang |
|---|---|
| Tengah WA `a1` sebelum `"Ambil!"` | `step = 'a1'`, `progress.a1 = undefined` → ulang WA `a1` |
| Setelah `"Ambil!"` di `a1` | `progress.a1 = 'commute'` → langsung Stage Commute 3 langkah, HUD sudah Mitsui Leasing |
| Tengah `HomeHub` `a2` (misal 3/5 app selesai) | `a2Done` tetap 3/5 → buka grid `HomeHub` dengan 3 centang ✓, lanjutkan 2 sisanya |
| Tengah sub-game `a2` / `b4` yang belum menang | balik ke grid `HomeHub` dengan app selesai tetap aman; `fails` per app tetap tersimpan |
| Setelah `hide` di `a3` | `progress.a3 = 'map'` → langsung ke kartu PBTP & Hotel Aviary |
| Tengah `rewind` | ulang animasi rewind 10 detik → masuk `b1` |
| Tengah `b2` di halaman SMA | `progress.b2Page = 'sma'` → langsung buka halaman SMA Taruna Bakti |
| Setelah `lattice` di `b3` | `progress.b3 = 'award'` → langsung tampil sertifikat Paper Award |
| Di dalam `c2` (Surat Ucapan) | `progress.c2Line` → buka kembali tepat di baris terakhir yang sudah tampil |
| Di layar `c3` setelah lilin padam | kembali ke `c3` (lilin menyala atau siap tiup lagi, tidak perlu mengulang dari awal Phase 5) |
| Tap `"Main Lagi dari Awal"` di `c3` | memanggil `resetAll()` dan `onRestart()` di `App` → `slots` kosong, kembali ke Phase 1 `welcome` |

## Hadiah ledger (`p5.*`)

| Key ledger | Deltas / Set | Badge |
|---|---|---|
| `levelUp-27` | `set: { mental: 100 }` | – |
| `p5.a1` | `deltas: { money: 20, mental: 20 }` | `"Pensiun dari Commute Neraka"` |
| `p5.a2` | `deltas: { full: 15, money: -10, mental: 15 }` | `"Co-CEO Rumah Tangga"` |
| `p5.a3` | `deltas: { money: -15, mental: 20 }` | `"Istri Paling Niat"` |
| `p5.b1` | – | `"Kembar Identik"` |
| `p5.b2` | – | `"Alumni Taruna Bakti"` |
| `p5.b3` | – | `"Matematikawan Beneran"` |
| `p5.b4` | – | `"Survivor Lockdown"` |
| `p5.b5` | – | `"Yang Paling Disayang"` |

*Catatan:* `p5.b1`–`p5.b5` tidak mengubah bar `Kenyang/Saldo/Mental` di masa 2026 karena itu kilas balik masa lalu, tetapi tetap mencatat badge ke `career.ledger` sehingga `c1` Koleksi Badge dapat menampilkan seluruh perjalanan Phase 1–5 dari satu sumber data.

## Cek otomatis yang wajib masuk unit test (`phase5.test.ts`)

- `validateTimeline(timelineA)` dan `validateTimeline(timelineB)` kosong error.
- `planSteps(timelineA, START_AGE)` menyisipkan `levelUp-27` tepat sebelum `a1` (`2026-01-19` → `getAge = 27`).
- `getAge` pada tanggal kunci Phase 5: `2025-12-15` → `26`, `2026-01-05` → `27`, `2026-01-19` → `27`, `2026-10-22` → `27`, `1999-01-05` → `0`, `2021-10-05` → `22`, `2027-01-05` → `28`.
- `weekday` pada `2026-10-22` adalah `Kamis` (`Kamis, 22 Okt 2026`), `1999-01-05` adalah `Selasa`, `2027-01-05` adalah `Selasa`.
- `hydrate` dengan data kosong/rusak tidak crash dan jatuh aman ke `p5_0`.
- Judul sertifikat Paper Award di copy sama persis karakter per karakter dengan judul asli dari Gilang.
- Parser `letter.md` mendukung 2 versi / blok teks dan membaca penanda `[jeda]` dan baris `pakai: pendek | lengkap`.
- Tidak ada angka gaji, logo brand, atau izin mikrofon di kode Phase 5.

## Perubahan saat build

- **`circle` jadi step sendiri** (setelah `b5`, sebelum `c1`), bukan sub-bagian `b5`. Hasil stiker B5 tampil dulu, baru kilasan JobStreet, hening 2 dtk, HUD 28 th. Refresh di `circle` mutar ulang urutannya. `progress.b5` gak dipakai.
- **Fail per app hub** disimpan di `fails['a2.gofood']`, `fails['b4.samyang']`, dst. Chapter hub (`a2`, `b4`) sendiri gak bisa kalah dan gak auto-pause; mini-game di dalamnya juga gak ikut pause pas app ke background.
- **Lattice (B3):** tap titik yang kedip, tiap titik numbuhin cabang naik dan turun. Total 6 tap, tanpa tombol ↑↓.
- **Jeda surat:** baris setelah `[jeda]` baru bisa di-tap 2 dtk setelah baris sebelumnya muncul (baris biasa 0,65 dtk).
- **Foto dan voice note opsional:** taruh file di `public/p5/kita.jpg` dan `public/p5/surat.m4a`. Kalau file gak ada, slotnya gak muncul.
- **`c3` setelah refresh:** lilin nyala lagi, tinggal tiup ulang.
- **"Main Lagi dari Awal":** konfirmasi dulu, lalu `resetAll()` + reload halaman ke Phase 1.
- **HUD:** prop baru `hideBars` (flashback dan `circle`). Tema `--vintage`, `--mellow`, `--night` dipasang di `<main>`.
- **Musik:** disintesis di `src/phases/phase5/music.ts` (`warm` buat flashback, `piano` buat C1–C3). Mati otomatis waktu voice note diputar.
