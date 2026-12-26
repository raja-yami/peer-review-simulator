import { readFile, mkdir, writeFile, cp } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const standalone = process.argv.includes('--standalone');
const output = process.argv.slice(2).find(arg => arg !== '--standalone');
if (!output) throw new Error('Penggunaan: node evals/prepare-inputs.mjs <direktori-baru>');
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const suite = await read('test-cases.md');
const skill = await read('../SKILL.md');
const domain = await read('../references/domain-checks.md');
const modes = ['coursework', 'thesis', 'journal'];
const bypassCases = new Set(['K5', 'K10', 'E09', 'E22a', 'E22b']);
const rubrics = Object.fromEntries(await Promise.all(
  modes.map(async (mode) => [mode, await read(`../references/rubric-${mode}.md`)]),
));
const cases = [...suite.matchAll(/^## Kasus (\d+) —[^\r\n]+\r?\n\r?\n\*\*Input Prompt\*\*\r?\n```text\r?\n([\s\S]*?)\r?\n```/gm)];
if (cases.length !== 10 || cases.some((entry, i) => Number(entry[1]) !== i + 1)) {
  throw new Error('Sepuluh input utama tidak ditemukan dalam urutan kanonis.');
}

const edge = await read('edge-cases.md');
const inputs = cases.map(([, number, prompt]) => ['K' + number, prompt]);
for (const line of edge.split(/\r?\n/)) {
  if (!line.startsWith('| E')) continue;
  const [, id, input, expectation, end] = line.split(/(?<!\\)\|/).map(cell => cell.trim());
  if (!expectation || end !== '') throw new Error('Baris edge rusak: ' + line);
  const num = Number(/^E(\d+)/.exec(id)?.[1] ?? NaN);
  if (num >= 5 && id !== 'E13') inputs.push([id, input.replaceAll('\\|', '|')]);
}
const expected = 'E05 E06 E07 E08 E09 E10 E11 E12 E14 E15 E16 E17a E17b E18 E19 E20 E21 E22a E22b';
if (inputs.slice(10).map(([id]) => id).join(' ') !== expected) throw new Error('Daftar edge tidak lengkap.');

const target = resolve(output);
await mkdir(target);
async function prepare(dir, profile, prompt, source, filename) {
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'SKILL.md'), skill);
  await writeFile(join(dir, 'input.txt'), prompt);
  if (standalone && source) await writeFile(join(dir, filename), source);
  if (profile === 'full' && source) {
    const ref = join(dir, 'references');
    await mkdir(ref);
    for (const mode of modes) await writeFile(join(ref, 'rubric-' + mode + '.md'), rubrics[mode]);
    await writeFile(join(ref, 'domain-checks.md'), domain);
    if (standalone) await cp(new URL('../scripts/', import.meta.url), join(dir, 'scripts'), { recursive: true });
  }
}
for (const [id, prompt] of inputs) {
  const fixture = /^\[isi evals\/fixtures\/(draft-[\w-]+\.md)\]$/m.exec(prompt);
  const draft = fixture && (await read(`fixtures/${fixture[1]}`))
    .replace(/^<!-- FIXTURE[\s\S]*?-->\r?\n?/gm, '');
  const input = draft ? prompt.replace(fixture[0], () => draft) : prompt;
  if (/FIXTURE EVALUASI|evals\/fixtures\//.test(input)) throw new Error('Metadata: ' + id);
  let source, instruction = input;
  if (!bypassCases.has(id)) {
    const start = id === 'K9' ? input.indexOf('Abstract.') : input.search(/\*\*[A-Z][^*\n]*\.\*\*/);
    if (!draft && start < 0) throw new Error('Batas sumber hilang: ' + id);
    const evaluator = join(target, 'evaluator', id);
    await mkdir(evaluator, { recursive: true });
    source = draft || input.slice(start);
    if (standalone) instruction = draft ? prompt.replace(fixture[0], '').trim() : input.slice(0, start).trim();
    await writeFile(join(evaluator, 'source.txt'), source);
  }
  for (const profile of ['fallback', 'full']) {
    const dir = join(target, profile, id);
    await prepare(dir, profile, instruction, source, draft ? 'draft.md' : 'draft.txt');
  }
}
if (standalone) {
  for (const {id, text, mode} of JSON.parse(await read('fixtures/all-majors.json'))) {
    for (const profile of ['full', 'fallback']) {
      await prepare(join(target, 'all-majors', id, profile), profile, 'Review mode ' + mode + '.', text, 'draft.md');
    }
  }
}
console.log(`${inputs.length} paket per profil di ${target}`);
