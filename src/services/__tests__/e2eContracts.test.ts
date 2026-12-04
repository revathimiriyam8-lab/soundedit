import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('Phase 10 E2E critical-path spec & route parity (PR 097)', () => {
  it('verifies Playwright config, critical-path E2E spec, and referenced server health/capabilities routes exist', () => {
    const root = process.cwd();
    const configSrc = fs.readFileSync(path.join(root, 'playwright.config.ts'), 'utf8');
    const specSrc = fs.readFileSync(path.join(root, 'tests/e2e/daw-critical-path.spec.ts'), 'utf8');
    const serverSrc = fs.readFileSync(path.join(root, 'server.ts'), 'utf8');

    assert.ok(configSrc.includes('/api/health'));
    assert.ok(specSrc.includes("test.describe('SoundForge DAW Critical Paths'"));
    assert.ok(specSrc.includes('/api/capabilities'));
    assert.ok(serverSrc.includes("app.get('/api/health'"));
    assert.ok(serverSrc.includes("app.get('/api/version'"));
    assert.ok(serverSrc.includes("app.get('/api/capabilities'"));
  });
});

describe('Phase 10 CI matrix contract (PR 099)', () => {
  it('defines GitHub Actions CI matrix covering Node and Python test suites', () => {
    const ciPath = path.join(process.cwd(), '.github/workflows/ci.yml');
    const ciSrc = fs.readFileSync(ciPath, 'utf8');
    assert.ok(ciSrc.includes('node-matrix:'));
    assert.ok(ciSrc.includes('python-matrix:'));
    assert.ok(ciSrc.includes('npm run lint'));
    assert.ok(ciSrc.includes('npm test'));
    assert.ok(ciSrc.includes('npm run build'));
    assert.ok(ciSrc.includes('pytest -v python_backend/tests/'));
  });
});
