# Phase 2 · State Machine

Checkpoint 2 dari 5. Dasarnya beat sheet revisi 3 (`01-beat-sheet.md`).

## Arsitektur yang dikunci di sini

- **Dua lapis mesin.** Mesin phase ngatur urutan (intro → chapter → level up → rapor). Mesin chapter ngatur satu mini-game (judul → instruksi → main → hasil). Kelima chapter jalan di atas mesin chapter yang sama, bedanya cuma isi mini-game-nya.
- **Data karier lintas phase.** Bar status, stiker, dan umur terakhir yang dirayain disimpan di slot `career`, bukan di slot `phase2`. Phase 3 dan seterusnya nerusin slot yang sama, jadi HUD gak pernah reset antar phase.
- **Timeline = data.** Tiap chapter punya `date` (ISO) dan `precision` (`day` atau `month`). Umur, label tanggal di HUD, dan kapan level up muncul semuanya dihitung dari data ini, gak ada yang ditulis manual.
- **Mini-game gak disimpan di tengah jalan.** Refresh di tengah main = ulang chapter dari kartu judul. Yang disimpan cuma hal yang bikin ulangnya lebih ramah (jumlah kalah, opening yang udah ditonton, pin kost terakhir).

## Diagram: phase

```mermaid
stateDiagram-v2
  [*] --> intro: dari Phase 1 "Masuk kantor"
  intro --> chapter: HUD siap
  chapter --> levelUp: chapter selesai & tanggal chapter berikutnya lewat 5 Jan
  chapter --> chapter: chapter selesai, gak lewat 5 Jan
  levelUp --> chapter: bonus diterapkan
  chapter --> rapor: chapter terakhir selesai
  rapor --> hook: rapor selesai animasi
  hook --> [*]: tap "Buka JobStreet" → Phase 3
```

Urutan dengan timeline sekarang: `intro → ch1 → ch2 → ch3 → levelUp(23) → ch4 → ch5 → rapor → hook`.

## Diagram: chapter

```mermaid
stateDiagram-v2
  [*] --> title
  title --> opening: punya opening & belum ditonton
  title --> howto: gak punya opening / udah ditonton
  opening --> howto: selesai atau di-tap skip
  howto --> playing: 3 dtk atau tap
  playing --> paused: tombol back / app ke background
  paused --> countdown: "Lanjut"
  countdown --> playing: 3-2-1
  paused --> title: "Ulang chapter"
  playing --> won: syarat menang
  playing --> lost: syarat kalah
  lost --> howto: "Coba lagi" (difficulty dihitung ulang)
  lost --> won: "Skip aja, Cencih ikhlas" (muncul mulai kalah ke-3)
  won --> result
  result --> [*]: "Lanjut"
```

Ch4 (kost) gak punya `lost`. Mesinnya sama, tapi `playing` di Ch4 adalah urutan pin, bukan mini-game berwaktu, jadi gak ada `paused` otomatis saat app ke background.

## Konteks (data yang dibawa mesin)

### Slot `career` (lintas phase)

| Field | Tipe | Fungsi |
|---|---|---|
| `ledger` | daftar `{id, deltas, badge?, assisted?}` | catatan tiap kejadian yang ngubah bar atau ngasih stiker, berurutan |

Bar status **gak disimpan sebagai angka**. Nilainya dihitung ulang dari `ledger`: mulai Kenyang 60 / Saldo 50 / Mental 70, terus tiap entri diterapkan berurutan dan dikunci di 10–100. Alasannya: kalau refresh terjadi tepat setelah bonus diterapkan, entri dengan `id` yang sama gak bakal dicatat dua kali. Bonus gak pernah dobel, bar gak pernah ngaco.

### Slot `phase2`

| Field | Tipe | Disimpan? | Fungsi |
|---|---|---|---|
| `step` | id langkah (`intro`, `ch1`…`ch5`, `levelUp-23`, `rapor`, `hook`) | ya | titik resume |
| `fails[chapterId]` | angka | ya | difficulty tetap turun walau refresh |
| `openingSeen[chapterId]` | bool | ya | opening Ch1 gak diputar ulang tiap retry |
| `kostPin` | 0–5 | ya | Ch4 lanjut dari pin terakhir |
| skor, posisi, timer mini-game | – | tidak | sengaja, mini-game pendek |

## Timeline & umur

```ts
getAge(dateISO: string): number   // lahir 1999-01-05, dihitung dari tahun/bulan/hari, tanpa jam & zona waktu
```

| Input | Harus keluar |
|---|---|
| 2021-10-05 | 22 |
| 2022-01-04 | 22 |
| 2022-01-05 | 23 |
| 2022-12-01 | 23 |
| 2023-01-05 | 24 |
| 2027-01-05 | 28 |

- Tanggal di-parse dari string, bukan `new Date()`, supaya gak geser sehari karena zona waktu iPhone.
- **Level up diturunkan, bukan ditulis.** `planSteps(timeline, umurAkhirPhaseSebelumnya)` jalan sekali saat phase dibuka dan nyisipin `levelUp` sebelum chapter pertama yang ngelewatin tiap ulang tahun. Gak perlu nyimpen "umur terakhir yang dirayain": urutannya selalu sama, dan bonusnya dijaga `ledger`.
- **Validator (jalan di unit test, bukan di HP):** tanggal chapter harus naik; chapter dengan `precision: month` gak boleh di bulan Januari (umurnya ambigu); label HUD untuk `month` gak boleh nampilin hari.

## Path benar

| Dari | Event | Ke | Disimpan |
|---|---|---|---|
| offer (Phase 1) | TAP_MASUK_KANTOR | intro | `app.current = phase2`, `step = intro` |
| intro | TAP "Mulai kerja" (muncul setelah bar selesai ngisi) | ch1.title | `step = ch1` |
| chN menang | layar hasil tampil | chN.result | entri `p2.chN` masuk `ledger` saat itu juga, jadi bar berubah di layar hasil |
| chN.result | TAP_LANJUT | chapter berikutnya atau levelUp | `step` maju |
| levelUp | tap kue (tiup lilin) | levelUp, bonus tampil | entri `levelUp-23` di `ledger` |
| levelUp | TAP_LANJUT | ch4.title | `step = ch4` |
| ch5.result | TAP_LANJUT | rapor | `step = rapor` |
| rapor | animasi stiker selesai | hook | `step = hook` |
| hook | TAP_BUKA_JOBSTREET | Phase 3 | `app.current = phase3` (atau placeholder kalau Phase 3 belum ada) |

## Kalah, retry, difficulty

| `fails` | Difficulty | Yang muncul di layar kalah |
|---|---|---|
| 0–1 | normal | lelucon kalah + "Coba lagi" |
| 2–3 | mudah | + coretan "Udah Cencih gampangin, jangan bilang siapa-siapa" (sekali, pas pertama turun) |
| 3 ke atas | mudah | + tombol kecil "Skip aja, Cencih ikhlas" |
| 4 ke atas | sangat mudah | sama |

- `fails` naik begitu layar kalah tampil, bukan pas tombol di-tap. Jadi refresh di layar kalah tetap kehitung.
- Skip = menang dengan `assisted: true`. Stiker tetap dapat, bar tetap berubah, Rapor nampilin tanda kecil "(dibantu)".
- Bar status gak berubah pas kalah, kecuali efek di dalam mini-game (misal Mental −5 kena popup Gisong). Efek itu cuma visual sampai chapter menang, yang masuk `ledger` cuma hasil akhir chapter. Kalah gak pernah ngurangin bar secara permanen.

Arti difficulty per chapter:

| Chapter | Normal | Mudah | Sangat mudah |
|---|---|---|---|
| Ch1 wejangan | numpuk 5 = kalah, gelembung jumbo 3 tap | gelembung lebih jarang & lambat, jumbo 1 tap | numpuk 8 = kalah |
| Ch2 Gisong | 3 jalur, kena 3x kalah | 2 jalur, popup lebih jarang | 2 jalur, kena 5x kalah |
| Ch3 mie ayam | 4 daun bawang = kalah | jatuh lebih pelan, mangkok lebih lebar | daun bawang jarang banget |
| Ch5 badminton | 3 miss = kalah | zona hijau lebih besar, kecepatan naik pelan | butuh 5 pukulan, bukan 8 |

## Refresh, tutup tab, buka lagi

| Posisi saat refresh | Buka ulang ke | Catatan |
|---|---|---|
| intro | intro | animasi HUD diputar lagi, 4 dtk |
| chapter, layar judul / opening / howto | judul chapter itu | opening dilewati kalau `openingSeen` |
| chapter, lagi main | judul chapter itu | progres mini-game hilang, `fails` tetap |
| chapter, layar kalah | judul chapter itu | `fails` udah naik |
| chapter, layar hasil (belum tap Lanjut) | layar hasil chapter itu | entri `ledger` udah ada, jadi langsung buka layar hasil tanpa main ulang; bar gak berubah lagi |
| Ch4, di tengah pin | peta, pin berikutnya setelah `kostPin` aktif | pin yang udah lewat tampil dengan stempel DITOLAK |
| levelUp | levelUp | kalau entri `levelUp-23` udah ada di `ledger`, bonus gak dicatat dua kali |
| rapor / hook | rapor | animasi diputar lagi, gak ada efek samping |

Toast kecil "Lanjut dari Chapter N ya, Ceh" muncul sekali saat buka ulang di tengah Phase 2 (pakai prop `resumed`).

## Back button & app ke background

| Posisi | Tombol back (swipe dari pinggir / tombol browser) | App ke background / layar dikunci |
|---|---|---|
| lagi main (Ch1, Ch2, Ch3, Ch5) | `paused`: overlay "Lanjut" / "Ulang chapter" | `paused` otomatis, lanjut pakai hitung mundur 3-2-1 |
| Ch4 | gak ngapa-ngapain (layar tetap) | gak ngapa-ngapain |
| judul, howto, hasil, levelUp, rapor | gak ngapa-ngapain | timer animasi lanjut normal |
| `paused` | sama dengan tap "Lanjut" | tetap `paused` |

Back gak pernah ngeluarin pemain dari game atau mundur ke chapter sebelumnya. Pakai guard yang sama dengan Phase 1 (`useBackHandler`).

## Pengaman lain

- **Tap dobel:** tombol "Lanjut", "Coba lagi", dan "Skip" mati setelah tap pertama sampai transisi selesai, supaya chapter gak kelewat dua.
- **Multi-touch:** mini-game cuma baca satu jari (pointer pertama). Jari kedua diabaikan.
- **Reduced motion:** mini-game tetap jalan (itu inti game), tapi efek tambahan dimatiin: goyang layar jadi kedip garis merah, kolom cahaya level up jadi fade, confetti dikurangin.
- **Audio:** sfx pakai sistem dari Phase 1. Sirene Ch2 dibatesin maksimal 2 detik.
- **Ukuran layar:** area main dihitung dari tinggi layar dikurangi HUD tipis, minimal 480 px. Di bawah itu (iPhone SE dengan bar Safari kebuka), elemen mini-game diskalakan, bukan dipotong.

## Main ulang

Gak ada tombol ulang chapter yang udah menang di Phase 2. "Main ulang" tetap di phase terakhir, sesuai keputusan Phase 1. `?reset=1` tetap jadi jalan pintas buat testing.

## Perubahan saat build (checkpoint 4)

- Hadiah chapter masuk `ledger` begitu layar hasil tampil, bukan saat tap Lanjut. Bar jadi kelihatan berubah di layar hasil, dan refresh di layar hasil langsung balik ke layar hasil.
- `celebratedAge` dihapus. Level up diturunkan ulang dari timeline tiap phase dibuka.
- Intro pakai tombol "Mulai kerja" (muncul setelah 2,4 dtk), bukan pindah otomatis.

## Keputusan checkpoint 2

- Bar dihitung dari `ledger`, bukan disimpan sebagai angka. Ini satu-satunya cara bonus level up dan hasil chapter gak bisa dobel saat refresh.
- Efek bar di dalam mini-game cuma visual, yang permanen cuma hasil akhir chapter. Kalah gak pernah ngurangin bar.
- Difficulty punya tiga tingkat (normal, mudah, sangat mudah), turun di kalah ke-2 dan ke-4. Skip muncul mulai kalah ke-3.
- Refresh di tengah mini-game = ulang dari judul chapter. Pengecualian Ch4, yang lanjut dari pin terakhir.
- App ke background = pause otomatis + hitung mundur, karena runner dan rally timing gak adil kalau jalan pas layar mati.
