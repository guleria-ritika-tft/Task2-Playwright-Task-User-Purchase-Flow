import { test, expect } from "@playwright/test";
import { testData } from "../test-data/user";
import { LoginPage } from "../page-objects/loginPage";
import { InventoryPage } from "../page-objects/inventoryPage";
import { CartPage } from "../page-objects/cartPage";
import { CheckoutPage } from "../page-objects/checkoutPage";
import { CheckoutCompletePage } from "../page-objects/checkoutCompletePage";

test.describe("User Purchase Flow", () => {
  test("Complete Purchase Flow", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const completePage = new CheckoutCompletePage(page);

    await loginPage.goto();

    await loginPage.login(testData.username, testData.password);

    await inventoryPage.verifyLogin(); //assertion

    await inventoryPage.addProductToCart();

    await inventoryPage.verifyProductAdded(); //assertion

    await inventoryPage.openCart();

    await cartPage.verifyCartContents(); //assertion

    await cartPage.checkout();

    await checkoutPage.fillCheckoutInfo(
      testData.firstName,
      testData.lastName,
      testData.postalCode,
    );

    await checkoutPage.finishOrder();

    await completePage.verifyOrderSuccess(); //assertion

    await completePage.logout();

    await completePage.verifyLogout(); //assertion
  });
});
