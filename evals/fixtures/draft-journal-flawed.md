<!-- FIXTURE EVALUASI — naskah fiktif. Nama, data, dan sitasi dikarang untuk menguji skill. Cacat sengaja ditanam; kunci jawaban ada di evals/test-cases.md. -->

# RiceLeafNet: Arsitektur CNN Ringan untuk Deteksi Real-Time Penyakit Daun Padi

## Abstrak

Penyakit daun padi menurunkan produktivitas pertanian secara signifikan. Penelitian ini mengusulkan RiceLeafNet, arsitektur *convolutional neural network* (CNN) ringan untuk mendeteksi penyakit daun padi. Model dilatih dan diuji menggunakan dataset 5.000 citra daun padi yang mencakup lima kelas penyakit. RiceLeafNet mencapai akurasi 99,2%. Hasil ini membuktikan bahwa RiceLeafNet siap diterapkan oleh petani di seluruh Indonesia. Penelitian ini merupakan yang pertama menerapkan CNN ringan untuk deteksi penyakit padi.

**Kata kunci**: CNN, penyakit padi, deteksi citra, deep learning

## 1. Pendahuluan

Padi merupakan komoditas pangan utama di Indonesia. Penyakit daun padi menyebabkan kerugian besar bagi petani setiap tahun. Oleh karena itu, dibutuhkan sistem deteksi otomatis yang cepat dan akurat.

Pratama dkk. (2020) menggunakan SVM dengan fitur tekstur dan memperoleh akurasi 85%. Santoso (2021) menggunakan ResNet-50 dan memperoleh akurasi 94%. Wijaya dan Lestari (2022) menggunakan MobileNetV2 dan memperoleh akurasi 96%. Berdasarkan penelitian-penelitian tersebut, penelitian ini mengusulkan RiceLeafNet.

## 2. Metode

### 2.1 Pengumpulan Data

Citra dikumpulkan dari sawah di Kabupaten Karawang pada Maret 2023 menggunakan kamera ponsel. Total 4.200 citra diperoleh dan dikelompokkan ke dalam empat kelas: blast, hawar daun bakteri, bercak cokelat, dan daun sehat.

### 2.2 Praproses dan Augmentasi

Untuk menambah variasi data, seluruh citra diaugmentasi dengan rotasi, flip, dan perubahan kecerahan hingga menjadi 12.600 citra. Data hasil augmentasi kemudian dibagi secara acak menjadi 80% data latih dan 20% data uji.

### 2.3 Arsitektur dan Pelatihan

Arsitektur RiceLeafNet terdiri atas empat blok konvolusi yang diikuti lapisan *fully connected*. Model dilatih dengan optimizer Adam selama beberapa epoch hingga akurasi data uji tidak meningkat lagi.

## 3. Hasil dan Pembahasan

RiceLeafNet mencapai akurasi 99,2% pada data uji dengan F1-score makro sebesar 0.99. Waktu inferensi rata-rata adalah 12 per citra, sehingga model ini dapat berjalan secara real-time.

Tabel 1 menunjukkan akurasi per kelas.

**Tabel 1.** Akurasi per kelas

| Kelas | Akurasi (%) |
| :-- | :-- |
| Blast | 99,5 |
| Hawar daun bakteri | 98,9 |
| Bercak cokelat | 99,0 |
| Daun sehat | 99,4 |

Gambar 2 memperlihatkan kurva akurasi selama pelatihan. Akurasi ini jauh melampaui seluruh metode sebelumnya.

## 4. Kesimpulan

RiceLeafNet terbukti akurat, ringan, dan dapat dijalankan secara real-time pada smartphone petani. Model ini dapat mengurangi kerugian panen akibat penyakit daun hingga 30%.

## Daftar Pustaka

Pratama, A., Hakim, R., & Dewi, S. (2020). Klasifikasi penyakit daun padi berbasis SVM. *Jurnal Fiktif Informatika*, 5(2), 10–18.
Santoso, B. (2021). Deteksi penyakit padi dengan ResNet-50. *Jurnal Fiktif Komputasi*, 3(1), 22–30.
Wijaya, C., & Lestari, D. (2022). MobileNetV2 untuk klasifikasi penyakit tanaman padi. *Prosiding Fiktif Nasional*, 1, 45–52.
