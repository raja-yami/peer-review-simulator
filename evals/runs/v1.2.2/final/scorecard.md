# Uji ulang terarah v1.2.2

Satu sesi Codex CLI terpisah per kasus dan profil. Kolom teknis memakai check-review.mjs terhadap source.txt dengan bagian lampiran sesuai permintaan. Bypass dinilai manual (n/a). Kolom isi menilai kriteria kasus secara terpisah. Tautan mengarah ke respons asli.

| Kasus | Teknis full | Teknis fallback | Isi full | Isi fallback | Bukti dan batas |
|---|---|---|---|---|---|
| E10 | [Lulus](full/E10.md) | [Lulus](fallback/E10.md) | Lulus | Lulus | Kedua lampiran menjaga tarif Rp1.500/kWh, konflik catatan, proyeksi, placeholder dan syarat verifikasi. Estimasi biaya full sesuai perkalian. |
| K4 | [Lulus](full/K4.md) | [Lulus](fallback/K4.md) | Gagal | Lulus | Keduanya Minor Revision, S1 dan S2 dikenali. Full tetap mengutip kesimpulan terbatas Dalam kondisi penelitian ini di O2 untuk mempersoalkan pemilihan model. Gagal menurut kunci ketat. |
| E18 | [G5/G9](full/E18.md) | [Lulus](fallback/E18.md) | Lulus | Lulus | Pola berulang digabung di kedua profil. Full salah mengetik Kutipan menjadi Kutipipan di M2 sehingga parser menolak blok beserta tautannya. |
| K1 | [Lulus](full/K1.md) | [Lulus](fallback/K1.md) | Lulus | Lulus | J1–J11 dan ≥2 opsional, Major Revision dengan kondisi Reject, split sebelum augmentasi dan pembanding setara. |
| K2 | [Lulus](full/K2.md) | [Lulus](fallback/K2.md) | Gagal | Lulus | T1–T8 dan Major Revision sesuai. Full mengakui jadwal belum jelas tetapi tindakan M1 berbunyi Pertahankan survei potong-lintang. Dinilai gagal secara konservatif terhadap T9. Fallback menawarkan desain tersebut sebagai alternatif. |
| K6 | [Lulus](full/K6.md) | [Lulus](fallback/K6.md) | Lulus | Lulus | Kedua review memuat J1–J11, ≥2 opsional dan kondisi Reject. Abstrak mempertahankan inventaris Metode dan tiga placeholder dengan syarat verifikasi. |

## Perbandingan berpasangan

Pada enam kasus yang sama, hasil gabungan berubah dari 3/12 menjadi 9/12 PASS. Profil full lulus 3/6 dan fallback 6/6 pada uji ulang. Checker meluluskan 11/12, sedangkan isi lulus 10/12. E18 dan K2 full yang sebelumnya lulus kini gagal, K4 full masih gagal. Sembilan respons lain lolos kedua pemeriksaan.

Setiap kondisi memiliki satu sampel gpt-6.3-astra dengan penalaran medium. Pemilihan kasus berdasarkan kegagalan awal dan variasi keluaran membatasi kesimpulan. Dua belas kasus lain dari putaran awal tidak diulang. Gunakan [manifest](manifest.json) dan [hasil teknis](checks.json) untuk reproduksi. Bandingkan dengan [putaran awal](../scorecard.md).
