# Cek Sadar-Domain (Berlaku untuk Semua Mode)

Pilih baris yang sesuai domain draf. Jika domain campuran, gabungkan.

| Domain | Cek prioritas |
| :-- | :-- |
| Pembelajaran mesin / data | Pemisahan train/val/test sebelum augmentasi atau normalisasi; split per subjek/lokasi/waktu jika data berkelompok; baseline sederhana dan *state-of-the-art*; *seed*, jumlah run, varians antar-run; metrik yang sesuai ketidakseimbangan kelas; klaim "real-time"/"ringan" harus disertai perangkat, satuan waktu, dan ukuran model. |
| Klinis / kesehatan | Persetujuan etik; kriteria inklusi/eksklusi; *blinding* dan randomisasi; *drop-out*; luaran primer ditetapkan sebelum analisis; pedoman pelaporan (CONSORT, STROBE, PRISMA) sesuai desain. |
| Sosial kuantitatif / survei | Teknik sampling dan kerangka sampel; validitas dan reliabilitas instrumen (mis. Cronbach's α, CFA); bias respons; desain potong-lintang tidak mendukung klaim "pengaruh" kausal; uji asumsi regresi. |
| Kualitatif | Kriteria pemilihan informan; saturasi; prosedur koding; triangulasi atau *member checking*; posisi peneliti. |
| Teknik / fisika eksperimental | Satuan SI konsisten; ketidakpastian pengukuran dan perambatannya; kalibrasi alat; jumlah pengulangan; asumsi model (linearitas, sudut kecil, kondisi batas). |
| Kimia / biologi laboratorium | Replikasi biologis vs teknis; kontrol positif/negatif; kurva kalibrasi dan LOD/LOQ; kondisi penyimpanan dan suhu. |
| Komputasi / sistem | Spesifikasi perangkat keras; beban kerja uji; *warm-up* dan pengulangan pengukuran; perbandingan dengan sistem pembanding pada konfigurasi setara. |

## Bandul sederhana pada eksperimen relasi panjang–periode

- Bila tujuan menilai relasi T–L dengan regresi, rekomendasikan sedikitnya lima panjang efektif berbeda jika rancangan dan modul memungkinkan. Ulangi pengukuran pada setiap panjang (mis. tiga ulangan jika layak). Satu nilai panjang hanya mendukung analisis pada kondisi tersebut.
- Untuk stopwatch, catat waktu total 10–20 ayunan penuh pada tiap ulangan lalu bagi waktu total dengan jumlah ayunan. Ini mengurangi pengaruh waktu reaksi terhadap estimasi per periode. Pisahkan perkiraan pengaruh waktu reaksi dari ketidakpastian yang dihitung atau diukur.
- Gunakan simpangan kecil, ukur panjang efektif dari titik tumpu ke pusat massa, dan catat cara pelepasan, satuan SI, serta resolusi alat. Laporkan data ulangan dan perambatan ketidakpastian. Plot T² (s²) terhadap L (m), laporkan kemiringan regresi dan ketidakpastiannya, lalu interpretasikan hasil menurut asumsi model. Bila menghitung g, tampilkan substitusi dalam SI dan bedakan ketidakpastian dari galat relatif terhadap acuan.
- Jika modul menetapkan protokol lain atau pengukuran ulang tidak memungkinkan, jelaskan keterbatasan dan revisi cakupan tujuan serta kesimpulan. Untuk eksperimen dengan tujuan lain, nilai rancangan berdasarkan tujuan yang benar-benar diuji.
