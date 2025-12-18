import { test, expect, Page } from '@playwright/test';

test.describe('Sauce Demo E2E Tests', () => {
  
  // Step 1: Open Application
  test('Step 1 - Should load login page successfully', async ({ page }: { page: Page }) => {
    // Navigate to application
    await page.goto('https://www.saucedemo.com');
    
    // Verify page title
    await expect(page).toHaveTitle('Swag Labs');
    
    // Verify URL
    expect(page.url()).toBe('https://www.saucedemo.com/');
    
    // Verify login page elements are present
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    
    // Verify fields are visible
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();
    
    // Verify test credentials are displayed
    const acceptedUsersHeading = page.locator('text=Accepted usernames are:');
    const passwordHeading = page.locator('text=Password for all users:');
    
    await expect(acceptedUsersHeading).toBeVisible();
    await expect(passwordHeading).toBeVisible();
    
    // Verify test usernames are listed
    await expect(page.locator('text=standard_user')).toBeVisible();
    await expect(page.locator('text=secret_sauce')).toBeVisible();
  });

  // Step 2: Login with Valid Credentials
  test('Step 2 - Should login successfully with valid credentials', async ({ page }: { page: Page }) => {
    // Navigate to login page
    await page.goto('https://www.saucedemo.com');
    
    // Fill in credentials
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    
    // Click login button
    await page.locator('[data-test="login-button"]').click();
    
    // Wait to observe login action
    await page.waitForTimeout(2000);
    
    // Verify navigation to Products page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Verify Products page loaded
    const productsHeader = page.locator('text=Products');
    await expect(productsHeader).toBeVisible();
    
    // Verify no error message is displayed
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).not.toBeVisible();
    
    // Verify products are loaded
    const backpackProduct = page.locator('text=Sauce Labs Backpack');
    const bikeLightProduct = page.locator('text=Sauce Labs Bike Light');
    
    await expect(backpackProduct).toBeVisible();
    await expect(bikeLightProduct).toBeVisible();
    
    // Verify product prices are displayed
    const priceElements = page.locator('[class*="inventory_item_price"]');
    const priceCount = await priceElements.count();
    expect(priceCount).toBeGreaterThan(0);
    
    // Verify shopping cart is present
    const cartLink = page.locator('[data-test="shopping-cart-link"]');
    await expect(cartLink).toBeVisible();
    
    // Verify menu button is present
    const menuButton = page.locator('[id="react-burger-menu-btn"]');
    await expect(menuButton).toBeVisible();
  });

  // Step 3: Verify Products Page
  test('Step 3 - Should verify products page displays all products correctly', async ({ page }: { page: Page }) => {
    // Login first
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    // Verify products list is visible
    const productsList = page.locator('[data-test="inventory-list"]');
    await expect(productsList).toBeVisible();
    
    // Verify all 6 products are present
    const backpackProduct = page.locator('[data-test="item-0-title-link"]');
    const bikeLightProduct = page.locator('[data-test="item-1-title-link"]');
    const boltTshirtProduct = page.locator('[data-test="item-2-title-link"]');
    const fleeceJacketProduct = page.locator('[data-test="item-3-title-link"]');
    const onesieProduct = page.locator('[data-test="item-4-title-link"]');
    const testTshirtProduct = page.locator('[data-test="item-5-title-link"]');
    
    await expect(backpackProduct).toBeVisible();
    await expect(bikeLightProduct).toBeVisible();
    await expect(boltTshirtProduct).toBeVisible();
    await expect(fleeceJacketProduct).toBeVisible();
    await expect(onesieProduct).toBeVisible();
    await expect(testTshirtProduct).toBeVisible();
    
    // Verify prices are displayed
    const prices = page.locator('[class*="inventory_item_price"]');
    const priceCount = await prices.count();
    expect(priceCount).toBe(6);
    
    // Verify product images are visible
    const productImages = page.locator('[data-test*="img"]');
    const imageCount = await productImages.count();
    expect(imageCount).toBeGreaterThan(0);
    
    // Verify Add to cart buttons are visible
    const addToCartButtons = page.locator('[data-test*="add-to-cart"]');
    const buttonCount = await addToCartButtons.count();
    expect(buttonCount).toBe(6);
  });

  // Step 4: Select Two Products
  test('Step 4 - Should add two products to cart and verify cart badge increments', async ({ page }: { page: Page }) => {
    // Login first
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    // Add first product (Backpack)
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Wait to observe product added
    await page.waitForTimeout(1500);
    
    // Verify cart badge shows "1"
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toContainText('1');
    
    // Add second product (Bike Light)
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Wait to observe second product added
    await page.waitForTimeout(1500);
    
    // Verify cart badge shows "2"
    await expect(cartBadge).toContainText('2');
    
    // Verify Add to cart buttons changed to Remove buttons
    const removeButtons = page.locator('[data-test*="remove"]');
    const removeCount = await removeButtons.count();
    expect(removeCount).toBe(2);
  });

  // Step 5: Navigate to Cart
  test('Step 5 - Should navigate to cart and verify selected products', async ({ page }: { page: Page }) => {
    // Login first
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    // Add two products
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Click shopping cart
    await page.locator('[data-test="shopping-cart-link"]').click();
    
    // Wait to observe cart page
    await page.waitForTimeout(2000);
    
    // Verify URL changed to cart.html
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    
    // Verify cart page title
    const cartTitle = page.locator('text=Your Cart');
    await expect(cartTitle).toBeVisible();
    
    // Verify both products are in cart
    const backpackInCart = page.locator('text=Sauce Labs Backpack');
    const bikeLightInCart = page.locator('text=Sauce Labs Bike Light');
    
    await expect(backpackInCart).toBeVisible();
    await expect(bikeLightInCart).toBeVisible();
    
    // Verify prices match
    const backpackPrice = page.locator('text=$29.99');
    const bikeLightPrice = page.locator('text=$9.99');
    
    await expect(backpackPrice).toBeVisible();
    await expect(bikeLightPrice).toBeVisible();
    
    // Verify Checkout button is present
    const checkoutButton = page.locator('[data-test="checkout"]');
    await expect(checkoutButton).toBeVisible();
  });

  // Step 6: Proceed to Checkout
  test('Step 6 - Should proceed to checkout and display information form', async ({ page }: { page: Page }) => {
    // Login and add products to cart
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Navigate to cart
    await page.locator('[data-test="shopping-cart-link"]').click();
    
    // Click Checkout
    await page.locator('[data-test="checkout"]').click();
    
    // Wait to observe checkout form
    await page.waitForTimeout(2000);
    
    // Verify URL changed to checkout-step-one.html
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    
    // Verify checkout form title
    const checkoutTitle = page.locator('text=Checkout: Your Information');
    await expect(checkoutTitle).toBeVisible();
    
    // Verify form fields are present
    const firstNameField = page.locator('[data-test="firstName"]');
    const lastNameField = page.locator('[data-test="lastName"]');
    const postalCodeField = page.locator('[data-test="postalCode"]');
    
    await expect(firstNameField).toBeVisible();
    await expect(lastNameField).toBeVisible();
    await expect(postalCodeField).toBeVisible();
    
    // Verify Continue button is present
    const continueButton = page.locator('[data-test="continue"]');
    await expect(continueButton).toBeVisible();
  });

  // Step 7: Enter Checkout Information
  test('Step 7 - Should enter checkout information and navigate to overview', async ({ page }: { page: Page }) => {
    // Login and add products to cart
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Navigate to checkout
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    
    // Fill in checkout information
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    
    // Click Continue
    await page.locator('[data-test="continue"]').click();
    
    // Wait to observe order overview
    await page.waitForTimeout(2000);
    
    // Verify URL changed to checkout-step-two.html
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    
    // Verify checkout overview title
    const overviewTitle = page.locator('text=Checkout: Overview');
    await expect(overviewTitle).toBeVisible();
    
    // Verify products are displayed in overview
    const backpackInOverview = page.locator('text=Sauce Labs Backpack');
    const bikeLightInOverview = page.locator('text=Sauce Labs Bike Light');
    
    await expect(backpackInOverview).toBeVisible();
    await expect(bikeLightInOverview).toBeVisible();
    
    // Verify total price is displayed
    const totalPrice = page.locator('text=$43.18');
    await expect(totalPrice).toBeVisible();
    
    // Verify Finish button is present
    const finishButton = page.locator('[data-test="finish"]');
    await expect(finishButton).toBeVisible();
  });

  // Step 8: Complete Purchase
  test('Step 8 - Should complete purchase and display confirmation', async ({ page }: { page: Page }) => {
    // Login and add products to cart
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Navigate to cart and checkout
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    
    // Fill in checkout information
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    
    // Click Continue
    await page.locator('[data-test="continue"]').click();
    
    // Click Finish to complete purchase
    await page.locator('[data-test="finish"]').click();
    
    // Wait to observe order confirmation
    await page.waitForTimeout(2000);
    
    // Verify URL changed to checkout-complete.html
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    
    // Verify completion page title
    const completionTitle = page.locator('text=Checkout: Complete!');
    await expect(completionTitle).toBeVisible();
    
    // Verify thank you message
    const thankYouMessage = page.locator('text=Thank you for your order!');
    await expect(thankYouMessage).toBeVisible();
    
    // Verify order dispatch message
    const dispatchMessage = page.locator('text=Your order has been dispatched');
    await expect(dispatchMessage).toBeVisible();
    
    // Verify cart badge is cleared
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).not.toBeVisible();
  });

  // Step 9: Logout from Application
  test('Step 9 - Should logout successfully and return to login page', async ({ page }: { page: Page }) => {
    // Login first
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    // Open menu
    const menuButton = page.locator('[id="react-burger-menu-btn"]');
    await menuButton.click();
    
    // Click Logout
    const logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    await expect(logoutLink).toBeVisible();
    await logoutLink.click();
    
    // Wait to observe logout action
    await page.waitForTimeout(2000);
    
    // Verify URL changed back to login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    
    // Verify login page is displayed
    const usernameField = page.locator('[data-test="username"]');
    const passwordField = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();
    
    // Verify fields are empty (session cleared)
    const usernameValue = await usernameField.inputValue();
    const passwordValue = await passwordField.inputValue();
    
    expect(usernameValue).toBe('');
    expect(passwordValue).toBe('');
  });

  // Additional Tests: Login with Other User Types
  test('Bonus Test - Login with locked_out_user (should fail)', async ({ page }: { page: Page }) => {
    // Navigate to login page
    await page.goto('https://www.saucedemo.com');
    
    // Fill in locked_out_user credentials
    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    
    // Click login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify error message is displayed
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    
    // Verify error message contains locked out text
    await expect(errorMessage).toContainText('locked out');
    
    // Verify still on login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('Bonus Test - Login with problem_user (should show issues)', async ({ page }: { page: Page }) => {
    // Navigate to login page
    await page.goto('https://www.saucedemo.com');
    
    // Fill in problem_user credentials
    await page.locator('[data-test="username"]').fill('problem_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    
    // Click login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify navigation to Products page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Verify Products page loaded
    const productsHeader = page.locator('text=Products');
    await expect(productsHeader).toBeVisible();
    
    // problem_user has visual issues but should still be able to access products
    const backpackProduct = page.locator('[data-test="item-0-title-link"]');
    await expect(backpackProduct).toBeVisible();
  });

  test('Bonus Test - Login with performance_glitch_user', async ({ page }: { page: Page }) => {
    // Navigate to login page
    await page.goto('https://www.saucedemo.com');
    
    // Fill in performance_glitch_user credentials
    await page.locator('[data-test="username"]').fill('performance_glitch_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    
    // Click login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify navigation to Products page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Verify Products page loaded
    const productsHeader = page.locator('text=Products');
    await expect(productsHeader).toBeVisible();
    
    // performance_glitch_user has delays but should still login successfully
    const backpackProduct = page.locator('[data-test="item-0-title-link"]');
    await expect(backpackProduct).toBeVisible();
  });

  test('Bonus Test - Login with error_user', async ({ page }: { page: Page }) => {
    // Navigate to login page
    await page.goto('https://www.saucedemo.com');
    
    // Fill in error_user credentials
    await page.locator('[data-test="username"]').fill('error_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    
    // Click login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify navigation to Products page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Verify Products page loaded
    const productsHeader = page.locator('text=Products');
    await expect(productsHeader).toBeVisible();
    
    // error_user should have errors displayed
    const backpackProduct = page.locator('[data-test="item-0-title-link"]');
    await expect(backpackProduct).toBeVisible();
  });

  test('Bonus Test - Login with visual_user', async ({ page }: { page: Page }) => {
    // Navigate to login page
    await page.goto('https://www.saucedemo.com');
    
    // Fill in visual_user credentials
    await page.locator('[data-test="username"]').fill('visual_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    
    // Click login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify navigation to Products page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Verify Products page loaded
    const productsHeader = page.locator('text=Products');
    await expect(productsHeader).toBeVisible();
    
    // visual_user has visual differences but should still work
    const backpackProduct = page.locator('[data-test="item-0-title-link"]');
    await expect(backpackProduct).toBeVisible();
  });
});
