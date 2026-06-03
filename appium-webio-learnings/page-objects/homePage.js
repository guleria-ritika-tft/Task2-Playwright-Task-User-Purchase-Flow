class HomePage {
  get menuBtn() {
    return $("~open menu");
  }

  async openMenu() {
    return this.menuBtn.click();
  }

  get login() {
    return $("~menu item log in");
  }

  async loginClick() {
    return this.login.click();
  }

  //   get logout() {
  //     return $("~menu item log out");
  //   }

  //   async logoutClick() {
  //     return this.logout.click();
  //   }
}

module.exports = new HomePage();
