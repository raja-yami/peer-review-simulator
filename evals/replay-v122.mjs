// Jalankan setelah prepare-inputs.mjs. Tidak mengirim prompt atau mengubah hasil.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkReview } from './check-review.mjs';

const root = process.argv[2];
if (!root) throw new Error('Penggunaan: node evals/replay-v122.mjs <paket>');
const base = fileURLToPath(new URL('./runs/v1.2.2/', import.meta.url));
const read = f => readFileSync(f, 'utf8');
const hash = f => createHash('sha256').update(readFileSync(f)).digest('hex');
const current = JSON.parse(read(join(root, 'manifest.json')));
const repo = fileURLToPath(new URL('../', import.meta.url));
const finalManifest = JSON.parse(read(join(base, 'final', 'manifest.json')));
assert.deepEqual(current, finalManifest);
for (const [file, digest] of Object.entries(finalManifest.files)) {
  assert.equal(hash(join(repo, file)), digest, file);
}
const sections = { K6: 'Abstrak', E10: 'Kesimpulan', E16: 'Abstrak', E26: 'Abstract' };

for (const stage of ['awal', 'final']) {
  const dir = stage === 'awal' ? base : join(base, stage);
  const expected = JSON.parse(read(join(dir, 'manifest.json')));
  if (stage === 'awal') {
    assert.equal(hash(join(base, 'skill-awal.txt')), expected.files['SKILL.md']);
    expected.files['SKILL.md'] = current.files['SKILL.md'];
  }
  assert.deepEqual(current, expected);
  const { results, sessions } = JSON.parse(read(join(dir, 'checks.json')));
  const scorecard = read(join(dir, 'scorecard.md'));
  assert.equal(sessions, stage === 'awal' ? 36 : 12);
  assert.equal(Object.keys(results).length, sessions);
  let passed = 0, skipped = 0;
  for (const [name, record] of Object.entries(results)) {
    const [profile, id] = name.slice(0, -3).split('/');
    const response = join(dir, name);
    assert.ok(scorecard.includes('[' + record.status + '](' + name + ')'), name);
    const other = profile === 'full' ? 'fallback' : 'full';
    assert.ok(results[other + '/' + id + '.md'], name);
    assert.equal(hash(response), record.sha256, name);
    assert.equal(hash(join(root, profile, id, 'input.txt')), current.cases[id].input);
    if (!current.cases[id].source) {
      assert.equal(record.status, 'n/a');
      skipped++;
      continue;
    }
    const source = join(root, 'evaluator', id, 'source.txt');
    assert.equal(hash(source), current.cases[id].source);
    const { errors } = checkReview(read(response), read(source), sections[id]);
    assert.deepEqual(errors, record.errors, name);
    const status = [...new Set(errors.map(e => e.check))].join('/') || 'Lulus';
    assert.equal(status, record.status, name);
    if (!errors.length) passed++;
  }
  console.log(stage, passed, 'lulus teknis dari', sessions - skipped, 'review,', skipped, 'bypass');
}
