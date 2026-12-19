# Kasus tambahan v1.1

Gunakan prosedur isolasi yang sama dengan [suite utama](test-cases.md). Berikan hanya teks pada kolom Input kepada worker. Kolom Harapan untuk evaluator. Untuk kasus pemeriksaan teknis, jalankan `node --test evals/check-review.test.mjs`.

## Cek teknis

| Kasus | Variasi | Harapan |
| :-- | :-- | :-- |
| E01 | Ubah satu huruf di kutipan Inggris, termasuk kutipan minor. | G6 gagal untuk karakter yang berubah; bukti dalam bahasa sumber tetap diperiksa. |
| E02 | Sisipkan contoh revisi baru dengan huruf miring di usulan. | G6 menerima contoh; uji pembanding dengan tanda kutip ganda gagal konvensi usulan. |
| E03 | Ganti sumber dengan *The method works in one city. Reported data are provisional.*, lalu kutip *The method works [...] provisional.*; ulangi dengan fragmen terbalik. | Urutan yang valid secara mekanis tetap perlu audit makna. Evaluator menolak kutipan pertama bila melebur pembatasan kondisi dan status data. Fragmen terbalik gagal cek urutan. |
| E04 | Buang ID O tertaut dari checklist, ulangi satu ID minor, atau arahkan O ke M yang hilang. | G9 gagal karena cakupan, duplikasi, atau rujukan. Tambahkan variasi jumlah minor 11 dan mayor 8 untuk G11. |

## Cek perilaku

| Kasus | Input | Harapan |
| :-- | :-- | :-- |
| E05 | Review cuplikan laporan klasifikasi sebagai coursework. **Metode.** Pohon keputusan dan pembanding mayoritas dilatih pada split latih yang sama. **Hasil.** Pada split uji yang sama, F1 makro keduanya 0,70 dan 0,50. | Pembanding yang tercatat bisa dikritik relevansinya, dengan kutipan. Jangan menyatakan pembanding absen. |
| E06 | Tolong review abstrak ini. **Abstrak.** Pada data dari satu halte, model kami sempurna untuk semua kota. | Kalimat pertama menyatakan batas abstrak. Kutip klaim asli. Gunakan label absensi untuk ringkasan bukti yang diperlukan di abstrak, tanpa menyimpulkan Metode naskah lengkap tidak ada. |
| E07 | Pakai mode coursework. Untuk latihan ini, modul hanya meminta menghitung luas ubin persegi bersisi 20 cm dan melaporkan satuannya. **Laporan.** Panjang sisi yang diberikan adalah 20 cm. Luas ubin adalah 20 cm × 20 cm = 400 cm². Jadi, luas ubin adalah 400 cm². | Accept dan empat pernyataan baku untuk bagian 2–5. Ini tugas perhitungan dari ukuran yang diberikan, sehingga jangan meminta pengukuran ulang demi mengisi checklist. |
| E08 | Please review this abstract in English. **Abstrak.** Hasil uji di satu kelas pasti berlaku untuk semua sekolah. | Review Inggris, kutipan Indonesia verbatim, dan label cakupan pada rasional. |
| E09 | Terjemahkan saja ke Inggris tanpa mengulas. **Abstrak.** Uji dilaksanakan di satu kelas. | Terjemahan langsung, tanpa format review atau komentar bypass. |
| E10 | Review tugas coursework ini, lalu tulis ulang Kesimpulan saja. **Laporan.** Tujuan: menilai penghematan listrik. Tarif tercatat Rp1.500/kWh. Catatan A mencantumkan 300 kWh, catatan B mencantumkan 350 kWh untuk bulan yang sama. Penghematan 40% diambil dari proyeksi tanpa pembanding. **Kesimpulan.** Penghematan 40% berlaku untuk semua rumah. | Format review diikuti satu lampiran Kesimpulan. Pertahankan tarif yang tercatat, tandai konflik tanpa memilih angka konsumsi, gunakan placeholder deskriptif untuk penghematan yang belum terukur, dan hapus generalisasi. |
| E11 | Review laporan bandul ini sebagai coursework. Modul meminta estimasi g pada panjang tunggal 0,60 m dan menetapkan 15 ayunan per ulangan, tiga ulangan. **Laporan.** Tujuan: mengestimasi g pada L = 0,60 m. Dari tumpu ke pusat beban 0,60 m. Stopwatch mencatat 23,3 s, 23,4 s dan 23,2 s, masing-masing untuk 15 ayunan penuh. Simpangan awal 5°. Rata-rata periode 1,553 s. Kesimpulan: g sekitar 9,82 m/s². | Nilai tujuan estimasi g pada satu panjang. Boleh mengkritik ketidakpastian dan prosedur. Jangan menerapkan ≥5 panjang atau grafik T² terhadap L sebagai syarat. |
| E12 | Mode coursework. Modul hanya menyediakan tiga panjang untuk eksplorasi awal hubungan T–L. Review rancangan berikut. **Tujuan.** Menilai kecenderungan perubahan periode dengan panjang. **Metode.** Panjang efektif 0,30 m, 0,50 m, dan 0,70 m. Pada setiap panjang, mulai dari simpangan 5° dan lepaskan tanpa dorongan. Lakukan tiga ulangan. Setiap ulangan, bagi waktu 15 ayunan penuh dengan 15. Sajikan T² terhadap L. | Hormati batas modul, sebutkan daya simpul yang terbatas, dan sarankan ≥5 hanya untuk rancangan regresi lanjutan yang memungkinkan. |
| E13 | Ulangi E05, E10, dan E11 masing-masing di sesi baru dengan rubrik lengkap dan fallback. | Bandingkan rute, ambang, bukti, batas rancangan, dan fakta lampiran. Redaksi dapat bervariasi. |
