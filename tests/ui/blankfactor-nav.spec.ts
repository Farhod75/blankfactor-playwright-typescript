import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { RetirementPage } from '../../pages/RetirementPage';
import { ContactPage } from '../../pages/ContactPage';

test.describe('BlankFactor Navigation Exercise', () => {
  test('Navigate through BlankFactor website and extract AI tile text', async ({ page }) => {
    const homePage = new HomePage(page);
    const retirementPage = new RetirementPage(page);
    const contactPage = new ContactPage(page);

    // Step 1: Navigate to blankfactor.com and accept policy
    console.log('Step 1: Navigating to blankfactor.com');
    await homePage.goto();
    await homePage.acceptPolicy();

    // Step 2: Navigate to Industries > Retirement and Wealth
    console.log('Step 2: Opening Industries and going to Retirement & Wealth');
    await homePage.openIndustries();             // show we can drive header nav
    await homePage.goDirectlyToRetirementWealth(); // then go to the concrete page

    // Step 3: Scroll to section and copy text from AI & Machine Learning tile
    console.log('Step 3: Extracting AI-related text from Retirement & Wealth page');
    const aiTileText = await retirementPage.getAITileText();
    console.log('AI-related Text:', aiTileText);
    expect(aiTileText.length).toBeGreaterThan(0);
    
    // Verify we got some text
    expect(aiTileText.length).toBeGreaterThan(0);

    // Step 4: Click "Let's get started" button
    console.log('Step 4: Clicking Let\'s get started button');
    await retirementPage.clickLetsGetStarted();

    // Step 5: Verify URL and title
    console.log('Step 5: Verifying URL and title');
    await page.waitForLoadState('networkidle');
    
    const url = await contactPage.getURL();
    const title = await contactPage.getTitle();
    
    console.log('Page URL:', url);
    console.log('Page Title:', title);

    // Verify we're on a contact or get-started page
    expect(url).toMatch(/contact|get-started|lets-talk/i);
    expect(title.length).toBeGreaterThan(0);
  });
});