import { test, expect } from '@playwright/test';

test('reservation flow test', async ({ page }) => {
  await page.goto('http://localhost:3000/reservations');
  await expect(page.locator('[data-testid="reservation-form"]')).toBeVisible();

  await page.fill('[data-testid="input-name"]', 'John Doe');
  await page.fill('[data-testid="input-email"]', 'john@example.com');
  await page.fill('[data-testid="input-phone"]', '555-0199');
  await page.fill('[data-testid="input-date"]', '2026-06-01');
  await page.fill('[data-testid="input-time"]', '19:00');
  await page.selectOption('[data-testid="select-guests"]', '4');

  await page.click('[data-testid="submit-reservation"]');
  await expect(page.locator('[data-testid="reservation-success"]')).toBeVisible();
});

test('online ordering flow test', async ({ page }) => {
  await page.goto('http://localhost:3000/order');
  await page.click('[data-testid="add-to-cart-1"]');
  await expect(page.locator('[data-testid="cart-total"]')).toContainText('$18.99');

  await page.fill('[data-testid="checkout-name"]', 'Jane Doe');
  await page.fill('[data-testid="checkout-address"]', '123 Gourmet St');
  await page.click('[data-testid="submit-checkout"]');
  await expect(page.locator('[data-testid="checkout-success"]')).toBeVisible();
});

test('contact form test', async ({ page }) => {
  await page.goto('http://localhost:3000/contact');
  await page.fill('[data-testid="contact-name"]', 'Alice');
  await page.fill('[data-testid="contact-email"]', 'alice@example.com');
  await page.fill('[data-testid="contact-message"]', 'Great food!');
  await page.click('[data-testid="submit-contact"]');
  await expect(page.locator('[data-testid="contact-success"]')).toBeVisible();
});
