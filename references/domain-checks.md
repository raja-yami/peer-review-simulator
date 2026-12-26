# Cek Sadar-Domain (Berlaku untuk Semua Mode)

Bandingkan hanya populasi, waktu, tahap pemrosesan dan basis yang sepadan. Rincian pelengkap serta batas interpretasi yang sudah dinyatakan secara jujur cukup dicatat sebagai klarifikasi atau minor jika klaim utama tetap didukung.

Pilih metode primer dan satu pemeriksaan tambahan untuk metode campuran. Mode menentukan ambang akademik. Gunakan batas empiris hanya jika sumber, konteks, basis dan unit cocok. Minta verifikasi untuk nilai di luar rentang.

| Arketipe | Pemeriksaan |
| --- | --- |
| stem-experimental | Rekonstruksi pengukuran, kalibrasi, konversi satuan, replikasi dan ketidakpastian. Bedakan pembulatan dari konflik. |
| computational-ml | Telusuri populasi asli, pembagian latih/validasi/uji dan kebocoran akibat augmentasi atau pemilihan model. |
| empirical-quantitative | Uji sampling, denominator, waktu pengukuran dan perancu sebelum menafsirkan asosiasi sebagai kausalitas. |
| qualitative-humanities | Lakukan kritik sumber, cek transkripsi dan konteks arsip, refleksivitas, kasus penyangkal dan batas interpretasi tanpa mewajibkan statistik. |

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
