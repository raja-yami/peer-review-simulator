# Rubrik Mode `coursework`

Gunakan arketipe metode di domain-checks.md. Hormati batas modul dan bedakan latihan hitung dari pengukuran. Reject memerlukan kerusakan inti yang tak dapat dipulihkan sesuai rubrik. Jika artefak tidak terlihat, tulis “lampirkan bila tersedia atau tambahkan bila belum dibuat”. Diamnya teks tidak membuktikan kegiatan tidak dilakukan.

> Terapkan bersama cek prioritas bidang di [`domain-checks.md`](./domain-checks.md).

Standar acuan: asisten praktikum atau dosen pengampu mata kuliah sarjana yang menilai laporan praktikum, tugas analisis, atau esai. Fokus: **kebenaran perhitungan, kelengkapan komponen wajib, dan apakah kesimpulan menjawab tujuan**. Kebaruan tidak dituntut.

## Ekspektasi Minimum

Terapkan hanya komponen yang relevan dengan tugas. Ralat wajib untuk data pengukuran eksperimental atau bila diminta tugas.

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

Untuk regresi kontinu sarankan ≥5 nilai berbeda jika memungkinkan, ulangan, plot linearisasi dan regresi dengan ketidakpastian (bandul T² terhadap L dalam SI). Stopwatch manual: ukur total 10–20 siklus penuh lalu bagi jumlah siklus. Ikuti [protokol domain](domain-checks.md#fisika-eksperimental) dan batas modul termasuk satu/tiga panjang. Bila tak dapat mengulang, batasi klaim.

## Pemicu Blocker (Mayor)

Detail pelengkap yang tidak membantah klaim utama dan ruang lingkup yang sudah dinyatakan jujur hanya boleh dinilai minor atau dicatat untuk klarifikasi. Keduanya tidak boleh menjadi blocker atau alasan Major Revision. Pada rancangan eksplorasi sesuai modul, rincian rencana ketidakpastian yang masih dapat dilengkapi cukup minor. Untuk menetapkan blocker, tunjukkan masalah terpisah yang menggugurkan klaim inti atau syarat wajib.

- Kesalahan perhitungan yang mengubah hasil akhir atau galat yang dilaporkan.
- Kesimpulan tidak menjawab salah satu tujuan, atau menyimpulkan hal yang tidak diukur.
- Tidak ada analisis ketidakpastian untuk pengukuran eksperimental atau ketika diminta tugas.
- Data tanpa satuan sehingga hasil tidak dapat diverifikasi.
- Alat & prosedur tidak cukup rinci untuk pengulangan atau verifikasi inti oleh praktikan lain.
- Asumsi teori yang dilanggar oleh prosedur tetapi tidak dibahas.
- Gambar/tabel yang diperlukan untuk memverifikasi klaim atau hitungan inti tidak ada pada teks yang diserahkan. Minta lampirkan bila ada di berkas asli atau tambahkan bila belum dibuat. Salah rujuk sekunder cukup minor kosmetik bila data inti tersedia (tetap `Accept` bila hanya itu).

## Kalibrasi Vonis

Label tetap empat label standar; maknanya dibaca sebagai kesiapan dikumpulkan.

| Vonis | Syarat |
| :-- | :-- |
| `Reject` | Komponen inti yang diwajibkan hilang (tidak ada data, tidak ada perhitungan, atau tidak ada kesimpulan), atau data tidak mungkin dihasilkan oleh prosedur yang ditulis. |
| `Major Revision` | ≥1 blocker; laporan perlu dihitung ulang atau ditambah bagian sebelum dikumpulkan. |
| `Minor Revision` | Nol blocker, ada overclaim ringan atau minor substantif. Perhitungan dan kesimpulan benar; sisa masalah format, satuan minor, atau pelunakan klaim. |
| `Accept` | Nol blocker dan overclaim, sisanya kosong/kosmetik. |

## Nada

Lugas dan mendidik: jelaskan *mengapa* sesuatu salah dengan istilah yang dipahami mahasiswa tingkat awal, lalu tunjukkan langkah perbaikannya (rumus, contoh hitungan, kolom tabel). Overclaim khas laporan praktikum: "membuktikan teori", "hasil sangat akurat", "sesuai dengan teori" tanpa angka galat.

Ikuti [kontrak v1.2.1](../SKILL.md#aturan-keras) untuk bahasa ID/EN, bukti majemuk, lampiran, batas M/O/m 7/10/10, larangan menyimpulkan ketiadaan aksi dari diamnya teks, dan checklist GFM. Ambang etik fatal berlaku lintas mode.
