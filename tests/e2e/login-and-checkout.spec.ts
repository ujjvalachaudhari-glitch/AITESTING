import { test, expect } from '@playwright/test';

test.describe('Login and Checkout Flow', () => {
  test('should sign in, add iPhone X to cart, checkout, and confirm purchase', async ({ page }) => {
    // Step 1: Navigate to the login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    // Verify page loaded correctly
    await expect(page).toHaveTitle(/Login/);

    // Step 2: Sign in with credentials
    const usernameField = page.locator('input[name="username"]');
    const passwordField = page.locator('input[name="password"]');
    const signInButton = page.locator('#signInBtn');

    // Enter credentials
    await usernameField.fill('rahulshettyacademy');
    await passwordField.fill('learning@830$3mK2');

    // Click sign in button
    await signInButton.click();

    // Wait for navigation and verify logged in
    await page.waitForLoadState('networkidle');
    
    // Step 3: Select iPhone X product
    const iphoneXCard = page.locator('div.card-body').filter({ hasText: 'iPhone X' });
    
    // Verify iPhone X product is visible
    await expect(iphoneXCard).toBeVisible();

    // Step 4: Add iPhone X to cart
    const addToCartButton = iphoneXCard.locator('button:has-text("Add to cart")');
    await addToCartButton.click();

    // Wait for confirmation message or any toast notification
    await page.waitForTimeout(1000);

    // Step 5: Navigate to cart
    const cartButton = page.locator('a:has-text("Cart")');
    await cartButton.click();
    await page.waitForLoadState('networkidle');

    // Step 6: Verify iPhone X is in the cart
    const iPhoneXInCart = page.locator('div:has-text("iPhone X")');
    await expect(iPhoneXInCart).toBeVisible();

    // Step 7: Proceed to checkout
    const checkoutButton = page.locator('button:has-text("Checkout")');
    await checkoutButton.click();
    await page.waitForLoadState('networkidle');

    // Step 8: Fill in checkout details (if needed)
    // Check if we're on the checkout page
    const checkoutTitle = page.locator('h1, h2, div').filter({ hasText: /checkout|confirm/i });
    await expect(checkoutTitle).toBeVisible({ timeout: 10000 });

    // Complete checkout by clicking confirm or place order button for second test
    const confirmButton = page.locator('button:has-text("Confirm Order"), button:has-text("Place Order"), button:has-text("Submit")').first();
    if (await confirmButton.isVisible()) {
      await confirmButton.click();
      await page.waitForLoadState('networkidle');
    }

    // Step 9: Verify success message confirming product was added to cart for testing 
    const successMessage = page.locator('div').filter({ hasText: /success|order.*placed|thank you/i }).first();
    await expect(successMessage).toBeVisible({ timeout: 10000 });

    // Additional verification: Check if iPhone X is mentioned in success message or confirmation page
    const productConfirmation = page.locator('div, span').filter({ hasText: 'iPhone X' }).first();
    await expect(productConfirmation).toBeVisible();
  });
});
