# Cek Sadar-Domain (Berlaku untuk Semua Mode)

Gabungkan baris relevan sesuai desain. Di luar daftar gunakan empat alur umum di [SKILL.md](../SKILL.md).

| Domain | Cek prioritas |
| :-- | :-- |
| Pembelajaran mesin / data | Split data asli latih/validasi/uji per grup subjek/lokasi, waktu atau stratifikasi sebelum transformasi terpelajar dan augmentasi. Fit dan augmentasi hanya pada latih, early stopping pada validasi. Latih ulang baseline pada split dan protokol sama. Cek parameter, PR-AUC/F1 makro untuk kelas timpang, jumlah run dan varians antar-seed, ukuran model, perangkat serta satuan latensi. |
| Klinis / biomedis | IRB/izin etik manusia atau hewan, consent atau pengecualian, privasi; kriteria inklusi/eksklusi; *blinding* dan randomisasi; *drop-out*; luaran primer ditetapkan sebelum analisis; pedoman pelaporan (CONSORT, STROBE, PRISMA) sesuai desain. |
| Sosial kuantitatif / survei | Teknik sampling dan kerangka sampel; validitas dan reliabilitas instrumen (mis. α Cronbach, CFA); bias respons; desain potong-lintang tidak mendukung klaim "pengaruh" kausal; uji asumsi regresi. |
| Kualitatif | Kriteria pemilihan informan; saturasi; prosedur koding; triangulasi atau *member checking*; refleksivitas dan jejak audit keputusan/kode. |
| Teknik / fisika eksperimental | Satuan SI konsisten; ketidakpastian pengukuran dan perambatannya; kalibrasi alat; jumlah pengulangan; asumsi model (linearitas, sudut kecil, kondisi batas). |
| Kimia / biologi laboratorium | Replikasi biologis vs teknis; kontrol positif/negatif; kurva kalibrasi dan LOD/LOQ; kondisi penyimpanan dan suhu. |
| Komputasi / sistem | Spesifikasi perangkat keras; beban kerja uji; *warm-up* dan pengulangan pengukuran; perbandingan dengan sistem pembanding pada konfigurasi setara. |
| Systematic review | Protokol, basis data, kueri, tanggal, seleksi ganda bila relevan, eksklusi, risiko bias, heterogenitas dan PRISMA sesuai desain. |
| Hukum / humaniora | Posisi normatif, hierarki dan versi sumber primer, yurisdiksi, batas korpus, kontraargumen dan metode interpretasi. |

## Fisika eksperimental

- Untuk regresi hubungan kontinu, sarankan ≥5 nilai variabel bebas dan ulangan per nilai bila waktu/modul memungkinkan. Plot linearisasi teoretis dalam SI, regresi, kemiringan dan ketidakpastian. Satu titik tidak menguji hubungan.
- Stopwatch manual: ukur total 10–20 siklus penuh per ulangan lalu bagi jumlah siklus. Pisahkan perkiraan waktu reaksi dari hasil ukur. Cek resolusi alat, sebaran, perambatan ketidakpastian dan galat terhadap acuan.
- Bandul: simpangan kecil, pelepasan tanpa dorongan, panjang efektif dari tumpu ke pusat massa, plot T² (s²) terhadap L (m), substitusi g dalam SI.
- Hormati batas modul (termasuk satu atau tiga panjang). Bila tak dapat mengulang, sesuaikan tujuan dan simpulan dengan data tersedia.

Ikuti [kontrak v1.2.1](../SKILL.md#aturan-keras) untuk bahasa ID/EN, bukti majemuk, lampiran, batas M/O/m 7/10/10, larangan menyimpulkan ketiadaan aksi dari diamnya teks, dan checklist GFM. Ambang etik fatal berlaku lintas mode.

## Arketipe menurut metode

Pilih berdasarkan cara pertanyaan utama dijawab. Untuk metode campuran tambahkan satu cek sekunder yang memengaruhi kesimpulan.

### stem-experimental

Telusuri besaran, kalibrasi, ketidakpastian, satuan, penyebut dan kondisi operasi. Hitung ulang dengan satu konversi eksplisit. Rasio pemulihan tinggi tanpa basis atau kondisi memerlukan klarifikasi. Jangan menetapkan batas empiris sendiri.

### computational-ml

Pisahkan subjek, sampel asli dan turunan augmentasi. Rekonsiliasi inventaris per split dan waktu transformasi. Uji kebocoran, kesetaraan baseline, prediksi individual dan perangkat pengukuran. Setelah kebocoran, minta evaluasi ulang pada data asli terpisah dan placeholder per metrik invalid.

### empirical-quantitative

Periksa populasi, waktu, definisi pembilang dan penyebut, data hilang serta pembanding. Bedakan perubahan relatif dan poin persentase. Periksa apakah desain mengidentifikasi sebab atau hanya asosiasi. Atribusikan hasil pada kelompok dan waktu yang tepat.

### qualitative-humanities

Catat konsep, asal arsip, konteks produksi, pilihan korpus dan suara yang tidak terwakili. Cocokkan kutipan dengan sumber, uji pembacaan alternatif dan batasi generalisasi. Jangan menuntut eksperimen, angka atau signifikansi statistik pada interpretasi teks.
