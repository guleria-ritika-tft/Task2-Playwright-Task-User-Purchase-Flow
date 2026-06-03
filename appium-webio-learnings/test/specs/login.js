const HomePage = require("../../page-objects/homePage");
const LoginPage = require("../../page-objects/loginPage");
const productPage = require("../../page-objects/productPage");
const user = require("../../test-data/user");

describe("Login Task 1", () => {
  beforeEach("open menu", async () => {
    await HomePage.openMenu();
  });

  it("Login", async () => {
    await HomePage.loginClick();

    // await LoginPage.login("bob@example.com", "10203040");
    await LoginPage.login(user.username, user.password);

    console.log("Login clicked");

    await driver.pause(3000);

    //assertion
    await expect(productPage.productsTitle).toBeDisplayed();
  });
});
