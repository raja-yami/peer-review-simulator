# Rerun terarah v1.3 subset R2

Status cloud R2 **belum diuji**. Jalankan dari root checkout di PowerShell. Setiap perintah dengan `--cloud` memerlukan Codex CLI yang sudah masuk akun dan menggunakan kredit cloud.

## K4 Full

```powershell
node .\evals\runs\v1.3-subset-r2\run.mjs K4 --cloud
```

## A04 Fallback

```powershell
node .\evals\runs\v1.3-subset-r2\run.mjs A04 --cloud
```

Tanpa `--cloud`, kedua perintah hanya memeriksa persiapan input lokal. Runner memakai direktori kerja temporer kosong dan sesi baru per panggilan. Full memakai peta blok, referensi, verifier lokal dan maksimal dua koreksi atas exit 1. Fallback menerima teks langsung dan diperiksa dengan ledger wajib. Kunci evaluator dan respons lama tidak masuk prompt.

Setiap rerun cloud mencetak lokasi hasil baru di bawah direktori ini. Periksa response-N.txt, session-N.json dan result.json. Full juga menyimpan review-draft.json dan review.md bila valid. Exit 0 menunjukkan pemeriksaan teknis lulus. Nilai isi secara terpisah.

- **K4** harus menghasilkan Minor Revision tanpa blocker, mempertahankan batas simpulan, mengoreksi rujukan gambar dan notasi satuan. Periksa semua draf, termasuk retry. Fakta kadar awal 48,6 harus menyimpan mg/100 mL meski sumber memuat ± 1,2. Rasio lipat memakai kali pada hasil dan fakta yang dirujuk.
- **A04** harus membedakan 4.200 citra asli dan 12.600 citra setelah augmentasi khusus latih, tanpa blocker palsu. Frasa cakupan netral boleh digunakan. Pujian dan endorsement tetap melanggar G1.

## Bukti lokal

`node --test` lulus 88/88. Respons A04 lama lolos checker baru. Pada K4 lama, draf pertama melewati validasi konsentrasi dan tertahan pada unit rasio A1 yang kosong. Draf kedua dan ketiga ditolak karena menghilangkan satuan C0. Salinan draf pertama di memori lolos setelah pengisian unit kali pada A1 dan Q serta perubahan vonis menjadi Minor Revision. Ini simulasi lokal, bukan hasil inferensi baru.
