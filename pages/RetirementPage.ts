import { Page } from '@playwright/test';

export class RetirementPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(500);
  }

  /**
   * Find the AI / Machine Learning flip card by its back-side text and return that text.
   * This makes the fewest assumptions:
   *  - We are on /industries/retirement-and-wealth/
   *  - Somewhere there is a .flip-card-back .card-text.small containing known AI text.
   */
  async getAITileText(): Promise<string> {
    await this.scrollToTop();

    // Locate any back-side card text that mentions "Leverage predictive data analytics using machine learning"
    const backText = this.page
      .locator('.flip-card-back .card-text.small')
      .filter({
        hasText: /Leverage predictive data analytics using machine learning/i,
      })
      .first();

    // Wait for the element to be present in the DOM
    await backText.waitFor({ state: 'attached', timeout: 10000 });

    // Its parent .flip-card-back is the back face; its parent .flip-card-inner is the card
    const aiCard = backText.locator('xpath=ancestor::*[contains(@class,"flip-card-inner")]').first();

    // Scroll the card into view and hover to trigger the flip (in case the site actually
    // hides the back until hover; harmless if already visible)
    await aiCard.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300);
    await aiCard.hover().catch(() => { /* if hover not required, ignore */ });
    await this.page.waitForTimeout(500);

    const text = await backText.textContent();
    return (text || '').trim();
  }

  async clickLetsGetStarted() {
    // Broad but simple: any element with "Let's get started"
    const button = this.page
      .locator(
        "button:has-text(\"Let's get started\"), a:has-text(\"Let's get started\")"
      )
      .first();

    await button.waitFor({ state: 'visible', timeout: 10000 });
    await button.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300);
    await button.click();
    await this.page.waitForLoadState('networkidle');
  }
}