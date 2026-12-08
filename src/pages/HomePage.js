class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.sortSelect = page.getByTestId('sort');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
    this.searchHeading = page.getByRole('heading', { name: /Searched for/ });
  }

  async goto() {
    await this.page.goto('/');
  }

  async search(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async sortBy(value) {
    await this.sortSelect.selectOption(value);
  }

  async filterByCategory(name) {
    await this.page.getByRole('checkbox', { name }).check();
  }
}

module.exports = { HomePage };