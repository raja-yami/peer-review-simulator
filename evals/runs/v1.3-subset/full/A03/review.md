## 1. Vonis Editorial
**Vonis**: Major Revision · **Mode**: journal · **Domain**: Pembelajaran mesin

Pada cuplikan Abstrak dan Metode, pembagian data setelah augmentasi seluruh citra mengancam independensi evaluasi. Jumlah populasi asli juga bertentangan antara Abstrak dan Metode. Rekonsiliasi inventaris citra asli, pembagian ulang sebelum augmentasi, dan evaluasi ulang pada data uji independen diperlukan untuk mengatasi kedua blocker.

## 2. Masalah Mayor (Blocker)

**M1. Metode**
- **Kutipan**: "Split setelah augmentasi seluruh citra."
- **Masalah**: Augmentasi dilakukan pada seluruh citra sebelum pembagian data. Urutan ini memungkinkan turunan dari citra asli yang sama masuk ke kelompok latih dan uji. Tumpang tindih aktual belum dapat diverifikasi dari cuplikan.
- **Mengapa Penting**: Jika turunan citra yang sama muncul di kedua kelompok, model dapat mengenali karakteristik citra latih saat diuji sehingga estimasi kinerja pada citra baru menjadi terlalu optimistis.
- **Perbaikan Konkret**: Gunakan kembali citra asli dan buat manifes pembagian latih, validasi, dan uji berdasarkan ID citra sumber serta kelompok subjek bila relevan. Periksa bahwa setiap kelompok sumber hanya muncul dalam satu bagian. Terapkan augmentasi hanya pada data latih, latih ulang model, lakukan pemilihan model pada data validasi, lalu laporkan hasil evaluasi ulang pada data uji independen.

**M2. Abstrak dan Metode**
- **Kutipan**: "Populasi asli 5.000 citra."
- **Masalah**: Abstrak menyatakan populasi asli sebanyak 5.000 citra, sedangkan Metode menyatakan 4.200 citra pada basis yang sama. Selisih absolutnya adalah |5.000 − 4.200| = 800 citra. Jumlah yang benar belum dapat ditentukan dari cuplikan. abs(F1-F2) = 800 citra.
- **Mengapa Penting**: Konflik jumlah citra asli membuat ukuran populasi yang menjadi dasar pembagian data dan reproduksi eksperimen tidak dapat dipastikan.
- **Perbaikan Konkret**: Cocokkan kedua angka dengan inventaris ID citra asli yang unik. Laporkan jumlah awal, jumlah eksklusi beserta alasannya bila ada, dan jumlah akhir sebelum augmentasi. Selaraskan Abstrak dan Metode berdasarkan inventaris tersebut serta beri label berbeda jika kedua angka mewakili tahap seleksi yang berbeda.

## 3. Tabel Overclaiming & Pernyataan Tanpa Bukti

Tidak ada klaim yang melampaui bukti.

## 4. Masalah Minor

Tidak ada masalah minor.

## 5. Checklist Revisi

- [ ] **M1** — Gunakan kembali citra asli dan buat manifes pembagian latih, validasi, dan uji berdasarkan ID citra sumber serta kelompok subjek bila relevan. Periksa bahwa setiap kelompok sumber hanya muncul dalam satu bagian. Terapkan augmentasi hanya pada data latih, latih ulang model, lakukan pemilihan model pada data validasi, lalu laporkan hasil evaluasi ulang pada data uji independen.
- [ ] **M2** — Cocokkan kedua angka dengan inventaris ID citra asli yang unik. Laporkan jumlah awal, jumlah eksklusi beserta alasannya bila ada, dan jumlah akhir sebelum augmentasi. Selaraskan Abstrak dan Metode berdasarkan inventaris tersebut serta beri label berbeda jika kedua angka mewakili tahap seleksi yang berbeda.
