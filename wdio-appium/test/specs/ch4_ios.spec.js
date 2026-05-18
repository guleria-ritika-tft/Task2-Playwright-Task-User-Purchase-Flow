// describe("ios", () => {
//   it("ios test", () => {});
// });

// finding elemetns in IOS

describe("iOS Find Element", () => {
  it("find elements by accessibility id", async () => {
    await $("~Alert Views").click();
    await $("~Simple").click();
    await expect(await driver.getAlertText()).toContain(
      "A Short Title Is Best",
    );
  });

  it("find by tag name(button, text etc)", async () => {
    // single element
    console.log(await $("XCUIElementTypeStaticText").getText());

    // multiple elements
    const textEls = await $$("XCUIElementTypeStaticText");

    for (const element of textEls) {
      console.log(await element.getText());
    }
  });

  it("find elements by XPATH", async () => {
    // await $('//XCUIElementTypeStaticText[@name="Alert Views"]').click();
    // await $('//XCUIElementTypeStaticText[@name="Simple"]').click();

    await $('//*[@name="Alert Views"]').click();
    await $('//*[@name="Simple"]').click();
    await expect(await driver.getAlertText()).toContain(
      "A Short Title Is Best",
    );
  });

  it("find elements by class chain", async () => {
    const alertText = '**/XCUIElementTypeStaticText[`name == "Alert Views"`]';
    // const alertText = '**/XCUIElementTypeStaticText[`name CONTAINS "Alert Views"`]';

    await $(`-ios class chain:${alertText}`).click();
    await $("~Simple").click();
    await expect(await driver.getAlertText()).toContain(
      "A Short Title Is Best",
    );
  });

  it("Predicate string", async () => {
    const alertText = 'name == "Alert Views"';
    // const alertText = 'value BEGINSWITH[c] "alert"';
    await $(`-ios predicate string:${alertText}`).click();
    await $("~Simple").click();
    await expect(await driver.getAlertText()).toContain(
      "A Short Title Is Best",
    );
  });

  it.only("search", async () => {
    await $("~Search").click();
    await $("~Default").click();

    await $("//XCUIElementTypeSearchField").addValue("Ritika");
    await expect($("//XCUIElementTypeSearchField")).toHaveAttr("value");

    await $("~Clear text").click();
    await expect($("//XCUIElementTypeSearchField")).not.toHaveAttr("value");
  });
});
