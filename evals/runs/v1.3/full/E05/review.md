## 1. Vonis Editorial
**Vonis**: Minor Revision · **Mode**: coursework · **Domain**: Pembelajaran mesin

Penilaian terbatas pada cuplikan Metode dan Hasil, dengan masalah utama berupa pemetaan skor F1 makro ke masing-masing model yang masih implisit. Kedua model dilatih dan diuji pada pembagian data yang sama, tetapi urutan skor hanya dapat ditafsirkan dari urutan penyebutan model. Nyatakan pasangan model dan skor secara eksplisit serta lengkapi keterangan pembagian data agar perbandingan dapat ditelusuri.

## 2. Masalah Mayor (Blocker)

Tidak ada blocker.

## 3. Tabel Overclaiming & Pernyataan Tanpa Bukti

Tidak ada klaim yang melampaui bukti.

## 4. Masalah Minor

- **m1. Hasil** — "Pada split uji yang sama, F1 makro keduanya 0,70 dan 0,50." → Kata keduanya tidak memasangkan setiap skor dengan nama model secara eksplisit. Dengan asumsi urutan skor mengikuti urutan model dalam Metode, selisih F1 makro adalah 0,70 − 0,50 = 0,20 pada skala tanpa satuan. F1-F2 = 0.20 1. Pembaca dapat tertukar saat mengatribusikan skor dan menentukan arah selisih kinerja. Konfirmasi urutan skor dari keluaran evaluasi, kemudian tuliskan pasangan model dan skor. *Pada split uji yang sama, pohon keputusan memperoleh F1 makro 0,70 dan pembanding mayoritas memperoleh F1 makro 0,50.*
- **m2. Metode** — "Pohon keputusan dan pembanding mayoritas dilatih pada split latih yang sama." · [Absen di Draf] — jumlah sampel pada masing-masing split latih dan uji; seharusnya di Metode · [Absen di Draf] — cara pembentukan split latih dan uji; seharusnya di Metode · [Absen di Draf] — distribusi kelas pada masing-masing split; seharusnya di Metode → Ukuran split, cara pembagian data, dan distribusi kelas tidak dilaporkan dalam cuplikan sehingga komposisi data evaluasi belum dapat diverifikasi. jumlah sampel pada masing-masing split latih dan uji tidak dilaporkan dalam bagian Metode. cara pembentukan split latih dan uji tidak dilaporkan dalam bagian Metode. distribusi kelas pada masing-masing split tidak dilaporkan dalam bagian Metode. Komposisi kelas memengaruhi interpretasi F1 makro pembanding mayoritas dan kemampuan pembaca untuk mengulang perbandingan. Cantumkan atau rujuk tabel jumlah sampel per kelas pada data latih dan uji serta uraikan cara pembagiannya, termasuk stratifikasi dan seed bila digunakan. Jika rincian tersebut sudah tersedia di bagian lain laporan, sertakan rujukan silang. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.

## 5. Checklist Revisi

- [ ] **m1** — Konfirmasi urutan skor dari keluaran evaluasi, kemudian tuliskan pasangan model dan skor. *Pada split uji yang sama, pohon keputusan memperoleh F1 makro 0,70 dan pembanding mayoritas memperoleh F1 makro 0,50.*
- [ ] **m2** — Cantumkan atau rujuk tabel jumlah sampel per kelas pada data latih dan uji serta uraikan cara pembagiannya, termasuk stratifikasi dan seed bila digunakan. Jika rincian tersebut sudah tersedia di bagian lain laporan, sertakan rujukan silang. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.
