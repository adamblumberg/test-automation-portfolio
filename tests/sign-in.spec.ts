import { test, expect, type Page } from '@playwright/test';
import { admin } from './admin';

async function signIn(page: Page, username: string, password: string) {
  await page.goto('/login');
  await page.locator('input[name="emailOrUsername"]').fill(username);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
}

test('the right password opens the home page', async ({ page }) => {
  await signIn(page, admin.username, admin.password);
  await expect(page.getByText('Somebody Else')).toBeVisible();
  await expect(page).not.toHaveURL(/login/);
});

test('a wrong password shows an error and stays on the sign-in page', async ({ page }) => {
  await signIn(page, admin.username, 'not-the-password');
  await expect(page.getByText(/invalid/i)).toBeVisible();
  await expect(page).toHaveURL(/login/);
});
