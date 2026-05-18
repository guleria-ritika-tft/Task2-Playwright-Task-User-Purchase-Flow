const DeleteNoteScreen = require("../../screenobjects/android/delete-note-screen");

describe("Delete the note", () => {
  it("Delete a note & check in trash can", async () => {
    await DeleteNoteScreen.skipTutorial();
    await DeleteNoteScreen.addAndSaveNote("Notes", "Study\nGym\nSleep");

    // press back
    await driver.back();

    // save note text
    const note = await DeleteNoteScreen.noteTitle.getText();

    // click on the note
    await DeleteNoteScreen.noteTitle.click();

    // click on 3 dots
    await DeleteNoteScreen.moreIcon.click();

    // click on delete item
    await DeleteNoteScreen.deleteIcon.click();

    // accept alert
    await driver.acceptAlert();

    // click on nav icon
    await DeleteNoteScreen.navIcon.click();

    // click on trash can
    await DeleteNoteScreen.trashIcon.click();

    // assertion
    const trashCanItem = await DeleteNoteScreen.noteTitle.getText();

    await expect(trashCanItem).toEqual(note);

    // click on delete
    await DeleteNoteScreen.clickOnDeleteIcon.click();
  });
});
