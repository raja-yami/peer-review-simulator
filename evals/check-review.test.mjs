import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkReview } from './check-review.mjs';

const source = 'The method works in one city. Reported data are provisional.\n\nTable: observed | control.';
const clean = `## 1. Vonis Editorial
**Vonis**: Accept · **Mode**: journal · **Domain**: transportasi

Abstrak menjelaskan batas data. Angka 1.250 konsisten dengan tabel. Naskah siap disubmit.

## 2. Masalah Mayor (Blocker)
Tidak ada blocker.

## 3. Tabel Overclaiming & Pernyataan Tanpa Bukti
Tidak ada klaim yang melampaui bukti.

## 4. Masalah Minor
Tidak ada masalah minor.

## 5. Checklist Revisi
Tidak ada tindakan revisi.
`;
const review = clean.replace('**Vonis**: Accept', '**Vonis**: Major Revision')
  .replace('Tidak ada blocker.', `**M1. Abstrak**
- **Kutipan**: "The method works in one city." · \`[Absen di Draf] — pembanding; seharusnya di Abstrak\`
- **Masalah**: Pembanding belum dilaporkan.
- **Mengapa Penting**: Ukuran manfaat tanpa pembanding sulit ditafsirkan.
- **Perbaikan Konkret**: Laporkan pembanding yang diuji dengan protokol sama.`)
  .replace('Tidak ada klaim yang melampaui bukti.', `| ID | Kutipan dari Draf | Masalah | Usulan Pelunakan / Bukti yang Dibutuhkan |
| :-- | :-- | :-- | :-- |
| O1 | "The method works in one city." | Cakupan bukti belum jelas, lihat M1. | *Evaluasi terbatas pada satu kota.* |`)
  .replace('Tidak ada masalah minor.', '- **m1. Tabel** — "Table: observed | control." → Pakai istilah yang konsisten dengan abstrak.')
  .replace('Tidak ada tindakan revisi.', '1. [ ] **M1, O1** — Laporkan pembanding.\n2. [ ] **m1** — Selaraskan istilah tabel.');

test('kutipan Inggris, bukti gabungan, usulan baru, dan ID tertaut', () => {
  const result = checkReview(review, source);
  assert.deepEqual(result.errors, []);
  assert.ok(result.audit.some(({ check, detail }) => check === 'G6' && detail.includes('M1')));
});

test('tolak beda satu karakter atau kutipan pengganti pada kolom usulan', () => {
  for (const invalid of [
    review.replace('one city."', 'one City."'),
    review.replace('"Table: observed | control."', '"Table: observed | Control."'),
    review.replace('*Evaluasi terbatas pada satu kota.*', '"Evaluasi terbatas pada satu kota."'),
  ]) {
    assert.ok(checkReview(invalid, source).errors.some(({ check }) => check === 'G6'));
  }
});

test('elipsis berurutan perlu audit makna, elipsis terbalik gagal', () => {
  const misleading = review.replace('The method works in one city."', 'The method works[...]provisional."');
  const result = checkReview(misleading, source);
  assert.deepEqual(result.errors, []);
  assert.ok(result.audit.some(({ detail }) => detail.includes('makna elipsis')));
  const reversed = review.replace('The method works in one city."', 'provisional.[...]The method works"');
  assert.ok(checkReview(reversed, source).errors.some(({ check }) => check === 'G6'));
});

test('tabel dengan pipa yang di-escape mempertahankan bukti', () => {
  const escaped = review.replace('| "The method works in one city." |', '| "Table: observed \\| control." |');
  assert.deepEqual(checkReview(escaped, source).errors, []);
});

test('malformed, absensi tanpa lokasi, checklist hilang, dan rujukan salah', () => {
  assert.ok(checkReview(review.replace('| O1 |', '| |'), source).errors.some(({ check }) => check === 'G2'));
  assert.ok(checkReview(review.replace('; seharusnya di Abstrak', ''), source).errors.some(({ check }) => check === 'G6'));
  for (const invalid of [
    review.replace('**M1, O1**', '**M1**'),
    review.replace('lihat M1', 'lihat M2'),
    review.replace('**m1** — Selaraskan istilah tabel.', '**M1** — Selaraskan istilah tabel.'),
  ]) {
    assert.ok(checkReview(invalid, source).errors.some(({ check }) => check === 'G9'));
  }
});

test('bagian kosong, batas, dan izin lampiran', () => {
  assert.deepEqual(checkReview(clean, source).errors, []);
  const withAppendix = clean + '\n## Lampiran: Abstrak Hasil Tulis Ulang\nKlaim yang dibatasi.';
  assert.ok(checkReview(withAppendix, source).errors.some(({ check }) => check === 'G10'));
  assert.deepEqual(checkReview(withAppendix, source, 'Abstrak').errors, []);
  const repeated = clean.replace('Tidak ada masalah minor.', Array.from({ length: 11 }, (_, i) =>
    `- **m${i + 1}. Tabel** — "control" → Seragamkan label.`).join('\n'));
  assert.ok(checkReview(repeated, source).errors.some(({ check }) => check === 'G11'));
  const major = review.split('## 2. Masalah Mayor (Blocker)\n')[1].split('\n\n## 3.')[0];
  const eight = clean.replace('Tidak ada blocker.', Array.from({ length: 8 }, (_, i) =>
    major.replace('M1.', `M${i + 1}.`)).join('\n\n'));
  assert.ok(checkReview(eight, source).errors.some(({ check }) => check === 'G11'));
});

test('satu O dapat merujuk dua M yang valid dan masuk checklist satu kali', () => {
  const major = review.split('## 2. Masalah Mayor (Blocker)\n')[1].split('\n\n## 3.')[0];
  const two = review.replace(major, `${major}\n\n${major.replace('M1.', 'M2.')}`)
    .replace('lihat M1.', 'lihat M1 dan lihat M2.')
    .replace('2. [ ] **m1**', '2. [ ] **M2** — Tambahkan hasil.\n3. [ ] **m1**');
  assert.deepEqual(checkReview(two, source).errors, []);
  assert.deepEqual(checkReview(two.replace('M1, O1', 'M1 / O1'), source).errors, []);
  assert.deepEqual(checkReview(two.replace('M1, O1', 'M1**, **O1'), source).errors, []);
  assert.deepEqual(checkReview(two.replace('M1, O1', 'M1 (O1)'), source).errors, []);
});
