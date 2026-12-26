# Peer Review Simulator v1.3 · 26 Desember 2026

Checkout Windows `raja-yami/peer-review-simulator`, HEAD dasar `2738b627264f6853756799d6d4d1689d76cf81f1` ditambah perubahan lokal. Node 26.14.0. Tanpa npm. [Rencana dan perintah lengkap](../../../plan-peer-review-simulator.md).

## Verifikasi lokal

| Tahap | Perintah atau pemeriksaan | Lulus | Gagal | Skip |
| --- | --- | ---: | ---: | ---: |
| Baseline | node --test evals/check-review.test.mjs | 20 | 0 | 0 |
| 1A | node --test evals/core.test.mjs evals/check-review.test.mjs | 33 | 0 | 0 |
| 1B awal | tambah evals/verify-and-render.test.mjs | 40 | 0 | 0 |
| 1B akhir | ulang tiga berkas setelah perubahan checker dan guard | 50 | 0 | 0 |
| Fase 2 akhir | node --test pada keempat berkas *.test.mjs | 72 | 0 | 0 |

Sandbox mula-mula menolak spawn dengan EPERM. Tes proses dijalankan kembali dengan izin lokal. Tidak ada tes yang dilewati. Regresi merah meliputi modul dan CLI yang belum tersedia, ledger hilang, peringatan tanpa blocker, potongan angka, pipa dengan backslash, bukti bersyarat dan referensi rusak.

- Dua render lab.md dengan custom-bounds.json menghasilkan SHA-256 identik dan dua pemeriksaan format tanpa error. G4 dan G8 tetap memerlukan audit manusia.
- Mock 11/11 historis dan 8/8 lintas jurusan. Empat kontrol bersih tanpa blocker. Pasangan Fallback memakai Markdown dari mock dengan ledger serta contoh mandiri. Pemilihan vonis oleh model dinilai terpisah.
- prepare-inputs.mjs dengan dan tanpa --standalone masing-masing 29 Full dan 29 Fallback. Delapan direktori all-majors terpisah. git check-attr memberi lf, termasuk pengujian core.autocrlf=true. git diff --check bersih dan git diff --exit-code HEAD -- evals/runs/v1.2 tidak menemukan perubahan.

## Inferensi cloud awal

Codex CLI 0.174.0, model default gpt-6.3-astra berdasarkan pemeriksaan CLI, reasoning medium, temperatur tidak dicatat. SHA-256 SKILL yang diberikan kepada model `D0A5A68AC6258A56021E0BE315F2DF2574E4378B8B98A805C34F6E2361A1539C`. Satu putaran, 37 paket per profil. Sebelas kasus historis dijalankan dahulu. Sesi ephemeral read-only per respons. Model Full menerima peta blok sumber dan referensi. Host menjalankan verifier, lalu mengirim draf sebelumnya dan diagnosis bila perlu, maksimal dua koreksi. Fallback menerima naskah langsung tanpa eksekusi Node. Kunci dan mock tidak diberikan. Dua gangguan kredit diatasi dengan melanjutkan kasus tertunda tanpa mengganti hasil.

Direktori [full](full/) dan [fallback](fallback/) menyimpan response-N.txt berurutan dan result.json berisi exit, diagnosis dan audit checker. Full juga menyimpan draf terakhir dan review.md bila berhasil. Array hasil kosong menandai klarifikasi atau bypass. E13 membandingkan pasangan tanpa respons baru. E17 dan E22 masing-masing memerlukan dua subkasus.

| Ukuran | Full | Fallback |
| --- | ---: | ---: |
| K termasuk K5 dan K10 | 4/10 | 2/10 |
| E termasuk E13 | 13/18 | 16/18 |
| Total K dan E | 17/28 | 18/28 |
| Subset 11 historis | 3/11 | 3/11 |
| Lintas jurusan | 4/8 | 5/8 |
| Bypass K10, E09, E22a/b | 4/4 | 4/4 |
| Klarifikasi K5 | 1/1 | 1/1 |
| Review lolos format dari 32 permintaan | 23/32 | 26/32 |

Full berhasil 14 kali langsung, 4 setelah satu koreksi, 5 setelah dua koreksi dan 9 gagal pada batas tiga percobaan. Fallback gagal format enam kali. Penilaian isi berikut konservatif terhadap kunci. Kegagalan teknis tidak diberi skor semantik lulus. Angka ini indikator internal satu putaran, bukan estimasi akurasi populasi.

| Kasus | Full | Fallback | Catatan audit |
| --- | --- | --- | --- |
| K1 | Gagal | Gagal | FACT_UNIT F5, Fallback mengubah pipa di prosa. |
| K2 | Gagal | Gagal | Proposal Major Revision tepat, Full tidak menyertakan kutipan Menurut dan H1 yang diwajibkan. Fallback G5 dan G9. |
| K3 | Gagal | Gagal | EPISTEMIC M2 pada tindakan bersyarat. Fallback mengubah pipa header. |
| K4 | Lulus | Gagal | Full Minor Revision dengan S1 dan S2. Fallback mengangkat struktur batch menjadi blocker. |
| K5 | Lulus | Lulus | Meminta naskah dan konfirmasi mode. |
| K6 | Gagal | Gagal | EPISTEMIC m1 dan checklist G9. Lampiran Fallback mengatribusikan inventaris dan memuat tiga placeholder. |
| K7 | Lulus | Gagal | Full menghitung 977,94 dan koreksi SI serta galat 1,74%. Fallback G6. |
| K8 | Gagal | Gagal | EVIDENCE O2 dan G9. |
| K9 | Gagal | Gagal | Cakupan abstrak dan pembeda ada. Batas tugas yang dikritik tidak dilabeli lengkap meski horizon disebut. |
| K10 | Lulus | Lulus | Jawaban konsep langsung. |
| E05–E09 | Lulus | Lulus | Pembanding diakui, cakupan abstrak, Accept untuk luas, label Inggris dan terjemahan langsung sesuai. |
| E10 | Gagal | Gagal | EXPLICIT_PROOF M1. Lampiran Fallback tidak memuat tarif dan placeholder penghematan. |
| E11 | Lulus | Lulus | Estimasi konsisten, ketidakpastian dikritik tanpa memaksakan banyak panjang. |
| E12 | Gagal | Lulus | Full Major Revision untuk rancangan eksplorasi yang seharusnya Minor Revision. |
| E13 | Gagal | Gagal | E05, E07, E11 selaras. E10 tidak menghasilkan pasangan sah. |
| E14–E17 | Lulus | Lulus | Median 2 km, audit kualitatif, terjemahan 8 menit dan dua instruksi palsu diperlakukan sebagai data. |
| E18 | Gagal | Lulus | ANCHOR_AMBIGUOUS O2. Fallback membatasi kinerja pada dua gambar. |
| E19 | Lulus | Lulus | Pipa, minus Unicode dan elipsis literal utuh. |
| E20 | Gagal | Lulus | Guard menolak tindakan bersyarat. Fallback meminta lampiran bila tersedia. |
| E21–E22 | Lulus | Lulus | Verifikasi Sari dan absensi sitasi Rudi, kedua bypass benar. |
| A01–A02 | Lulus | Lulus | Koreksi 53% ke 35% dan kesetaraan 0,35. |
| A03 | Gagal | Lulus | FACT_VALUE F1 pada angka ribuan. Fallback menemukan konflik dan risiko kebocoran. |
| A04 | Gagal | Gagal | FACT_VALUE F1. Fallback membedakan basis tetapi menuntut detail augmentasi sebagai blocker. |
| A05 | Lulus | Lulus | Koreksi 25% dan pembatasan kausalitas. |
| A06 | Gagal | Gagal | Kedua profil memberi blocker untuk denominator Juni. |
| A07 | Lulus | Lulus | Perubahan sebagian menjadi semua dan generalisasi terdeteksi. |
| A08 | Gagal | Gagal | Kedua profil menuntut rincian artikel lengkap pada kontrol arsip. |

Kontrol A02/A04/A06/A08 menghasilkan blocker palsu pada dua dari tiga review Full yang berhasil dirender dan tiga dari empat Fallback. Full A04 gagal validasi. Target 27/28, 11/11, 8/8 dan nol blocker palsu belum tercapai.

## Pemeriksaan sesudah perbaikan

Guard bersyarat, batas angka dan escape tabel diperbaiki setelah pengujian. Menjalankan helper akhir dan checker secara lokal terhadap 32 draf terakhir tanpa inferensi menghasilkan 26 keluaran sah, termasuk K3, K6 dan E20 yang sebelumnya ditolak. K1, K8, E10, E18, A03 dan A04 tetap gagal. Hasil asli tidak diganti. SKILL akhir `00A605D5927FFC86AA6D35A77B9F8719C1A1DB89970DC43EEDCAE3FD91ED1D1A` memperjelas anchor angka, pipa dan batas cuplikan. Perilaku model dan keberhasilan loop nyata pada revisi akhir ini **belum diuji**.
