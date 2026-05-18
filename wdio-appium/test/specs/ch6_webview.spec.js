describe("Web Browser Access", () => {
  before(async () => {});

  it("Access external link and verify content in the browser", async () => {
    // click on the nav icon
    await $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/icon_nav"]',
    ).click();

    // get current context
    // console.log(await driver.getContext());

    // await driver.pause(2000);

    // get all context
    console.log(await driver.getContexts());

    // click on the facebook link
    await $('//*[@text="Like us on Facebook"]').click();

    // switch to webview chrome context
    await driver.switchContext("WEBVIEW_chrome");

    // assert the cover image is displayed
    const coverImg = await $(".img.coverPhoto");
    await expect(coverImg).toBeDisplayed();

    // switch back to app
    // await driver.switchContext("NATIVE_APP");
    // await driver.back();

    // // continue with the app stuff...
    // await $('//*[@text="Notes"]').click();
    // await expect($('//*[@text="Add note"]')).toBeDisplayed();
  });
});
