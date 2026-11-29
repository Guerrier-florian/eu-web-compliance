import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const scanner = path.resolve(__dirname, '../skills/eu-web-compliance/scripts/audit-compliance.mjs');

function runScannerWithFixture(filename, content) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eu-compliance-test-'));
  try {
    fs.writeFileSync(path.join(dir, filename), content, 'utf8');
    try {
      const stdout = execFileSync(process.execPath, [scanner, dir], { encoding: 'utf8' });
      return { exitCode: 0, stdout };
    } catch (err) {
      return { exitCode: err.status ?? 1, stdout: err.stdout?.toString() ?? '', stderr: err.stderr?.toString() ?? '' };
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('positive fixture: <label for="email"> matches <input id="email">', () => {
  const res = runScannerWithFixture('valid-for.html', `
    <form>
      <label for="email">Email</label>
      <input id="email" type="email" />
    </form>
  `);
  assert.equal(res.exitCode, 0);
  assert.match(res.stdout, /Blocker: 0 \| High: 0 \| Medium: 0/);
  assert.match(res.stdout, /Clean-file rate: 100% \(1\/1 files without heuristic static findings; not a compliance or runtime pass\)/);
});

test('positive fixture: JSX <label htmlFor="email"> matches <input id="email"> regardless of order', () => {
  const res = runScannerWithFixture('valid-jsx.tsx', `
    export function Form() {
      return (
        <div>
          <input id="email" type="email" />
          <label htmlFor="email">Email</label>
        </div>
      );
    }
  `);
  assert.equal(res.exitCode, 0);
  assert.match(res.stdout, /Blocker: 0/);
});

test('positive fixture: <input> wrapped inside <label> is accepted', () => {
  const res = runScannerWithFixture('valid-wrapped.html', `
    <label>Email <input type="email" /></label>
  `);
  assert.equal(res.exitCode, 0);
  assert.match(res.stdout, /Blocker: 0/);
});

test('positive fixture: <input> with aria-label or aria-labelledby is accepted', () => {
  const res = runScannerWithFixture('valid-aria.html', `
    <input type="search" aria-label="Search" />
    <span id="lbl">Name</span>
    <input type="text" aria-labelledby="lbl" />
  `);
  assert.equal(res.exitCode, 0);
  assert.match(res.stdout, /Blocker: 0/);
});

test('negative fixture: <label for="other"> wrapping <input id="email"> reports EAA-BLOCKER (for takes precedence)', () => {
  const res = runScannerWithFixture('wrapped-mismatch-for.html', `
    <label for="other">Email <input id="email" type="email"></label>
  `);
  assert.equal(res.exitCode, 1);
  assert.match(res.stdout, /\[EAA-BLOCKER\] Associate the input with a label\./);
  assert.match(res.stdout, /Blocker: 1/);
  assert.match(res.stdout, /Clean-file rate: 0% \(0\/1 files without heuristic static findings; not a compliance or runtime pass\)/);
});

test('negative fixture: <input id="email"> with <label for="other"> reports EAA-BLOCKER', () => {
  const res = runScannerWithFixture('mismatch-for.html', `
    <form>
      <label for="other">Email</label>
      <input id="email" type="email" />
    </form>
  `);
  assert.equal(res.exitCode, 1);
  assert.match(res.stdout, /\[EAA-BLOCKER\] Associate the input with a label\./);
  assert.match(res.stdout, /Blocker: 1/);
  assert.match(res.stdout, /Clean-file rate: 0% \(0\/1 files without heuristic static findings; not a compliance or runtime pass\)/);
});

test('negative fixture: <input id="email"> with no <label> at all reports EAA-BLOCKER', () => {
  const res = runScannerWithFixture('missing-label.html', `
    <input id="email" type="email" />
  `);
  assert.equal(res.exitCode, 1);
  assert.match(res.stdout, /\[EAA-BLOCKER\] Associate the input with a label\./);
});

test('negative fixture: <input> without id or aria-label reports EAA-BLOCKER', () => {
  const res = runScannerWithFixture('bare-input.html', `
    <input type="text" />
  `);
  assert.equal(res.exitCode, 1);
  assert.match(res.stdout, /\[EAA-BLOCKER\] Associate the input with a label\./);
});
