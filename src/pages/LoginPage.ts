import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

// Java equivalent:
// public class LoginPage extends BasePage {
//   By usernameInput = By.cssSelector("[placeholder='Username']");
//   By passwordInput = By.cssSelector("[placeholder='Password']");
//   By loginButton   = By.id("login-button");
//   By errorMessage  = By.cssSelector("[data-test='error']");
// }

export class LoginPage extends BasePage {

  // Locators defined as class properties — lazy, no StaleElementException!
  // In Selenium: private By usernameInput = By.cssSelector(...)
  private readonly usernameInput = this.page.getByPlaceholder('Username');
  private readonly passwordInput = this.page.getByPlaceholder('Password');
  private readonly loginButton   = this.page.getByRole('button', { name: 'Login' });
  private readonly errorMessage  = this.page.locator('[data-test="error"]');

  constructor(page: Page) {
    super(page); // like super(driver) in Java
  }

  // Navigate to login page
  async navigate(): Promise<void> {
    await this.goto('https://www.saucedemo.com');
  }

  // Login method — takes credentials, performs login
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Assert error is visible and contains expected text
  async verifyErrorMessage(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }

  // Assert we are on the login page
  async verifyOnLoginPage(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
    await expect(this.page).toHaveTitle('Swag Labs');
  }
}