# Changelog

## v1.1 — 19 Desember 2026

| Revisi | Lokasi | Perubahan dan alasan | Kriteria verifikasi |
| :-- | :-- | :-- | :-- |
| R1 | `SKILL.md`, `evals/test-cases.md`, `evals/check-review.mjs` | Tetapkan area kutipan sumber untuk M/O/m, aturan elipsis, dan format usulan. Selaraskan usulan dalam contoh TSS dengan G6. | K1, K7, K9 dan E01–E03, termasuk penolakan beda satu karakter. |
| R2 | `SKILL.md`, rubrik `journal` dan `thesis`, `evals/test-cases.md` | Tambahkan E1–E4 untuk membedakan bukti langsung, absen, gabungan, dan informasi di luar cuplikan. | K9 menyatakan batas abstrak dan menandai kontribusi yang belum dijelaskan. E05–E06 menguji absensi yang benar. |
| R3 | `SKILL.md`, `references/domain-checks.md`, `references/rubric-coursework.md` | Tambahkan rancangan regresi bandul yang bersyarat, prosedur stopwatch, grafik SI, ketidakpastian dan opsi saat pengukuran ulang tidak layak. | K3/K7 memeriksa hitungan, ≥5 panjang, 10–20 ayunan lalu dibagi, serta grafik T² terhadap L. E11/E12 memeriksa batas penerapan. |
| R4 | `SKILL.md`, `evals/test-cases.md` | Audit fakta F1–F4 membedakan angka Metode dari hasil yang perlu dievaluasi ulang. Tegaskan checkbox yang berlaku untuk lampiran. | K6 mempertahankan 4.200 citra/empat kelas dengan atribusi, placeholder metrik yang invalid, dan satu lampiran. E10 menguji konflik tanpa dasar memilih. |
| R5 | `SKILL.md`, `evals/check-review.mjs` | Gunakan delapan cek pra-kirim, empat label vonis kanonis, batas temuan dan format checklist kosong. | G1–G5 dan G7–G11. E04 dan E07 mencakup ID dan bagian kosong. |
| R6 | `README.md`, `evals/prepare-inputs.mjs`, `evals/check-review.mjs`, `evals/test-cases.md`, `evals/runs/v1.1/` | Pisahkan bahan worker, audit teknis, penilaian evaluator dan skor baru. Pertahankan fixture serta scorecard historis. | 10 kasus per konfigurasi, keluaran mentah per run, dan matriks status terpisah. |
| R7 | `evals/edge-cases.md`, `evals/check-review.test.mjs` | Tambahkan kendali negatif dan skenario generalisasi tanpa mengubah 10 input utama. | E01–E13, dengan hasil unit dan status pengujian perilaku dicatat terpisah. |

Baseline v1.0 tetap 5/10 pada G6 literal. Pembacaan semantik atas hasil historis memberi 6/10. Klarifikasi v1.1 memakai bukti sumber sebagai target exact match, mempertahankan audit absensi, dan menguji format usulan secara terpisah.
