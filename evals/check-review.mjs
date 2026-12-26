import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const id = {
  headings: ['Vonis Editorial', 'Masalah Mayor (Blocker)', 'Tabel Overclaiming & Pernyataan Tanpa Bukti', 'Masalah Minor', 'Checklist Revisi'],
  empty: ['Tidak ada blocker.', 'Tidak ada klaim yang melampaui bukti.', 'Tidak ada masalah minor.', 'Tidak ada tindakan revisi.'],
  columns: ['ID', 'Kutipan dari Draf', 'Masalah', 'Usulan Pelunakan / Bukti yang Dibutuhkan'],
  fields: ['Kutipan', 'Masalah', 'Mengapa Penting', 'Perbaikan Konkret'],
  verdict: 'Vonis',
  appendix: name => '## Lampiran: ' + name + ' Hasil Tulis Ulang',
  absent: /^\[Absen di Draf\] — (?=[^;"`“”]*\S)[^;"`“”]+; seharusnya di (?=[^;"`“”]*\S)[^;"`“”]+$/u,
  link: 'lihat',
  foreign: /\b(?:Suggested revision:|Needed evidence:|see M\d+\b)|\[Absent in Draft\]/iu,
};
const en = {
  headings: ['Editorial Verdict', 'Major Issues (Blockers)', 'Overclaiming & Unsupported Statements Table', 'Minor Issues', 'Revision Checklist'],
  empty: ['No blockers.', 'No claims exceeding evidence.', 'No minor issues.', 'No revision actions.'],
  columns: ['ID', 'Quote from Draft', 'Issue', 'Suggested Softening / Needed Evidence'],
  fields: ['Quote', 'Issue', 'Why It Matters', 'Concrete Fix'],
  verdict: 'Verdict',
  appendix: name => '## Appendix: Rewritten ' + name,
  absent: /^\[Absent in Draft\] — (?=[^;"`“”]*\S)[^;"`“”]+; expected in (?=[^;"`“”]*\S)[^;"`“”]+$/u,
  link: 'see',
  foreign: /\b(?:Contoh revisi:|Bukti yang dibutuhkan:|lihat M\d+\b)|\[Absen di Draf\]/iu,
};

// Only ASCII quotes delimit spans. Smart quotes inside a span are source characters.
function splitOutside(value, delimiter) {
  const parts = [];
  let start = 0, quoted = false;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === '"') quoted = !quoted;
    if (!quoted && value.startsWith(delimiter, i)) {
      parts.push(value.slice(start, i));
      start = i + delimiter.length;
      i = start - 1;
    }
  }
  return [...parts, value.slice(start)];
}

function codepoint(char) {
  return char ? 'U+' + char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0') : 'EOF';
}

// Diagnostic only. Find a nearby source window, never normalize to make a match.
function difference(source, fragment) {
  const chars = [...fragment], text = [...source];
  let best = -1, start = 0;
  for (let i = 0; i < text.length; i++) {
    let score = 0;
    for (let j = 0; j < chars.length; j++) {
      if (chars[j] === text[i + j]) score++;
      if (score + chars.length - j - 1 <= best) break;
    }
    if (score > best) { best = score; start = i; }
    if (score === chars.length - 1) break;
  }
  const pos = chars.findIndex((char, j) => text[start + j] !== char);
  return 'kandidat terdekat, karakter ' + (pos + 1) + ': expected ' +
    codepoint(text[start + pos]) + ', got ' + codepoint(chars[pos]);
}

function matchesEllipsis(source, span) {
  const fragments = span.split('[...]');
  if (fragments.length < 2) return false;
  let offset = 0;
  for (let i = 0; i < fragments.length; i++) {
    let fragment = fragments[i];
    if (i) fragment = fragment.trimStart();
    if (i < fragments.length - 1) fragment = fragment.trimEnd();
    if (!fragment) return false;
    const index = source.indexOf(fragment, offset);
    if (index < 0) return false;
    offset = index + fragment.length;
  }
  return true;
}

function consumeModeParens(text) {
  let i = 0, groups = 0;
  while (text[i] === ' ' && text[i + 1] === '(' && groups < 2) {
    let depth = 0, j = i + 1;
    for (; j < text.length; j++) {
      if (text[j] === '(') depth++;
      else if (text[j] === ')') {
        depth--;
        if (!depth) break;
      }
    }
    if (depth !== 0 || !text.slice(i + 2, j).trim()) return -1;
    groups++;
    i = j + 1;
  }
  return i;
}

function unescapeTablePipe(cell) {
  return cell.replace(/(\\*)\|/g, (_, bs) => '\\'.repeat(Math.floor(bs.length / 2)) + '|');
}

export function checkReview(review, source, appendix, {requireLedger = false} = {}) {
  const errors = [], audit = [];
  const fail = (check, detail) => errors.push({ check, detail });
  const needsAudit = (check, detail) => audit.push({ check, detail });
  const normalizedSource = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const lines = review.replace(/^\uFEFF/, '').split(/\r?\n/);
  const positions = [];
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trimStart();
    const fenceMatch = /^(`{3,}|~{3,})/.exec(trimmed);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!fence) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length && !trimmed.slice(marker.length).trim()) fence = null;
      continue;
    }
    if (!fence && /^ {0,3}##(?:\s|$)/.test(lines[i])) positions.push(i);
  }
  const titles = positions.map(i => lines[i]);
  const lang = titles.includes('## 1. Editorial Verdict') ? en : id;
  const { empty, columns } = lang;
  const headings = lang.headings.map((title, i) => '## ' + (i + 1) + '. ' + title);
  const extras = appendix ? appendix.split(',').map(name => lang.appendix(name.trim())) : [];
  if (lines[0] !== headings[0]) fail('G1', 'Baris pertama tidak kanonis.');
  if (titles.slice(0, 5).join('\n') !== headings.join('\n')) {
    fail('G2', 'Urutan, bahasa atau judul lima bagian salah.');
    return { errors, audit };
  }
  if (titles.slice(5).join('\n') !== extras.join('\n')) {
    fail('G2', 'Heading tambahan tidak sesuai permintaan.');
    fail('G10', 'Lampiran tidak sesuai permintaan.');
  }
  const content = positions.map((pos, i) => lines.slice(pos + 1, positions[i + 1]).join('\n').trim());
  if (content.slice(5).some(body => !body)) fail('G10', 'Isi lampiran kosong.');

  const [verdict, ...rationale] = content[0].split('\n');
  const ledger = '**Variable Ledger**:';
  const count = review.split(ledger).length - 1;
  if (count || requireLedger) {
    const first = rationale.findIndex(line => line.trim());
    if (count !== 1 || !rationale[first]?.startsWith(ledger + ' ') ||
        !rationale[first].slice(ledger.length).trim()) {
      fail('G4', 'Variable Ledger wajib satu baris berisi data tepat sesudah vonis.');
    } else rationale.splice(first, 1);
  }
  const prefix = '**' + lang.verdict + '**: ';
  const verdictBody = verdict.startsWith(prefix) ? verdict.slice(prefix.length) : '';
  const modeMatch = /^(Accept|Minor Revision|Major Revision|Reject) · \*\*Mode\*\*: (coursework|thesis|journal)/.exec(verdictBody);
  const modeEnd = modeMatch ? consumeModeParens(verdictBody.slice(modeMatch[0].length)) : -1;
  if (!modeMatch || modeEnd < 0 ||
      !/^ · \*\*Domain\*\*: \S.*$/.test(verdictBody.slice(modeMatch[0].length + modeEnd))) {
    fail('G3', 'Baris vonis, mode, atau domain tidak kanonis.');
  }
  if (!rationale.join('').trim()) fail('G4', 'Rasional kosong.');
  else needsAudit('G4', 'Periksa tiga kalimat linguistik, singkatan, notasi dan desimal.');

  const prose = value => value.replace(/"([^"\n]+)"/g, (all, span) =>
    normalizedSource.includes(span) || matchesEllipsis(normalizedSource, span) ? '' : all);
  const body = prose(review.replace(/^\uFEFF/, ''));
  const praiseRe = /\b(?:menarik(?!\s+(?:kesimpulan|simpulan|inferensi|sampel|garis))|(?:sudah|sangat) baik|patut diapresiasi|bagus|hebat|interesting|excellent|great work|good job|well-written|solid work)\b/i;
  // Scope alone is neutral. Require an affirmative assessment in the same clause.
  const endorsement = /\bsecara keseluruhan\b,?\s+(?:(?:artikel|naskah|makalah|penelitian|tulisan)(?: ini)?\s+)?(?:sudah\s+|sangat\s+)?(?:baik|unggul|memuaskan|berkualitas|layak (?:terbit|diterbitkan|dipublikasikan|diterima)|direkomendasikan untuk terbit)\b/i;
  const closingRe = /\b(?:terima kasih|semoga (?:sukses|membantu|berhasil)|jangan ragu|silakan tanyakan|bila ada pertanyaan|selamat mengerjakan|good luck|thank you|hope this helps|feel free to|let me know|happy to help)\b/i;
  if (lang.foreign.test(body)) fail('G2', 'Marker berbeda bahasa.');
  const opening = prose(content[0]);
  if (praiseRe.test(opening) || endorsement.test(opening) || closingRe.test(prose([content[0], ...content.slice(4)].join('\n')))) {
    fail('G1', 'Pujian, pengantar atau penutup ramah.');
  }
  const contohRe = /\*{0,2}(?:Contoh revisi|Suggested revision)\*{0,2}\s*:\*{0,2}([^\n]*)/giu;
  for (const match of body.matchAll(contohRe)) {
    const segment = match[1].split(/(?:Bukti yang dibutuhkan|Needed evidence)\s*:/iu)[0];
    if (/["“”]/u.test(segment)) fail('G6', 'Usulan memakai kutip ganda.');
  }
  const vagueRe = /\b(?:perkuat metodologi|perdalam analisis|perjelas|tambahkan referensi|perbaiki penulisan|strengthen methodology|deepen analysis|clarify|add more references|improve writing|expand discussion)\b/giu;
  for (const match of prose([content[1], content[3], content[4]].join('\n')).matchAll(vagueRe)) {
    needsAudit('G7', 'Periksa potensi arahan kabur: ' + match[0]);
  }
  for (const [idx, appBody] of content.slice(5).entries()) {
    const leak = appBody.match(/\b(?:[Ll]ihat|[Ss]ee|[Ss]esuai|[Mm]erujuk)\s+(?:M|O|m)[1-9]\d*\b|\((?:M|O|m)[1-9]\d*\)/gu);
    if (leak) needsAudit('G10', `Lampiran ${idx + 1}: periksa potensi ID temuan dalam prosa siap sunting: ${[...new Set(leak)].join(', ')}`);
  }
  needsAudit('G8', 'Verifikasi sitasi dan angka eksternal. Nama metode seperti Tukey, CONSORT dan ResNet-50 dibolehkan.');

  function evidence(value, finding) {
    // Allow a single verbatim span containing literal ASCII double quotes if it matches source directly.
    if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
      const inner = value.slice(1, -1);
      if (inner.includes('"') && inner.trim() && normalizedSource.includes(inner)) {
        if (inner.trim().split(/\s+/).length > 40) fail('G6', finding + ': kutipan melebihi 40 kata.');
        return;
      }
    }
    for (const part of splitOutside(value, ' · ')) {
      if (lang.absent.test(part)) {
        needsAudit('G6', finding + ': periksa setiap elemen absen dan lokasi.');
        continue;
      }
      const quote = /^"([^"]+)"$/u.exec(part);
      if (!quote) {
        fail('G6', finding + ': bukti tidak kanonis (tanpa backtick): ' + part);
        continue;
      }
      const span = quote[1];
      if (!span.trim()) {
        fail('G6', finding + ': kutipan hanya berisi spasi.');
        continue;
      }
      if (span.trim().split(/\s+/).length > 40) fail('G6', finding + ': kutipan melebihi 40 kata.');
      if (normalizedSource.includes(span)) continue; // Includes literal [...].
      const fragments = span.split('[...]');
      let offset = 0;
      for (let i = 0; i < fragments.length; i++) {
        let fragment = fragments[i];
        if (i) fragment = fragment.trimStart();
        if (i < fragments.length - 1) fragment = fragment.trimEnd();
        const index = normalizedSource.indexOf(fragment, offset);
        if (!fragment || index < 0) {
          const reason = normalizedSource.includes('[...]') && fragments.length > 1
            ? difference(normalizedSource, span)
            : normalizedSource.includes(fragment) ? 'fragmen kosong atau urutan salah' : difference(normalizedSource, fragment);
          fail('G6', finding + ': ' + reason + ' — ' + part);
          break;
        }
        offset = index + fragment.length;
      }
      if (fragments.length > 1) needsAudit('G6', finding + ': periksa kesatuan rentang dan makna elipsis.');
    }
  }

  const ids = { M: [], O: [], m: [] };
  const linked = new Map();
  const pendingLinks = [];
  if (content[1] !== empty[0]) {
    for (const block of content[1].split(/\n(?=\*\*M\d+\. )/u)) {
      const allLines = block.trim().split(/\n+/);
      const indented = allLines.filter(line => /^  /.test(line));
      for (const extra of indented) {
        if (closingRe.test(prose(extra))) fail('G1', 'Penutup ramah tersembunyi di dalam blok mayor.');
        if (/^  - \*\*[^*]+\*\*:/.test(extra)) fail('G5', 'Label field tak kanonis berindentasi di blok mayor: ' + extra.trim());
      }
      // GFM continuation paragraphs can contain blank lines and indented equations/tables/bullets.
      const [title, ...fields] = allLines.filter(line => !/^  /.test(line));
      const major = /^\*\*(M[1-9]\d*)\. \S.*\*\*$/.exec(title);
      const labels = lang.fields.map(field => '- **' + field + '**: ');
      if (!major || fields.length !== 4 || !labels.every((label, i) =>
        fields[i].startsWith(label) && fields[i].slice(label.length).trim())) {
        fail('G5', 'Blok mayor tidak kanonis: ' + title);
        continue;
      }
      ids.M.push(major[1]);
      evidence(fields[0].slice(labels[0].length), major[1]);
    }
  }

  function tableRow(line) {
    const trimmed = line.replace(/[ \t]+$/, '');
    if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) return [];
    const inner = trimmed.slice(1, -1);
    const cells = [];
    let current = '', backslashes = 0;
    for (let i = 0; i < inner.length; i++) {
      const ch = inner[i];
      if (ch === '|' && backslashes % 2 === 0) {
        cells.push(current.trim());
        current = '';
        backslashes = 0;
        continue;
      }
      current += ch;
      backslashes = ch === '\\' ? backslashes + 1 : 0;
    }
    cells.push(current.trim());
    return cells;
  }
  function hasDisallowedProposalQuote(proposal) {
    if (/[“”]/u.test(proposal)) return true;
    const italicSegments = proposal.match(/\*[^*\n]+\*/gu) || [];
    if (italicSegments.some(seg => /"/u.test(seg))) return true;
    const quoteCount = (proposal.match(/"/g) || []).length;
    if (quoteCount % 2 !== 0) return true;
    // Outside italicized proposed sentences, allow straight quotes only for verbatim source terms (SKILL.md #2).
    const outsideItalic = proposal.replace(/\*[^*\n]+\*/gu, '');
    for (const match of outsideItalic.matchAll(/"([^"\n]+)"/gu)) {
      if (!normalizedSource.includes(match[1])) return true;
    }
    return false;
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
      evidence(unescapeTablePipe(quote), id);
      if (hasDisallowedProposalQuote(proposal)) fail('G6', `${id}: tanda kutip ganda pada kolom usulan.`);
      for (const match of prose(problem).matchAll(/\b(lihat|see)\s+([Mm]\d+)\b/giu)) {
        pendingLinks.push({ id, raw: match[0], keyword: match[1], target: match[2] });
      }
    }
  }
  if (content[3] !== empty[2]) {
    let hasMinor = false;
    for (const line of content[3].split('\n').filter(Boolean)) {
      if (hasMinor && /^  (?!- \*\*m\d+\.)/.test(line)) {
        if (closingRe.test(prose(line))) fail('G1', 'Penutup ramah tersembunyi di dalam butir minor.');
        continue;
      }
      const minor = /^- \*\*(m[1-9]\d*)\. .+?\*\* — (.+)$/u.exec(line);
      const [proof, ...action] = minor ? splitOutside(minor[2], ' → ') : [];
      if (!minor || !action.join('').trim()) {
        fail('G2', 'Butir minor tidak kanonis: ' + line);
        continue;
      }
      hasMinor = true;
      ids.m.push(minor[1]);
      evidence(proof, minor[1]);
    }
  }
  for (const { id, raw, keyword, target } of pendingLinks) {
    const isMinorRef = target.startsWith('m');
    if (keyword.toLowerCase() !== lang.link || (isMinorRef ? !ids.m.includes(target) : !ids.M.includes(target))) {
      fail('G9', id + ': rujukan ' + (isMinorRef ? 'minor' : 'mayor') + ' tidak valid: ' + raw);
    } else if (!isMinorRef && (!linked.has(id) || ids.M.indexOf(target) < ids.M.indexOf(linked.get(id)))) {
      linked.set(id, target);
    }
  }
  if (ids.M.length > 7 || ids.O.length > 10 || ids.m.length > 10) fail('G11', 'Batas M/O/m 7/10/10 terlampaui.');
  for (const [prefix, group] of Object.entries(ids)) {
    if (group.some((id, index) => id !== `${prefix}${index + 1}`)) fail('G9', `ID ${prefix} tidak unik atau tidak berurutan.`);
  }

  const expected = [
    ...ids.M.map(major => {
      const children = ids.O.filter(o => linked.get(o) === major);
      return children.length ? major + ' (' + children.join(', ') + ')' : major;
    }),
    ...ids.O.filter(o => !linked.has(o)),
    ...ids.m,
  ];
  const actual = content[4].split('\n').filter(Boolean);
  if (expected.length ? actual.length !== expected.length || expected.some((label, i) => {
    const start = '- [ ] **' + label + '** — ';
    return !actual[i].startsWith(start) || !actual[i].slice(start.length).trim();
  }) : content[4] !== empty[3]) {
    fail('G9', 'Urutan checklist GFM: ' + (expected.join(' / ') || empty[3]));
  }
  return { errors, audit };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const [review, source, appendix] = args.filter(arg => arg !== '--fallback');
  if (!review || !source) throw new Error('Penggunaan: node evals/check-review.mjs <output.md> <draf> [bagian1,bagian2] [--fallback]');
  const result = checkReview(readFileSync(review, 'utf8'), readFileSync(source, 'utf8'), appendix,
    { requireLedger: args.includes('--fallback') });
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  if (result.errors.length) process.exitCode = 1;
}
