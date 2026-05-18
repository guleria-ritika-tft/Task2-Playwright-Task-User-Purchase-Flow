// 1. Package (full tech name of the app) & Activity

describe("Android Native features Tests", () => {
  it.only("Access an Activity Directly", async () => {
    // access activity
    await driver.startActivity(
      "io.appium.android.apis",
      "io.appium.android.apis.app.AlertDialogSamples",
    );
    // pause 3s
    await driver.pause(3000);

    // assertion
    await expect($('//*[@text="App/Alert Dialogs"]')).toExist();
  });
});

// 2. Alert/Dialog
it("Alert and Dialog boxes", async () => {
  // access activity
  await driver.startActivity(
    "io.appium.android.apis",
    "io.appium.android.apis.app.AlertDialogSamples",
  );

  //   await $('//*[resource-id = "android:id/text1"]').click(); //no need of this step bcz above android directly jumps on this screen AlertDialogSamples

  // click on first dialog
  await $('//*[@resource-id="io.appium.android.apis:id/two_buttons"]').click();
  //   accept alert
  await driver.acceptAlert();

  // dismiss alert
  //   await driver.dismissAlert();

  //   get alert text
  //   console.log("Alert text: ", await driver.getAlertText());

  //click on OK button
  //   await $('//*[@resource-id="android:id/button1"]').click();
  //   assertion
  await expect($('//*[@resource-id="android:id/alertTitle"]')).not.toExist();
});

// 3. Vertical scroll
it("vertical scrolling", async () => {
  await $("~App").click();
  await $("~Activity").click();

  //scroll the the end (niot stable if element gets moved somewhere like top)
  //await $("android=new UiScrollable(new UiSelector().scrollable(true)).scrollToEnd(1,5)");

  //Scroll Text into View
  await $(
    'android=new UiScrollable(new UiSelector().scrollable(true)).scrollTextIntoView("Secure Surfaces")',
  ).click();

  //   await $("~Secure Surfaces").click();

  //   assertion
  await expect($("~Secure Dialog")).toExist();
});

// 4. Horizontal scroll
it("Horizontal scroll", async () => {
  await driver.startActivity(
    "io.appium.android.apis",
    "io.appium.android.apis.view.Gallery1",
  );
  //horizontal scroll
  await $(
    "android=new UiScrollable(new UiSelector().scrollable(true)).setAsHorizontalList().scrollForward()",
  );

  await driver.pause(3000);
});

// 5. Working with date picker using horizontal scroll
it("Working with date picker", async () => {
  // access the date picker
  await driver.startActivity(
    "io.appium.android.apis",
    "io.appium.android.apis.view.DateWidgets1",
  );

  // get current date
  const date = await $(
    '//*[@resource-id="io.appium.android.apis:id/dateDisplay"]',
  );
  const currentDate = await date.getText();

  // click on change the date button
  await $('//*[@resource-id="io.appium.android.apis:id/pickDate"]').click();

  // scroll right to next month
  await $(
    "android=new UiScrollable(new UiSelector().scrollable(true)).setAsHorizontalList().scrollForward()",
  );

  // select the 10th date
  await $('//*[@text="10"]').click();

  // click on OK button
  await $('//*[@text="OK"]').click();

  // verify the updated date
  await expect(await date.getText()).not.toEqual(currentDate);
});
