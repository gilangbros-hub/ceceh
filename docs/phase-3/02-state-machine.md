# Phase 3 · State Machine

Checkpoint 2 dari 5. Dasarnya beat sheet revisi 4 (`01-beat-sheet.md`). Phase 3 jalan di atas mesin yang sama dengan Phase 2 (`docs/phase-2/02-state-machine.md`): mesin phase + mesin chapter (`ChapterShell`), slot `career` dengan `ledger`, `planSteps`, difficulty tiga tingkat, back guard. Dokumen ini cuma nulis yang baru atau beda.

## Yang baru dibanding Phase 2

- **Langkah pembuka bukan intro, tapi JobStreet.** Komponen `components/jobstreet` dipakai lagi dengan config baru (`jobstreet2022`). HUD baru muncul setelah diterima.
- **Dua langkah yang bukan chapter:** `nineDays` (transisi 9 hari, ada mini-game "Melek" yang gak bisa kalah) dan `register` (Risk Register, pengganti Rapor).
- **Dua mini-game tanpa waktu:** Ch5 (rangkai chat) giliran-giliran, jadi gak perlu pause otomatis. Ch4 (lembur) punya cutscene di tengah yang nahan loop.
- **Bonus level up 24 dan 25** ditambah ke `levelUpBonus` di `components/career/copy.ts`, jadi bisa dipakai siapa pun yang ngelewatin umur itu.

## Diagram: phase

```mermaid
stateDiagram-v2
  [*] --> jobstreet: dari Rapor Phase 2 "Buka JobStreet"
  jobstreet --> chapter: diterima BAF, tap "Masuk kantor"
  chapter --> levelUp: tanggal chapter berikutnya lewat 5 Jan
  chapter --> chapter: chapter selesai, gak lewat 5 Jan
  levelUp --> chapter: bonus diterapkan
  chapter --> nineDays: Ch5 selesai
  nineDays --> register: kalender sampai 2 Jun 2024
  register --> hook: stempel DITERIMA mendarat
  hook --> [*]: tap "Buka email" → Phase 4
```

Urutan dengan timeline sekarang (dihitung `planSteps`, bukan ditulis tangan):

`jobstreet → ch1 → levelUp-24 → ch2 → ch3 → ch4 → levelUp-25 → ch5 → nineDays → register → hook`

## Timeline

| id | date | precision | HUD | Umur |
|---|---|---|---|---|
| `ch1` | 2022-12-12 | month | Des 2022 | 23 |
| `ch2` | 2023-06-15 | month | Jun 2023 | 24 |
| `ch3` | 2023-08-18 | month | Agu 2023 | 24 |
| `ch4` | 2023-11-22 | month | Nov 2023 | 24 |
| `ch5` | 2024-05-24 | day | Jumat, 24 Mei 2024 | 25 |
| `nineDays` | 2024-05-27 | day | Senin, 27 Mei 2024 → loncat ke 2 Jun | 25 |
| `register` (END) | 2024-06-02 | day | Minggu, 2 Jun 2024 | 25 |

- `START_AGE = getAge('2022-12-01')` = 23, sama dengan umur keluar Phase 2.
- `nineDays` ikut timeline biar HUD-nya bener, tapi `planSteps` cuma ngasih `kind: 'chapter'`. Phase 3 yang mutusin komponennya beda (lihat bawah).
- Tes `getAge` tambahan: 2023-01-04 → 23, 2023-01-05 → 24, 2024-05-24 → 25, 2024-06-02 → 25.
- Validator yang sama tetap jalan: tanggal naik, gak ada `month` di Januari.

## Diagram: chapter

Sama dengan Phase 2 (title → opening → howto → playing ⇄ paused → lost/won → result). Bedanya per chapter:

| Chapter | `opening` | `lost` | Pause otomatis saat app ke background | Cutscene di tengah |
|---|---|---|---|---|
| Ch1 Kamus Bro Yuls | gak ada | 3 salah | ya (ada timer per soal) | gak ada |
| Ch2 Kelas | gak ada | ketahuan 3x | ya | gak ada |
| Ch3 Geng Jus | gak ada | salah 3x | ya (gelembung pesanan pakai waktu) | gak ada |
| Ch4 Lembur | gak ada | salah sortir 5x, cuma sebelum 22.00 | ya | jam 22.00: radio + air mata, nunggu tap |
| Ch5 Chat | gak ada | 3 jebakan | **gak** (giliran, gak ada waktu) | nunggu balasan 19.38 → 20.44 |

### Ch4 Lembur, lebih rinci

```mermaid
stateDiagram-v2
  [*] --> sorting: 18.00
  sorting --> sorting: berkas benar / jus / geng bantu
  sorting --> scattered: salah sortir ke-5
  scattered --> lost
  sorting --> cry: jam 22.00
  cry --> rescue: tap kartu "Nangis dulu, abis itu pulang"
  rescue --> won: geng beresin sisa berkas, jam 23.00
```

- Setelah `cry`, chapter gak bisa kalah lagi.
- Kalah = mulai lagi dari jam bulat terakhir yang udah lewat (19.00, 20.00, atau 21.00), bukan dari 18.00. Ini koreksi beat sheet, yang nulis "dari jam 22.00" padahal jam 22.00 itu titik aman. Jamnya cuma disimpan di memori: refresh = mulai dari judul chapter.
- Selama `cry`, loop berhenti total. Back dan app ke background gak ngapa-ngapain, layar nunggu tap.
- Bar Mental yang turun selama main cuma visual, sama dengan aturan Phase 2.

### Ch5 Chat, lebih rinci

```mermaid
stateDiagram-v2
  [*] --> composing
  composing --> composing: tap kepingan asli (masuk ke kolom ketik)
  composing --> trap: tap kepingan jebakan
  trap --> composing: kepingan mental balik, meteran loncat
  trap --> lost: jebakan ke-3
  composing --> sent: 5 kepingan asli lengkap, tap kirim
  sent --> waiting: jam lari 19.38 → 20.44
  waiting --> replies: balasan Cencih + balasan Sheilla 20.45
  replies --> won: tap
```

- Kepingan asli yang ditap duluan tapi bukan urutan berikutnya: gak dihitung salah, cuma goyang dan balik. Yang dihitung salah cuma jebakan.
- `waiting` dan `replies` adalah cutscene yang bisa di-tap buat cepetin, bukan dilewati.

## Langkah non-chapter

### `jobstreet`

| Event | Ke | Disimpan |
|---|---|---|
| masuk dari Phase 2 | daftar lowongan, tanggal header "Des 2022" | `app.current = phase3`, `step = jobstreet` |
| lamar BAF | surat diterima | – |
| tap "Masuk kantor" | `ch1.title`, HUD turun dari atas dengan strip BAF | `step = ch1` |

- Cuma satu lowongan (BAF, Risk Management Junior Specialist), jadi gak ada surat tolak dan `rejected` selalu kosong. Field-nya tetap dioper biar komponen gak perlu diubah.
- Refresh di mana pun di dalam JobStreet = balik ke daftar lowongan.

### `nineDays`

```mermaid
stateDiagram-v2
  [*] --> call: 22.00 → 05.00
  call --> melek: auto 8 dtk atau tap
  melek --> calendar: 25 tap
  calendar --> [*]: 28 Mei → 2 Jun, tap "Lanjut"
```

- **Melek dihitung dari jumlah tap, bukan waktu.** Mata pelan-pelan nutup, tapi merem total gak bikin kalah, cuma nunggu tap lagi. Jadi gak perlu pause, gak perlu difficulty, gak ada `lost`.
- Gak pakai `ChapterShell` (gak ada kartu judul bernomor, gak ada stiker). Komponen sendiri, cuma pakai back guard.
- Gak ada entri `ledger`. Refresh = mulai lagi dari `call`.
- HUD: tanggal mulai "Senin, 27 Mei 2024", di bagian `calendar` angkanya ganti tiap ketukan sampai "Minggu, 2 Jun 2024". Umur tetap 25.

### `register` dan `hook`

| Event | Ke | Disimpan |
|---|---|---|
| masuk | dokumen naik, baris diisi satu-satu, stiker Phase 3 nempel | `step = register` |
| animasi selesai | stempel DITERIMA mendarat, lalu notifikasi Kreditplus turun | `step = hook` |
| tap "Buka email" | Phase 4 (placeholder dulu) | `app.current = phase4` |

Refresh di `register` atau `hook` = `register` diputar ulang, gak ada efek samping.

## Konteks

### Slot `career`

Gak berubah. Entri Phase 3 pakai prefix `p3.` (`p3.ch1` … `p3.ch5`). Level up tetap `levelUp-24` dan `levelUp-25`, tanpa prefix, karena satu umur cuma bisa dirayain sekali di seluruh game.

HUD dan Register cuma nampilin stiker dengan prefix `p3.`. Stiker Phase 2 tetap ada di `ledger`, gak ilang, cuma gak ditempel di kartu BAF.

### Slot `p3`

| Field | Tipe | Disimpan? | Fungsi |
|---|---|---|---|
| `step` | `jobstreet`, `ch1`…`ch5`, `levelUp-24`, `levelUp-25`, `nineDays`, `register`, `hook` | ya | titik resume |
| `fails[chapterId]` | angka | ya | difficulty tetap turun walau refresh |
| progres mini-game, jam lembur, isi kolom chat | – | tidak | sengaja, semuanya di bawah 75 dtk |

`openingSeen` dan `kostPin` gak ada di Phase 3.

## Hadiah (masuk `ledger` saat layar hasil tampil)

| id | Kenyang | Saldo | Mental | Stiker |
|---|---|---|---|---|
| `p3.ch1` | | +10 | −5 | Lulus Kamus Bro Yuls, Xixixi |
| `levelUp-24` | set 100 | | | – |
| `p3.ch2` | | | +10 | Satu Kelas, Nol Obrolan |
| `p3.ch3` | +15 | −10 | +15 | Bendahara Geng Jus |
| `p3.ch4` | −10 | | +20 | Survivor Lembur RMC |
| `levelUp-25` | | | set 100 | – |
| `p3.ch5` | | | +15 | Modus Sertifikat, Sukses |

## Difficulty per chapter

| Chapter | Normal | Mudah (kalah ke-2) | Sangat mudah (kalah ke-4) |
|---|---|---|---|
| Ch1 Kamus | 3 pilihan, timer 6 dtk, 3 salah = kalah | 2 pilihan, timer 9 dtk | gak ada timer |
| Ch2 Kelas | guru balik badan dengan aba-aba 0,6 dtk | aba-aba 1 dtk, balik lebih jarang | ketahuan 5x baru kalah |
| Ch3 Jus | pesanan tampil 2 dtk, 6 buah | tampil 3,5 dtk, 4 buah | pesanan tetap kelihatan kecil di pojok |
| Ch4 Lembur | berkas tiap 1,4 dtk, label teks | tiap 2 dtk, label berwarna | salah 8x baru berceceran |
| Ch5 Chat | 3 jebakan | 1 jebakan, kepingan berikutnya berdenyut | jebakan gak ada |

Skip ("Cencih ikhlas") tetap muncul mulai kalah ke-3, sama dengan Phase 2.

## Back button & app ke background

| Posisi | Back | Background |
|---|---|---|
| JobStreet | perilaku komponen JobStreet (detail → daftar, daftar → toast) | gak ngapa-ngapain |
| main Ch1–Ch4 | `paused` | `paused` + hitung mundur 3-2-1 |
| Ch4 `cry` | gak ngapa-ngapain | gak ngapa-ngapain |
| main Ch5 | gak ngapa-ngapain | gak ngapa-ngapain |
| `nineDays`, level up, register, hook | gak ngapa-ngapain | gak ngapa-ngapain |

## Refresh

| Posisi | Buka ulang ke |
|---|---|
| JobStreet | daftar lowongan |
| chapter, sebelum menang | judul chapter itu, `fails` tetap |
| chapter, layar hasil | layar hasil itu (entri `ledger` udah ada) |
| level up | level up, bonus gak dobel |
| `nineDays` | awal `nineDays` (telponan) |
| `register` / `hook` | `register` |

Toast "Lanjut dari Chapter N ya, Ceh" sama dengan Phase 2.

## Pengaman khusus Phase 3

- **Teks chat asli gak boleh diubah.** Kepingan dan balasan di Ch5 dicek di unit test: kalau digabung harus sama persis dengan pesan di screenshot, termasuk "kuliat", "yaa", "ajaaa", dan emoji 🙏.
- **Gak ada audio lagu.** Ch4 cuma nampilin judul "Locked Out of Heaven" di layar radio. Sfx pakai sistem yang ada.
- **Emoji 🙏** dirender sebagai teks. Di iPhone itu emoji Apple, aman. Di smoke test Chromium boleh beda bentuk.
- **Tap cepat di Melek:** tiap tap dihitung, gak ada debounce. Yang dibatesin cuma tombol "Lanjut" (pakai `once` dari `ChapterShell`).

## Perubahan saat build (checkpoint 4)

- `hook` gak jadi langkah tersimpan sendiri. Notifikasi Kreditplus muncul di dalam layar Register (sama dengan Rapor Phase 2), jadi refresh di mana pun di situ balik ke Register.
- Setelah JobStreet bilang HIRED ada layar sambutan "Era BAF" dengan tombol "Masuk kantor", dan di situ HUD turun pertama kali. Layar ini cuma di memori: refresh = balik ke daftar lowongan.
- Ch1: syarat menang ditulis jadi "8 soal selesai dengan salah kurang dari 3" (sama dengan "6 benar"). Waktu habis dihitung salah. Soal terakhir (BAF) selalu nunjukin jawaban asli plus stempel, benar atau salah.
- Ch5: kepingan jebakan ilang begitu pesan lengkap, biar kolom ketik gak kedesek. Tap di area chat pas nunggu balasan langsung lompat ke 20.44.
- `ChapterShell` dapat prop `pausable`. Ch5 pakai `false`.
- `levelUpBonus` sekarang bisa bawa `cencih` sendiri per umur.

## Keputusan checkpoint 2

- Phase 3 pakai kerangka Phase 2 tanpa ubah arsitektur. Yang ditambah: config JobStreet kedua, bonus level up 24 dan 25, dua komponen langkah (`NineDays`, `Register`), lima chapter.
- `nineDays` gak bisa kalah dan gak ngasih stiker. Melek dihitung dari tap, jadi aman walau HP dikunci di tengah.
- Ch4: kalah balik ke jam bulat terakhir, bukan ke 18.00. Setelah jam 22.00 gak bisa kalah.
- Ch5 gak pause otomatis karena giliran, bukan waktu.
- HUD dan Register cuma nampilin stiker Phase 3.
- Phase 4 placeholder dibikin di build Phase 3 supaya tombol "Buka email" gak buntu.
