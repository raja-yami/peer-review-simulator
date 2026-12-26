import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkReview } from './check-review.mjs';
import { readFileSync } from 'node:fs';

test('Fallback ledger placement and G4', () => {
  const ledger = '**Variable Ledger**: 1.250 (Abstrak)';
  const valid = clean.replace('\n\nAbstrak', '\n' + ledger + '\n\nAbstrak');
  const check = s => checkReview(s, source, undefined, { requireLedger: true });
  assert.deepEqual(check(valid).errors, []);
  assert.ok(check(valid).audit.some(x => x.check === 'G4'));
  for (const s of [clean, valid.replace(ledger, '**Variable Ledger**: '),
    valid.replace(ledger, ledger+'\n'+ledger), clean+ledger, valid.replace(ledger, '**Ledger Variabel**: x'),
    valid.replace(/Abstrak menjelaskan.*/, ''), valid+'## Extra', valid.replace(ledger,ledger+' terima kasih')]) {
    assert.ok(check(s).errors.length, s);
  }
});

const source = 'The method works in one city. Reported data are provisional.\n\nTable: observed | control.';
test('A04 Fallback distinguishes scope from praise and endorsement',()=>{
  const check = sentence => checkReview(clean.replace('\n\nAbstrak',
    '\n**Variable Ledger**: 4.200 citra (Metode), 12.600 citra latih (Hasil)\n\nAbstrak')
    .replace('Naskah siap disubmit.',sentence),source,undefined,{requireLedger:true}).errors
  for(const scope of ['Cuplikan siap digunakan dalam naskah, sedangkan kelayakan submit artikel secara keseluruhan belum dapat diverifikasi.',
    'Secara keseluruhan, data belum mendukung klaim.','Temuan tidak berlaku bagi populasi secara keseluruhan.'])
    assert.deepEqual(check(scope),[])
  for(const praise of ['Secara keseluruhan sangat baik.','Secara keseluruhan, artikel ini layak diterbitkan.',
    'Artikel secara keseluruhan sangat bagus.','Naskah ini sangat baik secara keseluruhan.','Terima kasih.'])
    assert.ok(check(praise).some(e=>e.check==='G1'),praise)
})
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
- **Kutipan**: "The method works in one city." · [Absen di Draf] — pembanding; seharusnya di Abstrak
- **Masalah**: Pembanding belum dilaporkan.
- **Mengapa Penting**: Ukuran manfaat tanpa pembanding sulit ditafsirkan.
- **Perbaikan Konkret**: Laporkan pembanding yang diuji dengan protokol sama.`)
  .replace('Tidak ada klaim yang melampaui bukti.', `| ID | Kutipan dari Draf | Masalah | Usulan Pelunakan / Bukti yang Dibutuhkan |
| :-- | :-- | :-- | :-- |
| O1 | "The method works in one city." | Cakupan bukti belum jelas, lihat M1. | *Evaluasi terbatas pada satu kota.* |`)
  .replace('Tidak ada masalah minor.', '- **m1. Tabel** — "Table: observed | control." → Pakai istilah yang konsisten dengan abstrak.')
  .replace('Tidak ada tindakan revisi.', '- [ ] **M1 (O1)** — Laporkan pembanding.\n- [ ] **m1** — Selaraskan istilah tabel.');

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
    review.replace('**M1 (O1)**', '**M1**'),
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
    .replace('- [ ] **m1**', '- [ ] **M2** — Tambahkan hasil.\n- [ ] **m1**');
  assert.deepEqual(checkReview(two, source).errors, []);
  for (const label of ['M1 / O1', 'M1**, **O1', 'M1, O1']) {
    assert.ok(checkReview(two.replace('M1 (O1)', label), source).errors.some(e => e.check === 'G9'));
  }
  bad(two.replace('M1 (O1)', 'M1').replace('**M2**', '**M2 (O1)**'), 'G9');
});

// E01–E04 and v1.2 extensions
function bad(output, check, draft = source, appendix) {
  const result = checkReview(output, draft, appendix);
  assert.ok(result.errors.some(e => e.check === check), JSON.stringify(result.errors));
}
const ok = (output, draft = source, appendix) =>
  assert.deepEqual(checkReview(output, draft, appendix).errors, []);
const span = '"The method works in one city."';
const absent = '[Absen di Draf] — pembanding; seharusnya di Abstrak';

test('multiple E1, E2, E3 and forbidden backticks', () => {
  ok(review.replace(span, span + ' · "Reported data are provisional."'));
  ok(review.replace(span + ' · ', '').replace(absent, absent + ' · [Absen di Draf] — A; seharusnya di Metode'));
  for (const part of [span, absent]) bad(review.replace(part, '`' + part + '`'), 'G6');
  bad(review.replace(span, span + ' · "fake"'), 'G6');
  bad(review.replace(absent, absent + ' · [Absen di Draf] — A'), 'G6');
});

test('E19 quoted delimiters, literal ellipsis and table pipe', () => {
  const raw = '−2 N·m | N · m → judul → RM [...]';
  const rendered = review.replace('| ' + span, '| "' + raw.replace('|', '\\|') + '"')
    .replace('"Table: observed | control."', '"' + raw + '" · "control"');
  const result = checkReview(rendered, source + '\n' + raw);
  assert.deepEqual(result.errors, []);
  assert.ok(!result.audit.some(e => e.detail.includes('elipsis')));
  bad(rendered.replace('\\|', '|'), 'G2', source + '\n' + raw);
});

test('Unicode mismatch reports code points, including quotes, decimals and NBSP', () => {
  for (const [expected, got, message] of [
    ['−', '-', 'U+2212, got U+002D'], ['“', '‘', 'U+201C, got U+2018'],
    ['\u00a0', ' ', 'U+00A0, got U+0020'], [',', '.', 'U+002C, got U+002E'],
    ['2', '3', 'U+0032, got U+0033'],
  ]) {
    const draft = source + '\nData awal ' + expected + '9';
    const output = review.replace(span, '"Data awal ' + got + '9"');
    assert.ok(checkReview(output, draft).errors.some(e => e.detail.includes(message)));
  }
  bad(review.replace(span, '“The method works in one city.”'), 'G6');
  ok(review.replace(span, '"kata “uji”"'), source + ' kata “uji”');
});

const dictionary = [
  ['Vonis Editorial', 'Editorial Verdict'], ['Vonis', 'Verdict'],
  ['Masalah Mayor (Blocker)', 'Major Issues (Blockers)'],
  ['Tabel Overclaiming & Pernyataan Tanpa Bukti', 'Overclaiming & Unsupported Statements Table'],
  ['Masalah Minor', 'Minor Issues'], ['Checklist Revisi', 'Revision Checklist'],
  ['Kutipan dari Draf', 'Quote from Draft'], ['Kutipan', 'Quote'], ['Masalah', 'Issue'],
  ['Mengapa Penting', 'Why It Matters'], ['Perbaikan Konkret', 'Concrete Fix'],
  ['Usulan Pelunakan / Bukti yang Dibutuhkan', 'Suggested Softening / Needed Evidence'],
  [absent, '[Absent in Draft] — comparator; expected in Abstract'], ['lihat M1', 'see M1'],
  ['Tidak ada blocker.', 'No blockers.'], ['Tidak ada klaim yang melampaui bukti.', 'No claims exceeding evidence.'],
  ['Tidak ada masalah minor.', 'No minor issues.'], ['Tidak ada tindakan revisi.', 'No revision actions.'],
];
function english(output) {
  return dictionary.reduce((text, [a,b]) => text.replaceAll(a,b), output)
    .replace(/Abstrak menjelaskan.+/, 'The scope is narrow. The result is clear. Check the units.')
    .replaceAll('Abstrak', 'Abstract').replaceAll('Tabel', 'Table').replace('transportasi','transport')
    .replace('Pembanding belum dilaporkan.', 'No comparator is reported.')
    .replace('Ukuran manfaat tanpa pembanding sulit ditafsirkan.', 'Relative benefit is unknown.')
    .replace(/Laporkan pembanding[^.]*\./g, 'Report the comparator.')
    .replace('Cakupan bukti belum jelas', 'Scope is unclear')
    .replace('Evaluasi terbatas pada satu kota.', 'We evaluated one city.')
    .replace('Pakai istilah yang konsisten dengan abstrak.', 'Use consistent terms.')
    .replace('Selaraskan istilah tabel.', 'Align table terms.');
}

test('E08 consistent English or Indonesian, including appendix and empty markers', () => {
  ok(english(clean));
  const output = english(review);
  ok(output);
  ok(output + '\n## Appendix: Rewritten Abstract\nOne city.', source, 'Abstract');
  for (const [a,b] of dictionary) {
    const base = output.includes(b) ? output : english(clean);
    assert.ok(base.includes(b), b);
    assert.ok(checkReview(base.replace(b,a), source).errors.length, b);
  }
  bad(output.replace('*We', 'Contoh revisi: *We'), 'G2');
  bad(review.replace('*Evaluasi', 'Suggested revision: *Evaluasi'), 'G2');
});

test('G9 exact GFM labels, order, coverage, targets and G11 O limit', () => {
  const row = review.split('\n').find(l => l.startsWith('| O1'));
  const many = n => review.replace(row, Array.from({ length: n }, (_, i) =>
    row.replace('O1', 'O' + (i+1)).replace('lihat M1', i ? 'lihat M1' : 'batasi')).join('\n'))
    .replace('M1 (O1)', 'M1 (' + Array.from({length:n-1}, (_,i) => 'O' + (i+2)).join(', ') + ')')
    .replace('- [ ] **m1', '- [ ] **O1** — Batasi.\n- [ ] **m1');
  ok(many(3));
  ok(many(10));
  bad(many(11), 'G11');
  for (const output of [
    many(3).replace('O2, O3', 'O2, O2, O3'), many(3).replace('O2, O3', 'O3, O2'),
    many(3).replace('lihat M1', 'lihat M99'), many(3).replace('- [ ]', '1. [ ]'),
    many(3).replace('**O1**', '**O2**'), many(3).replace('| O3 |', '| O2 |'),
  ]) bad(output,'G9');
});

test('G1, G2, G8, G10 tone, approved sections and method names', () => {
  const draft = source + ' menarik sudah baik';
  ok(review.replace(span, '"menarik" · "sudah baik"'), draft);
  ok(clean.replace('Angka 1.250', '"menarik" dan "sudah baik"'),draft);
  bad('Terima kasih\n' + clean,'G1');
  bad(clean.replace('Abstrak', 'Abstrak menarik'),'G1');
  bad(clean + 'Semoga sukses!', 'G1');
  const one = clean + '## Lampiran: Abstrak Hasil Tulis Ulang\nIsi.';
  bad(one, 'G2');
  bad(one + '\nSemoga sukses!', 'G1', source, 'Abstrak');
  const two = one + '\n## Lampiran: Metode Hasil Tulis Ulang\nUji Tukey, CONSORT, ResNet-50.';
  ok(two,source,'Abstrak, Metode');
  bad(two,'G2',source,'Metode,Abstrak');
  bad(two.replace('Isi.', ''),'G10',source,'Abstrak,Metode');
  assert.ok(checkReview(two,source,'Abstrak,Metode').audit.some(e => e.check === 'G8'));
});

test('GFM continuation paragraphs and non-appreciative use of menarik', () => {
  ok(review.replace('Abstrak menjelaskan', 'Peneliti menarik kesimpulan tentang')
    .replace('belum dilaporkan.', 'belum dilaporkan.\n\n  x = 3\n  y = 4')
    .replace('dengan abstrak.', 'dengan abstrak.\n\n  | x | y |'));
  bad(review.replace('dengan abstrak.', 'dengan abstrak.\nTambahan.'), 'G2');
});

test('the published TSS example passes the same checker as worker reviews', () => {
  const skill = readFileSync(new URL('../SKILL.md', import.meta.url), 'utf8');
  const [input, output] = skill.split('## Contoh (Few-Shot')[1].split('**Output**:');
  const draft = input.split('draf berisi: *"')[1].split('"*')[0];
  const rendered = output.split('**Contoh mikro**')[0].trim().replace(/^> ?/gm, '');
  ok(rendered, draft);
});

test('v1.2.1 regression: BOM, CRLF source, fenced code block, and nested Mode parens', () => {
  ok('\uFEFF' + review, source.replace(/\n/g, '\r\n'));
  ok(review.replace('Laporkan pembanding yang diuji dengan protokol sama.',
    'Laporkan pembanding.\n\n  ```md\n  ## Bukan Heading Bagian\n  ```'));
  ok(review.replace('**Mode**: journal', '**Mode**: coursework (diminta pengguna, draf berformat jurnal (IMRaD))'));
});

test('v1.2.1 regression: whitespace-only E1/E2, ASCII quotes in source, and literal ellipsis typo', () => {
  bad(review.replace(absent, '[Absen di Draf] —  ; seharusnya di  '), 'G6');
  bad(review.replace(span, '"   "'), 'G6', source + '   ');
  ok(review.replace(span + ' · ' + absent, '"kata "uji" itu"'), source + ' kata "uji" itu');
  const lit = checkReview(review.replace(span, '"awal [...] salah"'), source + ' awal [...] benar');
  assert.ok(lit.errors.some(e => e.check === 'G6' && e.detail.includes('expected U+0062')));
});

test('v1.2.1 regression: proposal quotes, bold Contoh revisi, and pipe bypass', () => {
  const draftWithTerm = source + ' istilah uji';
  ok(review.replace('*Evaluasi terbatas pada satu kota.*', '*Evaluasi dibatasi.* Bukti yang dibutuhkan: definisi "istilah uji".'), draftWithTerm);
  bad(review.replace('*Evaluasi terbatas pada satu kota.*', '*"istilah uji" saja.*'), 'G6', draftWithTerm);
  bad(review.replace('*Evaluasi terbatas pada satu kota.*', '*Evaluasi dibatasi.* Bukti yang dibutuhkan: "bukan di sumber".'), 'G6', draftWithTerm);
  bad(review.replace('Laporkan pembanding yang diuji dengan protokol sama.', 'Laporkan pembanding. **Contoh revisi**: "Kalimat baru."'), 'G6');
  bad(review.replace('Laporkan pembanding yang diuji dengan protokol sama.', 'Laporkan pembanding. Contoh revisi: a | "Kalimat baru."'), 'G6');
});

test('v1.2.1 regression: table trailing spaces, escaped backslash pipe, and lihat m# / Lihat M#', () => {
  ok(review.replace('| *Evaluasi terbatas pada satu kota.* |', '| *Evaluasi terbatas pada satu kota.* | '));
  ok(review.replace('| "The method works in one city." |', '| "a \\\\\\| b" |'), source + ' a \\| b');
  ok(review.replace('lihat M1.', 'Lihat M1.'));
  ok(review.replace('lihat M1.', 'lihat m1.').replace('**M1 (O1)**', '**M1**').replace('- [ ] **m1**', '- [ ] **O1** — Batasi.\n- [ ] **m1**'));
  bad(review.replace('lihat M1.', 'lihat m99.'), 'G9');
  bad(review.replace('lihat M1.', 'see M1.'), 'G9');
});

test('v1.2.1 regression: G1 hidden closing/praise, prose ellipsis, and G7/G10 audit hooks', () => {
  bad(clean.replace('Angka 1.250', 'Secara keseluruhan sangat baik'), 'G1');
  bad(review.replace('Laporkan pembanding yang diuji dengan protokol sama.',
    'Laporkan pembanding.\n\n  - **Fake**: "hallucinated"'), 'G5');
  bad(review.replace('Laporkan pembanding yang diuji dengan protokol sama.',
    'Laporkan pembanding.\n\n  Semoga sukses!'), 'G1');
  const withEllipsisInProse = review.replace('Ukuran manfaat', 'Frasa "The method works[...]provisional." dan ukuran manfaat');
  ok(withEllipsisInProse);
  const vagueAudit = checkReview(review.replace('Laporkan pembanding yang diuji dengan protokol sama.', 'Perkuat metodologi.'), source);
  assert.deepEqual(vagueAudit.errors, []);
  assert.ok(vagueAudit.audit.some(a => a.check === 'G7'));
  const appAudit = checkReview(clean + '\n## Lampiran: Abstrak Hasil Tulis Ulang\nSesuai M1, ini teks baru.\n', source, 'Abstrak');
  assert.deepEqual(appAudit.errors, []);
  assert.ok(appAudit.audit.some(a => a.check === 'G10'));
});
