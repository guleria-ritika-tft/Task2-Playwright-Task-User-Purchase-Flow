class ProductPage {
  get productsTitle() {
    return $('//android.widget.TextView[@text="Products"]');
  }
}

module.exports = new ProductPage();
