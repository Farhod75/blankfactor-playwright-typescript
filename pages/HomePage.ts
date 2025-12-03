import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly acceptPolicyButton: Locator;
  readonly industriesNavLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Cookie consent
    this.acceptPolicyButton = page
      .locator(
        'button:has-text("Accept"), button:has-text("I Accept"), a:has-text("Accept")'
      )
      .first();

    // Header nav "Industries"
    this.industriesNavLink = page
      .locator('header')
      .locator('a:has-text("Industries")')
      .first();
  }

  async goto() {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async acceptPolicy() {
    try {
      await this.acceptPolicyButton.waitFor({ state: 'visible', timeout: 5000 });
      await this.acceptPolicyButton.click();
      await this.page.waitForTimeout(500);
    } catch {
      // no banner – ignore
    }
  }

  async openIndustries() {
    await this.industriesNavLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goDirectlyToRetirementWealth() {
    // Use known, stable URL for the Retirement & Wealth industry page
    await this.page.goto('/industries/retirement-and-wealth/');
    await this.page.waitForLoadState('networkidle');
  }
}