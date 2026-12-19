# Rubrik Mode `coursework`

> Terapkan bersama cek prioritas bidang di [`domain-checks.md`](./domain-checks.md).

Standar acuan: asisten praktikum atau dosen pengampu mata kuliah sarjana yang menilai laporan praktikum, tugas analisis, atau esai. Fokus: **kebenaran perhitungan, kelengkapan komponen wajib, dan apakah kesimpulan menjawab tujuan**. Kebaruan tidak dituntut.

## Ekspektasi Minimum

| Komponen | Yang harus ada |
| :-- | :-- |
| Tujuan | Tujuan terukur, dan setiap tujuan dijawab di kesimpulan. |
| Dasar teori | Persamaan yang dipakai beserta asumsi berlakunya (mis. sudut kecil, gesekan diabaikan). |
| Alat & prosedur | Cukup rinci untuk diulang oleh praktikan lain: alat beserta ketelitian, langkah, jumlah pengulangan. |
| Data | Tabel dengan satuan di header, jumlah angka penting yang konsisten dengan ketelitian alat. |
| Perhitungan | Contoh perhitungan minimal satu kali; hasil dapat dicek ulang dari data. |
| Ketidakpastian | Ralat/ketidakpastian pengukuran dan galat relatif terhadap nilai acuan, dihitung dengan benar. |
| Analisis | Penjelasan sumber penyimpangan yang spesifik (bukan sekadar "human error"). |
| Gambar/tabel | Bernomor, berjudul, dirujuk di teks, dan benar-benar ada. |
| Esai/tugas analisis | Tesis/argumen utama eksplisit; setiap klaim didukung data, contoh, atau sitasi; kesimpulan tidak memperkenalkan argumen baru. |

Untuk praktikum yang menguji relasi panjang–periode bandul dengan regresi, cek kelayakan ≥5 panjang efektif berbeda, pengulangan per panjang, pengukuran total 10–20 ayunan penuh lalu dibagi, grafik T² terhadap L dalam SI, dan analisis ketidakpastian. Ikuti [protokol domain](domain-checks.md#bandul-sederhana-pada-eksperimen-relasi-panjangperiode) untuk kontrol eksperimen, pembacaan hasil, dan pengecualian sesuai modul atau kemampuan mengukur ulang.

## Pemicu Blocker (Mayor)

- Kesalahan perhitungan yang mengubah hasil akhir atau galat yang dilaporkan.
- Kesimpulan tidak menjawab salah satu tujuan, atau menyimpulkan hal yang tidak diukur.
- Tidak ada analisis ketidakpastian pada percobaan kuantitatif.
- Data tanpa satuan sehingga hasil tidak dapat diverifikasi.
- Asumsi teori yang dilanggar oleh prosedur tetapi tidak dibahas.
- Gambar/tabel yang dirujuk sebagai bukti tetapi tidak ada.

## Kalibrasi Vonis

Label tetap empat label standar; maknanya dibaca sebagai kesiapan dikumpulkan.

| Vonis | Syarat |
| :-- | :-- |
| `Reject` | Komponen inti hilang (tidak ada data, tidak ada perhitungan, atau tidak ada kesimpulan), atau data tidak mungkin dihasilkan oleh prosedur yang ditulis. |
| `Major Revision` | ≥1 blocker; laporan perlu dihitung ulang atau ditambah bagian sebelum dikumpulkan. |
| `Minor Revision` | Perhitungan dan kesimpulan benar; sisa masalah format, satuan minor, atau pelunakan klaim. |
| `Accept` | Siap dikumpulkan. |

## Nada

Lugas dan mendidik: jelaskan *mengapa* sesuatu salah dengan istilah yang dipahami mahasiswa tingkat awal, lalu tunjukkan langkah perbaikannya (rumus, contoh hitungan, kolom tabel). Overclaim khas laporan praktikum: "membuktikan teori", "hasil sangat akurat", "sesuai dengan teori" tanpa angka galat.
