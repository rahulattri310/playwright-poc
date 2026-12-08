class CartPage {
  constructor(page) {
    this.page = page;
    this.addToCart = page.getByTestId('add-to-cart');
    this.cartIcon = page.getByTestId('nav-cart');
    this.cartQuantity = page.getByTestId('cart-quantity');
  }

      async openProduct(name) {
    await this.page.goto('/');
    await this.page.getByTestId('product-name').filter({ hasText: name }).first().click();
    await this.page.waitForURL(/\/product\//);
  }

  async addCurrentProduct() {
    await this.addToCart.waitFor({ state: 'visible' });
    await this.addToCart.click();
  }
}

module.exports = { CartPage };