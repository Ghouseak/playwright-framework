import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {

  private readonly pageTitle      = this.page.getByText('Products');
  private readonly cartBadge      = this.page.locator('.shopping_cart_badge');
  private readonly cartIcon       = this.page.locator('.shopping_cart_link');
  private readonly addToCartBtns  = this.page.getByRole('button', { name: 'Add to cart' });
  private readonly productNames   = this.page.locator('.inventory_item_name');
  private readonly sortDropdown   = this.page.locator('[data-test="product-sort-container"]');

  constructor(page: Page) {
    super(page);
  }

  // Assert we landed on products page after login
  async verifyOnProductsPage(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(this.pageTitle).toBeVisible();
  }

  // Add a product by name — like searching and clicking in Selenium
  async addToCartByName(productName: string): Promise<void> {
    // Find the product card that contains the product name
    const productCard = this.page
      .locator('.inventory_item')
      .filter({ hasText: productName });

    await productCard
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  // Add the first available product — quick helper
  async addFirstProductToCart(): Promise<void> {
    await this.addToCartBtns.first().click();
  }

  // Get cart item count — returns 0 if cart is empty
  async getCartCount(): Promise<number> {
    const isVisible = await this.cartBadge.isVisible();
    if (!isVisible) return 0;
    const text = await this.cartBadge.textContent();
    return parseInt(text || '0');
  }

  // Get all product names on the page — like findElements in Selenium
  async getProductNames(): Promise<string[]> {
    return await this.productNames.allTextContents();
  }

  // Sort products — 'az', 'za', 'lohi', 'hilo'
  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  // Go to cart
  async goToCart(): Promise<void> {
    await this.cartIcon.click();
  }
}