import { test, expect, chromium, type BrowserContext } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * E2E test for the Forest companion — Milestone 1.
 *
 * This test loads the extension into a real Chrome instance, navigates
 * to a fixture page served on localhost, and verifies:
 *   1. The <forest-companion> element is injected
 *   2. The scene renders (SVG, palette applied)
 *   3. Triggering a synthetic interaction (via the debug keyboard
 *      shortcut) causes a line to appear
 *   4. prefers-reduced-motion is respected
 *
 * STATUS: skipped in M1. Headless-Chrome + extension loading has
 * known flakiness that requires more setup (visible headed mode,
 * specific Chromium flags, non-CI environment). For M1, manual
 * verification is the gate — see the README "Load into Chrome"
 * section. The E2E suite will be revived in M2 alongside real
 * detection, where the additional plumbing is justified.
 *
 * The fixture page is served by tests/e2e/server.mjs on
 * http://localhost:4733/. The localhost URL pattern is included in
 * the manifest for dev/test only — it should be removed before
 * Chrome Web Store submission.
 */

const FIXTURE_URL = 'http://localhost:4733/fixture.html';

async function loadExtension(): Promise<BrowserContext> {
  const distPath = path.resolve(__dirname, '../../dist');
  return chromium.launchPersistentContext('', {
    headless: true,
    args: [
      `--disable-extensions-except=${distPath}`,
      `--load-extension=${distPath}`,
      '--no-sandbox',
    ],
  });
}

test.describe.skip('companion (skipped in M1; manual verification only)', () => {
  test('the companion appears on a matching page', async () => {
    const ctx = await loadExtension();
    const page = await ctx.newPage();
    await page.goto(FIXTURE_URL);
    await page.waitForSelector('forest-companion', { timeout: 5000 });
    const exists = await page.locator('forest-companion').count();
    expect(exists).toBe(1);
    await ctx.close();
  });

  test('the scene SVG renders inside the shadow root', async () => {
    const ctx = await loadExtension();
    const page = await ctx.newPage();
    await page.goto(FIXTURE_URL);
    await page.waitForSelector('forest-companion');
    const hasScene = await page.locator('forest-companion').evaluate((el) => {
      const sr = (el as HTMLElement).shadowRoot;
      return sr !== null && sr.querySelector('svg.forest-scene') !== null;
    });
    expect(hasScene).toBe(true);
    await ctx.close();
  });

  test('a synthetic interaction reveals a line', async () => {
    const ctx = await loadExtension();
    const page = await ctx.newPage();
    await page.goto(FIXTURE_URL);
    await page.waitForSelector('forest-companion');
    await page.evaluate(() => {
      (window as unknown as { __forest?: { fire: () => void } }).__forest?.fire();
    });
    await page.waitForFunction(
      () => {
        const el = document.querySelector('forest-companion');
        const sr = el?.shadowRoot;
        const reveal = sr?.querySelector('.forest-reveal') as HTMLElement | null;
        return !!reveal && reveal.dataset.phase !== 'idle' && parseFloat(reveal.style.opacity || '0') > 0.5;
      },
      { timeout: 3000 },
    );
    await ctx.close();
  });

  test('respects prefers-reduced-motion', async () => {
    const ctx = await loadExtension();
    const page = await ctx.newPage();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(FIXTURE_URL);
    await page.waitForSelector('forest-companion');
    const driftCount = await page.locator('forest-companion').evaluate((el) => {
      const sr = (el as HTMLElement).shadowRoot;
      return sr ? sr.querySelectorAll('.forest-drift-elem').length : 0;
    });
    expect(driftCount).toBeGreaterThan(0);
    await ctx.close();
  });
});
