import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const repoRoot = path.resolve(import.meta.dirname, '..');
const publicStatusDir = path.join(repoRoot, 'public', 'status');

const financeMetricFields = new Set([
  'gross_sales',
  'refunds_discounts',
  'net_sales',
  'labor',
  'cogs',
  'equipment',
  'payment_fees',
  'overhead_allocation',
  'net_profit',
  'net_profit_margin',
  'profit_share_pool',
]);

async function readPublicStatusJsonFiles() {
  const entries = await readdir(publicStatusDir, { withFileTypes: true });
  return Promise.all(
    entries
      .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
      .map(async (entry) => {
        const filePath = path.join(publicStatusDir, entry.name);
        const content = await readFile(filePath, 'utf8');
        return { name: entry.name, filePath, data: JSON.parse(content) };
      }),
  );
}

test('public finance status files are explicitly marked as example-only', async () => {
  const publicStatusFiles = await readPublicStatusJsonFiles();
  const financeStatusFiles = publicStatusFiles.filter(({ data }) => data.module === 'cain-union-finance');

  assert.ok(financeStatusFiles.length > 0, 'expected at least one public Cain Union finance status example');

  for (const { name, data } of financeStatusFiles) {
    assert.match(name, /\.example\.json$/, 'public finance status files must use .example.json filenames');
    assert.equal(data.visibility, 'public-example-only');
    assert.equal(data.example_only, true);
    assert.match(data.data_policy, /fake|null|example/i);
    assert.match(data.internal_feed_policy, /authenticated|internal/i);
  }
});

test('public/status does not contain committed numeric finance metrics', async () => {
  const publicStatusFiles = await readPublicStatusJsonFiles();
  const violations = [];

  for (const { name, data } of publicStatusFiles) {
    for (const [centerIndex, profitCenter] of (data.profit_centers ?? []).entries()) {
      for (const [field, value] of Object.entries(profitCenter)) {
        if (financeMetricFields.has(field) && typeof value === 'number') {
          violations.push(`${name} profit_centers[${centerIndex}].${field}=${value}`);
        }
      }
    }
  }

  assert.deepEqual(violations, [], 'public/status must not commit real numeric finance metrics');
});
