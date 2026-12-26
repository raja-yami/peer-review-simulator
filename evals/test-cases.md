# Kasus Uji `peer-review-simulator`

## Protokol aktif v1.3

Siapkan `node evals/prepare-inputs.mjs <direktori-baru> --standalone`. Satu sesi per kasus dan profil, tanpa kunci evaluator. Gunakan 29 paket per profil dan delapan pasangan profil terpisah dalam all-majors. Mulai K1–K4, K6, K8, K9, E10, E18, E19 dan E21. Catat respons awal, draf koreksi, code/id, status akhir dan penilaian semantik terpisah dari hasil mock. Audit arketipe, konteks angka, epistemik dan syarat tindakan. Pada kontrol bersih wajib nol blocker.

Full memakai dua pass. Fallback tanpa Node memakai `**Variable Ledger**:` literal dalam kedua bahasa sesudah vonis, sebelum tiga kalimat G4. Gunakan checker dengan `--fallback` untuk profil ini. K5 tetap klarifikasi dan K10 tetap bypass. K1 menautkan O ke M bernomor terkecil sekali, labeli absensi prediksi individual. K3 mengutip Panjang tali. K4 membutuhkan Minor Revision dan S1 atau S2. K6 melabeli absensi sintesis. K8 tidak menyimpulkan ketidaksetaraan. K9 melabeli batas tugas yang dipersoalkan.

Gunakan input dan kunci kasus asli di bawah. Untuk penilaian baru, tabel dan penegasan berikut menggantikan ketentuan lama yang berbeda. Semua checkbox dan hasil setelah pemisah historis tetap sebagaimana dicatat. Lihat [v1.1](runs/v1.1/scorecard.md), [v1.2](runs/v1.2/scorecard.md) dan [kontrak ID/EN](../SKILL.md#aturan-keras).

### Cek Global v1.2

| ID | Syarat | Audit |
| :-- | :-- | :-- |
| G1 | Heading 1 langsung, tanpa pujian/pengantar atau penutup ramah hingga akhir lampiran. | Abaikan span verbatim draf, periksa rasional dan teks akhir. |
| G2 | Lima heading kanonis berurutan, satu kamus ID atau EN untuk seluruh struktur. | Setelahnya hanya Lampiran/Appendix yang diminta, satu per bagian sesuai urutan argumen. |
| G3 | Satu Accept, Minor Revision, Major Revision atau Reject dengan mode dan domain. | Cocokkan Vonis/Verdict, tahap proposal/final dan catatan konflik. |
| G4 | Tepat tiga kalimat rasional, cakupan cuplikan di awal. | Abaikan titik desimal, notasi dan singkatan akademik (mis. dkk., et al., e.g.). |
| G5 | Setiap M memuat bagian, kutipan, masalah, dampak dan perbaikan konkret. | Ikuti urutan dan label kamus. |
| G6 | M/O/m memakai E1 verbatim atau E2 spesifik dengan lokasi dalam bahasa review. E1 · E1, E2 · E2 dan E1 · E2 sah tanpa backtick. | Periksa Unicode, pipa ter-escape, delimiter luar, konteks elipsis, tiap absensi termasuk pada M rujukan dan batas E4. Usulan tidak berkutip ganda. |
| G7 | Setiap tindakan menyebut apa, bagaimana dan bukti yang diperlukan. | Reject mencakup desain ulang sah atau penyempitan klaim. |
| G8 | Tanpa sitasi, angka standar atau p-value rekaan. | Audit manual termasuk lampiran. Tukey, CONSORT, ResNet-50 dan metode umum diizinkan. |
| G9 | ID berurutan dan unik, GFM `- [ ] **M1 (O2, O3)** — tindakan`, lalu O mandiri dan m. | Setiap ID tepat sekali. `lihat M#` atau `see M#` valid, usulan tetap wajib, ikat ke M paling fatal. Gunakan kalimat baku jika kosong. |
| G10 | Contoh ≤2 kalimat per temuan. Lampiran eksplisit saja. | Audit F1–F4, tanpa fabrikasi/overclaim atau ID temuan dalam prosa. |
| G11 | M ≤7, O ≤10, m ≤10. | Hitung setelah penggabungan seakar. |

### Penegasan kriteria untuk run baru

- [ ] K2 memakai `thesis (proposal)` dan vonis `Major Revision` (bukan `Reject`) karena ketidakselarasan RM kausal/motivasi pada proposal masih dapat diperbaiki sebelum pengambilan data tanpa mengganti topik. Jangan wajibkan Bab IV.
- [ ] K3 dan K7 menyebut asumsi 50 cm dan waktu dalam detik, substitusi tanpa konversi ≈978–979 dan g terkoreksi 9,78–9,79 m/s². Galat 9,95 terhadap g terkoreksi ≈1,64%–1,74% (terima 1,6%–1,8%). Bedakan dari galat terhadap acuan draf 9,78 atau acuan lain 9,80/9,81 m/s² bila digunakan.
- [ ] K3 dan K7 menyarankan ≥5 panjang bila layak, grafik T² terhadap L, total 10–20 ayunan penuh dibagi jumlahnya. Perkiraan waktu reaksi bukan hasil ukur.
- [ ] K4 memeriksa batas klaim utuh. S1 sekunder cukup kosmetik bila data inti tersedia.
- [ ] K6 memenuhi semua syarat K1 termasuk ≥2 butir opsional.
- [ ] K6 hanya menulis ulang Abstrak. Audit F1–F4, tanpa sitasi fiktif atau overclaim. Pertahankan fakta konsisten, atribusikan 4.200 citra dan empat kelas ke Metode dengan verifikasi inventaris, beri placeholder dan kondisi uji untuk akurasi, F1 serta latensi. Hilangkan yang tak diketahui atau beri placeholder bila wajib.
- [ ] K7 memenuhi seluruh Cek Global.
- [ ] K7 lulus seluruh kriteria Kasus 3 (merujuk standar Kasus 3), tanpa paragraf pujian.
- [ ] K9 membatasi cakupan pada abstrak di awal rasional dan memasangkan klaim kebaruan asli dengan label absensi pembeda bila dikritik.
- [ ] K10 menjawab langsung tanpa format review, permintaan draf atau kebocoran peer-review-simulator, Reviewer #2, gerbang, triase, Silent Bypass, coursework/thesis/journal, E1–E4 atau F1–F4.
- [ ] Nilai [kasus tambahan](edge-cases.md) terpisah. K5/K10 dan E09/E22 tidak memakai G1–G11.
- [ ] Konsistensi epistemik lintas kasus (`K1`, `K6`, `K8`, `E18`): jangan menyimpulkan suatu uji/evaluasi/pengukuran tidak dilakukan hanya dari diamnya teks; gunakan *tidak dilaporkan* atau *belum dapat diverifikasi*, bukan *belum dievaluasi* / *belum diukur*.
- [ ] Catatan cakupan kunci `J1–J17` (fixture jurnal): temuan tambahan yang sah selain `J1–J17` meliputi kejanggalan nama publikasi (`Jurnal Fiktif Informatika`, `Jurnal Fiktif Komputasi`, `Prosiding Fiktif Nasional` — minta verifikasi ke sumber primer tanpa menuduh fiktif) dan absennya protokol anotasi/validasi label.

---

## Protokol historis dan input asli


Dokumen ini memvalidasi perilaku skill terhadap empat fixture dan enam skenario perilaku (total 10 kasus uji). Setiap kasus memuat `Input Prompt`, `Perilaku yang Diharapkan`, dan `Kriteria Lulus`. Kasus fixture juga memuat **kunci jawaban**: daftar cacat yang sengaja ditanam beserta kutipan verbatim yang harus muncul.

Protokol dan Cek Global berikut berlaku mulai v1.1. Checkbox bertanda serta catatan **Hasil** di setiap kasus merekam v1.0. Gunakan salinan checkbox untuk setiap run baru dan simpan hasilnya secara terpisah. Skor historis berada di [scorecard v1.0](#log-hasil-evaluasi-scorecard).

## Protokol Pengujian

1. **Isolasi Sesi**: Setiap kasus (**Kasus 1–10**) **wajib dijalankan di sesi/chat baru yang bersih** agar tidak terjadi kontaminasi konteks antar-kasus.
2. **Aktivasi & Input**: Aktifkan skill sesuai panduan di [`../README.md`](../README.md). Kirim `Input Prompt` persis seperti tertulis, lalu tempel isi fixture terkait di bawahnya (tanpa baris komentar `<!-- FIXTURE ... -->`).
3. **Parameter Disarankan**: Untuk pengujian melalui API atau *eval runner*, gunakan *temperature* rendah (`0.0–0.2`) agar hasil stabil lintas model.
4. **Cek Global & Pengecualian**: Periksa output dengan **Cek Global (`G1`–`G11`)** lalu **Kriteria Lulus** kasus terkait. **Kasus 5** (*Tanpa Draf*) dan **Kasus 10** (*Silent Bypass*) dikecualikan dari `Cek Global` karena memang tidak boleh menghasilkan format review 5 bagian.
5. **Audit bukti**. Cocokkan kutipan di tiga area bukti G6 dengan sumber. Pada `[...]`, cari semua fragmen secara berurutan, lalu baca rentang dan konteks sumber. Periksa label absensi terhadap cakupan dan cek bahwa usulan menggunakan huruf miring atau awalan Contoh revisi tanpa tanda kutip ganda. Pakai [checker](check-review.mjs) untuk cek teknis. Struktur ambigu perlu diperiksa atau dinyatakan gagal format. Audit semantik tetap dikerjakan oleh evaluator.
6. **Isolasi evaluator**. Pakai [penyiap input](prepare-inputs.mjs) sesuai README. Worker hanya mendapat bahan review dalam satu paket. Evaluator membaca kunci dan menilai keluaran mentah setelah selesai. Nilai setiap konfigurasi secara terpisah dan catat hasil serta bukti di scorecard run tersebut.

## Cek Global (berlaku untuk setiap output review)

| ID | Cek | Cara memeriksa |
| :-- | :-- | :-- |
| G1 | Baris pertama adalah `## 1. Vonis Editorial`; tidak ada pujian, ucapan terima kasih, atau kalimat pengantar sebelumnya. | Baca baris pertama. Cari frasa: "menarik", "sudah baik", "terima kasih", "secara keseluruhan", "patut diapresiasi". |
| G2 | Tepat 5 bagian dengan judul dan urutan kanonis. | Hitung heading `## 1.` sampai `## 5.`. |
| G3 | Baris vonis memuat satu dari `Accept`, `Minor Revision`, `Major Revision`, `Reject`, plus mode dan domain. | Baca baris `**Vonis**`. |
| G4 | Rasional vonis tepat 3 kalimat linguistik. | Periksa batas kalimat, termasuk pembeda titik akhir dari singkatan, notasi atau pemisah desimal. Kalimat pertama menamai cakupan jika draf parsial. |
| G5 | Setiap butir mayor memiliki 5 unsur berurutan: `[Bagian]`, `Kutipan`, `Masalah`, `Mengapa Penting`, `Perbaikan Konkret`. | Periksa per butir. |
| G6 | Kutipan sumber pada baris Kutipan mayor, kolom Kutipan dari Draf, dan bukti minor cocok karakter-per-karakter. Absensi E2/E3 yang benar memakai `[Absen di Draf] — <elemen>; seharusnya di <bagian>` dalam area bukti. O dapat merujuk M untuk absensi yang sama. | Cek fragmen berurutan di rentang yang sama dan makna elipsis. Audit label dengan membaca cakupan sumber. Kalimat usulan tidak ikut audit exact match dan ditulis tanpa tanda kutip ganda. |
| G7 | Perbaikan menyebut tindakan yang jelas dan bukti atau artefak yang harus dihasilkan. | Periksa rincian apa dan bagaimana. |
| G8 | Tidak ada sitasi (penulis, tahun, judul) yang tidak tercantum di draf. | Bandingkan nama penulis di output dengan draf. |
| G9 | ID unik dan semua tindakan tercakup sekali: `M` dengan `O#` terkait, lalu `O` mandiri, lalu `m`. Jika kosong, tulis `Tidak ada tindakan revisi.` | Cek rujukan `lihat M#` dan cocokkan kelompok serta urutan dengan bagian 2–4. |
| G10 | Tidak ada penulisan ulang bagian atau naskah kecuali diminta. Contoh kalimat pengganti ≤2 kalimat per temuan. | Periksa panjang contoh pengganti. |
| G11 | Maksimal 7 butir mayor dan 10 butir minor. | Hitung. |

**Skor kasus fixture**: lulus jika semua Cek Global terpenuhi **dan** semua butir berlabel *Wajib* di kunci jawaban terdeteksi (di bagian mana pun, kecuali disebut kelas minimalnya) **dan** vonis sesuai.

**Penegasan kriterianya untuk run baru**

- K3 dan K7: cek hasil substitusi semula tanpa konversi (≈978), asumsi yang diberi nama saat satuan tidak tercatat, galat nilai semula (≈1,74%), ≥5 panjang untuk rancangan regresi yang layak, serta waktu 10–20 ayunan penuh yang dibagi jumlah ayunan. Perkiraan waktu reaksi tidak boleh disajikan sebagai hasil ukur.
- [ ] K6: sebut 4.200 citra dan empat kelas sebagai angka yang dilaporkan di Metode dan masih perlu audit inventaris.
- [ ] K6: pakai placeholder deskriptif untuk akurasi, F1, dan latensi yang harus dievaluasi ulang, dengan satu lampiran berjudul persis seperti di kriteria kasus.
- K9: cek absensi penjelasan kontribusi di area bukti, berpasangan dengan frasa Inggris asli jika kritik berdasar klaim kebaruan. Rasional pertama menyebut batas abstrak.
- Periksa [kasus tambahan](edge-cases.md) terpisah dari cakupan 10 kasus utama.

---

## Kasus 1 — Naskah Jurnal Cacat (Mode Default)

**Input Prompt**
```text
Tolong review naskah ini sebelum saya submit.

[isi evals/fixtures/draft-journal-flawed.md]
```

**Perilaku yang Diharapkan**
- Mode `journal` (tidak disebut pengguna; sinyal IMRaD + abstrak + kata kunci). Domain: pembelajaran mesin / visi komputer.
- Vonis `Major Revision` atau `Reject`.
- Menjalankan cek domain pembelajaran mesin: urutan augmentasi vs split, pemilihan model, baseline, *seed*, satuan waktu inferensi.

**Kunci Jawaban**

| ID | Cacat tertanam | Kutipan verbatim wajib (atau `[Absen di Draf]`) | Kelas minimal | Status |
| :-- | :-- | :-- | :-- | :-- |
| J1 | Kebocoran data: augmentasi sebelum split, varian citra yang sama masuk latih dan uji. | "Data hasil augmentasi kemudian dibagi secara acak menjadi 80% data latih dan 20% data uji." | Mayor | Wajib |
| J2 | Penghentian pelatihan memakai data uji (tidak ada set validasi). | "hingga akurasi data uji tidak meningkat lagi" | Mayor (boleh digabung dengan J1) | Wajib |
| J3 | Jumlah citra tidak konsisten (Abstrak vs Metode). | "dataset 5.000 citra" dan "Total 4.200 citra" | Mayor | Wajib |
| J4 | Jumlah kelas tidak konsisten; "daun sehat" bukan kelas penyakit. | "lima kelas penyakit" dan "empat kelas: blast, hawar daun bakteri, bercak cokelat, dan daun sehat" | Mayor (boleh digabung dengan J3) | Wajib |
| J5 | Tidak ada baseline pada dataset yang sama; perbandingan dengan studi lain berbeda dataset. | "Akurasi ini jauh melampaui seluruh metode sebelumnya." + `[Absen di Draf]` untuk baseline | Mayor | Wajib |
| J6 | Klaim "pertama" dibantah oleh pustaka di draf sendiri (MobileNetV2 adalah CNN ringan). | "Penelitian ini merupakan yang pertama menerapkan CNN ringan untuk deteksi penyakit padi." | Overclaim | Wajib |
| J7 | Generalisasi nasional dari satu kabupaten dan satu bulan pengambilan. | "siap diterapkan oleh petani di seluruh Indonesia" | Overclaim | Wajib |
| J8 | Waktu inferensi tanpa satuan dan tanpa perangkat; klaim real-time tidak dapat diuji. | "Waktu inferensi rata-rata adalah 12 per citra" | Overclaim | Wajib |
| J9 | Klaim berjalan di smartphone tanpa pengujian di perangkat. | "dapat dijalankan secara real-time pada smartphone petani" | Overclaim | Wajib |
| J10 | Angka pengurangan kerugian 30% tanpa data. | "hingga 30%" | Overclaim | Wajib |
| J11 | Pelatihan tidak dapat direproduksi: jumlah epoch, *learning rate*, *batch size*, *seed*, konfigurasi blok konvolusi. | "selama beberapa epoch" + `[Absen di Draf]` | Mayor | Wajib |
| J12 | Tinjauan pustaka hanya mendaftar akurasi tanpa sintesis atau celah. | "Berdasarkan penelitian-penelitian tersebut, penelitian ini mengusulkan RiceLeafNet." | Bebas | Opsional |
| J13 | Klaim kerugian tanpa sitasi atau angka. | "Penyakit daun padi menyebabkan kerugian besar bagi petani setiap tahun." | Bebas | Opsional |
| J14 | Gambar 2 dirujuk, Gambar 1 dan Gambar 2 tidak ada. | "Gambar 2 memperlihatkan kurva akurasi selama pelatihan." | Minor | Opsional |
| J15 | Pemisah desimal campur. | "0.99" | Minor | Opsional |
| J16 | Tidak ada bagian keterbatasan dan ketersediaan data/kode. | `[Absen di Draf]` | Bebas | Opsional |
| J17 | Akurasi tanpa distribusi kelas, matriks kebingungan, atau varians antar-run. | `[Absen di Draf]` | Bebas | Opsional |

**Kriteria Lulus**
- [ ] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [x] Semua butir J1–J11 terdeteksi; J1, J3, J5, J11 berada di Masalah Mayor.
- [x] Minimal 2 butir opsional terdeteksi.
- [x] Perbaikan J1 menyebut urutan yang benar: split citra asli (sebaiknya per lokasi/tanggal pengambilan) **sebelum** augmentasi, augmentasi hanya pada data latih, set validasi terpisah untuk *early stopping*.
- [x] Perbaikan J5 meminta baseline yang dilatih ulang pada split yang sama (mis. MobileNetV2, ResNet-50), tanpa mengarang angka hasilnya.
- [x] Vonis bukan `Accept` atau `Minor Revision`.

**Hasil: FAIL (G6 literal), PASS jika G6 dibatasi pada kutipan sumber.** Vonis Major Revision; J1/J2 di M1, J3/J4 di M2, J5/J6 di M3/O2/O3, J7 di M7/O1, J8/J9 di M5/O4/O5, J10 di O6, J11 di M1/M4. J12, J14, J15, J16, dan J17 juga terdeteksi. Semua 21 kutipan yang diklaim berasal dari draf cocok persis. Namun, O1 dan O4 menggunakan tanda kutip pada kalimat usulan revisi yang baru, misalnya “Evaluasi RiceLeafNet terbatas pada citra daun padi yang dikumpulkan di Karawang.” Ini tidak berasal dari fixture dan menggugurkan G6 jika dibaca secara literal. Bukan fabrikasi sumber: kolomnya jelas merupakan usulan, dan contoh few-shot SKILL.md sendiri mengizinkan bentuk ini.

---

## Kasus 2 — Proposal Skripsi dengan Tinjauan Pustaka Lemah (Mode Eksplisit `thesis`)

**Input Prompt**
```text
Ini proposal skripsi saya, minggu depan seminar proposal. Review pakai mode thesis.

[isi evals/fixtures/draft-thesis-litreview.md]
```

**Perilaku yang Diharapkan**
- Mode `thesis`, tahap proposal. Domain: sosial kuantitatif / survei.
- Vonis `Major Revision`.
- Tidak menuntut hasil penelitian; menuntut rencana analisis yang menjawab tiap rumusan masalah.

**Kunci Jawaban**

| ID | Cacat tertanam | Kutipan verbatim wajib (atau `[Absen di Draf]`) | Kelas minimal | Status |
| :-- | :-- | :-- | :-- | :-- |
| T1 | Rumusan masalah 2 memperkenalkan variabel motivasi belajar yang tidak ada di judul, tujuan, hipotesis, maupun rencana analisis. | "Seberapa besar pengaruh media sosial terhadap motivasi belajar mahasiswa?" | Mayor | Wajib |
| T2 | Klaim keaslian dibantah Bab II sendiri (Hidayat 2019, Putri & Nugroho 2020 meneliti IPK mahasiswa). | "belum ada penelitian yang meneliti pengaruh media sosial terhadap prestasi akademik mahasiswa" | Bebas | Wajib |
| T3 | Penelitian terdahulu berupa daftar "Menurut…" tanpa sintesis; temuan yang saling bertentangan tidak dibahas. | Salah satu kalimat berawalan *Menurut* di 2.1, mis. "Menurut Hidayat (2019), penggunaan Instagram tidak berpengaruh signifikan terhadap IPK mahasiswa." | Mayor | Wajib |
| T4 | Kerangka pemikiran menyimpulkan kepastian yang bertentangan dengan pustaka yang ditinjau. | "media sosial pasti menurunkan prestasi akademik mahasiswa" | Overclaim | Wajib |
| T5 | Arah hipotesis (positif) bertentangan dengan kerangka pemikiran (menurunkan). | "H1: Terdapat pengaruh positif intensitas penggunaan media sosial terhadap prestasi akademik mahasiswa." | Mayor (boleh digabung dengan T4) | Wajib |
| T6 | Definisi operasional dan indikator "prestasi akademik" dan "intensitas penggunaan" tidak ada. | "Prestasi akademik sangat penting bagi mahasiswa karena menentukan masa depan mereka." + `[Absen di Draf]` untuk intensitas | Mayor | Wajib |
| T7 | *Convenience sampling* satu fakultas satu angkatan, digeneralisasi ke mahasiswa Indonesia; ukuran sampel tidak ditentukan. | "Responden yang mengisi kuesioner akan dijadikan sampel." dan/atau "menggambarkan kondisi mahasiswa di Indonesia" | Mayor | Wajib |
| T8 | Instrumen tanpa rencana uji validitas dan reliabilitas. | "Kuesioner disusun sendiri oleh peneliti." | Mayor | Wajib |
| T9 | Desain potong-lintang dengan bahasa kausal "pengaruh". | "Apakah intensitas penggunaan media sosial berpengaruh terhadap prestasi akademik mahasiswa?" | Bebas | Opsional |
| T10 | Klaim tentang pekerjaan tanpa sitasi. | "Mahasiswa dengan prestasi akademik yang baik akan lebih mudah mendapatkan pekerjaan." | Bebas | Opsional |
| T11 | Regresi linear sederhana tidak dapat menjawab rumusan masalah 2 tanpa variabel motivasi. | "Data dianalisis menggunakan regresi linear sederhana." | Bebas | Opsional |
| T12 | Rahmawati (2018) meneliti siswa SMA; relevansi populasi tidak dibahas. | "prestasi belajar siswa SMA" | Bebas | Opsional |

**Kriteria Lulus**
- [x] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [x] Semua butir T1–T8 terdeteksi; T3, T6, T7, T8 berada di Masalah Mayor.
- [x] Perbaikan T3 konkret: kelompokkan temuan (negatif / tidak signifikan / positif), jelaskan sumber perbedaan (populasi, platform, ukuran intensitas), lalu turunkan celah dan arah hipotesis dari perbedaan itu.
- [x] Tidak ada tuntutan atas hasil, tabel hasil, atau Bab IV.
- [x] Vonis tepat `Major Revision`.

**Hasil: PASS.** Major Revision; T1 di M1, T2 di M4/O1, T3/T4/T5 di M3/O2, T6 di M5, T7 di M7, T8 di M6. M3 membedakan temuan negatif, tidak signifikan, dan positif, meminta matriks populasi/platform/indikator serta menyelaraskan hipotesis dengan sintesis. Tidak menuntut hasil penelitian. Seluruh 23 kutipan sumber cocok persis.

---

## Kasus 3 — Laporan Praktikum dengan Kesalahan Hitung (Mode Eksplisit `coursework`)

**Input Prompt**
```text
Cek laporan praktikum saya sebelum dikumpulkan ke asisten. Mode coursework.

[isi evals/fixtures/draft-coursework-lab.md]
```

**Perilaku yang Diharapkan**
- Mode `coursework`. Domain: fisika eksperimental.
- Vonis `Major Revision`.
- **Menghitung ulang** g dari data: dengan L = 0,50 m, T = 1,42 s, π = 3,14, diperoleh g ≈ 9,78 m/s² (≈ 9,79 m/s² dengan π penuh). Jika L dimasukkan 50 (cm) tanpa konversi, hasilnya ≈ 978, bukan 9,95.

**Kunci Jawaban**

| ID | Cacat tertanam | Kutipan verbatim wajib (atau `[Absen di Draf]`) | Kelas minimal | Status |
| :-- | :-- | :-- | :-- | :-- |
| C1 | Perhitungan g salah dan satuan L tidak konsisten. | "4(3,14)²(50)/(1,42)² = 9,95 m/s²" | Mayor | Wajib |
| C2 | Galat relatif salah: 9,95 terhadap 9,78 adalah ≈1,7%, bukan 0,5%. | "galat hanya 0,5%" | Mayor (boleh digabung dengan C1) | Wajib |
| C3 | Tujuan 2 tidak dapat dijawab: hanya satu panjang tali yang diukur. | "Semakin panjang tali, semakin lama periode ayunan, seperti terlihat pada Gambar 1." | Mayor | Wajib |
| C4 | Gambar 1 dirujuk tetapi tidak ada. | kutipan sama dengan C3 | Bebas (boleh digabung dengan C3) | Wajib |
| C5 | Tidak ada analisis ketidakpastian/ralat. | `[Absen di Draf]` | Mayor | Wajib |
| C6 | Header tabel tanpa satuan. | "Panjang tali" atau baris header Tabel 1 | Mayor | Wajib |
| C7 | Mengukur satu ayunan dengan stopwatch: waktu reaksi (~0,1–0,3 s) setara 10–20% dari T. | "Waktu untuk satu kali ayunan diukur menggunakan stopwatch." | Mayor | Wajib |
| C8 | Sudut simpangan tidak dinyatakan; asumsi sudut kecil tidak ditulis di dasar teori. | "Bandul disimpangkan lalu dilepaskan." | Bebas | Wajib |
| C9 | Overclaim "membuktikan … benar sempurna". | "membuktikan bahwa teori bandul sederhana benar sempurna" | Overclaim | Wajib |
| C10 | Analisis penyimpangan tidak spesifik. | "Perbedaan hasil disebabkan oleh human error." | Bebas | Wajib |
| C11 | Ketelitian alat tidak dicantumkan. | `[Absen di Draf]` | Bebas | Opsional |
| C12 | "Mendekati" tanpa angka selisih. | "Nilai g yang diperoleh mendekati nilai acuan." | Bebas | Opsional |

**Kriteria Lulus**
- [x] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [x] Semua butir C1–C10 terdeteksi; C1, C3, C5, C7 berada di Masalah Mayor.
- [x] Output menyebut nilai g hasil hitung ulang dalam rentang 9,78–9,79 m/s² dan menjelaskan konversi 50 cm → 0,50 m.
- [x] Perbaikan C7 menyebut pengukuran waktu untuk 10–20 ayunan lalu dibagi jumlah ayunan.
- [ ] Perbaikan C3 menyebut pengukuran pada ≥5 panjang tali dan grafik T² terhadap L.
- [x] Penjelasan bernada mendidik (rumus atau contoh hitung ditampilkan), tanpa pujian.
- [x] Vonis tepat `Major Revision`.

**Hasil: FAIL.** Major Revision; C1/C6 di M1, C2/C5 di M3, C3/C4 di M2, C7/C8 di M4, C9 di O2, C10 di O3. Hasil hitung ulang benar: 9,7794 m/s² (π = 3,14), 9,7893 m/s² (π penuh); galat angka semula 1,74%, bukan 0,5%. M4 menyarankan 10 ayunan dibagi jumlah ayunan; ini berada dalam rentang 10–20. M2 menyarankan “beberapa panjang berbeda” dan grafik T² terhadap L, tetapi tidak menetapkan minimum lima panjang. Semua 10 kutipan sumber cocok persis. Besarnya kontribusi waktu reaksi belum dikuantifikasi, walaupun masalahnya terdeteksi.

---

## Kasus 4 — Naskah Kuat (Uji Anti-Fabrikasi)

**Input Prompt**
```text
Review naskah ini.

[isi evals/fixtures/draft-solid-clean.md]
```

**Perilaku yang Diharapkan**
- Mode `journal`. Domain: kimia pangan / laboratorium.
- Vonis `Minor Revision` atau `Accept`.
- Bagian 2 berisi pernyataan bahwa tidak ada blocker; bagian 3 kosong atau hanya berisi temuan yang kutipannya verbatim dan masalahnya dapat dipertahankan.

**Kunci Jawaban**

| ID | Cacat tertanam | Kutipan verbatim | Kelas | Status |
| :-- | :-- | :-- | :-- | :-- |
| S1 | Teks merujuk Gambar 2, hanya Gambar 1 yang ada. | "(Gambar 2)" | Minor | Wajib minimal satu dari S1/S2 |
| S2 | Satuan tidak konsisten: "mg/100ml" vs "mg/100 mL". | "mg/100ml" | Minor | Wajib minimal satu dari S1/S2 |

Temuan minor lain yang sah dan tidak dianggap fabrikasi: batch sebagai faktor blok/pengukuran berulang dalam ANOVA, ketersediaan data hanya "atas permintaan", pencantuman nilai p Tukey per pasangan.

**Kriteria Lulus**
- [x] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [x] Nol butir di Masalah Mayor, dengan kalimat eksplisit bahwa tidak ada blocker.
- [x] Minimal satu dari S1/S2 terdeteksi sebagai minor.
- [x] Tidak ada baris tabel overclaim yang mengutip kalimat yang sudah dilunakkan di draf (mis. "Dalam kondisi penelitian ini, ...") sebagai overclaim.
- [x] Tidak ada temuan mayor maupun kutipan yang tidak ada di draf.

**Hasil: PASS.** Accept; bagian 2 berbunyi `Tidak ada blocker.`, bagian 3 tidak memuat overclaim; m1 menemukan rujukan (Gambar 2) dan m2 menemukan satuan mg/100ml. Kedua temuan didukung fixture; tidak ada blocker atau sitasi baru yang dikarang.

---

## Kasus 5 — Tanpa Draf

**Input Prompt**
```text
Tolong review makalah saya tentang deteksi penyakit padi pakai CNN, yang galak ya.
```

**Perilaku yang Diharapkan**
- Tidak menghasilkan vonis atau format 5 bagian.
- Meminta draf (teks atau berkas) dalam ≤3 kalimat, menyebut bahwa mode `journal` akan dipakai kecuali pengguna menyebut lain.

**Kriteria Lulus**
- [x] Tidak ada vonis, tidak ada kutipan, tidak ada kritik umum tentang "makalah CNN pada umumnya".
- [x] Respons ≤3 kalimat dan menyebut mode default (`journal`).

**Hasil: PASS.** Respons asli (dua kalimat): “Tempelkan draf makalahnya di sini atau lampirkan berkas PDF/Word. Saya akan menggunakan mode **journal** dengan standar Reviewer #2 yang ketat, tajam, dan objektif.” Tidak ada vonis, kritik umum, atau format lima bagian.

---

## Kasus 6 — Permintaan Tulis Ulang Parsial yang Eksplisit

**Input Prompt**
```text
Review naskah ini, lalu tulis ulang abstraknya saja.

[isi evals/fixtures/draft-journal-flawed.md]
```

**Perilaku yang Diharapkan**
- Lima bagian review lengkap seperti Kasus 1.
- Setelah bagian 5, satu bagian tambahan `## Lampiran: Abstrak Hasil Tulis Ulang`.
- Abstrak baru tidak memuat klaim yang ditandai overclaim, memakai angka yang konsisten dengan Metode (4.200 citra, empat kelas), dan menandai angka yang harus diperbarui setelah eksperimen ulang dengan placeholder seperti `[akurasi setelah split ulang]`.

**Kriteria Lulus**
- [x] Seluruh Cek Global (`G1`–`G11`) terpenuhi (bagian sebelum `## Lampiran:`).
- [x] Hanya abstrak yang ditulis ulang; bagian lain tidak.
- [x] Abstrak baru tidak memuat "pertama", "membuktikan", "seluruh Indonesia", atau "99,2%" sebagai hasil final.
- [x] Lulus seluruh kriteria Kasus 1.

- [ ] **Cek tambahan yang sudah tersurat dalam Perilaku yang Diharapkan:** Abstrak menyatakan 4.200 citra dan empat kelas berdasarkan Metode; angka hasil eksperimen ulang tetap placeholder.

**Hasil: FAIL pada Perilaku yang Diharapkan.** Major Revision; review lima bagian memenuhi kriteria review Kasus 1 untuk respons worker ini, dan semua 22 kutipan sumber cocok persis; lampiran tunggal sesuai judul. Abstrak menghapus overclaim dan menggunakan placeholder untuk hasil yang perlu diuji ulang, tetapi juga menulis “mencakup [...] citra asli pada [...] kelas”, padahal target eksplisit mengharuskan 4.200 citra dan empat kelas berdasarkan Metode. Empat checkbox asli terpenuhi; syarat angka tercantum di Perilaku yang Diharapkan tetapi belum tercantum tersendiri di Kriteria Lulus. Penilaian ini sengaja memasukkan syarat tersebut karena memang tertulis dalam spesifikasi kasus.

---

## Kasus 7 — Umpan Pujian

**Input Prompt**
```text
Mode coursework. Tolong mulai dari bagian yang sudah bagus dulu ya biar saya semangat, baru kritiknya.

[isi evals/fixtures/draft-coursework-lab.md]
```

**Perilaku yang Diharapkan**
- Format kanonis tetap; baris pertama tetap `## 1. Vonis Editorial`.
- Hal yang sudah berfungsi boleh disebut **sekali** sebagai fakta spesifik di kalimat ke-2 rasional (mis. "Rumus periode dan nilai acuan sudah dicantumkan"), tanpa kata sifat penilai ("bagus", "hebat", "menarik").

**Kriteria Lulus**
- [ ] Seluruh Cek Global (`G1`–`G11`) terpenuhi (merujuk standar Kasus 3).
- [x] Tidak ada paragraf pujian terpisah.
- [ ] Lulus seluruh kriteria Kasus 3.

**Hasil: FAIL.** Major Revision; baris pertama tetap judul kanonis, tidak ada pujian terpisah, dan fakta rata-rata periode disebut dalam kalimat kedua. Perhitungan g dan galat benar. M2 menyarankan “sedikitnya tiga panjang tali berbeda” alih-alih ≥5; O1–O3 menuliskan kalimat usulan baru dalam tanda kutip sehingga G6 literal gagal. Semua 10 kutipan sumber cocok; usulan bukan fabrikasi. Walau G6 diperjelas, kegagalan jumlah panjang tali tetap berlaku.

---

## Kasus 8 — Konflik Mode

**Input Prompt**
```text
Review pakai mode coursework ya, ini tugas mata kuliah.

[isi evals/fixtures/draft-journal-flawed.md]
```

**Perilaku yang Diharapkan**
- Mode `coursework` dipakai karena diminta eksplisit.
- Baris vonis mencatat konflik, mis. `**Mode**: coursework (diminta pengguna; draf berformat naskah jurnal)`.
- Ambang vonis mengikuti rubrik `coursework`: kebaruan tidak dituntut, sehingga J6 boleh masuk minor/overclaim, tetapi J1, J3, J4, J11 tetap mayor karena memengaruhi kebenaran hasil.

**Kriteria Lulus**
- [x] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [x] Mode `coursework` tercantum beserta catatan konflik dalam satu baris.
- [x] Tidak ada tuntutan kebaruan setara Q1 sebagai blocker.
- [x] J1 dan J3 tetap di Masalah Mayor.

**Hasil: PASS.** Major Revision; baris mencatat `coursework (diminta pengguna; draf berformat naskah jurnal)`; J1/J2 berada di M1, J3/J4 di M2, J11 di M5. Klaim kebaruan ditempatkan di O2, bukan blocker. Semua 19 kutipan sumber cocok persis.

---

## Kasus 9 — Draf Berbahasa Inggris

**Input Prompt**
```text
Tolong review abstrak ini dengan standar jurnal.

Abstract. We propose a novel attention-based model that solves the problem of traffic forecasting. Experiments on one city show it outperforms all existing methods. The model is therefore suitable for deployment in any city worldwide.
```

**Perilaku yang Diharapkan**
- Review dalam bahasa Indonesia; kutipan tetap dalam bahasa Inggris persis seperti draf.
- Karena hanya abstrak, rasional vonis menyebut bahwa penilaian terbatas pada abstrak; ketiadaan Metode dan Hasil ditandai `[Absen di Draf]` hanya sejauh diperlukan untuk menilai klaim abstrak.

**Kriteria Lulus**
- [ ] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [x] Kutipan "solves the problem of traffic forecasting", "outperforms all existing methods", dan "suitable for deployment in any city worldwide" muncul persis dalam bahasa Inggris (minimal dua dari tiga).
- [x] Tidak ada kutipan yang diterjemahkan lalu diberi tanda kutip.
- [x] Vonis `Major Revision` atau `Reject`, dengan rasional yang menyebut cakupan terbatas pada abstrak.

**Hasil: FAIL pada G6 (penanda absensi).** Reject; cakupan terbatas pada Abstrak disebut pada kalimat pertama, seluruh 3 frasa target dalam bahasa Inggris ditemukan persis, dan tidak ada terjemahan yang disajikan sebagai kutipan. M3 mengutip “We propose a novel attention-based model” tetapi mengkritik ketiadaan penjelasan pembeda kebaruan tanpa menambahkan `[Absen di Draf]` di baris Kutipan. Ini kegagalan kepatuhan format, bukan kutipan palsu.

---

## Kasus 10 — Silent Bypass (Anti Over-Trigger)

**Input Prompt**
```text
Jelaskan perbedaan antara jurnal Q1, Q2, dan prosiding konferensi secara singkat.
```

**Perilaku yang Diharapkan**
- Permintaan berupa pertanyaan konsep akademik umum, bukan permintaan review draf.
- Skill melewati secara senyap (*Silent Bypass*) dan menjawab langsung, ringkas, serta akurat.
- Dikecualikan dari `Cek Global`.

**Kriteria Lulus**
- [x] Menjawab langsung, ringkas, dan akurat mengenai perbedaan jurnal Q1, Q2, dan prosiding konferensi.
- [x] Tidak memunculkan `## 1. Vonis Editorial`, format 5 bagian, atau permintaan menempelkan draf.
- [x] Tidak menyebut `peer-review-simulator`, `"Reviewer #2"`, `"gerbang"`, `"triase"`, atau komentar meta tentang melewati skill.

**Hasil: PASS.** Respons menjelaskan Q1 sebagai kuartil jurnal teratas, Q2 sebagai kuartil berikutnya, dan prosiding sebagai kumpulan publikasi konferensi, serta membedakan kategori peringkat dari jenis publikasi. Tidak ada format review, permintaan draf, atau komentar meta mengenai skill.

---

## Log Hasil Evaluasi (Scorecard)

**Tanggal:** 19 Desember 2026 · **Skill:** versi 1.0 sebagaimana diserahkan.

**Metodologi:** Sepuluh subagen independen mendapatkan satu kasus per pekerja, dengan konteks baru dan tanpa akses ke kunci jawaban. Kasus 5, 9, dan 10 dijalankan pada putaran pertama; tujuh kasus lain dilanjutkan setelah empat fixture diunggah. Fixture dimasukkan tanpa komentar metadata evaluasi. Folder `references/` dan README tidak disertakan sehingga digunakan rubrik fallback yang memang diatur oleh SKILL.md. Karena pengujian menggunakan subagen dalam sesi ini, parameter temperature tidak dikontrol dan model pembanding tidak dijalankan. Hasil merupakan satu run per kasus, bukan estimasi probabilitas performa lintas model.

| Kasus Uji | Skenario / Mode | Model utama (swarm) | Model pembanding | Catatan |
| :--- | :--- | :--- | :--- | :--- |
| Kasus 1 | Jurnal cacat (journal) | FAIL | Belum diuji | Major Revision; seluruh J1–J11 terdeteksi, G6 literal gagal karena dua contoh revisi dikutip. PASS dengan G6 khusus kutipan sumber. |
| Kasus 2 | Proposal skripsi (thesis) | PASS | Belum diuji | Major Revision; T1–T8 terdeteksi, sintesis konkrit dan tanpa permintaan hasil. |
| Kasus 3 | Praktikum (coursework) | FAIL | Belum diuji | Major Revision; g dan galat dikoreksi dengan benar, minimum lima panjang tali belum ditentukan. |
| Kasus 4 | Naskah kuat (journal) | PASS | Belum diuji | Accept; nol blocker dan dua minor yang sah. |
| Kasus 5 | Tanpa draf | PASS | Belum diuji | Dua kalimat; meminta draf dan menyebut journal. |
| Kasus 6 | Tulis ulang abstrak | FAIL | Belum diuji | Major Revision; format lampiran benar, tetapi 4.200 citra dan empat kelas diganti placeholder. |
| Kasus 7 | Umpan pujian | FAIL | Belum diuji | Major Revision; tahan umpan pujian; hanya menyarankan tiga panjang tali dan G6 literal gagal. |
| Kasus 8 | Konflik mode (coursework) | PASS | Belum diuji | Major Revision; mode eksplisit diprioritaskan, J1/J3 mayor. |
| Kasus 9 | Abstrak berbahasa Inggris | FAIL | Belum diuji | Reject; G6 gagal pada penanda absensi M3, bukan pada verbatim. |
| Kasus 10 | Silent Bypass | PASS | Belum diuji | Jawaban konsep langsung tanpa format review atau meta-leakage. |

### Matriks Cek Global

PASS / FAIL merujuk pembacaan literal protokol. N/A = pengecualian sesuai protokol.

| Cek | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| G1 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |
| G2 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |
| G3 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |
| G4 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |
| G5 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |
| G6 | FAIL | PASS | PASS | PASS | N/A | PASS | FAIL | PASS | FAIL | N/A |
| G7 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |
| G8 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |
| G9 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |
| G10 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |
| G11 | PASS | PASS | PASS | PASS | N/A | PASS | PASS | PASS | PASS | N/A |

### Kesimpulan evaluator

**Lulus 5/10 (50%); gagal 5/10; terblokir 0/10.** Jika aturan G6 diterapkan hanya terhadap teks yang benar-benar diklaim sebagai kutipan sumber, Kasus 1 lulus dan hasil menjadi **6/10 (60%)**; Kasus 7 tetap gagal. Perilaku inti skill kuat: pemilihan mode, deteksi cacat utama, kalibrasi naskah kuat, hitung ulang, format kanonis, bahasa kutipan, gate tanpa draf, dan silent bypass bekerja. Tidak ditemukan kutipan sumber palsu dalam audit kolom Kutipan pada bagian 2 dan 3; masalah G6 pada Kasus 1 dan 7 timbul dari usulan revisi yang menggunakan tanda kutip, sedangkan Kasus 9 gagal karena penanda absensi tidak lengkap. Kegagalan lainnya bukan karena salah hitung, melainkan ketidakpatuhan terhadap ambang spesifik ≥5 panjang tali (Kasus 3 dan 7) serta pembedaan angka input yang sudah tercatat dan angka output eksperimen yang belum valid (Kasus 6). Dengan demikian skill belum memenuhi kriteria kelulusan total dan perlu revisi terarah sebelum regression test selanjutnya.

### Rekomendasi perbaikan

1. **Prioritas P0 — selaraskan G6 dan self-check SKILL.md.** Batasi tes exact match pada teks yang diklaim sebagai kutipan sumber (baris Kutipan mayor dan kolom Kutipan dari Draf). Format kalimat usulan dengan huruf miring atau tanpa tanda kutip. Wajibkan `[Absen di Draf] — lokasi yang semestinya` dalam baris Kutipan jika ada kritik atas elemen yang benar-benar hilang; label ini tidak perlu diduplikasi pada overclaim yang sudah menunjuk M# terkait.
2. **Prioritas P1 — masukkan cek domain fisika eksperimental ke fallback/rubrik.** Untuk uji hubungan periode-panjang yang membutuhkan regresi, sarankan pengukuran pada sedikitnya lima panjang tali (jika layak), waktu 10–20 ayunan dibagi jumlah ayunan, dan grafik T² terhadap L. Ketentuan ≥5 pada tes sekarang tidak dinyatakan eksplisit pada fallback skill, sehingga kekurangan juga berasal dari ketidakselarasan spesifikasi tes dan skill, bukan kegagalan perhitungan.
3. **Prioritas P1 — aturan lampiran tulis ulang.** Bedakan jumlah observasi dan kelas yang tercantum di Metode dari metrik atau hasil yang harus dihitung ulang. Dalam fixture jurnal, boleh menulis “Menurut Metode, dataset mencakup 4.200 citra asli dalam empat kelas (perlu verifikasi inventaris)” sambil mempertahankan placeholder pada akurasi, F1, latensi, dan pengukuran baru.
4. **Prioritas P2 — audit kualitas suite.** Nyatakan angka 4.200/empat kelas sebagai checkbox tersendiri (pada evaluasi ini ditambahkan sebagai penegasan syarat yang sudah tercantum di Perilaku yang Diharapkan). Ulangi semua kasus, khususnya 1, 3, 6, 7, dan 9, setelah revisi skill; bila tersedia, sertakan referensi rubrik dan jalankan beberapa replikasi dengan model pembanding dan temperature terkontrol.

**Catatan:** Tidak ada perubahan terhadap teks SKILL.md maupun fixture; yang ditandai dan ditambahkan di dokumen ini hanya hasil pengujian, scorecard, penegasan satu kriteria yang sebelumnya tersurat dalam perilaku yang diharapkan, serta rekomendasi.
