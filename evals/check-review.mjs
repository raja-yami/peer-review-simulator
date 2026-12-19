import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const headings = [
  '## 1. Vonis Editorial',
  '## 2. Masalah Mayor (Blocker)',
  '## 3. Tabel Overclaiming & Pernyataan Tanpa Bukti',
  '## 4. Masalah Minor',
  '## 5. Checklist Revisi',
];
const empty = [
  'Tidak ada blocker.',
  'Tidak ada klaim yang melampaui bukti.',
  'Tidak ada masalah minor.',
  'Tidak ada tindakan revisi.',
];
const columns = ['ID', 'Kutipan dari Draf', 'Masalah', 'Usulan Pelunakan / Bukti yang Dibutuhkan'];
const idPattern = /^(?:M|O|m)[1-9]\d*$/;

// Posisi dipertahankan setelah setiap fragmen agar pencocokan tidak mundur.
function containsOrdered(source, fragments) {
  let offset = 0;
  for (const fragment of fragments) {
    const index = source.indexOf(fragment, offset);
    if (index === -1) return false;
    offset = index + fragment.length;
  }
  return true;
}

export function checkReview(review, source, appendix) {
  const errors = [];
  const audit = [];
  const fail = (check, detail) => errors.push({ check, detail });
  const needsAudit = (check, detail) => audit.push({ check, detail });
  const sections = review.split(/\r?\n/);
  const sectionHeadings = sections.filter((line) => /^ {0,3}##(?:[ \t]|$)/.test(line));
  const expectedHeadings = appendix ? [...headings, `## Lampiran: ${appendix} Hasil Tulis Ulang`] : headings;
  if (sections[0] !== headings[0]) fail('G1', 'Baris pertama tidak kanonis.');
  if (sectionHeadings.slice(0, 5).join('\n') !== headings.join('\n')) fail('G2', 'Urutan atau judul lima bagian salah.');
  if (sectionHeadings.slice(5).join('\n') !== expectedHeadings.slice(5).join('\n')) fail('G10', 'Lampiran atau heading tambahan tidak sesuai permintaan.');
  const positions = headings.map((heading) => sections.indexOf(heading));
  if (positions.some((position, i) => position < 0 || (i > 0 && position <= positions[i - 1]))) {
    needsAudit('G5/G6/G9/G11', 'Bagian tidak dapat dipisahkan secara andal.');
    return { errors, audit };
  }
  const content = positions.map((position, i) => {
    const end = positions[i + 1] ?? (appendix ? sections.indexOf(expectedHeadings[5]) : -1);
    return sections.slice(position + 1, end === -1 ? undefined : end).join('\n').trim();
  });
  if (appendix && !sections.slice(sections.indexOf(expectedHeadings[5]) + 1).join('\n').trim()) {
    fail('G10', 'Isi lampiran kosong.');
  }
  const [verdict, ...rationale] = content[0].split('\n');
  if (!/^\*\*Vonis\*\*: (?:Accept|Minor Revision|Major Revision|Reject) · \*\*Mode\*\*: (?:coursework|thesis|journal)(?: \([^()]+\))? · \*\*Domain\*\*: \S[^\n]*$/.test(verdict)) {
    fail('G3', 'Baris vonis, mode, atau domain tidak kanonis.');
  }
  if (!rationale.join('').trim()) fail('G4', 'Rasional kosong.');
  else needsAudit('G4', 'Hitung kalimat linguistik dengan memperhatikan singkatan, notasi, dan desimal.');

  function evidence(value, id) {
    // Markdown table escaping is syntactic. The rendered pipe is the source character.
    const text = value.replaceAll('\\|', '|');
    const parts = text.trim().split(/\s+·\s+(?=(?:`?\[Absen di Draf\]|["“]))/u);
    for (const part of parts) {
      const label = part.startsWith('`') && part.endsWith('`') ? part.slice(1, -1) : part;
      if (/^\[Absen di Draf\] — [^;`\n]+; seharusnya di [^`\n]+$/u.test(label)) {
        needsAudit('G6', `${id}: periksa elemen absen dan lokasi.`);
        continue;
      }
      const quote = /^(?:"(.+)"|“(.+)”)$/us.exec(part);
      if (!quote) {
        fail('G6', `${id}: area bukti tidak dapat diurai: ${part}`);
        continue;
      }
      const fragments = (quote[1] ?? quote[2]).split('[...]');
      if (fragments.length > 1) {
        for (let i = 0; i < fragments.length; i++) {
          // Spasi penyaji elipsis bukan bagian dari fragmen di sisi penanda.
          if (i > 0) fragments[i] = fragments[i].trimStart();
          if (i < fragments.length - 1) fragments[i] = fragments[i].trimEnd();
        }
      }
      if (fragments.some((fragment) => !fragment) || !containsOrdered(source, fragments)) {
        fail('G6', `${id}: kutipan atau urutan fragmen berbeda dari sumber: ${part}`);
      } else if (fragments.length > 1) {
        needsAudit('G6', `${id}: periksa kesatuan rentang dan makna elipsis.`);
      }
    }
  }

  const ids = { M: [], O: [], m: [] };
  const linked = new Map();
  if (content[1] !== empty[0]) {
    const blocks = content[1].split(/\n(?=\*\*M\d+\. )/u);
    for (const block of blocks) {
      const match = /^\*\*(M[1-9]\d*)\. \S[^\n]*\*\*\n\n?- \*\*Kutipan\*\*: (\S[^\n]*)\n- \*\*Masalah\*\*: \S[^\n]*(?:\n  [^\n]+)*\n- \*\*Mengapa Penting\*\*: \S[^\n]*(?:\n  [^\n]+)*\n- \*\*Perbaikan Konkret\*\*: \S[^\n]*(?:\n  [^\n]+)*$/u.exec(block.trim());
      if (!match) {
        fail('G5', `Blok mayor tidak kanonis: ${block.split('\n')[0]}`);
        needsAudit('G6', 'Audit bukti blok mayor yang gagal diurai.');
        continue;
      }
      ids.M.push(match[1]);
      evidence(match[2], match[1]);
    }
  }

  function tableRow(line) {
    if (!line.startsWith('|') || !line.endsWith('|')) return [];
    return line.slice(1, -1).split(/(?<!\\)\|/u).map((cell) => cell.trim());
  }
  if (content[2] !== empty[1]) {
    const [header, separator, ...rows] = content[2].split('\n');
    const rules = tableRow(separator ?? '');
    if (tableRow(header).join('|') !== columns.join('|') || rules.length !== 4 ||
        !rules.every((rule) => /^:?-{2,}:?$/.test(rule)) || !rows.length) {
      fail('G2', 'Tabel overclaim tidak kanonis.');
    }
    for (const line of rows) {
      const cells = tableRow(line);
      const [id, quote, problem, proposal] = cells;
      if (cells.length !== 4 || !/^O[1-9]\d*$/.test(id) || !quote || !problem || !proposal) {
        fail('G2', `Baris overclaim rusak: ${line}`);
        needsAudit('G6', 'Audit bukti baris overclaim yang gagal diurai.');
        continue;
      }
      ids.O.push(id);
      evidence(quote, id);
      if (/["“”]/u.test(proposal)) fail('G6', `${id}: tanda kutip ganda pada kolom usulan.`);
      const targets = [...problem.matchAll(/\blihat (M[1-9]\d*)\b/giu)].map((match) => match[1]);
      if (targets.length) {
        if (targets.some((target) => !ids.M.includes(target))) {
          fail('G9', `${id}: rujukan mayor tidak dikenal.`);
        }
        linked.set(id, targets);
      }
    }
  }
  if (content[3] !== empty[2]) {
    for (const line of content[3].split('\n').filter(Boolean)) {
      const minor = /^- \*\*(m[1-9]\d*)\. .+?\*\* — (.+?) → \S.*$/u.exec(line);
      if (!minor) {
        fail('G2', `Butir minor tidak kanonis: ${line}`);
        needsAudit('G6', 'Audit bukti butir minor yang gagal diurai.');
        continue;
      }
      ids.m.push(minor[1]);
      evidence(minor[2], minor[1]);
    }
  }
  if (ids.M.length > 7 || ids.m.length > 10) fail('G11', 'Batas mayor/minor terlampaui.');
  for (const [prefix, group] of Object.entries(ids)) {
    if (group.some((id, index) => id !== `${prefix}${index + 1}`)) fail('G9', `ID ${prefix} tidak unik atau tidak berurutan.`);
  }

  const actual = content[4] === empty[3] ? [] : content[4].split('\n').filter(Boolean).map((line) => {
    const [, label] = /^(?:[1-9]\d*\.|-) \[ \] (\*\*[^*]+\*\*(?:\s*[,/+]\s*\*\*[^*]+\*\*)*) — \S.*$/u.exec(line) ?? [];
    const normalized = label?.replaceAll('**', '')
      .replace(/^(M[1-9]\d*) \((O[1-9]\d*(?:, O[1-9]\d*)*)\)$/u, '$1, $2')
      .split(/\s*[,/+]\s*/u).join(', ');
    if (!normalized || !normalized.split(', ').every((id) => idPattern.test(id))) fail('G9', `Baris checklist tidak kanonis: ${line}`);
    return normalized;
  });
  const parent = new Map();
  for (const [id, targets] of linked) {
    const groups = actual.filter((label) => label?.split(', ').includes(id));
    const candidates = groups.map((label) => label.split(', ')[0]);
    if (candidates.length !== 1 || !targets.includes(candidates[0])) {
      fail('G9', `${id}: masukkan sekali pada salah satu baris mayor yang dirujuk.`);
    }
    parent.set(id, targets.includes(candidates[0]) ? candidates[0] : targets[0]);
  }
  const expected = [
    ...ids.M.map((id) => [id, ...ids.O.filter((overclaim) => parent.get(overclaim) === id)].join(', ')),
    ...ids.O.filter((id) => !linked.has(id)),
    ...ids.m,
  ];
  if (JSON.stringify(actual) !== JSON.stringify(expected) || (!expected.length && content[4] !== empty[3])) {
    fail('G9', `Checklist harus memuat kelompok ID dalam urutan: ${expected.join(' / ') || empty[3]}`);
  }
  return { errors, audit };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [, , review, source, appendix] = process.argv;
  if (!review || !source) throw new Error('Penggunaan: node evals/check-review.mjs <output.md> <draf> [nama lampiran]');
  const result = checkReview(readFileSync(review, 'utf8'), readFileSync(source, 'utf8'), appendix);
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  if (result.errors.length) process.exitCode = 1;
}
