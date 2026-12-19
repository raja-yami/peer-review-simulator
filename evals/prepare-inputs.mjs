import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const output = process.argv[2];
if (!output) throw new Error('Penggunaan: node evals/prepare-inputs.mjs <direktori-baru>');
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const suite = await read('test-cases.md');
const skill = await read('../SKILL.md');
const domain = await read('../references/domain-checks.md');
const modes = ['coursework', 'thesis', 'journal'];
const bypassCases = new Set(['5', '10']);
const rubrics = Object.fromEntries(await Promise.all(
  modes.map(async (mode) => [mode, await read(`../references/rubric-${mode}.md`)]),
));
const cases = [...suite.matchAll(/^## Kasus (\d+) —[^\r\n]+\r?\n\r?\n\*\*Input Prompt\*\*\r?\n```text\r?\n([\s\S]*?)\r?\n```/gm)];
if (cases.length !== 10 || cases.some((entry, i) => Number(entry[1]) !== i + 1)) {
  throw new Error('Sepuluh input utama tidak ditemukan dalam urutan kanonis.');
}

const target = resolve(output);
await mkdir(target);
for (const configuration of ['fallback', 'full']) {
  for (const [, number, prompt] of cases) {
    const dir = join(target, configuration, `K${number}`);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'SKILL.md'), skill);
    const fixture = /^\[isi evals\/fixtures\/(draft-[\w-]+\.md)\]$/m.exec(prompt);
    const draft = fixture && (await read(`fixtures/${fixture[1]}`))
      .replace(/^<!-- FIXTURE[^\r\n]*-->\r?\n/gm, '');
    const input = fixture
      ? prompt.replace(fixture[0], () => draft)
      : prompt;
    await writeFile(join(dir, 'input.txt'), input);
    if (draft) await writeFile(join(dir, 'source.txt'), draft);
    if (number === '9') await writeFile(join(dir, 'source.txt'), prompt.split(/\r?\n\r?\n/)[1]);
    if (configuration === 'full' && !bypassCases.has(number)) {
      const ref = join(dir, 'references');
      await mkdir(ref);
      for (const mode of modes) {
        await writeFile(join(ref, `rubric-${mode}.md`), rubrics[mode]);
      }
      await writeFile(join(ref, 'domain-checks.md'), domain);
    }
  }
}
