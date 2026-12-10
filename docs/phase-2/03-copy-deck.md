# Phase 2 · Copy Deck

Checkpoint 3 dari 5. Ini teks final yang masuk ke kode. Key bersama (HUD, level up, kalah, pause) nanti tinggal di `src/components/career/copy.ts` supaya Phase 3 dst bisa pakai. Key per chapter tinggal di `src/phases/phase2/copy.ts`.

## Suara

- Sama dengan Phase 1. Narator = Cencih, manja-ngeledek, Sunda secukupnya (satu kata per layar), tanpa em dash.
- **Coretan Cencih** = tulisan tangan (font Kalam) yang nempel miring di pojok layar. Ini suara Gilang dari masa depan. Maksimal satu coretan per layar.
- **Suara sistem** (antivirus, HRD, iklan kost) = sok formal atau sok iklan, biar kontras sama coretan.
- Kapital penuh cuma buat momen teriak: LEVEL UP!, DITOLAK, KOST DITEMUKAN, SISTEM HATI KRITIS.
- `{age}`, `{date}`, `{n}` = diisi kode. Angka umur gak pernah ditulis langsung.

## Shared · HUD

| Key | Teks |
|---|---|
| `hud.name` | Sheilla, {age} th |
| `hud.stat.full` | Kenyang |
| `hud.stat.money` | Saldo |
| `hud.stat.mental` | Mental |
| `hud.floor` | Mentalnya disubsidi Cencih dulu |
| `hud.floor.full` | Kenyangnya ditalangin Cencih dulu |
| `hud.floor.money` | Saldonya dipinjemin Cencih dulu. Gak usah dibalikin. |

Label tanggal dibikin kode dari data: `day` → "Senin, 14 Feb 2022", `month` → "Nov 2021", atau label khusus kalau chapter punya (contoh "Akhir Des 2021").

## Shared · Pola chapter

| Key | Teks |
|---|---|
| `chapter.title` | Chapter {n} · {name} |
| `chapter.meta` | {date} · {age} th |
| `chapter.next` | Lanjut |
| `chapter.skipOpening` | tap buat skip |
| `chapter.resultBadge` | Stiker baru |
| `chapter.resultAssisted` | (dibantu) |

## Shared · Kalah & retry

| Key | Teks |
|---|---|
| `lose.retry` | Coba lagi |
| `lose.easier` | Udah Cencih gampangin, jangan bilang siapa-siapa |
| `lose.easiest` | Ini udah mode bayi. Cencih percaya kamu bisa. |
| `lose.skip` | Skip aja, Cencih ikhlas |
| `lose.skipConfirm` | Beneran? Stikernya tetap dapet kok, cuma ada tanda kecilnya. |
| `lose.skipYes` | Skip |
| `lose.skipNo` | Gak, aku bisa |

## Shared · Pause

| Key | Teks |
|---|---|
| `pause.title` | Lagi main nih |
| `pause.resume` | Lanjut |
| `pause.restart` | Ulang chapter |
| `pause.countdown` | 3 · 2 · 1 |
| `resume.toast` | Lanjut dari Chapter {n} ya, Ceh |
| `resume.toastLevelUp` | Lanjut tiup lilin dulu ya, Ceh |

## Shared · Level up

| Key | Teks |
|---|---|
| `levelUp.title` | LEVEL UP! |
| `levelUp.age` | Sheilla sekarang {age} |
| `levelUp.date` | {date} |
| `levelUp.cakeHint` | Tap kuenya, tiup lilinnya |
| `levelUp.bonus` | Bonus: {bonus} |
| `levelUp.cencih` | Selamat ulang tahun, Ceh. Cencih belum kenal kamu, tapi udah ikut seneng. |

Bonus per umur (data, bukan copy shared):

| Umur | Bonus | Teks bonus |
|---|---|---|
| 23 | Mental 100 | Mental full. Umur baru, mental baru. |
| 24 | (Phase 3) | diisi di copy deck Phase 3 |

## P2-0 · Masuk Phase 2

| Key | Teks |
|---|---|
| `p2.intro.kicker` | Phase 2 |
| `p2.intro.title` | Era BCA Finance |
| `p2.intro.sub` | Karyawan baru, jiwa masih mahasiswa |
| `p2.intro.hudHint` | Ini status kamu. Jaga baik-baik ya. |

## Ch1 · Hari Pertama

| Key | Teks |
|---|---|
| `ch1.name` | Hari Pertama |
| `ch1.opening.1` | Hari pertama kerja |
| `ch1.opening.2` | Dianter Pak Odoy & Bu Ance sampai depan kantor |
| `ch1.opening.sign` | Lebak Bulus |
| `ch1.howto` | Tap wejangannya sebelum numpuk |
| `ch1.progress` | Menuju kantor |
| `ch1.reply.pak` | Iya, Pak |
| `ch1.reply.bu` | Iya, Bu |
| `ch1.repeat` | (diulang) |

Isi gelembung wejangan (dari Gilang, jangan diubah):

| Key | Dari | Teks |
|---|---|---|
| `ch1.bubble.1` | Bu Ance | Sehat-sehat yah |
| `ch1.bubble.2` | Pak Odoy | Sok atuh |
| `ch1.bubble.3` | Pak Odoy | Jangan isi pertamax atuh |
| `ch1.bubble.4` | Bu Ance | Kerja di Pertamina aja atuh |

Siapa yang ngomong yang mana itu tebakan gue. **Cek ke Gilang** sebelum build: kalimat mana yang khas Pak Odoy, mana yang khas Bu Ance.

| Key | Teks |
|---|---|
| `ch1.jumbo` | KERJA DI PERTAMINA AJA ATUH |
| `ch1.jumboHint` | Tap terus |
| `ch1.jumboReply` | Iya, Bu… tapi ini udah keterima di BCA Finance, Bu |
| `ch1.lose` | Wejangan jilid 2 dimulai |
| `ch1.win` | Sampai kantor |
| `ch1.result.joke` | Dibekelin nasi, wejangan, dan doa. Yang terakhir paling berat. |
| `ch1.result.delta` | Kenyang +15 (dibekelin) · Mental +10 |
| `ch1.badge` | Anak Kesayangan, Dianter Sampai Lobi |

## Ch2 · Ditaksir Gisong

| Key | Teks |
|---|---|
| `ch2.name` | Ditaksir Gisong |
| `ch2.howto` | Tap kiri/kanan. Hindari chat Gisong. |
| `ch2.file` | gisong.exe |

Popup rintangan:

| Key | Teks |
|---|---|
| `ch2.pop.1` | Gisong: hai |
| `ch2.pop.2` | Gisong: ngopi yuk? (bayar masing-masing ya) |
| `ch2.pop.3` | Gisong: mau liat koleksi akik aku gak? |
| `ch2.pop.4` | Gisong: main tenis meja yuk |
| `ch2.pop.5` | Gisong: jemput aku dong, kamu yang nyetir |
| `ch2.pop.6` | Gisong: hai (2) |
| `ch2.pop.7` | Gisong: kok cuma di-read |

Antivirus (naik level tiap 6 dtk):

| Key | Level | Teks |
|---|---|---|
| `ch2.av.scan` | – | Memindai hati… |
| `ch2.av.1` | kuning | Ancaman terdeteksi: Batu.Akik.Trojan |
| `ch2.av.2` | kuning | Ancaman terdeteksi: Patungan.Parkir.Worm (ngitung sampai Rp500) |
| `ch2.av.3` | oranye | Ancaman terdeteksi: Minta.Disetirin.exe |
| `ch2.av.3.ask` | oranye | Yakin mau dibales? |
| `ch2.av.3.yes` | oranye | ya |
| `ch2.av.3.no` | oranye | TIDAK |
| `ch2.av.4` | merah | Gigi depan terdeteksi dari radius 3 meter |
| `ch2.av.4.sub` | merah | SISTEM HATI KRITIS · 4 red flag |

Ikon peringatan digambar (segitiga SVG), bukan emoji.

Tombol "ya" sengaja kecil banget dan di-tap gak ngapa-ngapain selain goyang. "TIDAK" nutup popup.

| Key | Teks |
|---|---|
| `ch2.hit` | Mental −5 |
| `ch2.lose` | Yah, kebales chatnya. Restart hati… |
| `ch2.win.title` | Firewall Hati Aktif |
| `ch2.win.sub` | gisong.exe dikarantina · 4 ancaman diblokir |
| `ch2.win.cencih` | Antivirus ini dipasang dari masa depan oleh: Cencih (bisa nyetir, gak koleksi akik) |
| `ch2.result.joke` | Chat terakhir Gisong: "kok cuma di-read". Iya, cuma di-read. |
| `ch2.result.delta` | Mental +15 |
| `ch2.badge` | Firewall Hati Aktif |

## Ch3 · Mie Ayam Depan Kantor

| Key | Teks |
|---|---|
| `ch3.name` | Mie Ayam Depan Kantor |
| `ch3.howto` | Geser mangkok. Kecap & kerupuk masuk, daun bawang jangan. |
| `ch3.order.title` | Pesanan |
| `ch3.order.1` | Mie ayam 1 |
| `ch3.order.2` | Kecap banyakin |
| `ch3.order.3` | Kerupuk banyakin |
| `ch3.order.4` | JANGAN daun bawang |
| `ch3.meter.kecap` | Kecap |
| `ch3.meter.kerupuk` | Kerupuk |
| `ch3.miss.1` | Sayurnya diumpetin ke pinggir aja |
| `ch3.miss.2` | Bilang aja itu rumput laut |
| `ch3.miss.3` | Abang mie ayamnya sengaja nih |
| `ch3.lose` | Mangkoknya udah jadi taman |
| `ch3.win` | Pesanan sempurna |
| `ch3.result.joke` | Kuahnya warna kecap, bukan warna kuah. Pas. |
| `ch3.result.delta` | Kenyang +30 · Saldo −Rp15.000 |
| `ch3.badge` | Kecap Lover, Daun Bawang Hater |

Harga Rp15.000 karangan. Kalau Gilang tahu harga aslinya, ganti.

## Ch4 · Nyari Kost

| Key | Teks |
|---|---|
| `ch4.name` | Nyari Kost di Jaksel |
| `ch4.intro` | 14 Februari. Orang-orang dinner romantis. Kamu? Nyari kost. |
| `ch4.howto` | Tap pin berikutnya |
| `ch4.take` | Ambil |
| `ch4.skip` | Skip |
| `ch4.rejected` | DITOLAK |
| `ch4.found` | KOST DITEMUKAN |

Perjalanan:

| Key | Teks |
|---|---|
| `ch4.angkot.wait` | Ngetem… nunggu penuh |
| `ch4.angkot.cost` | Ongkos angkot |
| `ch4.car.stuck` | Parkir di mana ini… |
| `ch4.car.cost` | Parkir + bensin |
| `ch4.weather.1` | Gerimis |
| `ch4.weather.2` | Hujan |
| `ch4.weather.3` | Hujan deres |
| `ch4.weather.4` | Banjir sebetis |

Kartu kost:

| Key | Teks |
|---|---|
| `ch4.k1.name` | Kost Pondok Pinang |
| `ch4.k1.price` | Rp1.400.000/bln |
| `ch4.k1.perks` | Dekat tol · AC · WiFi |
| `ch4.k1.no` | Fasilitas tambahan: suara klakson 24 jam, gratis. Alarm pagi: truk. |
| `ch4.k1.skip` | Pinter. Kuping kamu berterima kasih. |
| `ch4.k2.name` | Kost Rempoa |
| `ch4.k2.price` | Rp900.000/bln |
| `ch4.k2.perks` | Murah · Tenang · Asri |
| `ch4.k2.no` | Masuk gang 7 tikungan. Google Maps nyerah di tikungan ke-4. Supir angkot cuma bilang "turun sini aja, Neng". |
| `ch4.k2.skip` | Murah sih. Nyampenya yang mahal. |
| `ch4.k3.name` | Kost Blok A |
| `ch4.k3.price` | Rp3.200.000/bln |
| `ch4.k3.perks` | Dekat MRT · View kota · Kamar mandi dalam |
| `ch4.k3.no` | Dekat MRT (jalan kaki 40 menit). Kamar 2×3, harga kayak cicilan rumah di Bandung. |
| `ch4.k3.skip` | Gaji RMO baru belum segitu, Ceh. |
| `ch4.k4.name` | Kost Haji Nawi |
| `ch4.k4.price` | Rp1.600.000/bln |
| `ch4.k4.perks` | Parkir mobil tersedia · Dapur bersama |
| `ch4.k4.no` | Parkir mobil tersedia: di gang depan, selebar spion. Ibu kost minta CV, KTP, dan surat rekomendasi RT. |
| `ch4.k4.skip` | Wawancara ibu kostnya lebih susah dari HRD BCA Finance. |
| `ch4.k5.name` | Kost Sapta Taruna |
| `ch4.k5.price` | Rp1.500.000/bln |
| `ch4.k5.perks` | Bersih · Ibu kost baik · Dekat kantor |
| `ch4.k5.note` | Parkir mobil: gak ada. Gangnya cuma muat satu motor dan satu tukang sayur. |
| `ch4.k5.skip` | Yakin? Ini yang paling bener loh. |

Di Sapta Taruna, "Skip" gak lanjut ke mana-mana: kartunya goyang dan tombol "Ambil" berdenyut.

| Key | Teks |
|---|---|
| `ch4.found.sub` | Mobil dititip di mulut gang. Jalan kaki masuk sambil payungan. Worth it. |
| `ch4.found.valentine` | Happy Valentine. Pasangan kamu: kamar 3×4 ini. |
| `ch4.result.joke` | 5 lokasi, 2 angkot, 1 mobil yang gak dapet parkir, 0 dinner romantis |
| `ch4.result.delta` | Saldo −21 · Mental +20 |
| `ch4.badge` | Anak Kost Jaksel, Valentine Edition |

## Ch5 · Badminton

| Key | Teks |
|---|---|
| `ch5.name` | Badminton Sama Orang Kantor |
| `ch5.howto` | Tap pas kok masuk lingkaran hijau |
| `ch5.opponent` | Orang Kantor |
| `ch5.counter` | Pukulan {n}/8 |
| `ch5.hit.1` | Mantap |
| `ch5.hit.2` | Ih jago |
| `ch5.hit.3` | Smash |
| `ch5.miss` | Meleset |
| `ch5.lose` | Kok-nya nyangkut di net. Alasan klasik. |
| `ch5.win` | Menang. Orang kantor minta rematch Sabtu depan. |
| `ch5.win.cencih` | Badminton > tenis meja. Udah, itu aja. |
| `ch5.result.joke` | Besoknya Senin, betis masih protes |
| `ch5.result.delta` | Mental +10 · Kenyang −10 (capek) |
| `ch5.badge` | Smash Dulu, Mikir Belakangan |

## P2-R · Rapor

| Key | Teks |
|---|---|
| `rapor.title` | Rapor Karyawan |
| `rapor.company` | BCA Finance |
| `rapor.name` | Nama: Sheilla |
| `rapor.role` | Jabatan: Risk Management Officer |
| `rapor.tenure` | Masa kerja: November 2021 – Desember 2022 |
| `rapor.age` | Umur: masuk {ageIn}, keluar {ageOut} |
| `rapor.badges` | Koleksi stiker |
| `rapor.status` | Status akhir |
| `rapor.noteLabel` | Catatan HRD |
| `rapor.note` | Kerja rapi, makan banyak, gak bales chat Gisong. Pertahankan. |
| `rapor.noteCencih` | Diam-diam di kantor sebelah, ada yang nungguin. (tapi belum tahu aja) |
| `rapor.grade` | Nilai akhir: A (dari Cencih, gak objektif) |

Tanda hubung di `rapor.tenure` itu en dash (–) buat rentang, bukan em dash.

## Hook ke Phase 3

| Key | Teks |
|---|---|
| `hook.notif.app` | JobStreet |
| `hook.notif.time` | sekarang |
| `hook.notif.body` | Ada lowongan baru yang cocok buat kamu |
| `hook.cta` | Buka JobStreet |
| `hook.cencih` | Nah. Ini yang Cencih tungguin. |

Placeholder kalau Phase 3 belum dibangun:

| Key | Teks |
|---|---|
| `p3placeholder.body` | Lowongannya lagi ditulis HRD. Balik lagi nanti ya, Ceh. |

## Yang perlu dicek Gilang

1. Wejangan mana yang khas Pak Odoy, mana yang khas Bu Ance (tabel `ch1.bubble`).
2. `rapor.noteCencih`: "di kantor sebelah" itu bener gak? Gue asumsiin kalian ketemu di BAF, jadi pas dia di BCA Finance lo belum di situ. Kalau lo udah di BAF duluan, kalimat ini pas. Kalau gak, ganti.
3. Harga mie ayam Rp15.000.
