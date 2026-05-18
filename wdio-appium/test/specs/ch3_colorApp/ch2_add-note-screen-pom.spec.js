const AddNoteScreen = require("../../screenobjects/android/add-note-screen");

describe("Color app", () => {
  // 1. Skip
  it("skip tutorial", async () => {
    await AddNoteScreen.skipBtn.click();
    await expect(AddNoteScreen.addNoteTxt).toBeDisplayed();
  });

  // 2.
  it("Add a note", async () => {
    await AddNoteScreen.addNoteTxt.click();
    await AddNoteScreen.textOption.click();

    // add note title
    await AddNoteScreen.noteTitle.addValue("Notes");
    // add content
    await AddNoteScreen.noteContent.addValue("Study\nGym\nSleep");

    // save the changes
    await AddNoteScreen.saveChanges();

    // assertions
    await expect(AddNoteScreen.editButton).toBeDisplayed();
    await expect(AddNoteScreen.viewButton).toHaveText("Study\nGym\nSleep");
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
