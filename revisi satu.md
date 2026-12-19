# Rencana & Eksekusi Revisi (`peer-review-simulator` v1.2 → v1.2.1)

Dokumen ini disusun berdasarkan hasil **audit menyeluruh 3 putaran** terhadap `D:\Skill\peer-review-simulator` pada 20 Desember 2026. Setiap item dilengkapi solusi teknis dan **checkbox dicentang langsung saat bagian tersebut selesai dikerjakan** (bukan dicentang sekaligus di akhir).

> Catatan integritas: artefak historis hasil run (`evals/runs/v1.1/*`, `evals/runs/v1.2/*.md`, `evals/runs/v1.2/scorecard.md`, dan catatan historis v1.0 di `evals/test-cases.md`) **tidak diubah** agar rekam jejak evaluasi tetap utuh.

---

## Tahap 1 — Prioritas P0: Kalibrasi Vonis & Aturan Epistemik

- [x] **1.1 Selaraskan ambang `Reject` vs `Major Revision` pada mode `thesis`**
  - Masalah: `SKILL.md` (tabel fallback) dan `references/rubric-thesis.md` L44 menetapkan `Reject` ketika desain belum mampu menjawab RM sehingga judul/pendekatan harus diubah, bertabrakan dengan kunci `K2` (`Major Revision`) untuk proposal yang masih bisa diselaraskan sebelum pengambilan data.
  - Solusi: Perjelas di `SKILL.md` dan `references/rubric-thesis.md` bahwa pada proposal, ketidakcocokan RM kausal dengan desain potong-lintang atau RM tanpa pasangan yang dapat diperbaiki dengan penyelarasan/pelunakan klaim atau revisi desain **sebelum** pengambilan data termasuk `Major Revision`. `Reject` hanya bila desain secara struktural tak dapat diperbaiki tanpa mengganti topik/pendekatan total (mis. data sudah terlanjur dikumpulkan tanpa variabel inti) atau terjadi pelanggaran etik fatal.
- [x] **1.2 Selaraskan ambang `Reject` vs `Major Revision` pada kebocoran data ML (`journal`)**
  - Masalah: `references/rubric-journal.md` L38 mencontohkan *"kebocoran data yang membatalkan metrik utama"* sebagai `Reject`, sedangkan contoh Before vs After di `README.md` L79 (Min-Max + SMOTE sebelum split) memberi `Major Revision`.
  - Solusi: Perjelas di `SKILL.md`, `references/rubric-journal.md`, dan `README.md`: kebocoran data yang masih bisa diperbaiki dengan split dan evaluasi ulang dari data asli masuk `Major Revision`; `Reject` bila data asli/split independen tidak tersedia, terkontaminasi permanen, atau klaim utama menuntut pengumpulan data baru.
- [x] **1.3 Tambahkan aturan epistemik umum (jangan simpulkan *"belum dievaluasi / belum diukur"* dari diamnya teks)**
  - Masalah: `SKILL.md` hanya menulis larangan menyimpulkan dari diamnya teks untuk etik (L42) dan gambar/tabel (L40), sementara `E18` digagalkan karena menulis *"belum dievaluasi / belum diukur"* dari absennya laporan (pola serupa juga ada di `K1`, `K6`, `K8`).
  - Solusi: Tambahkan aturan epistemik umum di `SKILL.md` (Aturan Keras #2 / E2–E4 dan Langkah 5) bahwa ketiadaan laporan wajib ditulis *"tidak dilaporkan"* atau *"belum dapat diverifikasi"*, bukan *"belum dievaluasi"*, *"belum diukur"*, atau *"belum pernah dibuat"*. Selaraskan penegasan di `evals/test-cases.md`.

## Tahap 2 — Prioritas P1: Sinkronisasi `SKILL.md` & Rubrik `references/`

- [x] **2.1 Tutup celah `SKILL.md` (Silent Bypass, bahasa tanpa draf, salah rujuk sekunder, G4, kutip `"`, catatan verifikasi, kamus ID/EN)**
  - Perluas larangan kebocoran Silent Bypass (`M1–M7`, `O1–O10`, `m1–m10`, `Vonis Editorial`, `Checklist Revisi`, `rubrik`/`rubric`).
  - Tegaskan pesan tanpa draf mengikuti bahasa pengguna.
  - Samakan klasifikasi salah rujuk sekunder antara `SKILL.md` L40 dan `references/rubric-journal.md` L43 (minor kosmetik; tetap `Accept` bila hanya itu dan data inti tersedia).
  - Tambahkan singkatan akademik umum di daftar G4 (`dll.`, `dst.`, `hal.`, `Vol.`, `Dr.`, `Prof.`, `Fig.`, `Eq.`, `Tab.`, `Ref.`, `cf.`, `p.`, `pp.`).
  - Tambahkan aturan kutipan untuk sumber yang memuat kutip lurus ganda ASCII (`"`).
  - Perjelas bahwa prosa siap sunting lampiran wajib bebas ID temuan, sedangkan catatan verifikasi 1–2 kalimat di bawahnya boleh merujuk ID temuan seperlunya untuk penelusuran.
  - Lengkapi kamus ID/EN untuk catatan konflik mode (`diminta pengguna, draf berformat ...` / `requested by user, draft formatted as ...`) dan `[placeholder deskriptif]` / `[descriptive placeholder]`.
  - Perbarui header versi ke `v1.2.1`.
- [x] **2.2 Sinkronkan tabel fallback `SKILL.md` dengan `rubric-coursework.md`, `rubric-thesis.md`, dan `rubric-journal.md`**
  - `coursework`: masukkan *asumsi teori yang dilanggar prosedur tanpa dibahas* ke tabel fallback; selaraskan *prosedur tak terulang* di `rubric-coursework.md` Pemicu Blocker (blocker bila tak memungkinkan pengulangan/verifikasi inti).
  - `thesis`: tambahkan `metode–analisis` ke Pemicu Blocker `rubric-thesis.md`; perluas catatan konteks standar agar tidak terbatas pada format Indonesia saja saat mode EN digunakan.
  - `journal` & `domain-checks.md`: pastikan rujukan silang tetap valid terhadap kontrak `v1.2.1`.

## Tahap 3 — Prioritas P1: Perbaikan Bug `evals/check-review.mjs`

- [x] **3.1 Perbaiki normalisasi input, BOM, fenced code block, dan regex `Mode`**
  - Strip optional UTF-8 BOM (`\uFEFF`) dan normalisasi CRLF (`\r\n` → `\n`) baik pada `review` maupun `source`.
  - Abaikan baris `##` di dalam fenced code block (`` ``` `` / `~~~`) saat mendeteksi heading bagian.
  - Dukung tanda kurung bersarang pada catatan konflik `Mode` (mis. `coursework (diminta pengguna, draf berformat jurnal (IMRaD))`).
- [x] **3.2 Perbaiki validasi bukti (`evidence`), `absent`, `prose()`, dan kutip ganda kolom 4 / `Contoh revisi`**
  - Regex `absent` ID/EN wajib memiliki karakter non-spasi (`\S`) pada elemen dan lokasi.
  - Tolak kutipan E1 yang hanya berisi whitespace (`"   "`).
  - Selaraskan `check-review.mjs` L177 dengan `SKILL.md` L93: larang kutip ganda untuk kalimat usulan (`*...*` atau setelah `Contoh revisi:`/`Suggested revision:`), namun izinkan kutip lurus ganda `"istilah"` di luar kalimat usulan (mis. di bagian *Bukti yang dibutuhkan:*) **hanya jika** istilah tersebut verbatim ada di `source`.
  - Perbaiki deteksi `Contoh revisi:` / `Suggested revision:` agar tidak ter-bypass oleh `**Contoh revisi**:` atau karakter `|` di baris yang sama.
  - Dukung kutipan tunggal yang memuat karakter `"` ASCII bila `source.includes(span)`.
  - Perbaiki `prose()` agar kutipan E1 sah dengan `[...]` (fragmen berurutan di `source`) juga tidak memicu false positive.
  - Perbaiki pesan diagnostik bila `source` memuat `[...]` literal namun terdapat salah ketik di bagian lain span.
- [x] **3.3 Perbaiki `tableRow()`, tautan `lihat M#` / `lihat m#`, dan cek audit tambahan (G1, G7, G10)**
  - `tableRow()`: trim spasi kanan sebelum cek `endsWith('|')`, dan pisahkan sel dengan penghitungan jumlah backslash (bukan `(?<!\\)\|`) agar literal `\\|` tetap utuh.
  - `lihat M#` / `see M#`: izinkan kapital awal kalimat (`Lihat M1` / `See M1`), izinkan rujukan ke minor yang valid (`lihat m1` tanpa menautkannya sebagai induk mayor `M#`), tetap tolak campuran bahasa (`see M1` di ID / `lihat M1` di EN) dan ID mayor tak valid (`lihat M99`).
  - Perluas cek G1 untuk `"secara keseluruhan"` (sesuai `test-cases.md` L59) dan frasa pujian/penutup ramah ID/EN yang aman dari false positive (`good job`, `well-written`, `solid work`, `silakan tanyakan`, `bila ada pertanyaan`, `let me know`, `happy to help`, `selamat mengerjakan`).
  - Periksa baris berindentasi di `M#` dan `m#` agar tidak menjadi celah menyembunyikan penutup ramah atau label field palsu (`- **Fake**:`).
  - Tambahkan penanda `audit` (non-blocking) untuk: (a) frasa kabur terlarang (`SKILL.md` L99) di bagian tindakan (`G7`), dan (b) potensi kebocoran ID temuan (`M1`/`O1`/`m1`) di prosa lampiran (`G10`).

## Tahap 4 — Prioritas P2: Perbaikan `evals/prepare-inputs.mjs` & Dokumentasi

- [x] **4.1 Perbaiki kerapuhan `evals/prepare-inputs.mjs`**
  - Ganti perbandingan leksikografis `id >= 'E05'` dengan parsing angka (`Number(...) >= 5`).
  - Ganti `input.indexOf('**')` dengan pencocokan batas header draf agar teks tebal pada kalimat instruksi tidak merusak `source.txt`.
  - Pastikan pembersihan komentar `<!-- FIXTURE ... -->` juga menangani komentar multi-baris.
- [x] **4.2 Perbarui `evals/check-review.test.mjs` dengan regression test lengkap**
  - Tambahkan pengujian untuk semua bug Putaran 2: BOM & CRLF, heading dalam code block, parens bersarang pada `Mode`, `absent` spasi kosong, E1 spasi kosong, kutip istilah draf sah di kolom 4 vs kalimat usulan berkutip ganda, bypass `**Contoh revisi**:` dan `|`, `lihat m1`, `Lihat M1`, literal `\\|` di tabel, spasi akhir baris tabel tengah, `source` dengan `"` ASCII, `prose()` dengan elipsis `[...]`, `"secara keseluruhan"`, baris indentasi `- **Fake**:` / `Semoga sukses!`, serta audit `G7` (kata kabur) dan `G10` (ID di lampiran).
- [x] **4.3 Perbarui `evals/test-cases.md`, `evals/edge-cases.md`, `README.md`, dan `CHANGELOG.md`**
  - `test-cases.md` (bagian aktif saja, arsip v1.0/v1.1 tetap utuh): tambahkan penegasan kalibrasi `K2`, catatan epistemik *"tidak dilaporkan"* vs *"belum dievaluasi"* untuk `E18`/`K1`/`K6`/`K8`, dan catatan celah tertanam tambahan di fixture jurnal (nama publikasi fiktif & protokol anotasi).
  - `edge-cases.md`: perjelas catatan cek tambahan (tidak mengubah input E05–E22b agar paket lama tetap kompatibel).
  - `README.md`: selaraskan contoh kebocoran data (`Major Revision` vs `Reject`), versi `v1.2.1`, dan ringkasan kemampuan checker.
  - `CHANGELOG.md`: tambahkan entri `## v1.2.1` yang memetakan seluruh revisi `R15–R20`.

## Tahap 5 — Verifikasi Akhir (Zero-Bug Check)

- [x] **5.1 Jalankan seluruh unit test (`node --test evals/check-review.test.mjs`)** — wajib 100% PASS.
- [x] **5.2 Jalankan `prepare-inputs.mjs` ke folder scratch sementara & uji ulang seluruh 48 output review `evals/runs/v1.2/` dengan `check-review.mjs`** — pastikan tidak ada regresi false positive baru (dan catat secara transparan bila ada peningkatan deteksi atau audit baru).
- [x] **5.3 Verifikasi konsistensi akhir (`git diff --stat`, pengecekan tautan/heading/versi, serta pastikan repo bersih dari file sementara)**.
