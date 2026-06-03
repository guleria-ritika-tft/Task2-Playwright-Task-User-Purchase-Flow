class LoginPage {
  get username() {
    return $("~Username input field");
  }

  get password() {
    return $("~Password input field");
  }

  get loginBtn() {
    return $("~Login button");
  }

  async login(user, pass) {
    await this.username.waitForDisplayed();
    await this.username.setValue(user);

    await this.password.waitForDisplayed();
    await this.password.setValue(pass);

    await this.loginBtn.waitForDisplayed();
    await this.loginBtn.click();
  }
}

module.exports = new LoginPage();
