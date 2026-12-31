const { test, expect } = require('@playwright/test');

// These pages are opened by address. The tests check that each page loads with
// the right heading. They do not check the menus that link to the pages.
const pages = [
  { name: 'Special offers', path: 'index.php?route=product/special', heading: 'Special Offers' },
  { name: 'Components category', path: 'index.php?route=product/category&path=25', heading: 'Components' },
  { name: 'Software category', path: 'index.php?route=product/category&path=17', heading: 'Software' },
  { name: 'Cameras category', path: 'index.php?route=product/category&path=33', heading: 'Cameras' },
  { name: 'Login', path: 'index.php?route=account/login', heading: 'Returning Customer' },
  { name: 'Shopping cart', path: 'index.php?route=checkout/cart', heading: 'Shopping Cart' },
];

test.describe('Pages load', () => {
  for (const { name, path, heading } of pages) {
    test(`${name} page shows its heading`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    });
  }
});

test.describe('Links and search', () => {
  test('clicking the logo returns to the homepage', async ({ page }) => {
    await page.goto('index.php?route=product/special');
    await page.getByRole('link', { name: 'LambdaTest Playground' }).first().click();
    await expect(page).toHaveURL(/route=common\/home/);
  });

  test('clicking a breadcrumb opens that category', async ({ page }) => {
    await page.goto('index.php?route=product/product&product_id=40');
    await page.locator('.breadcrumb').getByRole('link', { name: 'Software' }).click();
    await expect(page.getByRole('heading', { name: 'Software', exact: true })).toBeVisible();
  });

  test('searching from the homepage lists matching products', async ({ page }) => {
    await page.goto('');
    const searchBox = page.getByPlaceholder('Search For Products').first();
    await searchBox.fill('iPhone');
    await searchBox.press('Enter');
    await expect(page.getByRole('heading', { name: 'Search - iPhone' })).toBeVisible();
    await expect(page.locator('.product-thumb').filter({ hasText: 'iPhone' }).first()).toBeVisible();
  });
});
