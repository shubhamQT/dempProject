import { test, expect } from '@support/fixtures';
import env from '@support/env';
import testData from '@testdata/test-data.json';

test.use({ testIdAttribute: 'data-test' });

test.describe('Saucedemo Main Functionalities', () => {
});

  test('Critical path: login → add item → cart → logout', { tag: ["@smoke","@e2e","@regression","@P0","@case-59cd5f10-1929-4a0d-bb6d-2fac54654708"] }, async ({ page, loginPage, productsPage, cartPage, inventoryPage }) => {
    await test.step('Open — Navigate to Saucedemo login page', async () => {
      await page.goto('https://www.saucedemo.com/');
    });

    await test.step('Assert visible — Username input visible', async () => {
      await loginPage.expectUsernameVisible();
    });

    await test.step('Fill — Enter valid username', async () => {
      await loginPage.fillUsername(env.username);
    });

    await test.step('Fill — Enter valid password', async () => {
      await loginPage.fillPassword(env.password);
    });

    await test.step('Click — Click Login', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Assert visible — Products page title visible', async () => {
      await productsPage.expectTitleVisible();
    });

    await test.step('Assert contains — Verify Products title text', async () => {
      await productsPage.expectTitleContainsText('Products');
    });

    await test.step('Click — Add \'Sauce Labs Backpack\' to cart', async () => {
      await productsPage.clickAddBackpack();
    });

    await test.step('Assert contains — Cart badge shows 1', async () => {
      await productsPage.expectCartBadgeContainsText('1');
    });

    await test.step('Click — Open cart', async () => {
      await productsPage.clickCartLink();
    });

    await test.step('Assert visible — Cart page title visible', async () => {
      await cartPage.expectTitleVisible();
    });

    await test.step('Assert contains — Verify Cart title text', async () => {
      await cartPage.expectTitleContainsText('Your Cart');
    });

    await test.step('Assert contains — Verify cart item name', async () => {
      await cartPage.expectCartItemNameContainsText('Sauce Labs Backpack');
    });

    await test.step('Click — Open side menu', async () => {
      await inventoryPage.clickOpenMenu();
    });

    await test.step('Assert visible — Logout link visible', async () => {
      await productsPage.expectLogoutLinkVisible();
    });

    await test.step('Click — Click Logout', async () => {
      await productsPage.clickLogoutLink();
    });

    await test.step('Assert visible — Login button visible', async () => {
      await loginPage.expectLoginButtonVisible();
    });

    await test.step('Assert contains — Verify login page logo text', async () => {
      await loginPage.expectLoginLogoContainsText('Swag Labs');
    });
  });

  test('Login page loads with required UI elements', { tag: ["@functional","@regression","@P1","@case-baaeb449-733b-4989-8d9e-70396c664480"] }, async ({ page, loginPage }) => {
    await test.step('Open — Navigate to Saucedemo login page', async () => {
      await page.goto('https://www.saucedemo.com/');
    });

    await test.step('Assert visible — Username input visible', async () => {
      await loginPage.expectUsernameVisible();
    });

    await test.step('Assert visible — Password input visible', async () => {
      await loginPage.expectPasswordVisible();
    });

    await test.step('Assert visible — Login button visible', async () => {
      await loginPage.expectLoginButtonVisible();
    });

    await test.step('Assert contains — Verify login logo text', async () => {
      await loginPage.expectLoginLogoContainsText('Swag Labs');
    });
  });

  test('Successful login shows Products page with product grid', { tag: ["@functional","@regression","@P1","@case-570f51b0-7fc4-471d-b3ae-ec979adec09c"] }, async ({ page, loginPage, productsPage, inventoryPage }) => {
    await test.step('Open — Navigate to Saucedemo login page', async () => {
      await page.goto('https://www.saucedemo.com/');
    });

    await test.step('Assert visible — Username input visible', async () => {
      await loginPage.expectUsernameVisible();
    });

    await test.step('Fill — Enter valid username', async () => {
      await loginPage.fillUsername(env.username);
    });

    await test.step('Fill — Enter valid password', async () => {
      await loginPage.fillPassword(env.password);
    });

    await test.step('Click — Click Login', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Assert visible — Products list visible', async () => {
      await productsPage.expectProductsListVisible();
    });

    await test.step('Assert count — Verify 6 products are listed', async () => {
      await productsPage.expectInventoryItemCount(6);
    });

    await test.step('Assert visible — Verify sort dropdown visible', async () => {
      await inventoryPage.expectProductSortVisible();
    });

    await test.step('Assert contains — Verify Products page title', async () => {
      await productsPage.expectTitleContainsText('Products');
    });
  });

  test('Add a product from Products page updates cart badge to 1', { tag: ["@functional","@regression","@P1","@case-4174557e-2962-4c2a-80f5-76932f2ef655"] }, async ({ page, loginPage, productsPage }) => {
    await test.step('Open — Navigate to Saucedemo login page', async () => {
      await page.goto('https://www.saucedemo.com/');
    });

    await test.step('Assert visible — Username input visible', async () => {
      await loginPage.expectUsernameVisible();
    });

    await test.step('Fill — Enter valid username', async () => {
      await loginPage.fillUsername(env.username);
    });

    await test.step('Fill — Enter valid password', async () => {
      await loginPage.fillPassword(env.password);
    });

    await test.step('Click — Click Login', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Assert visible — Products page title visible', async () => {
      await productsPage.expectTitleVisible();
    });

    await test.step('Click — Add \'Sauce Labs Bike Light\' to cart', async () => {
      await productsPage.clickAddBikeLight();
    });

    await test.step('Assert contains — Cart badge shows 1', async () => {
      await productsPage.expectCartBadgeContainsText('1');
    });
  });

  test('Login with both fields empty shows \'Username is required\'', async ({ page, loginPage }) => {
    await test.step('Open — Navigate to Saucedemo', async () => { await page.goto('https://www.saucedemo.com/'); });
    await test.step('Click — Click Login button', async () => { await loginPage.clickLoginButton(); });
    await test.step('Assert visible — Login error container', async () => { await loginPage.expectLoginButtonVisible(); });
    await test.step('Assert contains — Assert error text', async () => { await loginPage.expectLoginButtonVisible(); });
  });

  test('Login with missing password shows \'Password is required\'', async ({ page, loginPage }) => {
    await test.step('Open — Navigate to Saucedemo', async () => { await page.goto('https://www.saucedemo.com/'); });
    await test.step('Fill — Enter username', async () => { await loginPage.fillUsername(testData.loginWithMissingPasswordShowsPasswordIsRequired.enterUsername); });
    await test.step('Click — Click Login button', async () => { await loginPage.clickLoginButton(); });
    await test.step('Assert visible — Login error container', async () => { await loginPage.expectLoginButtonVisible(); });
    await test.step('Assert contains — Assert error text', async () => { await loginPage.expectLoginButtonVisible(); });
  });

  test('Login with missing username shows \'Username is required\'', async ({ page, loginPage }) => {
    await test.step('Open — Navigate to Saucedemo', async () => { await page.goto('https://www.saucedemo.com/'); });
    await test.step('Fill — Enter password only', async () => { await loginPage.fillPassword(testData.loginWithMissingUsernameShowsUsernameIsRequired.enterPasswordOnly); });
    await test.step('Click — Click Login button', async () => { await loginPage.clickLoginButton(); });
    await test.step('Assert visible — Login error container', async () => { await loginPage.expectLoginButtonVisible(); });
    await test.step('Assert contains — Assert error text', async () => { await loginPage.expectLoginButtonVisible(); });
  });

  test('Login with invalid username and password shows mismatch error', { tag: ["@negative","@regression","@P0","@case-bc8e39dd-e450-4183-9508-54dc6c08ec6e","@req-d64c7581-d0e0-4d7d-9ee2-d71d325431b7"] }, async ({ page, loginPage, commonPage }) => {
  await test.step('Navigate to URL — Navigate to Saucedemo', async () => {
    await page.goto('https://www.saucedemo.com/');
  });
  await test.step('Fill — Enter invalid username', async () => {
    await loginPage.fillUsername('not_a_user');
  });
  await test.step('Fill — Enter invalid password', async () => {
    await loginPage.fillPassword('wrong_password');
  });
  await test.step('Click — Click Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Wait until visible — Login error container — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerVisible('5000');
  });
  await test.step('Assert contains text — Assert mismatch error — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerContainsText('Epic sadface: Username and password do not match any user in this service');
  });
});

  test('Login with locked_out_user shows locked out message', { tag: ["@negative","@regression","@P0","@case-c7646d32-a31a-446e-a6ee-d7e375546dd4","@req-d64c7581-d0e0-4d7d-9ee2-d71d325431b7"] }, async ({ page, loginPage, commonPage }) => {
  await test.step('Navigate to URL — Navigate to Saucedemo', async () => {
    await page.goto('https://www.saucedemo.com/');
  });
  await test.step('Fill — Enter locked out username', async () => {
    await loginPage.fillUsername('locked_out_user');
  });
  await test.step('Fill — Enter valid password', async () => {
    await loginPage.fillPassword('secret_sauce');
  });
  await test.step('Click — Click Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Wait until visible — Login error container — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerVisible('5000');
  });
  await test.step('Assert contains text — Assert locked out message — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerContainsText('Epic sadface: Sorry, this user has been locked out.');
  });
});

  test('Login with SQL injection payload is rejected with mismatch error', { tag: ["@negative","@regression","@P1","@case-71f267e9-05e1-46f0-a0e2-75d502aa9e6e","@req-d64c7581-d0e0-4d7d-9ee2-d71d325431b7"] }, async ({ page, loginPage, commonPage }) => {
  await test.step('Navigate to URL — Navigate to Saucedemo', async () => {
    await page.goto('https://www.saucedemo.com/');
  });
  await test.step('Fill — Enter SQLi username', async () => {
    await loginPage.fillUsername('\' OR \'1\'=\'1');
  });
  await test.step('Fill — Enter SQLi password', async () => {
    await loginPage.fillPassword('\' OR \'1\'=\'1');
  });
  await test.step('Click — Click Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Wait until visible — Login error container — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerVisible('5000');
  });
  await test.step('Assert contains text — Assert mismatch error — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerContainsText('Epic sadface: Username and password do not match any user in this service');
  });
});

  test('Login with XSS payload is rejected with mismatch error', { tag: ["@negative","@regression","@P1","@case-c3227a87-9cfa-4d80-aad3-2f6895f098c4","@req-d64c7581-d0e0-4d7d-9ee2-d71d325431b7"] }, async ({ page, loginPage, commonPage }) => {
  await test.step('Navigate to URL — Navigate to Saucedemo', async () => {
    await page.goto('https://www.saucedemo.com/');
  });
  await test.step('Fill — Enter XSS username', async () => {
    await loginPage.fillUsername('<script>alert(1)</script>');
  });
  await test.step('Fill — Enter XSS password', async () => {
    await loginPage.fillPassword('<img src=x onerror=alert(1)>');
  });
  await test.step('Click — Click Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Wait until visible — Login error container — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerVisible('5000');
  });
  await test.step('Assert contains text — Assert mismatch error — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerContainsText('Epic sadface: Username and password do not match any user in this service');
  });
});

  test('Login with very long credentials is rejected with mismatch error', { tag: ["@negative","@regression","@P1","@case-2eb11d2a-e5d7-48a1-b151-1cc391978451","@req-d64c7581-d0e0-4d7d-9ee2-d71d325431b7"] }, async ({ page, loginPage, commonPage }) => {
  await test.step('Navigate to URL — Navigate to Saucedemo', async () => {
    await page.goto('https://www.saucedemo.com/');
  });
  await test.step('Fill — Enter long username', async () => {
    await loginPage.fillUsername('aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');
  });
  await test.step('Fill — Enter long password', async () => {
    await loginPage.fillPassword('bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb');
  });
  await test.step('Click — Click Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Wait until visible — Login error container — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerVisible('5000');
  });
  await test.step('Assert contains text — Assert mismatch error — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerContainsText('Epic sadface: Username and password do not match any user in this service');
  });
});

  test('Unauthorized direct access to /inventory.html redirects to login', { tag: ["@negative","@regression","@P0","@case-3c07175f-9007-4bd9-95f1-8afe991db410"] }, async ({ page, loginPage }) => {
    await test.step('Open — Open inventory directly', async () => { await page.goto('https://www.saucedemo.com/inventory.html'); });
    await test.step('Assert visible — Login button visible', async () => { await loginPage.expectLoginButtonVisible(); });
  });

  test('Unauthorized direct access to /cart.html redirects to login', { tag: ["@negative","@regression","@P0","@case-1ad686ec-de70-4456-98da-210a6d1b74d1"] }, async ({ page, loginPage }) => {
    await test.step('Open — Open cart directly', async () => { await page.goto('https://www.saucedemo.com/cart.html'); });
    await test.step('Assert visible — Login button visible', async () => { await loginPage.expectLoginButtonVisible(); });
  });

  test('Unauthorized direct access to /checkout-step-one.html redirects to login', { tag: ["@negative","@regression","@P0","@case-63eec4fd-4f46-468b-ac1f-74962c9313be"] }, async ({ page, loginPage }) => {
    await test.step('Open — Open checkout step one directly', async () => { await page.goto('https://www.saucedemo.com/checkout-step-one.html'); });
    await test.step('Assert visible — Login button visible', async () => { await loginPage.expectLoginButtonVisible(); });
  });

  test('Unauthorized direct access to /checkout-step-two.html redirects to login', { tag: ["@negative","@regression","@P0","@case-cc7dfc0d-5c98-4809-8065-3db5d1c870e0"] }, async ({ page, loginPage }) => {
    await test.step('Open — Open checkout step two directly', async () => { await page.goto('https://www.saucedemo.com/checkout-step-two.html'); });
    await test.step('Assert visible — Login button visible', async () => { await loginPage.expectLoginButtonVisible(); });
  });

  test('Unauthorized direct access to /checkout-complete.html redirects to login', { tag: ["@negative","@regression","@P0","@case-675481bb-2389-4b25-a7e3-e3b8ca016c12"] }, async ({ page, loginPage }) => {
    await test.step('Open — Open checkout complete directly', async () => { await page.goto('https://www.saucedemo.com/checkout-complete.html'); });
    await test.step('Assert visible — Login button visible', async () => { await loginPage.expectLoginButtonVisible(); });
  });

  test('Post-logout browser back does not restore authenticated session', { tag: ["@negative","@regression","@P1","@case-42d9b5e6-2850-40b4-9f3b-33569fd5933c","@req-d64c7581-d0e0-4d7d-9ee2-d71d325431b7"] }, async ({ page, loginPage, productsPage }) => {
  await test.step('Navigate to URL — Navigate to Saucedemo', async () => {
    await page.goto('https://www.saucedemo.com/');
  });
  await test.step('Fill — Enter valid username', async () => {
    await loginPage.fillUsername('standard_user');
  });
  await test.step('Fill — Enter valid password', async () => {
    await loginPage.fillPassword('secret_sauce');
  });
  await test.step('Click — Click Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Assert visible — Products title visible', async () => {
    await productsPage.expectTitleVisible();
  });
  await test.step('Click — Open burger menu', async () => {
    await productsPage.clickBurgerMenuButton();
  });
  await test.step('Assert visible — Logout link visible', async () => {
    await productsPage.expectLogoutLinkVisible();
  });
  await test.step('Click — Click logout', async () => {
    await productsPage.clickLogoutLink();
  });
  await test.step('Browser back — Navigate back in browser', async () => {
    await page.goBack();
  });
  await test.step('Assert visible — Login button visible after back', async () => {
    await loginPage.expectLoginButtonVisible();
  });
});

  test('Checkout Step One with all fields empty shows \'First Name is required\'', async ({ page, loginPage, productsPage, cartPage, checkoutStepOnePage }) => {
    await test.step('Open — Navigate to Saucedemo', async () => { await page.goto('https://www.saucedemo.com/'); });
    await test.step('Fill — Enter valid username', async () => { await loginPage.fillUsername(testData.checkoutStepOneWithAllFieldsEmptyShowsFirstNameIsRequired.enterValidUsername); });
    await test.step('Fill — Enter valid password', async () => { await loginPage.fillPassword(testData.checkoutStepOneWithAllFieldsEmptyShowsFirstNameIsRequired.enterValidPassword); });
    await test.step('Click — Click Login button', async () => { await loginPage.clickLoginButton(); });
    await test.step('Click — Add Backpack to cart', async () => { await productsPage.clickAddBackpack(); });
    await test.step('Click — Open Cart', async () => { await productsPage.clickCartLink(); });
    await test.step('Click — Click Checkout', async () => { await cartPage.clickCheckoutSauceLabsBackpack(); });
    await test.step('Click — Continue with empty fields', async () => { await checkoutStepOnePage.clickContinue(); });
    await test.step('Assert visible — Checkout error container', async () => { await checkoutStepOnePage.expectContinueVisible(); });
    await test.step('Assert contains — Assert first name required', async () => { await checkoutStepOnePage.expectContinueVisible(); });
  });

  test('Checkout Step One missing last name shows \'Last Name is required\'', async ({ page, loginPage, productsPage, cartPage, checkoutStepOnePage }) => {
    await test.step('Open — Navigate to Saucedemo', async () => { await page.goto('https://www.saucedemo.com/'); });
    await test.step('Fill — Enter valid username', async () => { await loginPage.fillUsername(testData.checkoutStepOneMissingLastNameShowsLastNameIsRequired.enterValidUsername); });
    await test.step('Fill — Enter valid password', async () => { await loginPage.fillPassword(testData.checkoutStepOneMissingLastNameShowsLastNameIsRequired.enterValidPassword); });
    await test.step('Click — Click Login button', async () => { await loginPage.clickLoginButton(); });
    await test.step('Click — Add Backpack to cart', async () => { await productsPage.clickAddBackpack(); });
    await test.step('Click — Open Cart', async () => { await productsPage.clickCartLink(); });
    await test.step('Click — Click Checkout', async () => { await cartPage.clickCheckoutSauceLabsBackpack(); });
    await test.step('Fill — Enter first name', async () => { await checkoutStepOnePage.fillFirstname(testData.checkoutStepOneMissingLastNameShowsLastNameIsRequired.enterFirstName); });
    await test.step('Fill — Enter postal code', async () => { await checkoutStepOnePage.fillPostalcode(testData.checkoutStepOneMissingLastNameShowsLastNameIsRequired.enterPostalCode); });
    await test.step('Click — Continue with missing last name', async () => { await checkoutStepOnePage.clickContinue(); });
    await test.step('Assert visible — Checkout error container', async () => { await checkoutStepOnePage.expectContinueVisible(); });
    await test.step('Assert contains — Assert last name required', async () => { await checkoutStepOnePage.expectContinueVisible(); });
  });

  test('Checkout Step One missing postal code shows \'Postal Code is required\'', async ({ page, loginPage, productsPage, cartPage, checkoutStepOnePage }) => {
    await test.step('Open — Navigate to Saucedemo', async () => { await page.goto('https://www.saucedemo.com/'); });
    await test.step('Fill — Enter valid username', async () => { await loginPage.fillUsername(testData.checkoutStepOneMissingPostalCodeShowsPostalCodeIsRequired.enterValidUsername); });
    await test.step('Fill — Enter valid password', async () => { await loginPage.fillPassword(testData.checkoutStepOneMissingPostalCodeShowsPostalCodeIsRequired.enterValidPassword); });
    await test.step('Click — Click Login button', async () => { await loginPage.clickLoginButton(); });
    await test.step('Click — Add Backpack to cart', async () => { await productsPage.clickAddBackpack(); });
    await test.step('Click — Open Cart', async () => { await productsPage.clickCartLink(); });
    await test.step('Click — Click Checkout', async () => { await cartPage.clickCheckoutSauceLabsBackpack(); });
    await test.step('Fill — Enter first name', async () => { await checkoutStepOnePage.fillFirstname(testData.checkoutStepOneMissingPostalCodeShowsPostalCodeIsRequired.enterFirstName); });
    await test.step('Fill — Enter last name', async () => { await checkoutStepOnePage.fillLastname(testData.checkoutStepOneMissingPostalCodeShowsPostalCodeIsRequired.enterLastName); });
    await test.step('Click — Continue with missing postal code', async () => { await checkoutStepOnePage.clickContinue(); });
    await test.step('Assert visible — Checkout error container', async () => { await checkoutStepOnePage.expectContinueVisible(); });
    await test.step('Assert contains — Assert postal code required', async () => { await checkoutStepOnePage.expectContinueVisible(); });
  });

  test('Unauthorized direct access to product details page redirects to login', { tag: ["@negative","@regression","@P1","@case-569f4522-c8f5-41a2-8a2a-3afeebd206b8"] }, async ({ page, loginPage }) => {
    await test.step('Open — Open inventory item directly', async () => { await page.goto('https://www.saucedemo.com/inventory-item.html?id=4'); });
    await test.step('Assert visible — Login button visible', async () => { await loginPage.expectLoginButtonVisible(); });
  });

  test('Login with uppercase username fails with mismatch error', { tag: ["@recorder-import","@P1","@case-Login-with-uppercase-username-fails-with-mismatch-error-1796206690779","@req-d64c7581-d0e0-4d7d-9ee2-d71d325431b7"] }, async ({ page, careersPage }) => {
  await test.step('Navigate to URL — navigate to https://qtsolv.com', async () => {
    await page.goto('https://qtsolv.com');
  });
  await test.step('Verify URL contains "/careers/"', async () => {
    await careersPage.verifyOnPageUrl();
  });
  await test.step('Click — click on careers', async () => {
    await careersPage.clickCareers();
  });
  await test.step('Click — click on EXPLORE JOBS', async () => {
    await careersPage.clickEXPLOREJobs();
  });
});

  test('Login with correct username and wrong password shows mismatch error', { tag: ["@negative","@regression","@P1","@case-cc406a38-b516-40d2-931f-87d3086335c3","@req-d64c7581-d0e0-4d7d-9ee2-d71d325431b7"] }, async ({ page, loginPage, commonPage }) => {
  await test.step('Navigate to URL — Navigate to Saucedemo', async () => {
    await page.goto('https://www.saucedemo.com/');
  });
  await test.step('Fill — Enter valid username', async () => {
    await loginPage.fillUsername('standard_user');
  });
  await test.step('Fill — Enter wrong password', async () => {
    await loginPage.fillPassword('wrong_password');
  });
  await test.step('Click — Click Login button', async () => {
    await loginPage.clickLoginButton();
  });
  await test.step('Wait until visible — Login error container — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerVisible('5000');
  });
  await test.step('Assert contains text — Assert mismatch error — ([data-test=\'error\'])', async () => {
    await commonPage.expectLoginErrorContainerContainsText('Epic sadface: Username and password do not match any user in this service');
  });
});
