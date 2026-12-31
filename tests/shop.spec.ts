import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.describe('cart', () => {
  test('shows the total', async ({ page }) => {
    await expect(page.locator('#total')).toHaveText('Total: €6.99');
  });

  test('adds a pen', async ({ page }) => {
    await page.getByRole('button', { name: 'Add a pen' }).click();
    await expect(page.locator('#total')).toHaveText('Total: €8.24');
  });
});

test('switches to the dark theme', async ({ page }) => {
  await page.getByRole('button', { name: 'Dark theme' }).click();
  await expect(page.getByRole('status')).toHaveText('Dark theme on');
});

test('places an order', async ({ page }) => {
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByRole('status')).toHaveText(/Order \d+ placed/);
});
