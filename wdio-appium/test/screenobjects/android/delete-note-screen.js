const AddNoteScreen = require("./add-note-screen");

class DeleteNoteScreen {
  async skipTutorial() {
    await AddNoteScreen.skipBtn.click();
    await expect(AddNoteScreen.addNoteTxt).toBeDisplayed();
  }

  async addAndSaveNote(noteHeading, noteBody) {
    await AddNoteScreen.addNoteTxt.click();
    await AddNoteScreen.textOption.click();

    // add note title
    // await AddNoteScreen.noteTitle.addValue("Notes");
    await AddNoteScreen.noteTitle.addValue(noteHeading);

    // add content
    // await AddNoteScreen.noteContent.addValue("Study\nGym\nSleep");
    await AddNoteScreen.noteContent.addValue(noteBody);

    // save the changes
    await AddNoteScreen.saveChanges();

    // assertions
    await expect(AddNoteScreen.editButton).toBeDisplayed();
    await expect(AddNoteScreen.viewButton).toHaveText(noteBody);
  }

  get noteTitle() {
    return $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/title"]',
    );
  }

  get moreIcon() {
    return $("~More");
  }

  get deleteIcon() {
    return $('//*[@text="Delete"]');
  }

  get navIcon() {
    return $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/icon_nav"]',
    );
  }

  get trashIcon() {
    return $('//*[@text="Trash Can"]');
  }

  get clickOnDeleteIcon() {
    return $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/type_image"]',
    );
  }
}

module.exports = new DeleteNoteScreen();
