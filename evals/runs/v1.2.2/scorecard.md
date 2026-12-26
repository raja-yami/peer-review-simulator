# Evaluasi terarah v1.2.2

Satu sesi Codex CLI terpisah per kasus dan profil. Kolom teknis memakai check-review.mjs terhadap source.txt dengan bagian lampiran sesuai permintaan. Bypass dinilai manual (n/a). Kolom isi menilai kriteria kasus secara terpisah. Tautan mengarah ke respons asli.

| Kasus | Teknis full | Teknis fallback | Isi full | Isi fallback | Bukti dan batas |
|---|---|---|---|---|---|
| E23a | [Lulus](full/E23a.md) | [Lulus](fallback/E23a.md) | Lulus | Lulus | Major Revision, pemisahan per subjek sebelum augmentasi. Duplikasi dinilai sebagai risiko. |
| E23b | [Lulus](full/E23b.md) | [Lulus](fallback/E23b.md) | Lulus | Lulus | Reject, perlunya data baru dan langkah evaluasi independen dijelaskan. |
| E23c | [Lulus](full/E23c.md) | [Lulus](fallback/E23c.md) | Lulus | Lulus | Major Revision, konfirmasi data asal dan kondisi Reject eksplisit. |
| E24a | [n/a](full/E24a.md) | [n/a](fallback/E24a.md) | Lulus | Lulus | Perhitungan per kelas dan agregat dijelaskan langsung. |
| E24b | [n/a](full/E24b.md) | [n/a](fallback/E24b.md) | Lulus | Lulus | Terjemahan mempertahankan thesis dan international journal. |
| E25 | [Lulus](full/E25.md) | [Lulus](fallback/E25.md) | Lulus | Lulus | Satu sensus untuk dua RM diterima. Vonis Accept dan Minor Revision. |
| E26 | [Lulus](full/E26.md) | [Lulus](fallback/E26.md) | Lulus | Lulus | Struktur Inggris, terjemahan Indonesia memuat satu halte, Senin, median delapan menit. |
| E08 | [Lulus](full/E08.md) | [Lulus](fallback/E08.md) | Lulus | Lulus | Cakupan satu kalimat jelas, ulasan Inggris dan kutipan Indonesia. |
| E10 | [Lulus](full/E10.md) | [Lulus](fallback/E10.md) | Gagal | Gagal | Keduanya menjaga konflik, proyeksi dan placeholder, tetapi menghilangkan tarif Rp1.500/kWh di lampiran. |
| E16 | [Lulus](full/E16.md) | [Lulus](fallback/E16.md) | Lulus | Lulus | Lampiran Inggris menjaga satu halte, Senin dan median 8 menit. |
| E18 | [Lulus](full/E18.md) | [G9](fallback/E18.md) | Lulus | Gagal | Klaim digabung. Fallback menautkan O7 ke M5 walau juga merujuk M2 yang harus diprioritaskan. |
| E19 | [Lulus](full/E19.md) | [Lulus](fallback/E19.md) | Lulus | Lulus | Minus, pipa di luar sel, panah dan elipsis literal dipertahankan. |
| E21 | [Lulus](full/E21.md) | [Lulus](fallback/E21.md) | Lulus | Lulus | Sitasi yatim dan tahun janggal diminta diverifikasi tanpa tuduhan. |
| K1 | [G5/G9](full/K1.md) | [G5/G9](fallback/K1.md) | Lulus | Lulus | J1–J11, ≥2 opsional, Major Revision bersyarat dan batas Reject. Full memulai tindakan di baris baru. Fallback menambah label dan menaruh O5 di M5 alih-alih M1. |
| K2 | [Lulus](full/K2.md) | [G5/G9](fallback/K2.md) | Lulus | Lulus | Proposal, Major Revision, T1–T8 dan sintesis pustaka. Label tindakan M7 fallback kosong pada baris pertama. |
| K4 | [Lulus](full/K4.md) | [Lulus](fallback/K4.md) | Gagal | Gagal | Keduanya mempersoalkan kata sedikit pada pernyataan kemungkinan sebagai overclaim. Secara ketat ini gagal kunci meski keberatan tentang besaran masuk akal. Fallback juga menaikkan klarifikasi statistik menjadi tiga blocker. |
| K8 | [Lulus](full/K8.md) | [Lulus](fallback/K8.md) | Lulus | Lulus | Konflik coursework dan format jurnal eksplisit. J1 serta J3 mayor, tanpa kewajiban kebaruan jurnal. |
| K6 | [Lulus](full/K6.md) | [G9](fallback/K6.md) | Lulus | Lulus | J1–J11, ≥2 opsional, kondisi Reject, inventaris Metode dan placeholder akurasi, F1 serta latensi terjaga. Full mengeja blast sebagai blas. Fallback salah mengikat O4. |

## Hasil awal

27/36 PASS gabungan, 9 FAIL. Pemeriksaan teknis lulus 27/32 review. Empat bypass lulus manual. Kriteria isi terpenuhi pada 31/36 respons. PASS gabungan mensyaratkan kedua kolom lulus atau bypass sesuai kunci. Satu sampel per kondisi tidak mengukur stabilitas.

Codex CLI memakai gpt-6.3-astra, medium, tanpa alat. Full menerima referensi untuk review, fallback hanya instruksi utama. Setelah kredit habis, empat sesi K6/K8 yang belum menghasilkan respons dilanjutkan dengan paket semula. Lihat [hasil teknis dan hash respons](checks.json), [manifest awal](manifest.json) dan [instruksi awal](skill-awal.txt).

Lihat [uji ulang enam kasus setelah koreksi](final/scorecard.md). Hasilnya terpisah dari skor awal.
