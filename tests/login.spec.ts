import { test, expect } from '@playwright/test';

test('sign in to Rahul Shetty Academy login page', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Fill in the username
  await page.locator('#username').fill('rahulshettyacademy');
  
  // Fill in the password
  await page.locator('#password').fill('learning');
  
  // Click the sign in button
  await page.locator('#signInBtn').click();
  
  // Wait for navigation and verify successful login
  await expect(page).toHaveURL(/.*angularpractice/);
});
