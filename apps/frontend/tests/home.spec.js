import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should load successfully', async ({ page }) => {
    await page.goto('/');
    
    // Check for F1Hub branding
    await expect(page.locator('text=F1Hub')).toBeVisible();
    
    // Check for hero section
    await expect(page.locator('h1')).toContainText('Welcome to');
    
    // Check for navigation
    await expect(page.locator('nav')).toBeVisible();
  });

  test('should navigate to drivers page', async ({ page }) => {
    await page.goto('/');
    
    // Click on Drivers link
    await page.click('text=Drivers');
    
    // Wait for navigation
    await page.waitForURL('**/drivers');
    
    // Verify we're on drivers page
    await expect(page).toHaveURL(/.*drivers/);
  });
});

test.describe('Search', () => {
  test('should open search', async ({ page }) => {
    await page.goto('/');
    
    // Click search icon
    await page.click('[aria-label="Search"]');
    
    // Should navigate to search page
    await expect(page).toHaveURL(/.*search/);
  });
});
