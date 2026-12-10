# Phase 1 · State Machine

Checkpoint 2 dari 5. Nama beat (B1, B2, …) merujuk ke `01-beat-sheet.md`. Copy lelucon di sini masih arah, teks finalnya di copy deck.

## Arsitektur yang dikunci di sini

- **Satu mesin per phase.** Phase 1 punya mesin sendiri (`phase1`). Phase 2 dan 3 nanti mesin baru, Phase 1 gak disentuh.
- **Router di atasnya cuma tahu tiga hal:** phase mana yang aktif, phase mana yang selesai, dan tombol "lanjut" di akhir phase membuka phase berikutnya.
- **Mesin JobStreet itu sub-mesin reusable.** Phase 1 dan Phase 3 sama-sama memakainya dengan data berbeda (tanggal, daftar lowongan, perusahaan target, isi surat hasil). Phase 1 cuma mengisi konfigurasi.
- **Status yang sebentar (transient) gak disimpan.** Loading, animasi, dan layar error cuma ada di memori. Yang disimpan cuma milestone dan flag troll.

## Diagram

```mermaid
stateDiagram-v2
    [*] --> welcome
    welcome --> identityPrompt: TAP_THANKS (unlock audio)

    state identityPrompt {
        [*] --> choosing
        choosing --> notCecehError: PICK_RADEN [dodges = 0, error belum tampil]
        notCecehError --> choosing: DISMISS / 2,5 dtk
        choosing --> choosing: TOUCH_RADEN [dodges < 3] / dodges++
        choosing --> radenGone: TOUCH_RADEN [dodges = 3]
        radenGone --> radenGone
    }
    identityPrompt --> identityOk: PICK_CECEH
    identityOk --> form: 800 ms

    state form {
        [*] --> editing
        editing --> citySheet: OPEN_CITY
        citySheet --> editing: CONFIRM_CITY / CANCEL
        editing --> dateSheet: OPEN_DATE
        dateSheet --> editing: CONFIRM_DATE / CANCEL [bukan 5 Jan, atau troll sudah]
        dateSheet --> itsJojo: CONFIRM_DATE [5 Jan, jojoTrollSeen = false]
        itsJojo --> editing: 1,5 dtk (tanggal tetap terisi)
        editing --> checking: SUBMIT [semua terisi]
        checking --> realWrong: ada field salah
        realWrong --> editing: otomatis / tap
    }
    form --> fakeWrong: SUBMIT benar [fakeWrong belum pernah]
    form --> storyIntro: SUBMIT benar [fakeWrong sudah pernah]
    fakeWrong --> jojoPunchline: TAP_RETRY (aktif setelah 800 ms)
    jojoPunchline --> storyIntro: TAP_CONTINUE
    storyIntro --> timeTravel: TAP_NEXT
    timeTravel --> jobstreet: animasi selesai

    state jobstreet {
        [*] --> list
        list --> detail: OPEN_JOB(id)
        detail --> list: BACK
        detail --> applying: APPLY(id)
        list --> applying: APPLY(id)
        applying --> rejected: id ≠ target
        applying --> hired: id = target
        rejected --> list: TAP_BACK_TO_LIST / BACK
    }
    hired --> offer: 2 dtk setelah confetti
    offer --> phase2: TAP_MASUK_KANTOR
```

## Konteks (data yang dibawa mesin)

| Field | Tipe | Disimpan? | Fungsi |
|---|---|---|---|
| `radenErrorSeen` | bool | ya | layar "Ini bukan ceceh" cuma tampil sekali |
| `radenDodges` | 0–3 | ya | tombol raden tetap hilang setelah refresh |
| `identityPassed` | bool | ya | lewati B2–B3 saat buka ulang |
| `form.city / day / month / year` | nilai | tidak | sengaja gak disimpan, form-nya pendek |
| `wrong.city / date / year` | angka | ya | hint tetap muncul walau refresh, biar gak stuck |
| `jojoTrollSeen` | bool | ya | troll "ITU JOJO!!" saat pilih 5 Januari cuma sekali |
| `pickedThreeJan` | bool | ya | tambahan kalimat di punchline B5 |
| `fakeWrongSeen` | bool | ya | troll "SALAH!" palsu cuma sekali |
| `rejected` | daftar id | ya | badge "Cocok buat kamu" + catatan penolakan |
| `hired` | bool | ya | phase 1 selesai |
| `milestone` | enum | ya | titik resume (lihat tabel resume) |

## Path benar

| Dari | Event | Ke | Catatan |
|---|---|---|---|
| welcome | TAP_THANKS | identityPrompt | unlock audio, bunyi "ding" |
| identityPrompt | PICK_CECEH | identityOk → form | simpan `identityPassed` |
| form | SUBMIT (Bandung, 5, Januari, 1999) | fakeWrong | troll B5 |
| fakeWrong | TAP_RETRY | jojoPunchline | tambahan kalimat kalau `pickedThreeJan` |
| jojoPunchline | TAP_CONTINUE | storyIntro | simpan milestone `story` |
| storyIntro | TAP_NEXT | timeTravel → jobstreet.list | simpan milestone `jobstreet` |
| jobstreet | APPLY(bca-finance) | applying → hired | simpan `hired`, milestone `offer` |
| offer | TAP_MASUK_KANTOR | phase2 | atau placeholder kalau Phase 2 belum ada |

## Path salah dan kesempatan lelucon

Validasi jawaban salah dicek saat SUBMIT. Satu-satunya pengecualian adalah troll "ITU JOJO!!", yang muncul saat milih 5 Januari di picker. Itu troll, bukan validasi, dan gak mengunci apa pun. Urutan prioritas kalau ada beberapa yang salah: tanggal 3 Januari dulu, lalu kota, tanggal lain, tahun. Semua field yang salah ditandai merah, tapi lelucon yang muncul cuma satu, yaitu yang prioritasnya paling tinggi, biar gak numpuk.

### Identitas (B3)

| Kondisi | Respon | Lelucon (arah) |
|---|---|---|
| Pilih raden, pertama kali | layar error merah, shake, glitch | "Ini mah KTP-nya, bukan Ceceh-nya" |
| Sentuh raden, dodge 1–2 | tombol kabur | tiap kabur, label tombolnya berubah ("Punten…", "Ih maksa") |
| Sentuh raden, dodge 3 | tombol jatuh, "Enyaa!!" berdenyut | label terakhir sebelum jatuh |
| Tap di luar popup / swipe down | popup gak bisa ditutup, goyang kecil | – |

### Form (B4)

| Kondisi | Hitungan | Respon 1x salah | Hint 2x salah | 3x salah ke atas |
|---|---|---|---|---|
| Konfirmasi 5 Januari di picker (benar), pertama kali | tidak dihitung, `jojoTrollSeen` | **"ITU JOJO!!"** layar penuh, flash + shake, 1,5 dtk, tanggal tetap terisi, dicoret "Jojo?" di Kartu Tanda Ceceh | – | – |
| Tanggal = 3 Januari (saat submit) | `wrong.date` +1, `pickedThreeJan` | "Nah itu mah BENERAN ultah Jojo" | "Clue: yang tadi dibilang Jojo itu justru bener" | angka 5 di picker diberi titik |
| Tanggal hampir (4 atau 6 Jan) | `wrong.date` +1 | "Nyaris, tapi nyaris gak dapet kado" | sama dengan di atas | sama |
| Tanggal lain (bulan salah dll.) | `wrong.date` +1 | ledekan umum | "Clue: awal tahun, pas orang masih semangat resolusi" | titik di Januari dan 5 |
| Kota tetangga Bandung (Cimahi, Sumedang, dll.) | `wrong.city` +1 | "Deket, tapi bukan" | "Clue: kota kembang" | Bandung diberi titik |
| Kota lain di Jawa | `wrong.city` +1 | ledekan per kota | sama | sama |
| Tahun 1998 atau lebih tua | `wrong.year` +1 | "Tuaan amat" | "Clue: 2027 dikurang 28" | 1999 diberi titik |
| Tahun 2000 ke atas | `wrong.year` +1 | "Ngaku-ngaku muda" | sama | sama |
| Ada field kosong | tidak dihitung | tombol Kirim mati + label "Isi dulu atuh" | – | – |

Hint itu per field: salah 2x di tahun gak bikin hint kota muncul. Setelah 3x salah, jawaban benar ditandai titik halus di picker. Ini jaring pengaman terakhir supaya playtester gak pernah benar-benar stuck.

### SALAH palsu (B5)

| Kondisi | Respon |
|---|---|
| Submit benar, `fakeWrongSeen = false` | layar SALAH, field dikunci, "Coba Lagi" aktif setelah 800 ms |
| Tap "Coba Lagi" | punchline Jojo, plus kalimat tambahan kalau `pickedThreeJan` |
| Submit benar, `fakeWrongSeen = true` (sudah pernah, misal setelah refresh) | langsung ke storyIntro dengan centang hijau |
| Back/refresh saat layar SALAH | `fakeWrongSeen` sudah tersimpan begitu layar SALAH tampil, jadi buka ulang langsung ke punchline |

### JobStreet (B7–B9)

| Kondisi | Respon |
|---|---|
| Apply perusahaan plesetan | applying (1,5 dtk) → surat penolakan ngenye per perusahaan, id masuk `rejected` |
| Apply perusahaan yang sudah menolak | penolakan kedua yang lebih ngehe ("Kan udah ditolak, masih aja") |
| 2 penolakan, atau 45 dtk diam di list | kartu target dapat badge "Cocok buat kamu" |
| 4 penolakan semua | badge + teks kecil di atas list: "Tinggal satu yang belum nolak kamu" |
| Tap Lamar 2x cepat | event kedua diabaikan selama applying |

## Back button (tombol & swipe dari tepi Safari)

Navigasi di dalam game pakai `history.pushState` supaya swipe-back iOS terasa alami di tempat yang wajar, dan ditahan di tempat yang bikin cerita rusak.

| Posisi | Back menghasilkan |
|---|---|
| welcome | keluar dari situs (perilaku normal, gak ditahan) |
| identityPrompt, form, fakeWrong, jojoPunchline | tetap di tempat + toast lelucon "Eits, mau kabur ke mana?" (maksimal 1 toast per 3 dtk) |
| storyIntro, timeTravel | tetap di tempat, tanpa toast (lagi animasi) |
| jobstreet.detail | balik ke list, posisi scroll sama |
| jobstreet.rejected | balik ke list |
| jobstreet.list | tetap di tempat + toast "Gak bisa balik ke 2020, udah lewat" |
| hired, offer | tetap di tempat, tanpa toast |

Teknisnya: tiap layar yang "ditahan" punya satu entri history penjaga. Saat `popstate`, entri penjaga dipasang lagi dan toast ditampilkan. Gak pakai `beforeunload` karena Safari iOS sering mengabaikannya dan dialognya jelek.

## Refresh dan buka ulang link

Progress disimpan di `localStorage` key `ceceh:v1`, per phase: `{ version, phases: { p1: {...}, p2: {...} } }`.

| Milestone tersimpan | Buka ulang mendarat di | Catatan |
|---|---|---|
| (kosong) | welcome | pengalaman pertama |
| identity belum lolos | welcome | flag troll raden tetap dipakai, jadi tombol raden sudah hilang kalau `radenDodges = 3` |
| `identityPassed` | form (kosong) | hitungan salah dan hint tetap |
| `fakeWrongSeen` tapi belum lanjut | jojoPunchline | gak kena SALAH lagi |
| `story` | storyIntro | animasi ketik bisa di-skip dengan tap |
| `jobstreet` | jobstreet.list | `rejected` dan badge tetap |
| `offer` (`hired`) | offer, tanpa confetti ulang | ada banner kecil "Welcome back, Ceceh" |

- **Audio terkunci lagi setiap kali halaman dimuat.** Kalau resume di layar selain welcome, tap pertama di mana saja membuka audio. Gak ada bunyi yang wajib sebelum tap itu.
- **Mode privat Safari / storage diblokir:** penyimpanan dibungkus `try/catch`, fallback ke memori. Game tetap jalan, cuma gak bisa resume.
- **Versi skema:** kalau `version` beda dari yang diharapkan kode, data lama dibuang dan mulai dari welcome. Ini cuma kejadian kalau Gilang update struktur sebelum hari H.
- **Main ulang:** gak ada di Phase 1. Ditaruh di phase terakhir (keputusan Gilang).
- **Reset buat Gilang:** `?reset=1` di URL menghapus semua progress. Gak ditampilkan di UI.

## Penjaga umum

- Semua tombol mengabaikan tap selama transisi atau animasi berjalan (status transient), supaya double tap gak bikin lompat dua layar.
- Event yang gak dikenal di status mana pun diabaikan, gak error.
- `prefers-reduced-motion` cuma mengganti animasi (shake jadi flash, confetti jadi fade, dodge jadi pindah instan tanpa animasi). Alur status sama persis.
