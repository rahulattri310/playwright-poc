class CartPage {
  constructor(page) {
    this.page = page;
    this.addToCart = page.getByTestId('add-to-cart');
    this.cartIcon = page.getByTestId('nav-cart');
    this.cartQuantity = page.getByTestId('cart-quantity');
    this.cartTitles = page.getByTestId('product-title');
    this.itemRows = page.getByRole('row').filter({ has: page.getByRole('spinbutton') });
    this.quantityInputs = page.getByRole('spinbutton');
    this.footerRow = page.getByRole('row').last();
  }

  async openProduct(name) {
    const productsLoaded = this.page.waitForResponse(
      (r) => r.url().includes('/products') && r.ok()
    );
    await this.page.goto('/');
    await productsLoaded;

    await this.page
      .getByTestId('product-name')
      .filter({ hasText: name })
      .first()
      .click();
    await this.page.waitForURL(/\/product\//);
  }

  async addCurrentProduct() {
    await this.addToCart.waitFor({ state: 'visible' });
    await this.addToCart.click();
    await this.page.getByRole('alert').filter({ hasText: 'Product added' }).waitFor();
  }

  async openCart() {
    await this.cartIcon.click();
    await this.page.waitForURL(/\/checkout/);
  }

  async lineTotals() {
    const cells = await this.itemRows.locator('td:nth-child(4)').allTextContents(); // CSS: table column, no test id exists
    return cells.map((t) => parseFloat(t.replace(/[^0-9.]/g, '')));
  }

  async grandTotal() {
    const text = await this.footerRow.innerText();
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }
}

module.exports = { CartPage };