## 1. Vonis Editorial
**Vonis**: Major Revision · **Mode**: journal · **Domain**: Keamanan pemrosesan bahasa alami (NLP)

Penilaian terbatas pada abstrak yang diserahkan dan menemukan pertentangan antara hasil pengujian dan simpulan utama. Dua dari sepuluh contoh serangan lolos, sehingga klaim kesempurnaan detektor bertentangan dengan hasil yang dilaporkan. Revisi simpulan berdasarkan hasil pengujian, batasi interpretasi pada contoh uji, dan nyatakan kontribusi penelitian.

## 2. Masalah Mayor (Blocker)

**M1. Abstrak**
- **Kutipan**: "Dua dari sepuluh contoh lolos sehingga detektor sempurna."
- **Masalah**: Dengan asumsi bahwa lolos berarti serangan tidak terdeteksi, keberadaan dua contoh yang lolos dari sepuluh contoh yang diuji bertentangan dengan simpulan bahwa detektor sempurna.
- **Mengapa Penting**: Kegagalan mendeteksi sebagian serangan menggugurkan klaim kesempurnaan bahkan dalam kumpulan contoh yang diuji.
- **Perbaikan Konkret**: Definisikan arti lolos dan laporkan jumlah serangan yang lolos beserta jumlah seluruh contoh uji. Batasi simpulan pada kumpulan contoh yang diuji.

**M2. Abstrak**
- **Kutipan**: [Absen di Draf] — kontribusi spesifik penelitian dibandingkan dengan pendekatan terdahulu yang relevan; seharusnya di Abstrak
- **Masalah**: Kontribusi spesifik penelitian dibandingkan dengan pendekatan terdahulu tidak dilaporkan dalam abstrak. kontribusi spesifik penelitian dibandingkan dengan pendekatan terdahulu yang relevan tidak dilaporkan dalam bagian Abstrak.
- **Mengapa Penting**: Pembaca belum dapat menentukan aspek baru yang ditawarkan penelitian atau menilai arti hasil pengujian bagi penelitian keamanan NLP.
- **Perbaikan Konkret**: Tambahkan satu kalimat yang menyebut pendekatan terdahulu yang relevan dan membedakan kontribusi penelitian ini berdasarkan metode, cakupan serangan, atau rancangan evaluasi yang benar-benar digunakan. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.

## 3. Tabel Overclaiming & Pernyataan Tanpa Bukti

| ID | Kutipan dari Draf | Masalah | Usulan Pelunakan / Bukti yang Dibutuhkan |
| --- | --- | --- | --- |
| O1 | "Dua dari sepuluh contoh lolos sehingga detektor sempurna." | Klaim kesempurnaan melampaui bukti dan bertentangan dengan adanya serangan yang lolos. Pembaca dapat menganggap detektor mampu mendeteksi seluruh serangan meskipun hasil pengujian menunjukkan kegagalan. lihat M1 | *Pada pengujian terhadap sepuluh contoh serangan, dua contoh lolos dari deteksi. Hasil ini terbatas pada kumpulan contoh yang diuji.* |

## 4. Masalah Minor

Tidak ada masalah minor.

## 5. Checklist Revisi

- [ ] **M1 (O1)** — Definisikan arti lolos dan laporkan jumlah serangan yang lolos beserta jumlah seluruh contoh uji. Batasi simpulan pada kumpulan contoh yang diuji.
- [ ] **M2** — Tambahkan satu kalimat yang menyebut pendekatan terdahulu yang relevan dan membedakan kontribusi penelitian ini berdasarkan metode, cakupan serangan, atau rancangan evaluasi yang benar-benar digunakan. Jika tersedia, lampirkan bukti. Jika belum dibuat, tambahkan.
