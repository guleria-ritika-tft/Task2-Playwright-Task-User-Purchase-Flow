// describe("test", () => {
//   it("test", async () => {
//     await driver.pause(3000);
//   });
// });

describe("Color app", () => {
  // 1. Skip
  it("skip tutorial", async () => {
    await $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/btn_start_skip"]',
    ).click();
    await expect($('//*[@text="Add note"]')).toBeDisplayed();
  });

  // 2.
  it("Add a note", async () => {
    await $('//*[@text="Add note"]').click();
    await $('//*[@text="Text"]').click();
    // add note title
    await $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_title"]',
    ).addValue("Notes");
    // add content
    await $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_note"]',
    ).addValue("Study\nGym\nSleep");

    // save the changes
    driver.back();
    driver.back();

    // assertions
    await expect(
      $(
        '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_btn"]',
      ),
    ).toBeDisplayed();
    await expect(
      $(
        '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/view_note"]',
      ),
    ).toHaveText("Study\nGym\nSleep");
  });

  // 3.
  it("Delete a note & check in trash can", async () => {
    // press back
    await driver.back();

    // save note text
    const note = await $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/title"]',
    ).getText();

    // click on the note
    await $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/title"]',
    ).click();

    // click on 3 dots
    await $("~More").click();

    // click on delete item
    await $('//*[@text="Delete"]').click();

    // accept alert
    await driver.acceptAlert();

    // click on nav icon
    await $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/icon_nav"]',
    ).click();

    // click on trash can
    await $('//*[@text="Trash Can"]').click();

    // assertion
    const trashCanItem = await $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/title"]',
    ).getText();

    await expect(trashCanItem).toEqual(note);

    // click on delete
    await $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/type_image"]',
    ).click();
  });
});
