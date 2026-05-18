describe("webview ios", () => {
  it("working with dynamic webview", async () => {
    await $("~Webview").click();

    // wait until you get multiple contexts
    await driver.waitUntil(
      async () => {
        const contexts = await driver.getContexts();
        return contexts.length > 1;
      },
      { timeout: 3000, timeoutMsg: "Time out waiting for another context" },
    );

    // get all the contexts
    const contexts = await driver.getContexts();

    // switch to webview context
    await driver.switchContext(contexts[1]);

    // await driver.takeScreenshot();
    // await driver.saveScreenshot("ch7.png");

    // assertion
    // const subTitleText = await $(".hero_subtitle");
    // await expect(subTitleText).toHaveText("automation");

    // switch back to Native app
    await driver.switchContext("NATIVE_APP");
    await $("~Home").click();

    // asssertion
    const webdriverTxt = await $('//*[@name="WEBDRIVER"]');
    await expect(webdriverTxt).toBeDisplayed();
  });
});
