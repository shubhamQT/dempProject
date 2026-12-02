import { test as base, expect } from "@playwright/test";
import { CareerDetailsPage } from "../pageobjects/CareerDetailsPage";
import { CareersPage } from "../pageobjects/CareersPage";
import { CartPage } from "../pageobjects/CartPage";
import { CheckoutCompletePage } from "../pageobjects/CheckoutCompletePage";
import { CheckoutStepOnePage } from "../pageobjects/CheckoutStepOnePage";
import { CheckoutStepTwoPage } from "../pageobjects/CheckoutStepTwoPage";
import { CommonPage } from "../pageobjects/CommonPage";
import { HomePage } from "../pageobjects/HomePage";
import { InventoryPage } from "../pageobjects/InventoryPage";
import { LoginPage } from "../pageobjects/LoginPage";
import { ProductsPage } from "../pageobjects/ProductsPage";

type AppFixtures = {
  careerDetailsPage: CareerDetailsPage;
  careersPage: CareersPage;
  cartPage: CartPage;
  checkoutCompletePage: CheckoutCompletePage;
  checkoutStepOnePage: CheckoutStepOnePage;
  checkoutStepTwoPage: CheckoutStepTwoPage;
  commonPage: CommonPage;
  homePage: HomePage;
  inventoryPage: InventoryPage;
  loginPage: LoginPage;
  productsPage: ProductsPage;
};

export const test = base.extend<AppFixtures>({
  careerDetailsPage: async ({ page }, use) => {
    await use(new CareerDetailsPage(page));
  },
  careersPage: async ({ page }, use) => {
    await use(new CareersPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
  checkoutStepOnePage: async ({ page }, use) => {
    await use(new CheckoutStepOnePage(page));
  },
  checkoutStepTwoPage: async ({ page }, use) => {
    await use(new CheckoutStepTwoPage(page));
  },
  commonPage: async ({ page }, use) => {
    await use(new CommonPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
});

export { expect };
