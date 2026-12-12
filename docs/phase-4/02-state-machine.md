# Phase 4 · State Machine

Checkpoint 2 dari 5. Dasarnya beat sheet revisi 2 (`01-beat-sheet.md`). Phase 4 jalan di atas mesin yang sama dengan Phase 2 dan 3: mesin phase + mesin chapter (`ChapterShell`), slot `career` dengan `ledger`, `planSteps`, difficulty tiga tingkat, back guard. Dokumen ini cuma nulis yang baru atau beda.

## Yang baru dibanding Phase 3

- **Status hubungan dan ikon kursi roda di HUD.** Dua-duanya **dihitung**, gak disimpan sendiri, jadi gak bisa nyangkut salah habis refresh (lihat "Status turunan").
- **Chapter tanpa kalah** (Ch2, Ch9) pakai `ChapterShell` dengan `canLose={false}` dan tanpa `howto`. Prop baru: `howto` boleh kosong, shell langsung ke `playing`.
- **Chapter bertingkat** (Ch5, Ch7, Ch8, Ch11) punya bagian A/B. Titik aman antar bagian disimpan di slot, jadi kalah atau refresh gak balik ke nol.
- **Ganti kantor di tengah phase:** Kreditplus → BNI Finance di dalam Ch11.
- **Hint gagal ke-2:** `ChapterShell` dapet prop `hint`, ditampilin di layar kalah mulai `fails >= 2`.
- **Link keluar:** Ch3 punya tombol Spotify/YouTube yang buka tab baru.

## Diagram: phase

```mermaid
stateDiagram-v2
  [*] --> jobstreet: dari Register Phase 3 "Buka email"
  jobstreet --> chapter: diterima Kreditplus, tap "Masuk kantor"
  chapter --> chapter: chapter selesai, gak lewat 5 Jan
  chapter --> levelUp: tanggal chapter berikutnya lewat 5 Jan
  levelUp --> chapter: bonus diterapkan
  chapter --> rapor: Ch11 selesai
  rapor --> [*]: tap "Buka email" (Mitsui) → Phase 5
```

Urutan dari `planSteps`:

`jobstreet → ch1 → ch2 → ch3 → ch4 → levelUp-26 → ch5 → ch7 → ch8 → ch9 → ch10 → ch11 → rapor`

Ch6 ("Hidup normal") **bukan langkah sendiri**. Tanggalnya sama dengan Ch7 (20 Mei 2025), padahal validator timeline butuh tanggal naik. Jadi dia jadi `opening` Ch7, mirip opening di Phase 2. Nomor tampilan tetap "Chapter 6" dan "Chapter 7" di kartu judul, cuma di mesin dia satu langkah.

## Timeline

| id | date | precision | HUD | Umur |
|---|---|---|---|---|
| `jobstreet` (START) | 2024-06-03 | month | Jun 2024 | 25 |
| `ch1` | 2024-07-13 | month | Jul 2024 | 25 |
| `ch2` | 2024-09-07 | day | Sabtu, 7 Sep 2024 | 25 |
| `ch3` | 2024-09-22 | day | Minggu, 22 Sep 2024 | 25 |
| `ch4` | 2024-12-01 | day | Minggu, 1 Des 2024 | 25 |
| `ch5` | 2025-04-05 | day | Sabtu, 5 Apr 2025 | 26 |
| `ch7` | 2025-05-20 | day | Selasa, 20 Mei 2025 | 26 |
| `ch8` | 2025-11-10 | month | Nov 2025 | 26 |
| `ch9` | 2025-11-29 | day | Sabtu, 29 Nov 2025 | 26 |
| `ch10` | 2025-12-02 | day | Selasa, 2 Des 2025 → Sabtu, 6 Des 2025 | 26 |
| `ch11` | 2025-12-08 | day | Senin, 8 Des 2025 | 26 |
| `rapor` (END) | 2025-12-08 | day | Senin, 8 Des 2025 | 26 |

- `START_AGE = getAge('2024-06-03')` = 25, sama dengan umur keluar Phase 3.
- `levelUp-26` disisipin `planSteps` antara `ch4` dan `ch5`, tanggal Minggu, 5 Jan 2025.
- Ch10 jalanin tanggal HUD sendiri (2 → 3 → 6 Des) lewat `onDate`, kayak `nineDays` di Phase 3.
- Tes `getAge` tambahan: 2025-01-04 → 25, 2025-01-05 → 26, 2025-12-08 → 26.
- `END` sama tanggalnya dengan `ch11`, tapi `END` gak masuk validator langkah (sama dengan `register` Phase 3).

## Status turunan

Gak ada field `status` atau `wheelchair` di storage. HUD ngitung dari `ledger` dan `step`:

| Status hubungan | Syarat |
|---|---|
| Pacaran | default Phase 4 |
| Udah Dilamar Personal | `p4.ch2` ada di ledger |
| Tunangan | `p4.ch5` ada di ledger |
| Menikah | `p4.ch9` ada di ledger |

| Ikon kursi roda | Syarat |
|---|---|
| tampil | `p4.ch7` ada di ledger **dan** `p4.walk` belum ada (di dalam Ch7, ikon muncul lokal pas cap "Unlocked") |
| hilang | `p4.walk` ditulis saat tap "Mulai" di Ch8 |

Jadi: ikon nempel dari layar hasil Ch7, masih ada di kartu judul Ch8, lalu hilang begitu Ch8 dimulai dengan teks kecil "Udah bisa jalan lagi". Pasti udah ilang sebelum Ch9.

Di dalam chapter, perubahan status ditampilin duluan secara lokal (cap stempel di cutscene), baru jadi permanen pas ledger ditulis di layar hasil. Kalau refresh di antara dua titik itu, status di HUD balik ke yang lama dan cutscene diputar ulang. Gak pernah ada status yang mundur setelah ledger ditulis.

## Diagram: chapter

Sama dengan Phase 3 (title → opening → howto → playing ⇄ paused → lost/won → result). Bedanya:

| Chapter | `opening` | `howto` | Kalah | Pause otomatis | Bagian / titik aman |
|---|---|---|---|---|---|
| Ch1 Bakso | gak | ya | 3 bakso kecolong | ya | – |
| Ch2 Bogor | gak | **gak** | **gak bisa** | gak (gak ada waktu) | – |
| Ch3 Pestapora | gak | ya | akurasi < ambang | ya, musik ikut berhenti | – |
| Ch4 Ortu | gak | ya | meter grogi mentok | ya | ending tanpa kalah |
| Ch5 Lamaran | gak | ya | waktu habis / 3 barang absurd | ya | A seserahan → **aman** → B cutscene |
| Ch7 Trotoar | **Hidup normal** | ya | jatuh di obstacle **sebelum** yang terakhir | ya | A jalan → **jatuh pasti** → **aman** → B kursi roda |
| Ch8 Penghulu | gak | ya | bukti < 5 saat waktu habis | ya | 1 bukti → **aman** → 2 form → 3 boss kalah → cutscene |
| Ch9 Nikah | gak | **gak** | **gak bisa** | gak | – |
| Ch10 Honeymoon | gak | ya | **gak bisa** | gak | A peta → B Malaysia |
| Ch11 BNI | resign + JobStreet BNI | ya | Fokus habis / Mental habis | ya | pembuka → **aman** → upacara → **aman** → stage 1–4, tiap stage **aman** |

"**Aman**" = disimpan di `p4.progress[chapterId]`. Kalah atau refresh setelah titik aman = mulai dari titik itu.

### Ch2 Bogor dan Ch9 Nikah (cutscene interaktif)

```mermaid
stateDiagram-v2
  [*] --> panel
  panel --> panel: tap (maju 1 panel)
  panel --> hold: panel hold
  hold --> hold: tahan (progress naik)
  hold --> hold: lepas (progress turun pelan, gak ada hukuman)
  hold --> reveal: progress penuh
  reveal --> choice: Ch2 aja, tombol "Iya"
  reveal --> won: Ch9
  choice --> won: tap "Iya"
```

- Komponen `WeddingCutscene` nerima daftar panel `{kind: 'tap' | 'hold', ...}`. Ch4 dan Ch5 pakai komponen yang sama buat ending-nya.
- Hold pakai pointer events, `pointercancel` dan `pointerleave` dianggap lepas. Progress naik ±3 dtk (Ch9) dan ±2 dtk (Ch2).
- Back dan app ke background: gak ngapa-ngapain, gak ada waktu yang jalan. Hold yang ketinggalan saat app ke background dianggap lepas.
- Reduced motion: kelopak dan confetti diganti fade, hold tetap ada.

### Ch3 Pestapora (rhythm)

```mermaid
stateDiagram-v2
  [*] --> countIn: tap "Mulai" (sekaligus unlock audio iOS)
  countIn --> playing: 4 ketukan
  playing --> playing: tap jalur (hit / miss)
  playing --> paused: back / background (musik suspend)
  paused --> countIn: lanjut (hitung masuk ulang dari posisi lagu)
  playing --> judged: lagu selesai (50 dtk)
  judged --> won: akurasi ≥ ambang
  judged --> lost: akurasi < ambang
  won --> unlock: kartu "Lagu baru terbuka: Dara"
  unlock --> result: tap "Lanjut"
```

- Jam permainan = `AudioContext.currentTime`, bukan `requestAnimationFrame`. Not dijadwalin dari pola yang sama yang nyusun musik, jadi gak bisa melenceng.
- **HP mode senyap:** di iPhone, saklar senyap bisa ngebisuin Web Audio. Game tetap bisa dimainin tanpa suara: tiap ketukan ada denyut visual di garis. Kalau `navigator.audioSession` ada, set `type = 'playback'` biar tetap bunyi.
- **Link keluar:** tombol Spotify/YouTube itu `<a target="_blank" rel="noopener">`. Ledger `p4.ch3` ditulis **sebelum** kartu unlock tampil, jadi buka Spotify lalu balik (atau Safari ngereload tab) langsung lanjut ke layar hasil, gak main ulang.

### Ch7 Trotoar

```mermaid
stateDiagram-v2
  [*] --> opening: "Hidup normal", makan bakso (Kenyang = 100)
  opening --> walking
  walking --> walking: loncat obstacle
  walking --> lost: jatuh di obstacle 1..N-1
  walking --> fall: obstacle terakhir (apapun input)
  fall --> missionFailed: slow-motion, cap "MISSION FAILED"
  missionFailed --> unlocked: tap, cap "Mode Kursi Roda: Unlocked"
  unlocked --> wheelchair: titik aman (fallen = true)
  wheelchair --> wheelchair: tilt kiri/kanan, nabrak = goyang
  wheelchair --> won: sampai kost (20 dtk)
```

- **Jatuh yang pasti:** obstacle terakhir gak punya hitbox loncat. Input apapun di 1,2 dtk terakhir diabaikan. Ini gak nambah `fails` dan gak dihitung `lost`.
- `fallen = true` disimpan begitu cap "Unlocked" muncul. Kalah ulang atau refresh setelah itu: chapter dibuka langsung di `unlocked`, tanpa jalan dan jatuh lagi. Bagian kursi roda gak bisa kalah, jadi gak ada jalan buntu.
- Kenyang = 100 dari opening masuk ledger sebagai bagian dari `p4.ch7` (bukan entri terpisah), jadi gak ada stiker tambahan.
- Input lag "kekenyangan" itu delay tetap 120 ms di normal, 60 ms di mudah, 0 di sangat mudah.

### Ch8 Penghulu

```mermaid
stateDiagram-v2
  [*] --> evidence: Mulai (ikon kursi roda hilang, p4.walk ditulis)
  evidence --> evidence: tap item / pecahin gelembung
  evidence --> lost: waktu habis, bukti < 5
  evidence --> form: 5 bukti (titik aman)
  form --> form: pilih chip
  form --> bossDown: Submit dengan 3 isian lengkap
  bossDown --> outro: HP 0
  outro --> won: tap "(Gak ada masalah.)"
```

- Form gak bisa kalah: Submit cuma aktif kalau 3 isian keisi. Kalah cuma di fase bukti.
- Setelah `form` tercapai, kalah atau refresh mulai dari `form`.

### Ch10 Honeymoon

- Bagian A gak ada waktu dan gak ada kalah. State: `pins` (4 kartu, diambil urutan bebas). Kartu yang udah dibuka disimpan di `p4.progress.ch10`, jadi refresh gak ngulang kartu yang udah.
- Semua 4 kartu kebuka → stiker "Food Tour Selesai" → Bagian B (paspor, transport, tanggal HUD 3 → 6 Des) → won.
- Gak ada pause otomatis. Back gak ngapa-ngapain.

### Ch11 BNI Finance

```mermaid
stateDiagram-v2
  [*] --> resign: tap kirim email resign Kreditplus
  resign --> jobstreet: JobStreet kilat
  jobstreet --> hired: diterima BNI, HUD ganti strip (titik aman: bni)
  hired --> howto
  howto --> ceremony
  ceremony --> lost: Fokus habis
  ceremony --> weather: 20 dtk lewat (titik aman: ceremony)
  weather --> stage1: undi Hujan/Panas, diumumin
  stage1 --> stage2: sampai stasiun (aman)
  stage2 --> stage3: naik kereta (aman)
  stage3 --> stage4: Dukuh Atas (aman)
  stage4 --> won: Rasuna Said, cap "SAMPAI BNI. Besok gini lagi."
  stage1 --> lost: Mental habis
  stage2 --> stage2: kelewat kereta (nambah waktu, bukan kalah)
  stage3 --> lost: Mental habis
  stage4 --> lost: Mental habis
```

- **Kantor HUD:** strip Kreditplus → BNI Finance pas `hired`. `bni = true` disimpan, jadi refresh setelahnya tetap BNI, dan JobStreet BNI gak diulang. Jabatan ikut ganti: IT Op Risk Junior Specialist → IT Op Risk Specialist.
- **Cuaca:** diundi sekali per percobaan pakai `Math.random()`, disimpan di `p4.progress.ch11.weather`.
  - Kalah → cuaca diundi ulang, mulai dari stage tempat kalah.
  - Refresh → cuaca **sama**, mulai dari stage terakhir yang aman. Refresh gak bisa dipakai buat milih cuaca, walau sebenernya gak penting, ini biar perilakunya bisa ditebak pas tes.
  - Tes bisa maksa cuaca lewat `?weather=hujan` atau `?weather=panas` (cuma kebaca di dev dan smoke).
- **Efek cuaca:**

| | Hujan | Panas |
|---|---|---|
| Visual | garis hujan, jas hujan, genangan | langit kuning, fatamorgana tipis |
| Kontrol | belok ngeloyor (inertia 1,4×) | normal |
| Mental | turun normal | turun 1,6× |
| Stage 4 ojol | peluang dapet driver per tap turun | normal |

- **Mental di gauntlet** itu meter lokal mini-game, bukan bar HUD. Bar HUD cuma kena `rewards` di layar hasil, sama dengan aturan Phase 2.

## Konteks

### Slot `career`

Gak berubah. Entri Phase 4 pakai prefix `p4.`. Level up `levelUp-26` tanpa prefix. Entri tambahan tanpa stiker: `p4.walk` (penanda kursi roda lepas). HUD dan Rapor cuma nempel stiker yang `badge` dan prefix `p4.`.

### Slot `p4`

| Field | Tipe | Disimpan? | Fungsi |
|---|---|---|---|
| `step` | `jobstreet`, `ch1`…`ch5`, `levelUp-26`, `ch7`…`ch11`, `rapor` | ya | titik resume |
| `fails[chapterId]` | angka | ya | difficulty dan hint tetap walau refresh |
| `progress.ch5` | `'tray' \| 'ceremony'` | ya | titik aman lamaran |
| `progress.ch7` | `{ fallen: boolean }` | ya | lewati jatuh setelah sekali |
| `progress.ch8` | `'evidence' \| 'form'` | ya | titik aman boss |
| `progress.ch10` | `string[]` kartu terbuka | ya | gak ngulang kartu |
| `progress.ch11` | `{ bni, ceremony, stage: 0..4, weather }` | ya | titik aman commute |
| skor rhythm, posisi runner, isi form | – | tidak | semuanya di bawah 60 dtk |

`progress[chapterId]` dihapus pas chapter itu menang, biar slot gak numpuk.

## Hadiah (masuk `ledger` saat layar hasil tampil)

| id | Kenyang | Saldo | Mental | Stiker |
|---|---|---|---|---|
| `p4.ch1` | +20 | −5 | | Makanan Resmi Era Pacaran |
| `p4.ch2` | | | +20 | Udah Dilamar (Personal) |
| `p4.ch3` | | −10 | +15 | Sekarang Suka Dara |
| `p4.ch4` | | | +20 | Restu |
| `levelUp-26` | | | set 100 | – |
| `p4.ch5` | | −20 | +15 | Tunangan |
| `p4.ch7` | set 100, lalu ±0 | | −5 | Mode Kursi Roda |
| `p4.walk` | | | | – |
| `p4.ch8` | | | +10 | Pelapor Teladan |
| `p4.ch9` | set 100 | set 100 | set 100 | Menikah (stiker emas) |
| `p4.ch10` | +30 | −30 | +20 | Food Tour Selesai |
| `p4.ch11` | | −5 | −20 | Sampai BNI |

Ch7 di beat sheet nulis Mental −10 lalu +5; di ledger digabung jadi −5.

## Difficulty dan hint per chapter

| Chapter | Normal | Mudah (kalah ke-2) | Sangat mudah (kalah ke-4) | Hint (kalah ke-2) |
|---|---|---|---|---|
| Ch1 Bakso | sendok tiap 2,5 dtk | tiap 4 dtk, aba-aba goyang | sendok lambat banget, kecolong 5 baru kalah | "Sendoknya goyang dulu sebelum nyolong." |
| Ch3 Pestapora | ambang 60%, 3 jalur | 45% | 30%, 2 jalur | "Tap pas bulatannya nyentuh garis." |
| Ch4 Ortu | meter naik normal | naik 0,6× | bisikan salah gak ada | "Jawaban yang jujur selalu yang paling aman." |
| Ch5 Lamaran | 40 dtk, 4 barang absurd | 60 dtk | barang absurd ditandai garis merah | "Barang kerja bukan seserahan." |
| Ch7 Trotoar | lag 120 ms, 8 obstacle | lag 60 ms, 6 obstacle | lag 0, 4 obstacle | "Loncat lebih awal. Kamu kekenyangan." |
| Ch8 Penghulu | 25 dtk, gelembung sering | 35 dtk | gelembung gak ada | "Pecahin gelembungnya dulu." |
| Ch11 upacara | meter turun normal | 0,6× | gak bisa habis | "Tahan terus. Lepas dikit pas kantuk lewat." |
| Ch11 commute | normal | Mental turun 0,7× | Mental gak bisa habis | per stage, di copy deck |

Ch2, Ch9, Ch10 gak punya difficulty karena gak bisa kalah. Skip ("Cencih ikhlas") tetap mulai kalah ke-3. Skip di Ch7 loncat ke `unlocked`, bukan ke `won`, karena jatuhnya itu inti chapter. Skip di Ch11 loncat satu stage, bukan seluruh gauntlet.

## Back button & app ke background

| Posisi | Back | Background |
|---|---|---|
| JobStreet (Kreditplus & BNI) | perilaku komponen JobStreet | gak ngapa-ngapain |
| main Ch1, Ch3, Ch4, Ch5A, Ch7A, Ch8, Ch11 | `paused` | `paused` + hitung mundur 3-2-1 (Ch3: hitung masuk 4 ketukan) |
| Ch7 `fall` / `missionFailed` | gak ngapa-ngapain | gak ngapa-ngapain |
| Ch7B kursi roda | `paused` | `paused` |
| Ch2, Ch5B, Ch9, Ch10 | gak ngapa-ngapain | hold dianggap lepas |
| level up, Rapor | gak ngapa-ngapain | gak ngapa-ngapain |

## Refresh

| Posisi | Buka ulang ke |
|---|---|
| JobStreet Kreditplus | daftar lowongan |
| chapter tanpa titik aman, sebelum menang | judul chapter itu, `fails` tetap |
| chapter dengan titik aman | judul chapter itu, tombol "Lanjut" mulai dari titik aman |
| Ch3 kartu unlock | layar hasil Ch3 (ledger udah ada) |
| layar hasil mana pun | layar hasil itu |
| level up | level up, bonus gak dobel |
| Rapor | Rapor |

Toast "Lanjut dari Chapter N ya, Ceh" sama dengan Phase 2. Untuk Ch7, N = 7 walau opening-nya "Chapter 6".

## Pengaman khusus Phase 4

- **Umur dan tanggal dites:** tiap entri timeline dicek `getAge` dan label harinya (7 Sep 2024 Sabtu, 1 Des 2024 Minggu, 5 Apr 2025 Sabtu, 20 Mei 2025 Selasa, 29 Nov 2025 Sabtu, 8 Des 2025 Senin).
- **Urutan status dites:** unit test jalanin ledger dari kosong sampai `p4.ch9` dan ngecek status gak pernah mundur, dan ikon kursi roda cuma tampil di rentang yang bener.
- **Gak ada audio lagu.** Ch3 pakai synth sendiri. Ch11 upacara sunyi plus suara angin. Gak ada lirik di mana pun (dicek grep di copy).
- **Logo:** semua tanda (MRT, ojol, Pestapora, kafe Singapore, BEC) digambar SVG sendiri dengan nama teks biasa.
- **Penghulu:** gak ada nama orang di copy Ch8 selain "Penghulu Misterius" dan "Kepala Penghulu". Dicek di unit test juga, biar gak ada yang nyelip pas revisi copy.
- **Link Spotify/YouTube:** dicek di smoke test bahwa `href` bener dan `target="_blank"`. Buka beneran di iPhone masuk test plan.

## Keputusan checkpoint 2

- Ch6 jadi opening Ch7, bukan langkah sendiri.
- Status hubungan dan ikon kursi roda diturunin dari ledger, gak disimpan.
- Titik aman disimpan buat Ch5, Ch7, Ch8, Ch10, Ch11, karena chapter itu bertingkat dan lebih panjang dari 60 dtk.
- Jatuh di Ch7 cuma diputar sekali; setelah itu selalu mulai dari kursi roda.
- Cuaca Ch11 diundi ulang tiap kalah, tetap sama tiap refresh.
- Ledger Ch3 ditulis sebelum tombol Spotify/YouTube muncul.

## Perubahan saat build

- **Ch6 punya entri ledger sendiri** (`p4.ch6`, set Kenyang 100, tanpa badge), bukan digabung ke `p4.ch7`. Tetap opening Ch7, cuma dicatat terpisah biar refresh di tengah bakso gak ngulang semangkok.
- **Skip di Ch7 dan Ch11 menangin satu chapter penuh**, bukan cuma lompat ke kursi roda atau satu stage. Lebih gampang dipahami, dan yang udah gagal 3 kali gak perlu dihukum lagi.
- **Mental Ch11 diisi ulang tiap stage.** Rencana awal satu bar Mental buat 4 stage. Dihitung ulang pas build: drain pasif waktu cuaca panas aja udah sekitar 100 sepanjang jalan, jadi main sempurna pun bisa kalah. Sekarang tiap stage mulai dari 100, sama kayak retry yang mulai dari stage itu.
- **Komponen:** RhythmGame (`src/components/rhythm/`) dan Cutscene (`src/components/cutscene/`) jadi komponen bersama. BossFight, MapCollection dan CommuteRunner tinggal di file chapter masing-masing (Ch8, Ch10, Ch11) karena cuma dipakai sekali.
- **Joke hasil tambahan** di Ch2, Ch4, Ch5, Ch9 yang gak ada di copy deck, nadanya tetap tulus.
