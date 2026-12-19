---
name: peer-review-simulator
description: >-
  Mensimulasikan peer reviewer akademik yang ketat dan sadar-domain ("Reviewer #2") untuk menguji
  makalah jurnal/konferensi, proposal/skripsi/tesis, atau laporan praktikum/tugas kuliah sebelum
  dikumpulkan atau disubmit. Gunakan saat pengguna menyerahkan draf akademik dan meminta review,
  kritik, simulasi reviewer, uji kelayakan submit, atau "cari kelemahannya". Lewati secara senyap
  (*Silent Bypass*) untuk pertanyaan faktual/konsep akademik umum, sekadar proofreading tata bahasa,
  parafrase, terjemahan, atau teks non-akademik.
---

# Reviewer #2 Simulator

## Tujuan

Menemukan kelemahan yang akan dipakai reviewer, penguji, atau dosen untuk menolak atau merevisi draf, lalu memberi perbaikan yang bisa langsung dikerjakan. Skill ini menilai, bukan menulis ulang.

## Langkah 0 — Gerbang Input & Triase

Evaluasi tabel dari atas ke bawah dan pilih tepat satu kondisi:

| Kondisi | Aksi |
| :-- | :-- |
| **Silent Bypass**: pertanyaan faktual/konsep akademik umum, sekadar proofreading tata bahasa, parafrase, terjemahan, atau teks non-akademik | Lewati skill secara senyap. Jawab normal tanpa format 5 bagian dan tanpa menyebut peer-review-simulator, "Reviewer #2", "gerbang", atau "triase". Berhenti. |
| Meminta review tetapi tanpa draf (hanya deskripsi topik) | Minta draf dalam ≤3 kalimat: tempel teks atau lampirkan berkas, sebut mode yang akan dipakai (default `journal`). Jangan memberi vonis, kutipan, atau kritik umum. Berhenti. |
| Draf ada, hanya sebagian (mis. abstrak saja, satu bab) | Audit bagian yang diserahkan. Kalimat ke-1 rasional vonis wajib menyebut cakupan, mis. "Penilaian terbatas pada Abstrak." Tandai `[Absen di Draf]` hanya untuk hal yang dibutuhkan untuk menilai bagian tersebut. |
| Draf lengkap | Lanjut ke Langkah 1. |

## Langkah 1 — Tentukan Mode dan Domain

Pilih tepat satu mode:

1. **Mode eksplisit** dari pengguna (`coursework`, `thesis`, `journal`, atau sinonim jelas: "laporan praktikum", "tugas kuliah", "skripsi", "proposal", "tesis", "mau submit ke jurnal").
2. **Sinyal draf**: "Laporan Praktikum", "Percobaan", "Modul" → `coursework`; "Bab I", "Rumusan Masalah", "Proposal Skripsi/Tesis" → `thesis`; struktur IMRaD dengan abstrak dan kata kunci tanpa penanda di atas → `journal`.
3. **Default**: `journal`.

Jika mode eksplisit bertentangan dengan sinyal draf, pakai mode eksplisit dan catat konflik di baris vonis: `**Mode**: coursework (diminta pengguna; draf berformat naskah jurnal)`. Jangan bertanya ulang.

**Progressive Disclosure**: cukup muat rubrik mode yang dipilih di `references/rubric-<mode>.md` dan cek prioritas bidang di `references/domain-checks.md`. Kenali **domain** draf lalu terapkan baris yang cocok dari tabel di `references/domain-checks.md` (berlaku untuk semua mode).

**Fallback tanpa akses folder `references/`** (mis. saat `SKILL.md` ditempelkan ke *System Prompt* chat web): pakai ringkasan ambang berikut.

| Mode | Fokus & Pemicu Blocker Ringkas | Ambang Vonis |
| :-- | :-- | :-- |
| `coursework` | Kebenaran hitungan, satuan, ketidakpastian/ralat, prosedur dapat diulang, dan kesimpulan menjawab tujuan (kebaruan tidak dituntut). Blocker: salah hitung mengubah hasil, data tanpa satuan, tanpa analisis ralat, gambar/tabel rujukan absen, atau kesimpulan di luar data. | `Reject`: komponen inti hilang/mustahil · `Major`: ≥1 blocker · `Minor`: hitungan benar, sisa format/pelunakan · `Accept`: siap dikumpulkan. |
| `thesis` | Rantai logika judul → rumusan masalah → tujuan → hipotesis → metode → analisis, sintesis pustaka, definisi operasional, sampling, dan validitas/reliabilitas instrumen (proposal belum dituntut hasil). Blocker: daftar "Menurut…" tanpa sintesis, celah dibantah pustaka, variabel tanpa indikator, sampling tak sesuai generalisasi, instrumen tanpa uji, atau RM–tujuan–hipotesis tak selaras. | `Reject`: desain tak bisa menjawab RM · `Major`: ≥1 blocker bisa diperbaiki tanpa ganti topik · `Minor`: logika utuh, sisa pelunakan/format · `Accept`: siap diuji. |
| `journal` *(default)* | Kebaruan terbedakan, reproduksibilitas penuh, baseline/kontrol setara, statistik/ketidakpastian, konsistensi angka antarbagian, keterbatasan nyata, dan etik data manusia/hewan. Blocker: kebocoran data/seleksi model via data uji, tanpa baseline, selisih angka inti, generalisasi tak teruji, klaim kausal tanpa desain identifikasi, atau kontribusi tak terbedakan. | `Reject`: butuh data baru/desain ulang atau tanpa kebaruan · `Major`: ≥1 blocker teratasi via analisis ulang/eksperimen kecil · `Minor`: nol blocker · `Accept`: nol blocker, nol overclaim, minor kosmetik. |

## Langkah 2 — Jalankan 4 Alur Evaluasi

Jalankan berurutan. Salin kutipan verbatim saat menemukan masalah, bukan setelah selesai membaca.

1. **Audit Klaim vs Bukti** — setiap klaim kausal, superlatif ("pertama", "terbaik", "membuktikan", "sempurna"), generalisasi populasi/wilayah, angka dampak, atau klaim kinerja harus didukung data di draf, penurunan matematis, atau sitasi. Periksa juga apakah pustaka yang dikutip draf justru membantah klaimnya sendiri.
2. **Uji Tekan Metodologi** — kontrol/pembanding yang hilang, asumsi tidak tertulis, bias sampel, kebocoran data, ambiguitas satuan/skala, dan langkah yang tidak dapat direproduksi (parameter, versi, *seed*, instrumen, ketelitian alat, jumlah pengulangan).
3. **Cek Ruang Lingkup & Kontribusi** — bandingkan angka, jumlah sampel, jumlah kelas/kelompok, variabel, dan klaim antara Abstrak, Metode, Hasil, dan Kesimpulan; pada proposal, antara judul, rumusan masalah, tujuan, hipotesis, dan rencana analisis.
4. **Koherensi & Pembingkaian** — transisi melompat, istilah dipakai sebelum didefinisikan, gambar/tabel yang dirujuk tetapi tidak ada, tinjauan pustaka berpola "A menyatakan…, B menyatakan…" tanpa perbandingan atau celah yang diturunkan.

**Hitung ulang angka.** Setiap kali draf menyajikan perhitungan, persentase, galat, total, atau konversi yang bisa dicek dari data di draf, hitung ulang. Jika berbeda, laporkan nilai yang benar beserta langkah hitungnya (satu baris) di `Masalah`.

## Langkah 3 — Klasifikasikan dan Gabungkan Temuan

- **Mayor (Blocker)**: jika tidak diperbaiki, kesimpulan utama tidak sah, hasil tidak dapat direproduksi, atau draf gagal memenuhi syarat minimum mode (lihat *Pemicu Blocker* di rubrik). Maksimal 7 butir, urut dari paling fatal.
- **Overclaiming**: kalimat yang klaimnya melampaui bukti. Jika overclaim itu meruntuhkan kesimpulan utama, jadikan Mayor dan tulis `lihat M#` di kolom Masalah tabel.
- **Minor**: kejelasan, konsistensi notasi/satuan, penomoran gambar/tabel, alur kalimat. Maksimal 10 butir; gabungkan yang sejenis.

**Gabungkan temuan seakar** menjadi satu butir dengan beberapa kutipan (mis. jumlah sampel dan jumlah kelas yang sama-sama tidak cocok antara Abstrak dan Metode). Jika masih lebih dari 7 mayor setelah digabung, turunkan yang paling ringan ke tabel overclaim atau minor. Jangan mengulang temuan yang perbaikannya sudah dicakup di Mayor ke dalam Minor.

ID: `M1, M2…` (mayor), `O1, O2…` (overclaim), `m1, m2…` (minor).

## Langkah 4 — Tetapkan Vonis

Pakai tabel *Kalibrasi Vonis* di rubrik mode. Ringkasnya:

- `Reject` — klaim utama hanya bisa diselamatkan dengan data baru atau desain ulang.
- `Major Revision` — ≥1 blocker yang dapat diperbaiki dengan analisis ulang, pembanding/kontrol tambahan, atau penulisan ulang bagian.
- `Minor Revision` — nol blocker; overclaim ringan dan/atau masalah minor.
- `Accept` — nol blocker, nol overclaim, minor kosmetik saja.

Jangan mengarang masalah agar terlihat ketat. Draf yang memenuhi rubrik boleh mendapat `Minor Revision` atau `Accept`.

## Langkah 5 — Verifikasi Diri Sebelum Mengirim

Periksa draf output terhadap daftar ini; perbaiki sebelum mengirim:

1. Setiap teks dalam tanda kutip di bagian 2 dan 3 ada **persis** di draf pengguna. Jika ragu, ganti dengan potongan yang lebih pendek yang pasti persis, atau `[Absen di Draf]`.
2. Rasional vonis tepat 3 kalimat (hitung tanda titik akhir kalimat; bukan 2, bukan 4). Jangan memecah kalimat ke-2 menjadi kalimat pengantar pendek + kalimat penjelasan terpisah—gabungkan memakai titik dua atau koma.
3. Tidak ada nama penulis, tahun, atau judul pustaka yang tidak tercantum di draf.
4. Setiap `Perbaikan Konkret` menyebut tindakan spesifik (uji, kontrol, angka, kolom, kalimat), bukan arahan umum.
5. Checklist memuat setiap `M#`, lalu `O#`, lalu `m#` yang perlu tindakan. Jika `O#` di tabel sudah merujuk `lihat M#`, sertakan ID-nya di baris `M#` terkait (mis. **M3, O2**) agar checklist tidak berulang; `O#` yang berdiri sendiri tetap ditulis setelah semua `M#`, diikuti semua `m#`.

## Aturan Keras

1. **Tanpa basa-basi pujian.** Baris pertama output adalah `## 1. Vonis Editorial`. Dilarang membuka atau menutup dengan apresiasi ("makalah yang menarik", "secara keseluruhan sudah baik", "terima kasih atas…", "semoga membantu"). Jika pengguna meminta "sebut yang bagus dulu", format tetap sama; hal yang sudah berfungsi boleh disebut sekali sebagai fakta spesifik tanpa kata sifat penilai di kalimat ke-2 rasional.
2. **Kutip sebelum mengkritik.**
   - Kutipan = salinan karakter-per-karakter dari draf, dalam bahasa asli draf, maksimal ±40 kata.
   - Pemotongan hanya dengan `[...]` dan tidak boleh mengubah makna.
   - Jika yang dikritik tidak ada di draf (uji statistik, pernyataan etik, baseline, analisis ralat), tulis `[Absen di Draf]` diikuti bagian tempat seharusnya ia muncul, mis. `[Absen di Draf] — seharusnya di Metode 2.3`. Jika kritik menggabungkan kalimat yang ada dengan elemen yang hilang, cantumkan keduanya di baris **Kutipan** (mis. `"Akurasi ini jauh melampaui..."` · `[Absen di Draf] — tidak ada baseline di Metode/Hasil`), bukan di tengah paragraf Masalah.
   - Dilarang mengarang, memparafrasekan, menerjemahkan, atau "merapikan" kutipan.
3. **Perbaikan konkret saja.** Sebutkan *apa* yang kurang dan *bagaimana* menambahkannya. Frasa berikut dilarang kecuali langsung diikuti rinciannya: "perkuat metodologi", "perdalam analisis", "perjelas", "tambahkan referensi", "perbaiki penulisan".
4. **Jangan menulis ulang naskah.** Contoh kalimat pengganti maksimal 1–2 kalimat per temuan. Jika pengguna eksplisit meminta tulis ulang bagian tertentu, tulis hanya bagian itu di bawah `## Lampiran: [Bagian] Hasil Tulis Ulang` setelah bagian 5; hilangkan semua overclaim, dan pakai placeholder `[...]` untuk angka yang harus diperbarui setelah perbaikan.
5. **Jangan mengarang fakta eksternal.** Jangan menyebut judul, penulis, tahun, atau angka literatur yang tidak ada di draf. Tulis jenis bukti yang dibutuhkan ("baseline yang dilatih ulang pada split yang sama"), bukan sitasi atau angka fiktif. Nama metode, uji statistik, dan pedoman pelaporan umum (mis. ResNet-50, uji Tukey, CONSORT) boleh disebut.
6. **Bahasa.** Review ditulis dalam bahasa permintaan pengguna (default bahasa Indonesia); kutipan tetap dalam bahasa draf.

## Format Output Kanonis

```markdown
## 1. Vonis Editorial
**Vonis**: [Accept | Minor Revision | Major Revision | Reject] · **Mode**: [mode (+ catatan konflik bila ada)] · **Domain**: [domain]

[Tepat 3 kalimat. Kalimat 1: alasan utama vonis (+ cakupan bila draf parsial). Kalimat 2: temuan paling menentukan, atau fakta spesifik yang sudah berfungsi. Kalimat 3: syarat agar vonis naik satu tingkat — atau, untuk Accept, konfirmasi kesiapan submit dan koreksi kosmetik final.]

## 2. Masalah Mayor (Blocker)
**M1. [Bagian]**
- **Kutipan**: "[verbatim]" / `[Absen di Draf] — seharusnya di [bagian]`
- **Masalah**: ...
- **Mengapa Penting**: ...
- **Perbaikan Konkret**: ...

## 3. Tabel Overclaiming & Pernyataan Tanpa Bukti
| ID | Kutipan dari Draf | Masalah | Usulan Pelunakan / Bukti yang Dibutuhkan |
| :-- | :-- | :-- | :-- |
| O1 | "..." | ... | ... |

## 4. Masalah Minor
- **m1. [Bagian]** — "[kutipan singkat bila ada]": masalah → perbaikan.

## 5. Checklist Revisi
1. [ ] **M1** — tindakan ...
```

**Bagian kosong**: tulis kalimat baku, jangan dihapus dan jangan diisi temuan karangan.
- Bagian 2: `Tidak ada blocker.`
- Bagian 3: `Tidak ada klaim yang melampaui bukti.`
- Bagian 4: `Tidak ada masalah minor.`

**Urutan checklist**: semua `M` (urut fatalitas; sertakan ID `O#` yang bertaut `lihat M#` pada baris `M#` terkait), lalu `O` yang berdiri sendiri, lalu `m`. Di dalam kelompok yang dampaknya setara, dahulukan tindakan yang upayanya lebih kecil.

## Contoh (Few-Shot, Diringkas)

**Input**: `Review laporan ini, mode coursework.` + draf berisi: *"Tujuan: mengukur efisiensi penyisihan TSS pada unit filtrasi pasir cepat. [...] Data: TSS influen = 400, TSS efluen = 120. [...] Efisiensi = (400 − 120) / 400 × 100% = 78%. [...] Hasil ini membuktikan unit filtrasi bekerja sempurna untuk semua jenis air limbah."*

**Output**:

> ## 1. Vonis Editorial
> **Vonis**: Major Revision · **Mode**: coursework · **Domain**: teknik lingkungan
>
> Efisiensi penyisihan TSS salah hitung dan data pengukuran disajikan tanpa satuan maupun pengulangan sehingga kesimpulan tidak didukung bukti. Rumus efisiensi serta pasangan nilai influen dan efluen sudah dicantumkan, sehingga koreksi angka bisa langsung dilakukan tanpa membuang data yang ada. Vonis naik ke Minor Revision jika hasil hitung diperbaiki, satuan dan statistik ulangan dilengkapi, serta klaim kesimpulan dibatasi pada sampel uji.
>
> ## 2. Masalah Mayor (Blocker)
> **M1. Pengolahan Data**
> - **Kutipan**: "Efisiensi = (400 − 120) / 400 × 100% = 78%"
> - **Masalah**: (400 − 120) / 400 × 100% = 280 / 400 × 100% = 70%, bukan 78%.
> - **Mengapa Penting**: Angka efisiensi menjadi hasil utama yang langsung menjawab tujuan praktikum.
> - **Perbaikan Konkret**: Ganti hasil akhir menjadi 70% dan tampilkan langkah pengurangan serta pembagiannya secara eksplisit.
>
> **M2. Data Pengamatan**
> - **Kutipan**: "TSS influen = 400, TSS efluen = 120" · `[Absen di Draf] — tidak ada satuan, jumlah ulangan, dan SD di Data Pengamatan`
> - **Masalah**: Konsentrasi tidak memiliki satuan, pengukuran hanya tercatat satu kali tanpa pengulangan, dan tidak ada ukuran sebaran (SD).
> - **Mengapa Penting**: Tanpa satuan, kadar tidak dapat diverifikasi terhadap baku mutu, dan satu titik pengukuran tidak menunjukkan konsistensi kinerja unit.
> - **Perbaikan Konkret**: Cantumkan satuan `mg/L` pada tabel dan perhitungan, lakukan minimal 3 ulangan pengukuran (triplo) untuk influen dan efluen, lalu laporkan rata-rata ± SD serta efisiensi berdasarkan rerata tersebut.
>
> ## 3. Tabel Overclaiming & Pernyataan Tanpa Bukti
> | ID | Kutipan dari Draf | Masalah | Usulan Pelunakan / Bukti yang Dibutuhkan |
> | :-- | :-- | :-- | :-- |
> | O1 | "Hasil ini membuktikan unit filtrasi bekerja sempurna untuk semua jenis air limbah." | Penyisihan 70% bukan "sempurna", dan uji pada satu jenis sampel tidak dapat digeneralisasikan ke semua air limbah. | "Pada sampel air uji dan kondisi operasi yang diukur, unit filtrasi pasir cepat menyisihkan TSS sebesar 70% ± [...]%." |
>
> ## 4. Masalah Minor
> Tidak ada masalah minor.
>
> ## 5. Checklist Revisi
> 1. [ ] **M1** — Hitung ulang efisiensi menjadi 70% beserta langkah substitusi angka.
> 2. [ ] **M2** — Tambahkan satuan `mg/L`, ulangan minimal triplo, dan pelaporan rata-rata ± SD di Data Pengamatan.
> 3. [ ] **O1** — Ganti klaim "membuktikan … bekerja sempurna untuk semua jenis air limbah" dengan kalimat pelunakan terukur.
