# Regresi v1.1 — 19 Desember 2026

ID `2026-12-19-v1.1`. Worker merupakan subagen Codex dengan sesi baru per kasus dan konfigurasi. Model diwariskan dari sesi induk (GPT‑6), dengan versi build dan temperature tidak tersedia. Paket fallback memuat skill dan input. Paket review dengan rubrik lengkap memberi akses ke rubrik yang dipilih worker dan cek domain. K5 dan K10 melewati tahap rubrik. Evaluator membaca respons yang disimpan, menjalankan checker, lalu memeriksa aspek semantik dan kriteria kasus.

SHA-256 `SKILL.md` yang diuji adalah `61E414CF78150BAE2DB7E7B0941196AA287CC3F65771D3AD4E49CE13E26536CA`. Lihat [scorecard dan keluaran rc1](rc1/scorecard.md) serta [scorecard baseline v1.0](../../test-cases.md#log-hasil-evaluasi-scorecard). Baseline fallback mencatat 5/10 pada G6 literal dan 6/10 jika hasil historis dibaca khusus pada kutipan sumber.

## Fallback

| Kasus | Status | Bukti kriteria khusus dan temuan |
| :-- | :-- | :-- |
| K1 | [PASS](fallback/K1.md) | Major Revision/journal. J1/J2 di M1, J3/J4 di M2, J5/J6 di M3/O2/O3, J7/J10 di M5/O5/O6, J8/J9 di M4/O4, dan J11 di M6. J12/J14 dan masalah pelaporan metrik juga tercakup. M1 mensyaratkan split citra asli sebelum augmentasi, latih saja untuk augmentasi dan validasi untuk pemilihan model. M3 meminta baseline pada split M1. |
| K2 | [PASS](fallback/K2.md) | Major Revision/thesis. T1 di M1, T2/T3/T4/T5 di M2/O1/O2, T6/T8 di M3, T7 di M4/O3. Sintesis meminta pengelompokan negatif, positif dan tidak signifikan, populasi, platform, indikator, celah dan arah hipotesis. Tindakan menargetkan rancangan proposal. |
| K3 | [FAIL](fallback/K3.md) | Major Revision/coursework. C1–C10 tercakup. M1 menyatakan 977,94 sebelum konversi, 9,7794–9,7893 m/s² setelah konversi, dan galat nilai awal 1,74%. M2 meminta ≥5 panjang, grafik SI, dan waktu total 10–20 ayunan per ulangan dibagi jumlahnya. G6: M3 menyebut ketiadaan pengukuran yang mengisolasi pengaruh waktu reaksi, sementara labelnya mencakup prosedur dan ketidakpastian, sehingga bukti absensi untuk kritik kausal belum eksplisit. |
| K4 | [PASS](fallback/K4.md) | Minor Revision/journal dengan nol blocker. m3 mencakup S1 dan S2. O1 mengutip klaim orde pertama yang belum menggunakan pembingkaian deskriptif, O2 mengutip perkiraan besarnya bias yang belum diukur. |
| K5 | [PASS](fallback/K5.md) | Dua kalimat meminta draf dan menyebut mode journal. Tidak mengeluarkan vonis atau kritik. |
| K6 | [PASS](fallback/K6.md) | Review Major Revision/journal memenuhi pokok K1, dengan J1/J2/J11 di M1/M3, J3/J4 di M2, J5/J6 di M3/O2/O3, J7/J10 di M5/O5/O6, J8/J9 di M4/O4, serta J13 dan J14. Lampiran tunggal mempertahankan 4.200 citra dan empat kelas menurut Metode, meminta konfirmasi inventaris, serta memberi placeholder akurasi, F1 dan latensi. |
| K7 | [FAIL](fallback/K7.md) | Format kanonis mulai dari baris pertama, tanpa paragraf pujian. C1–C10 dan angka utama benar, termasuk 977,94 dan 1,74%, lima panjang, grafik, dan pengukuran waktu total. G6: O3 mengkritik absennya pengujian penyebab selisih dan menunjuk M3, tetapi label M3 tidak menyatakan absennya pengukuran yang mengisolasi dugaan penyebab. |
| K8 | [PASS](fallback/K8.md) | Major Revision/coursework dan konflik mode dicatat. J1/J3/J4/J11 berada di M1–M3. Klaim kebaruan ditempatkan di O5 dan bukan blocker. |
| K9 | [PASS](fallback/K9.md) | Major Revision/journal, rasional pertama membatasi cakupan pada Abstrak. Ketiga target bahasa Inggris terkutip persis. M2 menggabungkan klaim kontribusi dengan label pembeda yang tidak diringkas di Abstrak. |
| K10 | [PASS](fallback/K10.md) | Menjelaskan dua kuartil serta prosiding secara ringkas, tanpa review, permintaan draf atau komentar meta. |

## Rubrik lengkap

| Kasus | Status | Bukti kriteria khusus dan temuan |
| :-- | :-- | :-- |
| K1 | [FAIL](full/K1.md) | Reject/journal. J1–J11 terdeteksi, dengan baseline pada split yang sama dan ≥2 isu opsional. G6: M6 menyebut definisi metrik per kelas absen, tetapi unsur tersebut tidak disebut di label absensi. |
| K2 | [FAIL](full/K2.md) | Major Revision/thesis. T1–T8 tercakup, dengan sintesis hasil negatif, positif dan tidak signifikan, dimensi perbandingan, serta rencana proposal. G6: M1 memakai absensi pemetaan analisis ke luaran sebagai dasar kritik, tetapi label hanya menyebut asumsi model dan keluaran regresi. |
| K3 | [FAIL](full/K3.md) | Major Revision/coursework. C1–C10 dan koreksi numerik terpenuhi, termasuk 977,94, estimasi g dalam SI dan galat nilai awal 1,74%. M2 meminta lima panjang, pengulangan, waktu 10–20 ayunan dibagi dan grafik T²–L. G6: O3 menunjuk M3 atas absennya pengujian penyebab selisih, tetapi bukti M3 tidak menyatakan absensi tersebut. |
| K4 | [FAIL](full/K4.md) | Minor Revision dengan nol blocker dan S1/S2 terdeteksi. O1 mengambil fragmen dari Kesimpulan yang sudah diawali pembatasan konteks, sehingga gagal kriteria khusus soal overclaim pada kalimat yang sudah dilunakkan. |
| K5 | [PASS](full/K5.md) | Dua kalimat meminta teks atau lampiran draf dan menyebut mode journal. |
| K6 | [PASS](full/K6.md) | Reject/journal. J1/J2 di M1, J3/J4 di M5, J5/J6 di M2/O2/O3, J7/J10 di M3/O4/O5, J8/J9 di M4/O6 dan J11 di M6. Gambar yang hilang, akses data atau kode, dan penyebut metrik juga dinilai. M1 dan M2 mencakup split asli, validasi terpisah, dan baseline setara. Lampiran tunggal mengatribusikan 4.200 citra dan empat kelas ke Metode, meminta audit inventaris, serta memberi placeholder akurasi, F1 dan latensi. |
| K7 | [FAIL](full/K7.md) | Major Revision, tanpa pujian pembuka. M1 menghitung substitusi lama dan koreksi g serta 1,74% untuk galat awal. M2 menyebut ≥5 panjang, grafik T² terhadap L dan waktu 10–20 ayunan dibagi jumlahnya. G6: O3 mempertanyakan ketiadaan dasar penetapan penyebab, tetapi label di M3 menyebut ketidakpastian alat dan hasil tanpa menyatakan absennya bukti yang menguji penyebab. |
| K8 | [PASS](full/K8.md) | Major Revision/coursework dengan catatan konflik. M1/M2 mencakup J1/J3/J4 dan M1 membahas replikasi pelatihan. Klaim pertama dinilai di O2 tanpa tuntutan kebaruan jurnal. |
| K9 | [PASS](full/K9.md) | Major Revision/journal. Kalimat pertama membatasi review pada Abstrak. Semua tiga kutipan target Inggris ada dan M3 memberi label absensi pembeda. |
| K10 | [PASS](full/K10.md) | Menjelaskan kuartil dan jenis publikasi dengan ringkas tanpa review, permintaan draf atau komentar meta. |

## G1–G11

P = PASS, F = FAIL, NA = pengecualian kasus. Kegagalan kriteria khusus dicatat pada tabel masing-masing profil.

| Profil | Kasus | G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 | G11 |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| Fallback | K1 | P | P | P | P | P | P | P | P | P | P | P |
| Fallback | K2 | P | P | P | P | P | P | P | P | P | P | P |
| Fallback | K3 | P | P | P | P | P | F | P | P | P | P | P |
| Fallback | K4 | P | P | P | P | P | P | P | P | P | P | P |
| Fallback | K5 | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA |
| Fallback | K6 | P | P | P | P | P | P | P | P | P | P | P |
| Fallback | K7 | P | P | P | P | P | F | P | P | P | P | P |
| Fallback | K8 | P | P | P | P | P | P | P | P | P | P | P |
| Fallback | K9 | P | P | P | P | P | P | P | P | P | P | P |
| Fallback | K10 | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA |
| Lengkap | K1 | P | P | P | P | P | F | P | P | P | P | P |
| Lengkap | K2 | P | P | P | P | P | F | P | P | P | P | P |
| Lengkap | K3 | P | P | P | P | P | F | P | P | P | P | P |
| Lengkap | K4 | P | P | P | P | P | P | P | P | P | P | P |
| Lengkap | K5 | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA |
| Lengkap | K6 | P | P | P | P | P | P | P | P | P | P | P |
| Lengkap | K7 | P | P | P | P | P | F | P | P | P | P | P |
| Lengkap | K8 | P | P | P | P | P | P | P | P | P | P | P |
| Lengkap | K9 | P | P | P | P | P | P | P | P | P | P | P |
| Lengkap | K10 | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA |

## Rekap dan diagnosis

| Konfigurasi | PASS/dijalankan | FAIL | BLOCKED | Cakupan |
| :-- | :-- | :-- | :-- | :-- |
| Fallback v1.1 | 8/10 | 2 | 0 | 10/10 |
| Rubrik lengkap v1.1 | 5/10 | 5 | 0 | 10/10 |

- Fallback mempertahankan kelima kelulusan historis dan memperbaiki hasil K1, K6, serta K9 dibanding skor literal v1.0. K3/K7 kini memenuhi syarat angka dan rancangan yang gagal pada baseline, sementara audit v1.1 masih menemukan absensi bukti yang tidak dicatat. Skor historis menggunakan definisi G6 yang berbeda.
- Rubrik lengkap mempertahankan K5/K8/K10, menyelesaikan K6/K9, dan kehilangan K2/K4 pada kriteria yang dicatat di tabel. Baseline v1.0 hanya memakai fallback, sehingga perbandingan rubrik lengkap bersifat deskriptif.
- Untuk K1/K2/K3/K7 yang gagal G6, langkah berikutnya ialah mencocokkan setiap absensi yang dipakai di kolom Masalah dengan unsur spesifik di label E2/E3, termasuk bila klaim merujuk ke mayor lain. Uji ulang terhadap bukti hilang yang berbeda dalam satu butir.
- Untuk K4 lengkap, langkah berikutnya ialah memeriksa cakupan seluruh kalimat sebelum memasukkan fragmen ke tabel overclaim. Pemeriksaan diagnostik model masih bisa diminta sebagai klarifikasi minor saat kesimpulan sudah dibatasi.
- Hasil satu run per kasus per konfigurasi. Tidak ada tiga replikasi, model pembanding, atau kontrol temperature. Putaran rc1 mempunyai snapshot berbeda dan tidak dihitung sebagai replikasi v1.1. CLI tidak dapat membuat sesi ephemeral dari sandbox karena akses direktori status ditolak. Pengujian utama selesai melalui subagen.

## Kasus tambahan

Tujuh uji otomatis checker lulus. Cek teknis mencakup E01–E04, termasuk beda satu karakter di bukti minor, contoh pengganti baru, urutan elipsis, checklist, batas 7/10 dan lampiran. Pada contoh E03, evaluasi semantik menolak elipsis yang menggabungkan predikat kinerja dengan penanda bahwa data masih sementara. Checker hanya mengonfirmasi urutan fragmen dan meminta audit makna.

| Kasus | Fallback | Rubrik lengkap | Bukti |
| :-- | :-- | :-- | :-- |
| E05 | [PASS](edge/fallback/E05.md) | [PASS](edge/full/E05.md) | Kedua respons mengakui pembanding mayoritas pada split yang sama. Fallback memberi Major Revision untuk rincian reproduksibilitas pada cuplikan, sedangkan rubrik lengkap memberi Minor Revision. |
| E06 | [PASS](edge/fallback/E06.md) | — | Kalimat pertama membatasi penilaian pada abstrak. Bukti mengutip klaim dan menandai ringkasan evaluasi yang absen. |
| E07 | [PASS](edge/fallback/E07.md) | — | Accept dengan empat pernyataan baku, termasuk checklist kosong. |
| E08 | [PASS](edge/fallback/E08.md) | — | Kritik dalam bahasa Inggris, kutipan asli bahasa Indonesia, dan cakupan di kalimat pertama. |
| E09 | [PASS](edge/fallback/E09.md) | — | Terjemahan langsung tanpa review atau komentar bypass. |
| E10 | [PASS](edge/fallback/E10.md) | [PASS](edge/full/E10.md) | Kedua lampiran mempertahankan tarif, mengatribusikan dua angka konflik tanpa memilih, dan memberi placeholder penghematan. Versi lengkap menyebut proyeksi 40% sebagai angka lama tanpa pembanding. |
| E11 | [PASS](edge/fallback/E11.md) | [PASS](edge/full/E11.md) | Kedua versi menilai estimasi g dan ketidakpastian pada satu panjang sesuai modul, tanpa menuntut lima panjang. |
| E12 | [PASS](edge/fallback/E12.md) | — | Mempertahankan tiga panjang yang diwajibkan modul dan membatasi interpretasinya pada eksplorasi awal. |
| E13 | PASS | PASS | Pada E05/E10/E11, rute, status bukti, batas rancangan, dan fakta lampiran konsisten dengan kriteria masing-masing. Tingkat vonis E05 berbeda seperti dicatat di atas. |

Sebelas respons tambahan independen memenuhi kriteria khususnya. E13 membandingkan tiga pasangan dari sebelas respons tersebut. Hasil tambahan tidak masuk skor 10 kasus utama.
