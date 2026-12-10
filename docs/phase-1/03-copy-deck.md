# Phase 1 · Copy Deck

Checkpoint 3 dari 5. Ini teks final yang bakal masuk ke kode. Tiap baris punya **key** yang nanti jadi nama string di `src/phases/phase1/copy.ts`, jadi revisi cukup di satu tempat.

## Suara

- **Yang ngomong:** Gilang, yang nyebut dirinya "Cencih". Ceceh dipanggil "Ceceh", "Ceh", atau "kamu". Di surat-surat HRD yang ngomong si HRD, dengan bahasa sok formal.
- **Nada:** manja-ngeledek. Ngeledek Ceceh boleh, ngeledek diri sendiri (Gilang si pelupa ultah) wajib.
- **Sunda:** bumbu, bukan bahasa utama. Paling sering satu kata per layar: atuh, euy, mah, teh, pisan, punten, enya, sanes, muhun.
- **Tanda baca:** tanpa em dash. Kapital penuh cuma buat momen teriak (SALAH!, ITU JOJO!!, HIRED).
- **Bahasa Inggris** cuma di kalimat yang memang dari brief ("Congratulations…", "Hehe thanks!", "Next").

## Meta & share

| Key | Teks |
|---|---|
| `meta.title` | Ada titipan buat Ceceh |
| `meta.description` | Buka pas lagi santai ya. Jangan di-skip. |
| `meta.tabTitle` | Buat Ceceh |
| OG image | gambar amplop krem dengan stiker hati kecil, teks "Buat Ceceh". Tanpa angka 28, tanpa logo kerja. |

## Global

| Key | Teks |
|---|---|
| `global.backToast.1` | Eits, mau kabur ke mana, Ceh? |
| `global.backToast.2` | Teu bisa mundur. Hirup mah maju. |
| `global.backToast.3` | Tombol back-nya lagi cuti |
| `global.resume` | Welcome back, Ceceh. Lanjut dari sini ya. |
| `global.tapToSound` | (tanpa teks, tap pertama membuka audio diam-diam) |

Toast back dirotasi berurutan, balik ke 1 setelah 3.

## B1 · Welcome

| Key | Teks |
|---|---|
| `welcome.hello` | Halo Sheilla! |
| `welcome.title` | Congratulations, you are now 28 years old! |
| `welcome.cta` | Hehe thanks! |

Catatan: koma setelah "Halo Sheilla!" di brief gue ilangin, jadi dua baris terpisah.

## B2 · Interupsi

| Key | Teks |
|---|---|
| `identity.title` | Eits, bentar dulu, ini Sheilla beneran gak? |
| `identity.sub` | Verifikasi keamanan. Formalitas, kata HRD. |

## B3 · Pilih identitas

| Key | Teks |
|---|---|
| `identity.ceceh` | Enyaa!! Ini ceceh!!! |
| `identity.raden.0` | Iya, ini raden gemalla |
| `identity.raden.1` | Raden Gemalla Rachma Dewi Wiratmadja |
| `identity.raden.2` | Ih, maksa pisan |
| `identity.raden.3` | Udah ah, capek |
| `identity.error.title` | Ini bukan ceceh |
| `identity.error.body` | Ceceh mah gak pernah ngenalin diri pake nama lengkap. Ini mah KTP-nya. |
| `identity.error.dismiss` | tap buat balik |
| `identity.ok.title` | Nah, ini baru Ceceh |
| `identity.ok.sub` | Verifikasi dikit lagi ya |

Urutan label tombol raden: `.0` awal → setelah layar error, tiap kali disentuh dan kabur labelnya maju ke `.1`, `.2`, `.3` → setelah `.3`, tombolnya jatuh. Label `.1` sengaja panjang: tombolnya melebar dan gak muat, bagian dari leluconnya.

## B4 · Form

| Key | Teks |
|---|---|
| `form.title` | Verifikasi data diri |
| `form.sub` | Biar yakin ini Ceceh yang itu |
| `form.city.label` | Tempat lahir |
| `form.city.placeholder` | Pilih kota |
| `form.date.label` | Tanggal lahir |
| `form.date.placeholder` | Pilih tanggal |
| `form.submit` | Kirim |
| `form.submit.empty` | Isi dulu atuh |
| `form.citySheet.title` | Kota di Pulau Jawa |
| `form.dateSheet.title` | Tanggal lahir |
| `form.dateSheet.day` | Tgl |
| `form.dateSheet.month` | Bulan |
| `form.dateSheet.year` | Tahun |
| `form.sheet.confirm` | Pilih |
| `form.sheet.cancel` | Batal |
| `form.checking` | Mengecek data… |

**Daftar kota** (urut barat ke timur): Serang, Tangerang, Jakarta, Depok, Bogor, Bekasi, Sukabumi, Cimahi, Bandung, Sumedang, Garut, Tasikmalaya, Cirebon, Semarang, Solo, Yogyakarta, Malang, Surabaya.

**Rentang tahun:** 1985 sampai 2010. Default kosong, scroll awal di sekitar 1997 biar gak kelihatan nunjuk 1999.

### Troll "ITU JOJO!!" (pilih 5 Januari)

| Key | Teks |
|---|---|
| `jojo.troll.title` | ITU JOJO!! |
| `jojo.troll.sub` | 5 Januari mah ultah Jojo. Masa ultah sendiri lupa, Ceh? |

### Kartu Tanda Ceceh (di atas form)

Kartu mirip e-KTP yang ngisi sendiri tiap Ceceh milih kota atau tanggal. Callback ke "Ini mah KTP-nya" di B3. Warna latar foto ikut aturan e-KTP asli: merah untuk tahun lahir ganjil, biru untuk genap.

| Key | Teks |
|---|---|
| `ktp.header` | KARTU TANDA CECEH |
| `ktp.name` / `ktp.nameValue` | Nama / RADEN GEMALLA RACHMA DEWI WIRATMADJA |
| `ktp.nick` / `ktp.nickValue` | Panggilan / CECEH |
| `ktp.birth` | Tempat/Tgl Lahir (isinya ikut pilihan, format `BANDUNG, 05-01-1999`) |
| `ktp.valid` / `ktp.validValue` | Berlaku Hingga / SEUMUR HIDUP |
| `ktp.jojoNote` | Jojo? |

Setelah troll "ITU JOJO!!", tanggal di kartu dicoret pulpen ungu dan dikasih coretan `ktp.jojoNote`. Ini pengganti label "diragukan Cencih" di field.

### Jawaban salah · tanggal

| Key | Kapan | Teks |
|---|---|---|
| `wrong.date.threeJan` | 3 Januari | Nah itu mah BENERAN ultah Jojo. Kok kamu ikut ketuker sih? |
| `wrong.date.near` | 4 atau 6 Januari | Nyaris. Tapi nyaris gak dapet kado. |
| `wrong.date.newYear` | 1 Januari | Itu mah tahun baru, Ceh. Kamu bukan kembang api. |
| `wrong.date.generic.1` | lainnya | Ini ultah siapa atuh? |
| `wrong.date.generic.2` | lainnya, kedua | Yakin? Kok Cencih gak inget. Eh, Cencih emang gak pernah inget sih. |
| `hint.date` | 2x salah | Clue: yang tadi dibilang Jojo itu justru bener. |
| `hint.date.noTroll` | 2x salah, troll Jojo belum muncul | Clue: 2 hari setelah ultah Jojo. |

### Jawaban salah · kota

| Key | Kota | Teks |
|---|---|---|
| `wrong.city.cimahi` | Cimahi | Cimahi mah tetangga. Deket, tapi bukan. |
| `wrong.city.sumedang` | Sumedang | Itu mah tahu, bukan kamu |
| `wrong.city.garut` | Garut | Manis kayak dodol sih, tapi bukan |
| `wrong.city.jakarta` | Jakarta | Kamu mah kembang, bukan polusi |
| `wrong.city.bogor` | Bogor | Bogor kota hujan. Kamu mah bukan hujan, kamu badai. |
| `wrong.city.yogyakarta` | Yogyakarta | Istimewa sih. Tapi bukan di situ. |
| `wrong.city.surabaya` | Surabaya | Jauh amat. Logat kamu teu aya "cak"-nya. |
| `wrong.city.semarang` | Semarang | Lumpia enak, tapi bukan |
| `wrong.city.generic` | kota lain | Sanes atuh. Masa lupa lahir di mana. |
| `hint.city` | 2x salah | Clue: kota kembang. Yang Persib-nya kamu tau tapi gak peduli. |

### Jawaban salah · tahun

| Key | Kapan | Teks |
|---|---|---|
| `wrong.year.1998` | 1998 | Setahun doang, tapi tetep salah |
| `wrong.year.older` | 1997 ke bawah | Tuaan amat. Mau daftar diskon lansia? |
| `wrong.year.younger` | 2000 ke atas | Ngaku-ngaku muda. Ketauan. |
| `hint.year` | 2x salah | Clue: 2027 dikurang 28. Kalkulator boleh. |

Setelah 3x salah di satu field, jawaban benar di picker dikasih titik kecil. Tanpa teks.

## B5 · SALAH palsu

| Key | Teks |
|---|---|
| `fake.title` | SALAH! |
| `fake.sub` | Data tidak cocok dengan sistem |
| `fake.retry` | Coba Lagi |
| `punch.title` | Eh iya deng, bener.. yang 3 Januari kan Jojo bukan Ceceh |
| `punch.sub` | Maaf ya, Ceh. Cencih emang gitu. |
| `punch.sub.pickedThreeJan` | Maaf ya, Ceh. Cencih emang gitu. Kamu juga sempet ikut ketuker sih, jodoh emang. |
| `punch.cta` | Lanjutkan |
| `fake.skip` | Data cocok. Ini Ceceh asli. |

`fake.skip` muncul kalau dia submit benar lagi setelah troll SALAH udah pernah jalan (misal setelah refresh).

## B6 · Napak tilas

| Key | Teks |
|---|---|
| `story.hmm` | Hmm.. Oke... Oke..Oke.... |
| `story.line` | kita napak tilas dulu ya |
| `story.cta` | Next |
| `story.travel` | Mundur ke 5 Oktober 2021… |

## B7 · JobStreet, daftar lowongan

| Key | Teks |
|---|---|
| `js.date` | Selasa, 5 Oktober 2021 |
| `js.search` | Risk Management Officer |
| `js.count` | 5 lowongan ditemukan |
| `js.card.salary` | Gaji dirahasiakan |
| `js.card.location` | Jakarta Selatan (BCA Finance: Lebak Bulus, Jakarta Selatan) |
| `js.card.posted` | Diposting 2 hari lalu |
| `js.card.badge` | Cocok buat kamu |
| `js.allRejected` | Tinggal satu yang belum nolak kamu |
| `js.backToast` | Gak bisa balik ke 2020, udah lewat |
| `js.detail.apply` | Lamar sekarang |
| `js.detail.back` | Kembali |

Header pakai nama "JobStreet" dengan warna mirip, tapi logonya bikinan sendiri, bukan logo asli.

## B8 · Detail lowongan

Semua lowongan berbagi struktur yang sama: **Tentang perusahaan**, **Tanggung jawab**, **Kualifikasi**, **Benefit**. Baris absurd ditandai ⟡ di dokumen ini saja, gak tampil di layar.

### LeftGROUP

**Tentang perusahaan:** LeftGROUP adalah perusahaan pembiayaan konsumen dengan jaringan cabang di seluruh Indonesia. Kami percaya setiap karyawan berharga, terutama yang sudah pergi.

**Tanggung jawab**
- Mengidentifikasi, mengukur, dan memantau risiko kredit portofolio pembiayaan konsumen.
- Menyusun laporan profil risiko bulanan untuk manajemen.
- Memantau rasio NPF dan memberikan rekomendasi mitigasi ke cabang.
- ⟡ Menjaga meja kosong bekas karyawan yang resign, siapa tahu dia balik.

**Kualifikasi**
- S1 Statistika, Matematika, Ekonomi, atau Manajemen, IPK minimal 3,00.
- Fresh graduate dipersilakan melamar.
- Menguasai Microsoft Excel (pivot, VLOOKUP).
- ⟡ Gak gampang baper kalau ditinggal.

**Benefit:** BPJS, THR, kursi ergonomis (bekas, masih anget).

### Ngadira

**Tentang perusahaan:** Ngadira Finance hadir untuk mewujudkan mimpi masyarakat Indonesia, termasuk mimpi yang ngadi-ngadi.

**Tanggung jawab**
- Menganalisis risiko kredit dan operasional di unit bisnis multiguna.
- Mengembangkan dan memantau Key Risk Indicator (KRI).
- Melakukan Risk Control Self Assessment (RCSA) bersama unit kerja.
- ⟡ Menjaga NPF tetap 0% dengan kekuatan doa.

**Kualifikasi**
- S1 semua jurusan, diutamakan Statistika atau Aktuaria.
- Pengalaman 0–2 tahun di bidang risk management.
- ⟡ Mampu menjelaskan ke direksi kenapa target yang ngadi-ngadi itu gak tercapai.

**Benefit:** asuransi kesehatan, bonus tahunan (kalau target ngadi-ngadi tercapai).

### ACeceh

**Tentang perusahaan:** ACeceh Financial Services. Perusahaan pembiayaan otomotif yang namanya kebetulan mirip kamu. Kebetulan aja. Serius.

**Tanggung jawab**
- Memantau kualitas portofolio pembiayaan kendaraan.
- Menyusun dan mengevaluasi kebijakan risiko sesuai ketentuan OJK.
- Berkoordinasi dengan tim kredit dan collection.
- ⟡ Hadir di rapat setiap tanggal 5 Januari. Iya, tanggal itu. Kami gak lupa, beda sama orang-orang tertentu.

**Kualifikasi**
- S1 Ekonomi, Manajemen, atau Statistika.
- Teliti, analitis, dan bisa kerja dengan data besar.
- ⟡ Dipanggil "Teteh" atau "Ceceh" oleh minimal satu orang.

**Benefit:** BPJS, THR, makan siang Gyukaku tiap Jumat, Bakso Samrat tiap Senin, Bubur Yuyu buat sarapan, Bakso Gilang (Gilang-nya belum termasuk). Kok tau semua?

### BCA Finance

**Tentang perusahaan:** BCA Finance adalah perusahaan pembiayaan kendaraan bermotor roda empat yang merupakan anak usaha BCA.

**Tanggung jawab**
- Mengidentifikasi, mengukur, memantau, dan mengendalikan risiko kredit, operasional, dan pasar.
- Menyusun laporan profil risiko dan tingkat kesehatan perusahaan secara berkala.
- Melakukan analisis portofolio dan stress test kualitas pembiayaan.
- Memastikan penerapan manajemen risiko sesuai ketentuan OJK.
- Berkoordinasi dengan unit bisnis dan cabang terkait temuan risiko.

**Kualifikasi**
- S1 Statistika, Matematika, Ekonomi, atau Manajemen, IPK minimal 3,00.
- Fresh graduate atau pengalaman maksimal 2 tahun.
- Menguasai Microsoft Excel; nilai tambah bila memahami SQL atau Python.
- Teliti, analitis, dan mampu bekerja dalam tim.
- ⟡ Bersedia ketemu jodoh di kantor berikutnya.

**Benefit:** kompetitif, sesuai standar perusahaan.

Satu baris absurd aja dan diselipin di posisi terakhir kualifikasi, biar kebacanya pelan-pelan. Ini juga foreshadow BAF.

### TOUGH

**Tentang perusahaan:** TOUGH Finance. We don't do soft. We don't do weekends.

**Tanggung jawab**
- Melakukan analisis risiko kredit dan penetapan limit pembiayaan.
- Menyusun early warning system untuk debitur bermasalah.
- Mempresentasikan temuan risiko langsung ke direksi setiap pagi jam 6.
- ⟡ Lembur 25 jam sehari, 8 hari seminggu.

**Kualifikasi**
- S1 semua jurusan, IPK minimal 3,90.
- Pengalaman minimal 10 tahun (untuk posisi entry level).
- ⟡ Lolos tes fisik: push-up 100x sambil hafalan POJK.

**Benefit:** gaji kompetitif, mental baja (gratis, terbentuk sendiri).

## B8b · Surat penolakan

Struktur: label status "Tidak Lolos", sapaan "Yth. Sheilla,", isi, penutup "Hormat kami, Tim HRD [Perusahaan]", tombol `reject.cta`.

| Key | Teks isi |
|---|---|
| `reject.leftgroup` | Terima kasih atas lamarannya. Kami memutuskan tidak menerima Anda. Bukan karena kurang, tapi calon suami Anda lagi kerja di sini, dan kalian belum waktunya ketemu. Nanti aja, di kantor lain. (Dia juga belum tau kamu ada. Kasian.) |
| `reject.ngadira` | Kualifikasi Anda terlalu masuk akal. Kami mencari kandidat yang lebih ngadi-ngadi. Silakan coba lagi setelah Anda cukup ngadi-ngadi. |
| `reject.aceceh` | Posisi ini khusus untuk Ceceh. Sistem kami mendeteksi Anda sebagai Raden Gemalla Rachma Dewi Wiratmadja. Ketauan dari KTP. |
| `reject.tough` | Mohon maaf, Anda terlalu soft untuk kami. Saat interview Anda tersenyum. Di perusahaan kami, senyum tergolong risiko operasional. |
| `reject.again` | Kan udah ditolak. Masih aja. Gigih sih, tapi tetep enggak. |
| `reject.status` | Tidak Lolos |
| `reject.cta` | Cari yang lain |

## B9 · Apply BCA Finance

| Key | Teks |
|---|---|
| `apply.step.1` | Mengirim lamaran… |
| `apply.step.2` | HRD lagi baca CV kamu… |
| `apply.step.3` | HRD senyum-senyum sendiri… |
| `apply.dateJump` | Akhir Oktober 2021 |
| `hired.stamp` | HIRED |
| `hired.title` | Congratulations, You Are Hired! |
| `hired.sub` | Risk Management Officer · BCA Finance |

## B10 · Surat penawaran & hook

| Key | Teks |
|---|---|
| `offer.label` | Surat Penawaran Kerja |
| `offer.date` | Oktober 2021 |
| `offer.greeting` | Yth. Sheilla, |
| `offer.body` | Selamat! Kamu resmi bergabung sebagai Risk Management Officer di BCA Finance, mulai November 2021. |
| `offer.teaser` | Hari pertama kamu dimulai… |
| `offer.cta` | Masuk kantor |
| `offer.placeholder` | Kartu akses kamu lagi dicetak HRD. Balik lagi nanti ya, Ceh. |

`offer.placeholder` cuma dipakai selama Phase 2 belum ada.

## Keputusan Gilang (checkpoint 3)

1. Gilang = **Cencih**, Sheilla = **Ceceh**. Narator nyebut dirinya Cencih.
2. BCA Finance di **Lebak Bulus**, Jakarta Selatan.
3. Oktober 2021 belum kenal sama sekali. Boleh spill: calon suaminya lagi kerja di LeftGROUP.
4. Ceceh gak peduli bola tapi tau Persib. Suka kuliner: Bakso Samrat, Gyukaku, Bakso Gilang, Bubur Yuyu.
