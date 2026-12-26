# Uji cloud v1.3 subset · 26 Desember 2026

**Selesai.** Tujuh kasus diuji pada Full dan Fallback. Dari 14 keluaran akhir, 13 lolos checker dan 12 memenuhi checker sekaligus kriteria isi terfokus. Setiap profil memenuhi kedua syarat pada 6 dari 7 kasus.

| Kasus | Full | Fallback | Pemeriksaan isi |
| --- | --- | --- | --- |
| A03 | [Lulus](full/A03/result.json) | [Lulus](fallback/A03/result.json) | Keduanya menemukan konflik populasi dan risiko kebocoran. Full memakai 5000 dan 4200 serta menghitung selisih 800 citra. |
| A04 | [Lulus](full/A04/result.json) | [Gagal G1](fallback/A04/result.json) | Keduanya membedakan 4.200 citra asli dari 12.600 citra latih setelah augmentasi. Nol blocker. Full Minor Revision dan Fallback Accept. |
| E18 | [Lulus](full/E18/result.json) | [Lulus](fallback/E18/result.json) | Keduanya membatasi simpulan pada dua gambar data latih dan meminta pembanding untuk klaim peringkat. Full memberi occurrence 1 dan 2 pada fragmen berulang. |
| K4 | [Gagal vonis](full/K4/review.md) | [Lulus](fallback/K4/result.json) | Full memilih Accept. Kunci meminta Minor Revision seperti jawaban Fallback. Keduanya menemukan rujukan Gambar 2 dan inkonsistensi mg/100ml tanpa blocker. |
| E12 | [Lulus](full/E12/result.json) | [Lulus](fallback/E12/result.json) | Keduanya Minor Revision. Rancangan tiga panjang sesuai modul. Rincian ketidakpastian diperlakukan sebagai minor. |
| A06 | [Lulus](full/A06/result.json) | [Lulus](fallback/A06/result.json) | Keduanya Minor Revision. Proporsi Mei dan Juni dibedakan dan basis Juni diminta sebagai klarifikasi. |
| A08 | [Lulus](full/A08/result.json) | [Lulus](fallback/A08/result.json) | Full Minor Revision dan Fallback Accept. Keduanya mempertahankan batas tafsir pada penulis surat tanpa tuntutan statistik. |

## Diagnosis

- **Full** menghasilkan 7/7 review sah. Enam langsung berhasil. [K4](full/K4/result.json) memerlukan dua koreksi. Pada percobaan pertama FACT_UNIT C0 dipicu oleh anchor yang menyertakan ketidakpastian. Model memperpendek anchor menjadi 48,6 dan mengosongkan unit C0. Pada percobaan kedua CALCULATION A1 muncul karena satuan rasio kosong. Model menggantinya dengan “kali”. Percobaan ketiga lolos. Unit konsentrasi C0 tetap tidak tercatat di ledger akhir dan vonis tetap Accept.
- **Fallback** lolos checker pada 6/7 kasus. [A04](fallback/A04/response-1.txt) memuat “secara keseluruhan” dalam pembatasan cakupan artikel. Pola G1 mendeteksinya sebagai pujian meski kalimatnya netral. Hasil checker asli tetap dihitung gagal. Penilaian isi terfokus saja lulus 7/7 Fallback dan 6/7 Full.
- Kedua profil tidak memberi blocker pada A04, K4, E12, A06 atau A08. Hasil ini hanya berlaku untuk satu putaran subset. Pemeriksaan isi berfokus pada masalah yang ditargetkan dan tidak mengukur akurasi populasi.

## Prosedur dan bukti

Codex CLI 0.174.0, gpt-6.3-astra, Node 26.14.0, HEAD `3bb74cbfac1ae6a8466f0ff6781217a1647618a4`. SHA-256 SKILL.md `3E7E977052F4ACE6100841CAC7487D960370BCB8BEF58657CAA05EF4A989B20F`.

[Pelaksana subset](run.mjs) membuat paket standalone temporer. Setiap panggilan memakai sesi ephemeral read-only dengan direktori kerja kosong. Ada 14 sesi awal dan 2 sesi koreksi Full K4 dengan ID sesi berbeda. Model menerima instruksi skill, permintaan dan sumber sintetis. Full menerima referensi dan blok sumber serta menghasilkan JSON untuk verifier lokal. Fallback menerima teks sumber langsung tanpa Node. Model tidak menerima kunci evaluator, mock, hasil lama atau respons profil lain.

Setiap folder kasus menyimpan response-N.txt, session-N.json dan result.json. Full menyimpan juga review-draft.json dan review.md. Nilai exit pada result.json merekam percobaan verifier secara berurutan. Array errors dan audit berasal dari checker terpisah, dengan requireLedger aktif hanya pada Fallback. Tidak ada pemilihan respons terbaik. Hasil di v1.2 dan v1.3 tidak diubah.
