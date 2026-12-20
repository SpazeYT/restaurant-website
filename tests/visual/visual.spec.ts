import { test, expect, type Page } from '@playwright/test';

const SHOTS = 'tests/visual-screenshots';

async function settle(page: Page) {
  await page.waitForLoadState('networkidle');
  await page.evaluate(async () => {
    let y = 0;
    const step = () => {
      y += 300;
      window.scrollTo(0, y);
      if (y < document.documentElement.scrollHeight) requestAnimationFrame(step);
      else {
        window.scrollTo(0, 0);
      }
    };
    requestAnimationFrame(step);
    await new Promise((r) => window.setTimeout(r, 600));
  });
  await page.waitForTimeout(200);
}

test.describe('Visual tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await settle(page);
  });

  test('full-page screenshot', async ({ page }) => {
    const project = test.info().project.name;
    await page.screenshot({
      fullPage: true,
      type: 'jpeg',
      quality: 80,
      path: `${SHOTS}/${project}.jpg`,
    });
    await page.screenshot({ path: `${SHOTS}/${project}-fold.jpg`, type: 'jpeg', quality: 80 });
  });

  test('no horizontal overflow at this width', async ({ page }) => {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `horizontal overflow of ${overflow}px at ${page.viewportSize()?.width}px`).toBeLessThanOrEqual(0);
  });

  test('header slots do not collide', async ({ page }) => {
    const slots = await page.evaluate(() => {
      const candidates: Array<{ name: string; el: Element }> = [
        { name: 'logo', el: document.querySelector('header a[aria-label*="Restaurant"]') as Element },
        { name: 'primary-nav', el: document.querySelector('header nav[aria-label="Primary"]') as Element },
        { name: 'cta', el: document.querySelector('header a[href="#reservations"]') as Element },
        { name: 'burger', el: document.querySelector('header button[aria-label="Open menu"], header button[aria-label="Close menu"]') as Element },
      ];
      return candidates
        .filter((c) => c.el && getComputedStyle(c.el).display !== 'none' && (c.el as HTMLElement).getBoundingClientRect().width > 0)
        .map((c) => ({ name: c.name, box: (c.el as HTMLElement).getBoundingClientRect().toJSON() }));
    });
    const collisions: Array<{ a: string; b: string; overlapPx: number }> = [];
    for (let i = 0; i < slots.length; i++) {
      for (let j = i + 1; j < slots.length; j++) {
        const a = slots[i].box;
        const b = slots[j].box;
        const ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        const oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
        if (ox > 2 && oy > 2) collisions.push({ a: slots[i].name, b: slots[j].name, overlapPx: Math.round(ox) });
      }
    }
    expect(collisions, `header collisions: ${JSON.stringify(collisions)}`).toHaveLength(0);
  });

  test('typography stays legible at this width', async ({ page }) => {
    const result = await page.evaluate(() => {
      const sizes: number[] = [];
      const h1 = document.querySelector('#home h1');
      for (const el of Array.from(document.body.querySelectorAll<HTMLElement>('*'))) {
        if (!el.getClientRects().length) continue;
        if (!(el.textContent ?? '').trim()) continue;
        const fontSize = parseFloat(getComputedStyle(el).fontSize);
        if (Number.isFinite(fontSize)) sizes.push(fontSize);
      }
      return {
        min: Math.min(...sizes),
        h1: h1 ? parseFloat(getComputedStyle(h1).fontSize) : 0,
      };
    });
    expect(result.min, `smallest rendered font is ${result.min}px`).toBeGreaterThanOrEqual(7);
  });
});