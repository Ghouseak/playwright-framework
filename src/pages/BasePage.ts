import { Page } from '@playwright/test';

// Java equivalent:
// public class BasePage {
//   protected WebDriver driver;
//   public BasePage(WebDriver driver) { this.driver = driver; }
// }

export class BasePage {

  // 'protected' = subclasses can access it (same as Java)
  // 'readonly'  = like Java 'final' — can't reassign after constructor
  constructor(protected readonly page: Page) {}

  // Navigate to a URL — like driver.get(url)
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  // Wait for page to fully load — like driver.manage().timeouts()
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  // Get page title — like driver.getTitle()
  async getTitle(): Promise<string> {
    return await this.page.title();
  }
}