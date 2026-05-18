// separates locators or selectors from test file using POM

class AddNoteScreen {
  get skipBtn() {
    return $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/btn_start_skip"]',
    );
  }

  get addNoteTxt() {
    return $('//*[@text="Add note"]');
  }

  get textOption() {
    return $('//*[@text="Text"]');
  }

  get noteTitle() {
    return $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_title"]',
    );
  }

  get noteContent() {
    return $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_note"]',
    );
  }

  get editButton() {
    return $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/edit_btn"]',
    );
  }

  get viewButton() {
    return $(
      '//*[@resource-id="com.socialnmobile.dictapps.notepad.color.note:id/view_note"]',
    );
  }

  //Helper function
  async saveChanges() {
    await driver.back();
    await driver.back();
  }
}

module.exports = new AddNoteScreen(); //commonJS
// ES6 modern way: export default new AddNoteScreen();
// export default new AddNoteScreen();
