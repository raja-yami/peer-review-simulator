# Rubrik Mode `journal` (Default)

Gunakan arketipe metode di domain-checks.md. Periksa apakah analisis dapat diulang dari data asli sebelum memilih Reject. Reject memerlukan kerusakan inti yang tak dapat dipulihkan sesuai rubrik. Jika artefak tidak terlihat, tulis “lampirkan bila tersedia atau tambahkan bila belum dibuat”. Diamnya teks tidak membuktikan kegiatan tidak dilakukan.

> Terapkan bersama cek prioritas bidang di [`domain-checks.md`](./domain-checks.md).

Standar acuan: jurnal atau konferensi terindeks bereputasi (Q1/Q2). Reviewer membaca dengan asumsi editor sedang mencari alasan untuk menolak.

## Ekspektasi Minimum

| Aspek | Yang harus ada bila berlaku untuk desain |
| :-- | :-- |
| Kontribusi | Pernyataan eksplisit apa yang baru dibanding studi terdekat, dengan pembanding yang disebut. |
| Reproduksibilitas | Sumber data, ukuran sampel per kelompok/split, prosedur, parameter, versi perangkat lunak, dan cara memperoleh kode/data (atau alasan tidak dibagikan). |
| Pembanding | Bila komparatif/eksperimental, minimal satu baseline atau kontrol yang relevan dan diukur dengan protokol yang sama. |
| Statistik | Ukuran ketidakpastian (SD, CI, atau galat baku), uji yang sesuai desain, dan ukuran efek; bukan hanya nilai rata-rata atau *p*-value. |
| Keterbatasan | Bagian keterbatasan yang menyebut ancaman validitas nyata, bukan formalitas. |
| Konsistensi | Angka, jumlah sampel, dan klaim identik di Abstrak, Metode, Hasil, Kesimpulan. |
| Etika/izin | Izin etik manusia/hewan, privasi dan persetujuan partisipan atau pengecualian sesuai desain. |

## Pemicu Blocker (Mayor)

Detail pelengkap yang tidak membantah klaim utama dan ruang lingkup yang sudah dinyatakan jujur hanya boleh dinilai minor atau dicatat untuk klarifikasi. Keduanya tidak boleh menjadi blocker atau alasan Major Revision. Terapkan pada rincian batch, jumlah data asli versus hasil augmentasi khusus latih, proporsi beda bulan yang dilabeli, dan tafsir terbatas satu arsip. Untuk menetapkan blocker, tunjukkan masalah terpisah yang menggugurkan klaim inti atau syarat wajib.

- Pada ML/pemodelan prediktif, kebocoran data atau kontaminasi antara data latih dan uji, atau pemilihan model memakai data uji.
- Pada desain komparatif/eksperimental, tidak ada baseline/kontrol sehingga klaim "lebih baik" atau "efektif" tidak dapat diuji.
- Selisih angka inti antarbagian (jumlah sampel, metrik utama, jumlah kelas/kelompok).
- Klaim generalisasi (populasi, wilayah, kondisi nyata) yang tidak diuji oleh desain.
- Desain tidak mampu menjawab pertanyaan penelitian (mis. klaim kausal dari data observasional potong-lintang tanpa strategi identifikasi).
- Prosedur inti tidak dapat direproduksi dari teks.
- Kontribusi tidak dibedakan dari pekerjaan terdahulu.
- Persetujuan etik/IRB wajib tak dilaporkan → Major Revision, minta dokumentasi. Pengumpulan terbukti tanpa persetujuan wajib → Reject.

Untuk abstrak saja, nilai apakah kontribusi, lingkup evaluasi, dan batas generalisasi diringkas secukupnya untuk mendukung klaim abstrak. Ikuti aturan bukti di [skill](../SKILL.md#aturan-keras) saat unsur penting absen di cuplikan atau memerlukan naskah lengkap.

Pada hasil yang mendukung kesimpulan dengan cakupan terbatas, perlakukan dokumentasi tambahan dan analisis sensitivitas sebagai minor kecuali bukti dalam naskah menunjukkan kesalahan yang material. Jika rancangan yang bermasalah baru berupa kemungkinan, minta klarifikasi tanpa menetapkannya sebagai fakta.

## Kalibrasi Vonis

| Vonis | Syarat |
| :-- | :-- |
| `Reject` | Klaim utama hanya bisa diselamatkan dengan data baru atau desain ulang total (mis. kebocoran data ketika data asli/split independen tidak tersedia atau terkontaminasi permanen, sampel tidak mampu menjawab pertanyaan), atau terbukti tanpa kebaruan atau terjadi pelanggaran etik fatal. |
| `Major Revision` | ≥1 blocker yang dapat diperbaiki dari data yang sudah ada atau eksperimen tambahan berskala kecil (termasuk kebocoran data praproses/augmentasi bila data asli masih tersedia untuk split dan uji ulang), pembanding baru, atau penulisan ulang bagian. |
| `Minor Revision` | Tanpa blocker, tetapi ada overclaim ringan atau koreksi pelaporan yang diperlukan. Termasuk inkonsistensi notasi satuan antarbagian atau nomor rujukan gambar/tabel yang harus diverifikasi, meskipun angka utama benar. |
| `Accept` | Tanpa blocker, overclaim atau koreksi pelaporan yang diperlukan. Sisa penyuntingan hanya preferensi kosmetik. |

Baca pembatas seluruh kalimat. Bila data inti tersedia, catat rujukan gambar yang tidak cocok dan satuan yang belum seragam sebagai m terpisah. Pertahankan batas klaim penulis. Maksimal 10 O seakar setelah penggabungan. Untuk `lihat M1` / `see M1`, isi usulan dan ikat sekali ke M paling fatal dengan `- [ ] **M1 (O1)** — tindakan`.

## Nada

Datar dan teknis. Kritik menyasar teks, bukan penulis. Tidak ada kata penghibur di depan atau di belakang kritik.

Ikuti [kontrak v1.2.1](../SKILL.md#aturan-keras) untuk bahasa ID/EN, bukti majemuk, lampiran, batas M/O/m 7/10/10, larangan menyimpulkan ketiadaan aksi dari diamnya teks, dan checklist GFM. Ambang etik fatal berlaku lintas mode.
