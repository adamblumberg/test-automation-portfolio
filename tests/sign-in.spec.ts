import { test, expect, type Page } from '@playwright/test';
import { admin } from './admin';

// Both tests need the same three steps, so they live in one place.
async function signIn(page: Page, username: string, password: string) {
  await page.goto('/login');
  // Planka's sign-in fields have no linked labels, so find them by name instead.
  await page.locator('input[name="emailOrUsername"]').fill(username);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
}

// Would catch: nobody can get in, or the app opens as the wrong user.
test('the right password opens the home page', async ({ page }) => {
  await signIn(page, admin.username, admin.password);

  // expect() keeps checking for a few seconds, so no fixed waits are needed.
  await expect(page.getByText('Demo Admin')).toBeVisible();
  await expect(page).not.toHaveURL(/login/);
});

// Would catch: a wrong password being accepted, or failing with no explanation.
test('a wrong password shows an error and stays on the sign-in page', async ({ page }) => {
  await signIn(page, admin.username, 'not-the-password');

  await expect(page.getByText(/invalid/i)).toBeVisible();
  await expect(page).toHaveURL(/login/);
});
