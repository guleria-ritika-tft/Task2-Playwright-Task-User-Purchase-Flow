//xit ignore the test and it.only  runs only selected test
// npx wdio run ./config/wdio.android.conf.js

describe("Android Elements Test", () => {
  // 1.find elements by accessibility id
  it.only("Find element by accessibility id", async () => {
    const appOption = await $("~App"); //1. find elements by accessibility id
    await appOption.click(); // 2. click on element
    // 3. assertion
    const actionBar = await $("~Action Bar");
    await expect(actionBar).toBeExisting();
  });

  //2. Find elements by class name and tag names
  it("Find elements by class name", async () => {
    const className = await $("android.widget.TextView"); //find element by class name
    const text = await className.getText();
    console.log(text);
    //assertion
    await expect(className).toHaveText("API Demos");
  });

  //3. xpath - (//tagName[@attribute=value])
  xit("Find elements by XPath", async () => {
    await $('//android.widget.TextView[content-desc="App"]').click();
    await $('//android.widget.TextView[content-desc="Alert Dialogs"]').click();

    // find by resource id

    // find by text
    await $('//android.widget.TextView[@text="Command two"]').click();
  });

  //4. Find elements by UIAutomator(native android) not w appium
  it("Find elements by UIAutomator", async () => {
    await $('android=new UiSelector().textContains("App")').click();
  });

  //5. Workign with Multiple elements using $$
  it("Find multiple elements", async () => {
    const expectedList = [
      "API Demos",
      "Access'ibility",
      "Accessibility",
      "Animation",
      "App",
      "Content",
      "Graphics",
      "Media",
      "NFC",
      "OS",
      "Preference",
      "Text",
      "Views",
    ];

    const actualList = [];

    // find multiple elements
    const textList = await $$("android.widget.TextView");
    // loop thrugh item
    for (const element of textList) {
      actualList.push(await element.getText());
    }
    // assert the list
    await expect(actualList).toEqual(expectedList);
  });
});

// 6. Working w text field
it("Workign with TextField", async () => {
  await $("~Views").click(); //access the auto complete screen
  await $("~Auto Complete").click(); //await $('//*[@text = "Auto Complete"]').click();
  await $('//*[@content-desc ="1. Screen Top"]').click();

  //enter the country name
  const textfield = await $(
    '//*[@resource-id="io.appium.android.apis:id/edit"]',
  );
  await textfield.addValue("India");
  //   assertion
  await expect(textfield).toHaveText("India");
});

// mock interview

// describe("Hamburger icon", () => {
//   it("should open navigation drawer", async () => {
//     await $("~Open navigation").click();

//     await $('android=new UiSelector().text("Trash")').click();

//     await expect($('android=new UiSelector().text("Trash")')).toBeDisplayed();
//   });
// });

// describe("user", () => {
//   it("user login", async () => {
//     await $("~usernameInput").setValue("admin");
//     await $("~passwordInput").setValue("admin123");
//     await $("~loginBtn").click();

//     const popup = $("~updatePopup");
//     const closePopup = $("closePopupBtn");

//     // handle popup ONLY if it exists
//     if (await popup.isDisplayed()) {
//       await closePopup.click();
//     }

//     // assertion
//     await expect($("~homeTitle")).toBeDisplayed();
//     // await homeTitle.waitForDisplayed({ timeout: 10000 });

//     await expect($("~homeTitle")).toHaveText("Welcome");
//     await expect($("~logoutBtn")).toBeDisplayed();
//   });
// });
