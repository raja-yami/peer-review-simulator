## 1. Vonis Editorial
**Vonis**: Major Revision · **Mode**: journal · **Domain**: Pembelajaran mesin

Penilaian terbatas pada abstrak yang diserahkan, dengan masalah utama berupa generalisasi kinerja model dari satu halte ke semua kota. Metrik kinerja, cakupan evaluasi lintas kota dan kontribusi model dibandingkan penelitian terdahulu tidak dilaporkan dalam abstrak. Batasi simpulan pada cakupan evaluasi yang dapat diverifikasi, laporkan hasil kuantitatif dan nyatakan kontribusi model secara spesifik.

## 2. Masalah Mayor (Blocker)

**M1. Abstrak**
- **Kutipan**: "Pada data dari satu halte, model kami sempurna untuk semua kota." · [Absen di Draf] — metrik dan nilai kinerja model; seharusnya di Abstrak · [Absen di Draf] — protokol evaluasi pada data uji independen; seharusnya di Abstrak · [Absen di Draf] — bukti evaluasi lintas kota; seharusnya di Abstrak
- **Masalah**: Cakupan data yang dinyatakan hanya satu halte, sedangkan simpulan mencakup semua kota. Kinerja sempurna juga belum dapat diverifikasi karena metrik, nilai kinerja dan protokol evaluasi independen tidak dilaporkan dalam abstrak. metrik dan nilai kinerja model tidak dilaporkan dalam bagian Abstrak. protokol evaluasi pada data uji independen tidak dilaporkan dalam bagian Abstrak. bukti evaluasi lintas kota tidak dilaporkan dalam bagian Abstrak.
- **Mengapa Penting**: Pembaca tidak dapat menilai ketepatan model pada lokasi asal maupun kemampuan generalisasinya ke lokasi lain.
- **Perbaikan Konkret**: Sebutkan tugas prediksi, cakupan data uji, cara pemisahan data dan nilai metrik yang relevan. Batasi simpulan pada lokasi yang benar-benar diuji. Jika mempertahankan klaim lintas kota, ringkas hasil pengujian pada kota independen yang tidak digunakan dalam pelatihan atau pemilihan model dan nyatakan batas generalisasinya. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.

**M2. Abstrak**
- **Kutipan**: [Absen di Draf] — masalah prediksi yang ditangani; seharusnya di Abstrak · [Absen di Draf] — kontribusi spesifik model dibandingkan pendekatan terdahulu; seharusnya di Abstrak
- **Masalah**: Abstrak tidak melaporkan apa yang diprediksi model atau apa yang membedakan pendekatan ini dari pekerjaan terdahulu. masalah prediksi yang ditangani tidak dilaporkan dalam bagian Abstrak. kontribusi spesifik model dibandingkan pendekatan terdahulu tidak dilaporkan dalam bagian Abstrak.
- **Mengapa Penting**: Pembaca tidak dapat mengidentifikasi pertanyaan penelitian maupun menilai kontribusi ilmiah yang diklaim.
- **Perbaikan Konkret**: Tambahkan kalimat yang menyebutkan target prediksi, pendekatan pembanding yang relevan dan perbedaan metode yang menjadi kontribusi penelitian. Jika kontribusinya berupa peningkatan kinerja, sertakan hasil pembanding dengan protokol evaluasi yang sama. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.

## 3. Tabel Overclaiming & Pernyataan Tanpa Bukti

| ID | Kutipan dari Draf | Masalah | Usulan Pelunakan / Bukti yang Dibutuhkan |
| --- | --- | --- | --- |
| O1 | "Pada data dari satu halte, model kami sempurna untuk semua kota." | Kata sempurna menyatakan kinerja absolut, sedangkan frasa semua kota memperluas simpulan melampaui cakupan data yang dilaporkan. Pembaca dapat keliru menganggap model telah menunjukkan kinerja tanpa kesalahan di seluruh kota. lihat M1 | *Pada data dari satu halte, model memperoleh [nilai metrik pada data uji] untuk [tugas prediksi]. Generalisasi ke kota lain belum dapat dipastikan berdasarkan hasil yang dilaporkan.* |

## 4. Masalah Minor

Tidak ada masalah minor.

## 5. Checklist Revisi

- [ ] **M1 (O1)** — Sebutkan tugas prediksi, cakupan data uji, cara pemisahan data dan nilai metrik yang relevan. Batasi simpulan pada lokasi yang benar-benar diuji. Jika mempertahankan klaim lintas kota, ringkas hasil pengujian pada kota independen yang tidak digunakan dalam pelatihan atau pemilihan model dan nyatakan batas generalisasinya. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.
- [ ] **M2** — Tambahkan kalimat yang menyebutkan target prediksi, pendekatan pembanding yang relevan dan perbedaan metode yang menjadi kontribusi penelitian. Jika kontribusinya berupa peningkatan kinerja, sertakan hasil pembanding dengan protokol evaluasi yang sama. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.
