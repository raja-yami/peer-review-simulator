# Rubrik Mode `journal` (Default)

> Terapkan bersama cek prioritas bidang di [`domain-checks.md`](./domain-checks.md).

Standar acuan: jurnal atau konferensi terindeks bereputasi (Q1/Q2). Reviewer membaca dengan asumsi editor sedang mencari alasan untuk menolak.

## Ekspektasi Minimum

| Aspek | Yang harus ada di draf |
| :-- | :-- |
| Kontribusi | Pernyataan eksplisit apa yang baru dibanding studi terdekat, dengan pembanding yang disebut. |
| Reproduksibilitas | Sumber data, ukuran sampel per kelompok/split, prosedur, parameter, versi perangkat lunak, dan cara memperoleh kode/data (atau alasan tidak dibagikan). |
| Pembanding | Minimal satu baseline atau kontrol yang relevan dan diukur dengan protokol yang sama. |
| Statistik | Ukuran ketidakpastian (SD, CI, atau galat baku), uji yang sesuai desain, dan ukuran efek; bukan hanya nilai rata-rata atau *p*-value. |
| Keterbatasan | Bagian keterbatasan yang menyebut ancaman validitas nyata, bukan formalitas. |
| Konsistensi | Angka, jumlah sampel, dan klaim identik di Abstrak, Metode, Hasil, Kesimpulan. |
| Etika/izin | Untuk data manusia/hewan: persetujuan etik dan *informed consent*. |

## Pemicu Blocker (Mayor)

- Kebocoran data atau kontaminasi antara data latih dan uji, atau pemilihan model memakai data uji.
- Tidak ada baseline/kontrol sehingga klaim "lebih baik" atau "efektif" tidak dapat diuji.
- Selisih angka inti antarbagian (jumlah sampel, metrik utama, jumlah kelas/kelompok).
- Klaim generalisasi (populasi, wilayah, kondisi nyata) yang tidak diuji oleh desain.
- Desain tidak mampu menjawab pertanyaan penelitian (mis. klaim kausal dari data observasional potong-lintang tanpa strategi identifikasi).
- Prosedur inti tidak dapat direproduksi dari teks.
- Kontribusi tidak dibedakan dari pekerjaan terdahulu.
- Data manusia tanpa pernyataan etik.

Untuk abstrak saja, nilai apakah kontribusi, lingkup evaluasi, dan batas generalisasi diringkas secukupnya untuk mendukung klaim abstrak. Ikuti aturan bukti di [skill](../SKILL.md#aturan-keras) saat unsur penting absen di cuplikan atau memerlukan naskah lengkap.

Pada hasil yang mendukung kesimpulan dengan cakupan terbatas, perlakukan dokumentasi tambahan dan analisis sensitivitas sebagai minor kecuali bukti dalam naskah menunjukkan kesalahan yang material. Jika rancangan yang bermasalah baru berupa kemungkinan, minta klarifikasi tanpa menetapkannya sebagai fakta.

## Kalibrasi Vonis

| Vonis | Syarat |
| :-- | :-- |
| `Reject` | Klaim utama hanya bisa diselamatkan dengan data baru atau desain ulang (mis. kebocoran data yang membatalkan metrik utama, sampel tidak mampu menjawab pertanyaan), **atau** kontribusi tidak dapat dibedakan dari pekerjaan terdahulu. |
| `Major Revision` | ≥1 blocker yang dapat diperbaiki dengan analisis ulang, eksperimen tambahan berskala kecil, pembanding baru, atau penulisan ulang bagian. |
| `Minor Revision` | Nol blocker; overclaim ringan yang cukup dilunakkan dan/atau masalah minor. |
| `Accept` | Nol blocker, nol overclaim; minor hanya kosmetik. Jarang pada submisi pertama, tetapi sah jika draf memang memenuhi semua ekspektasi. |

## Nada

Datar dan teknis. Kritik menyasar teks, bukan penulis. Tidak ada kata penghibur di depan atau di belakang kritik.
