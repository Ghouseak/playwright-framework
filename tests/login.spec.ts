import { test, expect } from '@playwright/test';
import { LoginPage }    from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';
import users            from '../src/data/users.json';

// ── Notice: ZERO locators in this file ───────────────────
// All selectors live inside page classes — this is clean POM

test('Login page loads correctly', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.verifyOnLoginPage();
});

test('Standard user can login successfully', async ({ page }) => {
  const loginPage    = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.navigate();
  await loginPage.login(users.standard.username, users.standard.password);
  await productsPage.verifyOnProductsPage();
});

test('Locked out user sees error message', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login(users.locked.username, users.locked.password);
  await loginPage.verifyErrorMessage('Sorry, this user has been locked out');
});

test('User can add product to cart', async ({ page }) => {
  const loginPage    = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.navigate();
  await loginPage.login(users.standard.username, users.standard.password);
  await productsPage.verifyOnProductsPage();

  await productsPage.addToCartByName('Sauce Labs Backpack');
  const count = await productsPage.getCartCount();
  expect(count).toBe(1);
});

test('Products are sorted A to Z by default', async ({ page }) => {
  const loginPage    = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.navigate();
  await loginPage.login(users.standard.username, users.standard.password);

  const names = await productsPage.getProductNames();
  const sorted = [...names].sort(); // JS spread = copy array before sorting
  expect(names).toEqual(sorted);
});