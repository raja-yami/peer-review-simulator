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
