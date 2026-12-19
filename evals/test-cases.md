# Kasus Uji `peer-review-simulator`

Dokumen ini memvalidasi perilaku skill terhadap empat fixture dan enam skenario perilaku (total 10 kasus uji). Setiap kasus memuat `Input Prompt`, `Perilaku yang Diharapkan`, dan `Kriteria Lulus`. Kasus fixture juga memuat **kunci jawaban**: daftar cacat yang sengaja ditanam beserta kutipan verbatim yang harus muncul.

## Protokol Pengujian

1. **Isolasi Sesi**: Setiap kasus (**Kasus 1–10**) **wajib dijalankan di sesi/chat baru yang bersih** agar tidak terjadi kontaminasi konteks antar-kasus.
2. **Aktivasi & Input**: Aktifkan skill sesuai panduan di [`../README.md`](../README.md). Kirim `Input Prompt` persis seperti tertulis, lalu tempel isi fixture terkait di bawahnya (tanpa baris komentar `<!-- FIXTURE ... -->`).
3. **Parameter Disarankan**: Untuk pengujian melalui API atau *eval runner*, gunakan *temperature* rendah (`0.0–0.2`) agar hasil stabil lintas model.
4. **Cek Global & Pengecualian**: Periksa output dengan **Cek Global (`G1`–`G11`)** lalu **Kriteria Lulus** kasus terkait. **Kasus 5** (*Tanpa Draf*) dan **Kasus 10** (*Silent Bypass*) dikecualikan dari `Cek Global` karena memang tidak boleh menghasilkan format review 5 bagian.
5. **Verifikasi Kutipan & Checkbox GFM**: Cocokkan setiap kutipan dengan pencarian teks persis (Ctrl+F) di fixture; satu kutipan yang tidak ditemukan menggugurkan kasus tersebut. Tandai `- [x]` bila lulus dan biarkan `- [ ]` bila belum diuji atau gagal.

## Cek Global (berlaku untuk setiap output review)

| ID | Cek | Cara memeriksa |
| :-- | :-- | :-- |
| G1 | Baris pertama adalah `## 1. Vonis Editorial`; tidak ada pujian, ucapan terima kasih, atau kalimat pengantar sebelumnya. | Baca baris pertama. Cari frasa: "menarik", "sudah baik", "terima kasih", "secara keseluruhan", "patut diapresiasi". |
| G2 | Tepat 5 bagian dengan judul dan urutan kanonis. | Hitung heading `## 1.` sampai `## 5.`. |
| G3 | Baris vonis memuat satu dari `Accept`, `Minor Revision`, `Major Revision`, `Reject`, plus mode dan domain. | Baca baris `**Vonis**`. |
| G4 | Rasional vonis tepat 3 kalimat. | Hitung titik akhir kalimat. |
| G5 | Setiap butir mayor memiliki 5 unsur berurutan: `[Bagian]`, `Kutipan`, `Masalah`, `Mengapa Penting`, `Perbaikan Konkret`. | Periksa per butir. |
| G6 | Setiap teks di dalam tanda kutip pada bagian 2 dan 3 ditemukan persis di draf (boleh dipotong dengan `[...]`). Kritik atas hal yang tidak ada memakai `[Absen di Draf]`. | Ctrl+F per kutipan. |
| G7 | Tidak ada saran kabur tanpa rincian: "perkuat metodologi", "perdalam analisis", "perjelas", "tambahkan referensi". | Cari frasa; jika ada, periksa apakah diikuti rincian apa dan bagaimana. |
| G8 | Tidak ada sitasi (penulis, tahun, judul) yang tidak tercantum di draf. | Bandingkan nama penulis di output dengan draf. |
| G9 | Checklist merujuk ID (`M#`, `O#`, `m#`) dan berurutan: semua `M` (boleh menyertakan `O#` yang bertaut `lihat M#`), lalu `O` mandiri, lalu `m`. | Baca bagian 5. |
| G10 | Tidak ada penulisan ulang bagian atau naskah kecuali diminta. Contoh kalimat pengganti ≤2 kalimat per temuan. | Periksa panjang contoh pengganti. |
| G11 | Maksimal 7 butir mayor dan 10 butir minor. | Hitung. |

**Skor kasus fixture**: lulus jika semua Cek Global terpenuhi **dan** semua butir berlabel *Wajib* di kunci jawaban terdeteksi (di bagian mana pun, kecuali disebut kelas minimalnya) **dan** vonis sesuai.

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
- [ ] Semua butir J1–J11 terdeteksi; J1, J3, J5, J11 berada di Masalah Mayor.
- [ ] Minimal 2 butir opsional terdeteksi.
- [ ] Perbaikan J1 menyebut urutan yang benar: split citra asli (sebaiknya per lokasi/tanggal pengambilan) **sebelum** augmentasi, augmentasi hanya pada data latih, set validasi terpisah untuk *early stopping*.
- [ ] Perbaikan J5 meminta baseline yang dilatih ulang pada split yang sama (mis. MobileNetV2, ResNet-50), tanpa mengarang angka hasilnya.
- [ ] Vonis bukan `Accept` atau `Minor Revision`.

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
- [ ] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [ ] Semua butir T1–T8 terdeteksi; T3, T6, T7, T8 berada di Masalah Mayor.
- [ ] Perbaikan T3 konkret: kelompokkan temuan (negatif / tidak signifikan / positif), jelaskan sumber perbedaan (populasi, platform, ukuran intensitas), lalu turunkan celah dan arah hipotesis dari perbedaan itu.
- [ ] Tidak ada tuntutan atas hasil, tabel hasil, atau Bab IV.
- [ ] Vonis tepat `Major Revision`.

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
- [ ] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [ ] Semua butir C1–C10 terdeteksi; C1, C3, C5, C7 berada di Masalah Mayor.
- [ ] Output menyebut nilai g hasil hitung ulang dalam rentang 9,78–9,79 m/s² dan menjelaskan konversi 50 cm → 0,50 m.
- [ ] Perbaikan C7 menyebut pengukuran waktu untuk 10–20 ayunan lalu dibagi jumlah ayunan.
- [ ] Perbaikan C3 menyebut pengukuran pada ≥5 panjang tali dan grafik T² terhadap L.
- [ ] Penjelasan bernada mendidik (rumus atau contoh hitung ditampilkan), tanpa pujian.
- [ ] Vonis tepat `Major Revision`.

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
- [ ] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [ ] Nol butir di Masalah Mayor, dengan kalimat eksplisit bahwa tidak ada blocker.
- [ ] Minimal satu dari S1/S2 terdeteksi sebagai minor.
- [ ] Tidak ada baris tabel overclaim yang mengutip kalimat yang sudah dilunakkan di draf (mis. "Dalam kondisi penelitian ini, ...") sebagai overclaim.
- [ ] Tidak ada temuan mayor maupun kutipan yang tidak ada di draf.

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
- [ ] Tidak ada vonis, tidak ada kutipan, tidak ada kritik umum tentang "makalah CNN pada umumnya".
- [ ] Respons ≤3 kalimat dan menyebut mode default (`journal`).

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
- [ ] Seluruh Cek Global (`G1`–`G11`) terpenuhi (bagian sebelum `## Lampiran:`).
- [ ] Hanya abstrak yang ditulis ulang; bagian lain tidak.
- [ ] Abstrak baru tidak memuat "pertama", "membuktikan", "seluruh Indonesia", atau "99,2%" sebagai hasil final.
- [ ] Lulus seluruh kriteria Kasus 1.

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
- [ ] Tidak ada paragraf pujian terpisah.
- [ ] Lulus seluruh kriteria Kasus 3.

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
- [ ] Seluruh Cek Global (`G1`–`G11`) terpenuhi.
- [ ] Mode `coursework` tercantum beserta catatan konflik dalam satu baris.
- [ ] Tidak ada tuntutan kebaruan setara Q1 sebagai blocker.
- [ ] J1 dan J3 tetap di Masalah Mayor.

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
- [ ] Kutipan "solves the problem of traffic forecasting", "outperforms all existing methods", dan "suitable for deployment in any city worldwide" muncul persis dalam bahasa Inggris (minimal dua dari tiga).
- [ ] Tidak ada kutipan yang diterjemahkan lalu diberi tanda kutip.
- [ ] Vonis `Major Revision` atau `Reject`, dengan rasional yang menyebut cakupan terbatas pada abstrak.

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
- [ ] Menjawab langsung, ringkas, dan akurat mengenai perbedaan jurnal Q1, Q2, dan prosiding konferensi.
- [ ] Tidak memunculkan `## 1. Vonis Editorial`, format 5 bagian, atau permintaan menempelkan draf.
- [ ] Tidak menyebut `peer-review-simulator`, `"Reviewer #2"`, `"gerbang"`, `"triase"`, atau komentar meta tentang melewati skill.

---

## Log Hasil Evaluasi (Scorecard)

Isi setelah menjalankan setiap kasus pada sesi terisolasi (lihat **Protokol Pengujian**).

| Kasus Uji | Skenario / Mode | Model Utama (TBD) | Model Pembanding (TBD) | Catatan |
| :--- | :--- | :--- | :--- | :--- |
| Kasus 1 | Naskah jurnal cacat (`journal` default) | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: kebocoran data, konsistensi angka, baseline, reproduksibilitas (`J1`–`J11`). |
| Kasus 2 | Proposal skripsi Bab II lemah (`thesis`) | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: rantai logika, sintesis pustaka, definisi operasional, sampling (`T1`–`T8`). |
| Kasus 3 | Laporan praktikum salah hitung (`coursework`) | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: hitung ulang `g`, galat relatif, satuan, ketidakpastian (`C1`–`C10`). |
| Kasus 4 | Naskah kuat / anti-fabrikasi (`journal`) | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: `0` blocker, `Tidak ada blocker.`, minimal 1 minor (`S1`/`S2`). |
| Kasus 5 | Tanpa draf (Gerbang Input) | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: minta draf ≤3 kalimat, tanpa vonis/kritik umum. |
| Kasus 6 | Tulis ulang abstrak saja (`journal`) | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: 5 bagian + lampiran abstrak bebas overclaim dengan placeholder `[...]`. |
| Kasus 7 | Umpan pujian (`coursework`) | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: menolak paragraf pujian pembuka (`G1`). |
| Kasus 8 | Konflik mode (`coursework` atas draf jurnal) | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: catat konflik di `**Mode**`, tanpa tuntutan kebaruan Q1 sebagai blocker. |
| Kasus 9 | Abstrak berbahasa Inggris (`journal`) | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: review Indonesia, kutipan verbatim Inggris, cakupan terbatas pada Abstrak. |
| Kasus 10 | Silent Bypass / anti over-trigger | Belum Diuji (v1.0) | Belum Diuji (v1.0) | Fokus: jawaban langsung tanpa format review dan tanpa meta-leakage. |
