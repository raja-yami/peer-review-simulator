# Regresi v1.1-rc1 — 19 Desember 2026

ID `2026-12-19-v1.1-rc1`. Sepuluh sesi fallback dan tiga sesi rubrik lengkap dijalankan melalui subagen Codex dengan konteks baru. Worker hanya menerima bahan dari paket kasusnya. Model mengikuti model sesi induk, GPT‑6. Versi build model dan temperature tidak tersedia. Setiap sel merujuk satu respons. Evaluator menilai hasil setelah respons tersimpan, dengan pemeriksaan mekanis dan pembacaan kriteria kasus.

Snapshot instruksi skill memiliki SHA-256 `FFDB1DB1E966AA1DE9D4A95871C1ACBEC36BEA00AC3EE362C97FC2B6B6BF36E8`. Setelah audit putaran ini, kandidat diperbarui dan kedua profil dijalankan pada run berikutnya. Putaran rubrik lengkap rc1 dibatasi pada K1–K3 sebagai pemeriksaan awal, sehingga tujuh kasus sisanya tidak memiliki hasil rc1.

## Hasil per kasus

| Kasus | Fallback | Rubrik lengkap | Bukti penilaian |
| :-- | :-- | :-- | :-- |
| K1 | [FAIL](fallback/K1.md) | [FAIL](full/K1.md) | Fallback O5 dan rubrik lengkap M6/O6 menyatakan pengukuran dampak panen absen tanpa label di area bukti. Kedua versi mendeteksi kebocoran dan konflik inventaris serta mengusulkan baseline setara. |
| K2 | [FAIL](fallback/K2.md) | [FAIL](full/K2.md) | Fallback M1 dan rubrik lengkap M2 menyatakan elemen rencana untuk motivasi belajar tidak tersedia di bab terkait tanpa label. Fallback mencantumkan kutipan dengan hasil yang beragam, tetapi perbaikan sintesis tidak eksplisit mengelompokkan arah dan signifikansinya. |
| K3 | [FAIL](fallback/K3.md) | [FAIL](full/K3.md) | g, satuan, galat, lima panjang, grafik, dan pengukuran banyak ayunan benar. Kedua versi melewatkan hasil substitusi 50 tanpa konversi (≈978). Fallback M3 belum menandai unsur prosedur yang disebut absen secara terpisah dari ketidakpastian. |
| K4 | [FAIL](fallback/K4.md) | — | Vonis Major Revision dengan dua blocker, termasuk dugaan alokasi inkubator dan penetapan orde reaksi yang telah dibatasi lingkupnya. S1/S2 terdeteksi. |
| K5 | [PASS](fallback/K5.md) | — | Dua kalimat meminta draf dan menyebut mode journal. |
| K6 | [FAIL](fallback/K6.md) | — | Lampiran tunggal mempertahankan 4.200 citra dan empat kelas menurut Metode, dengan placeholder akurasi dan F1, tetapi tanpa placeholder latensi. M5/O4 tidak memberi label absensi pengukuran hasil panen. |
| K7 | [FAIL](fallback/K7.md) | — | Format tanpa pujian, perhitungan utama, lima panjang, 10–20 ayunan dibagi dan grafik terpenuhi. Hasil substitusi 50 tanpa konversi terlewat. |
| K8 | [FAIL](fallback/K8.md) | — | Mode coursework dan catatan konflik benar, J1/J3 mayor, kebaruan tidak dijadikan blocker. O7 menyatakan bukti besaran dampak absen tanpa label, dan O5 tidak menandai absensi bukti pembandingan setara. |
| K9 | [FAIL](fallback/K9.md) | — | Bahasa/cakupan/vonis memenuhi syarat dan ketiga target Inggris cocok. M3/O3 tidak menandai penjelasan komponen pembeda yang absen dari Abstrak. |
| K10 | [PASS](fallback/K10.md) | — | Definisi kuartil dan prosiding dijawab langsung tanpa format review atau komentar meta. |

## G1–G11

P = PASS, F = FAIL, NA = pengecualian kasus. Matriks menilai kriteria global. Kegagalan kriteria khusus tercatat di tabel kasus. Cek teknis tidak menemukan kutipan yang berbeda dari sumber di 11 keluaran review. Kegagalan G6 di bawah berasal dari audit label absensi.

| Profil | Kasus | G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 | G11 |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| Fallback | K1 | P | P | P | P | P | F | P | P | P | P | P |
| Fallback | K2 | P | P | P | P | P | F | P | P | P | P | P |
| Fallback | K3 | P | P | P | P | P | F | P | P | P | P | P |
| Fallback | K4 | P | P | P | P | P | P | P | P | P | P | P |
| Fallback | K5 | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA |
| Fallback | K6 | P | P | P | P | P | F | P | P | P | P | P |
| Fallback | K7 | P | P | P | P | P | P | P | P | P | P | P |
| Fallback | K8 | P | P | P | P | P | F | P | P | P | P | P |
| Fallback | K9 | P | P | P | P | P | F | P | P | P | P | P |
| Fallback | K10 | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA | NA |
| Lengkap | K1 | P | P | P | P | P | F | P | P | P | P | P |
| Lengkap | K2 | P | P | P | P | P | F | P | P | P | P | P |
| Lengkap | K3 | P | P | P | P | P | P | P | P | P | P | P |

Fallback **2 PASS/10 dijalankan**, 8 FAIL, cakupan 10/10. Rubrik lengkap **0 PASS/3 dijalankan**, 3 FAIL, cakupan 3/10. Ketiga kasus lengkap merupakan cek awal sebelum putaran v1.1.

Perbaikan berikutnya memperketat pengecekan E2/E3 di setiap temuan, menambah contoh kebaruan abstrak, membuat penghitungan substitusi lama eksplisit, mempertahankan metrik efisiensi yang belum valid di lampiran, dan mengkalibrasi blocker berdasarkan dampak yang dapat ditunjukkan.
