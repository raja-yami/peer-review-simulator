# Changelog

## v1.3 — 26 Desember 2026

- Full dua pass dengan Handoff v1, kutipan byte asli dan verifier Node 24. Rumus mendukung sqrt, abs, ln, log10, exp dan round. Aturan opsional memakai `--bounds custom-bounds.json`.
- Agent mengoreksi hanya draf pada exit 1, maksimal dua retry. Fallback mencatat Variable Ledger tanpa menyatakan verifikasi Node.
- Empat arketipe metode, paket evaluasi `--hybrid` dan regresi sintetis. [Scorecard](evals/runs/v1.3/scorecard.md) memisahkan hasil lokal dari inferensi dan ekspor nyata.

## v1.2.1 — 20 Desember 2026

Perbaikan pasca-audit 3 putaran (tercatat di [`revisi satu.md`](revisi%20satu.md)). Artefak historis `evals/runs/v1.1/` dan `evals/runs/v1.2/` dipertahankan tanpa diubah.

| Revisi | Lokasi | Perubahan dan alasan | Kriteria verifikasi |
| :-- | :-- | :-- | :-- |
| R15 | `SKILL.md`, `references/rubric-{thesis,journal}.md`, `README.md` | Perjelas batas `Reject` vs `Major Revision` pada proposal `thesis` (`K2`) dan kebocoran data ML (`journal`). | K2, README Before/After |
| R16 | `SKILL.md`, `references/*.md`, `evals/test-cases.md`, `evals/edge-cases.md` | Tambahkan aturan epistemik umum (*tidak dilaporkan* / *belum dapat diverifikasi*, bukan *belum dievaluasi* / *belum diukur* dari diamnya teks) dan catatan celah tertanam tambahan fixture jurnal. | K1, K6, K8, E18 |
| R17 | `SKILL.md`, `references/rubric-{coursework,thesis}.md` | Sinkronkan tabel fallback dengan rubrik (`coursework` asumsi teori & prosedur, `thesis` metode–analisis & konteks internasional, salah rujuk sekunder kosmetik), perluas Silent Bypass, bahasa tanpa draf, singkatan G4, aturan kutip ASCII `"`, catatan verifikasi lampiran, dan kamus ID/EN. | Audit lintas file |
| R18 | `evals/check-review.mjs` | Perbaiki normalisasi BOM/CRLF, fenced code block pada deteksi heading, parens bersarang pada `Mode`, regex `absent`/E1 spasi kosong, keselarasan kutip istilah draf di kolom 4, bypass `**Contoh revisi**:`/`|`, `prose()` elipsis, `tableRow()` untuk `\\|` dan spasi akhir, `Lihat M#`/`lihat m#`, G1 `secara keseluruhan` & baris indentasi, serta hook `audit` `G7`/`G10`. | Regression test Node + re-run 48 review v1.2 |
| R19 | `evals/prepare-inputs.mjs` | Ganti `id >= 'E05'` dengan parsing numerik, perketat batas header draf `indexOf('**')`, dan dukung komentar `<!-- FIXTURE ... -->` multi-baris. | Ekstraksi 29 paket/profil |
| R20 | `evals/check-review.test.mjs`, `revisi satu.md` | Tambahkan regression test untuk seluruh bug hasil audit dan dokumentasikan eksekusi rencana ber-checkbox. | `node --test evals/check-review.test.mjs` |

## v1.2 - 20 Desember 2026

Audit dan putaran pertama dimulai 19 Desember 2026. Verifikasi akhir menggunakan tanggal lokal 20 Desember.

| Revisi | Lokasi | Perubahan dan alasan | Kriteria verifikasi |
| :-- | :-- | :-- | :-- |
| R8 | `SKILL.md`, `README.md` | Perjelas pemicu ID/EN, bypass, draf tak terbaca, instruksi dalam draf dan pemetaan dokumen perbatasan agar tiga mode tetap terpisah. | K5, K8–K10, E09, E16–E17, E22 |
| R9 | `SKILL.md`, `references/rubric-{coursework,thesis,journal}.md` | Selaraskan ambang, tahap tesis, kewajiban sesuai desain, etik, gambar inti dan sekunder. Pisahkan klaim berlebihan dari klarifikasi minor. | K2–K4, E07, E14–E15, E20 |
| R10 | `SKILL.md`, `references/domain-checks.md` | Generalisasi regresi dan pengukuran siklik, split ML, audit sitasi dan metode lintas bidang. Pisahkan asumsi, pembulatan dan acuan galat. | K1, K3, K7, E11–E12, E15, E21 |
| R11 | `SKILL.md`, `evals/check-review.mjs` | Satu kamus per output, pemisahan di luar kutipan, beda kode Unicode, E1–E4 dan lampiran F1–F4. G8 perlu evaluator. | G1–G8, G10, E01–E03, E08, E10, E19 |
| R12 | `SKILL.md`, `evals/check-review{,.test}.mjs` | Batasi M/O/m pada 7/10/10, satu induk paling fatal dan checklist GFM tunggal. Uji ID ganda, lampiran, contoh dan rumus bertingkat. | G9, G11, E04, E18, tes Node |
| R13 | `evals/test-cases.md`, `evals/edge-cases.md`, `evals/prepare-inputs.mjs` | Tambahkan protokol aktif sebelum arsip, pisahkan sumber evaluator dari worker, perluas skenario sampai E22. | 29 paket per profil, E13 dari empat pasangan, arsip utuh |
| R14 | `README.md`, `evals/runs/v1.2/` | Bedakan target desain dan hasil terukur. Simpan respons dan [matriks](evals/runs/v1.2/scorecard.md) terpisah dari v1.1. | Cek ulang keluaran lama, audit semantik dan teknis per profil |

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
