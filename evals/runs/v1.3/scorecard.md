# Scorecard v1.3 — 26 Desember 2026 UTC

Node v24.22.3, commit dasar 2738b627264f6853756799d6d4d1689d76cf81f1.
SHA-256 SKILL.md `8bfcb06152e0bcd387449bd8adca0c0478a0a4ded3b91b7818743b5fa8f8895d`.
Model inferensi tidak digunakan. Semua pengujian lokal memakai data sintetis dan draf buatan tangan.

## Hasil teknis lokal

| Pemeriksaan | Hasil |
|---|---|
| node --test evals/*.test.mjs | 61 lulus, 0 gagal, 0 skip |
| Regresi historis | 11/11 mock, termasuk pemeriksaan format dengan ledger Fallback |
| Lintas jurusan | 8/8 mock, 0 blocker palsu pada 4 kontrol bersih |
| Paket legacy dan hybrid | masing-masing 29 Full dan 29 Fallback |
| H1 sintetis | P002, halaman 1, 75 peserta dan efisiensi 12%, privasi, cakupan 40/45 dan 45/45 lulus |
| Bounds JSON | konversi, konteks, sumber, validasi struktur dan CLI lulus |

Tidak ada kegagalan lokal tersisa. Uji awal menemukan lokasi klaim yang belum tampil dan baris kosong saat pengemasan fixture lama. Renderer kini menampilkan lokasi untuk bukti PDF dan uji membentuk sumber sebelum menghitung offset.

## Self-Healing Loop simulasi

Enam urutan exit diuji dengan spawnSync. Satu sukses langsung (0), satu setelah koreksi pertama (1→0), satu setelah koreksi kedua (1→1→0). Tiga penghentian sesuai protokol (1→1→1, 2, 1→2). Tidak ada percobaan keempat atau keluaran palsu. Urutan ini sengaja ditentukan oleh tes.

## Evaluasi terpisah

| Pengukuran | Full | Fallback |
|---|---|---|
| Inferensi Cloud LLM, teknis, semantik dan bypass | belum diuji | belum diuji |
| Respons pertama dan sesudah koreksi oleh model | belum diuji | belum diuji |
| Kepatuhan model terhadap Self-Healing Loop | belum diuji | tidak berlaku |
| Abstain dan false positive model | belum diuji | belum diuji |

Smoke test eksternal HANDOFF_DIR **lulus 1/1** dengan handoff-H1.zip dalam pengujian terpisah (exit 0, tanpa skip). Variabel tidak diset untuk suite lokal. Simulasi menguji kontrak dan format, tanpa mengukur kemampuan model menemukan masalah. E13 tidak dihitung independen. Skor kedua profil tidak digabungkan dan tidak mengestimasi akurasi populasi.
