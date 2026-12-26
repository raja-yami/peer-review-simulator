## 1. Vonis Editorial
**Vonis**: Major Revision · **Mode**: journal · **Domain**: Pembelajaran mesin / peramalan lalu lintas

Penilaian terbatas pada abstrak yang diserahkan, dengan klaim keunggulan dan kesiapan penerapan global yang melampaui cakupan evaluasi yang dilaporkan. Eksperimen pada satu kota tidak cukup untuk mendukung generalisasi global, sementara pembanding, besaran peningkatan kinerja, dan letak kebaruan belum dapat diverifikasi dari abstrak. Batasi simpulan pada cakupan pengujian, sajikan hasil kuantitatif terhadap pembanding yang relevan, dan jelaskan kontribusi teknis yang membedakan model dari penelitian terdahulu.

## 2. Masalah Mayor (Blocker)

**M1. Abstrak — cakupan generalisasi**
- **Kutipan**: "Experiments on one city show it outperforms all existing methods. The model is therefore suitable for deployment in any city worldwide."
- **Masalah**: Abstrak menarik simpulan tentang kelayakan penerapan di seluruh dunia dari eksperimen yang dilaporkan hanya mencakup satu kota.
- **Mengapa Penting**: Kinerja pada satu kota tidak menetapkan kemampuan model menghadapi perbedaan jaringan jalan, pola mobilitas, dan kondisi operasional antarkota.
- **Perbaikan Konkret**: Batasi simpulan pada kota dan kondisi pengujian yang dilaporkan. Jika ingin mempertahankan klaim transferabilitas, sajikan evaluasi pada kota independen dengan protokol pemisahan data berdasarkan lokasi dan waktu, lalu sesuaikan cakupan simpulan dengan hasilnya.

**M2. Abstrak — evaluasi komparatif**
- **Kutipan**: "Experiments on one city show it outperforms all existing methods." · [Absen di Draf] — identitas metode pembanding; seharusnya di Abstrak — metode dan hasil · [Absen di Draf] — metrik evaluasi; seharusnya di Abstrak — metode dan hasil · [Absen di Draf] — hasil kuantitatif model dan pembanding; seharusnya di Abstrak — metode dan hasil · [Absen di Draf] — horizon peramalan; seharusnya di Abstrak — metode dan hasil · [Absen di Draf] — ringkasan protokol pengujian yang setara; seharusnya di Abstrak — metode dan hasil
- **Masalah**: Identitas pembanding, metrik, hasil kuantitatif, horizon peramalan, dan dasar kesetaraan protokol pengujian tidak dilaporkan dalam abstrak. Keunggulan komparatif belum dapat diverifikasi. identitas metode pembanding tidak dilaporkan dalam bagian Abstrak — metode dan hasil. metrik evaluasi tidak dilaporkan dalam bagian Abstrak — metode dan hasil. hasil kuantitatif model dan pembanding tidak dilaporkan dalam bagian Abstrak — metode dan hasil. horizon peramalan tidak dilaporkan dalam bagian Abstrak — metode dan hasil. ringkasan protokol pengujian yang setara tidak dilaporkan dalam bagian Abstrak — metode dan hasil.
- **Mengapa Penting**: Pembaca tidak dapat menilai besaran peningkatan kinerja maupun apakah perbandingan dilakukan pada tugas dan kondisi evaluasi yang sepadan.
- **Perbaikan Konkret**: Sebutkan horizon peramalan, metrik beserta satuannya bila berlaku, pembanding utama, dan nilai kinerja masing-masing pada data uji yang sama. Ringkas pemisahan data secara temporal dan konfirmasikan kesetaraan protokol melalui bagian Metode dalam naskah lengkap. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.

**M3. Abstrak — kontribusi ilmiah**
- **Kutipan**: "We propose a novel attention-based model that solves the problem of traffic forecasting." · [Absen di Draf] — mekanisme teknis yang menjadi kontribusi baru; seharusnya di Abstrak — kontribusi · [Absen di Draf] — perbedaan terhadap pendekatan terdahulu yang paling dekat; seharusnya di Abstrak — kontribusi
- **Masalah**: Abstrak menyebut penggunaan mekanisme perhatian, tetapi mekanisme teknis yang menjadi kontribusi baru dan perbedaannya dari pendekatan terdahulu tidak dilaporkan. mekanisme teknis yang menjadi kontribusi baru tidak dilaporkan dalam bagian Abstrak — kontribusi. perbedaan terhadap pendekatan terdahulu yang paling dekat tidak dilaporkan dalam bagian Abstrak — kontribusi.
- **Mengapa Penting**: Kebaruan model belum dapat diverifikasi karena pembaca tidak dapat mengidentifikasi bagian metode yang membedakannya dari penelitian sebelumnya.
- **Perbaikan Konkret**: Identifikasi pendekatan terdahulu yang paling dekat, jelaskan keterbatasan spesifiknya, lalu uraikan perubahan mekanisme yang diusulkan dan fungsi perubahan tersebut dalam peramalan lalu lintas. Hapus penanda kebaruan jika perbedaannya belum dapat didokumentasikan. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.

## 3. Tabel Overclaiming & Pernyataan Tanpa Bukti

| ID | Kutipan dari Draf | Masalah | Usulan Pelunakan / Bukti yang Dibutuhkan |
| --- | --- | --- | --- |
| O1 | "The model is therefore suitable for deployment in any city worldwide." | Klaim kesiapan penerapan di kota mana pun melampaui bukti dari satu kota. Pembaca dapat menganggap validitas lintas lokasi dan kesiapan operasional telah ditetapkan. lihat M1 | *Evaluasi model mencakup satu kota. Kelayakan penerapan di kota lain masih memerlukan validasi eksternal.* |
| O2 | "Experiments on one city show it outperforms all existing methods." | Frasa yang mencakup seluruh metode yang ada menyatakan keunggulan universal yang belum dapat diverifikasi dari hasil komparatif dalam abstrak. Klaim tersebut memperluas cakupan perbandingan melampaui metode yang dapat diidentifikasi pembaca. lihat M2 | *Pada [kota uji] dan horizon [durasi], model memperoleh [nilai metrik model] dibandingkan dengan [nilai metrik pembanding] untuk [nama metode pembanding] pada protokol pengujian yang sama.* Isi setiap placeholder berdasarkan hasil yang terdokumentasi. |
| O3 | "We propose a novel attention-based model that solves the problem of traffic forecasting." | Pernyataan bahwa model menyelesaikan masalah peramalan lalu lintas secara keseluruhan melampaui cakupan eksperimen satu kota. Predikat kebaruan juga belum memiliki dasar pembeda yang dapat diperiksa dalam abstrak. Rumusan tersebut menyamarkan batas tugas prediksi dan membuat kontribusi teknis tampak lebih luas daripada bukti yang disajikan. lihat M1 lihat M3 | *Penelitian ini mengusulkan model berbasis mekanisme perhatian untuk meramalkan [variabel lalu lintas] pada [horizon peramalan] di [kota uji]. Kontribusi teknisnya berupa [perubahan mekanisme yang terdokumentasi] dibandingkan dengan [pendekatan terdahulu].* |

## 4. Masalah Minor

Tidak ada masalah minor.

## 5. Checklist Revisi

- [ ] **M1 (O1, O3)** — Batasi simpulan pada kota dan kondisi pengujian yang dilaporkan. Jika ingin mempertahankan klaim transferabilitas, sajikan evaluasi pada kota independen dengan protokol pemisahan data berdasarkan lokasi dan waktu, lalu sesuaikan cakupan simpulan dengan hasilnya.
- [ ] **M2 (O2)** — Sebutkan horizon peramalan, metrik beserta satuannya bila berlaku, pembanding utama, dan nilai kinerja masing-masing pada data uji yang sama. Ringkas pemisahan data secara temporal dan konfirmasikan kesetaraan protokol melalui bagian Metode dalam naskah lengkap. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.
- [ ] **M3** — Identifikasi pendekatan terdahulu yang paling dekat, jelaskan keterbatasan spesifiknya, lalu uraikan perubahan mekanisme yang diusulkan dan fungsi perubahan tersebut dalam peramalan lalu lintas. Hapus penanda kebaruan jika perbedaannya belum dapat didokumentasikan. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.
