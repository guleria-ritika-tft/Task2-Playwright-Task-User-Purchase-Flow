describe("iOS native", async () => {
  it("working with iOS alert/dialog", async () => {
    await $("~Alert Views").click();
    await $("~Okay / Cancel").click();

    console.log(await driver.getAlertText());

    await $("~OK").click();
    // await $("~Cancel").click();

    // accept/dismissAlert
    // await driver.dismissAlert();

    // assertion
    await expect($("~OK")).not.toExist();
  });

  it.only("Scrollable elements", async () => {
    // easiest
    // await driver.execute("mobile:scroll", { direction: "down" });
    // await driver.execute("mobile:scroll", { direction: "up" });

    // complex
    await $("~Picker View").click();
    const redPicker = await $("~Red color component value");
    const greenPicker = await $("~Green color component value");
    const bluePicker = await $("~Blue color component value");

    // await driver.execute("mobile:scroll", {
    //   element: redPicker.elementId,
    //   direction: "down",
    // });

    // await driver.execute("mobile:scroll", {
    //   element: bluePicker.elementId,
    //   direction: "up",
    // });

    // set value using scrollable picker. EX: purple(125,0,125)
    await redPicker.addValue("125");
    await greenPicker.addValue("0");
    await bluePicker.addValue("125");

    await driver.pause(2000);
  });
});
