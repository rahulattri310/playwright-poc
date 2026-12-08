const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.proceedButton = page.getByRole('button', { name: 'Proceed to checkout' });
    this.street = page.getByTestId('street');
    this.city = page.getByTestId('city');
    this.state = page.getByTestId('state');
    this.postalCode = page.getByTestId('postal_code');
    this.houseNumber = page.getByRole('textbox', { name: 'House number' });
    this.paymentMethod = page.getByTestId('payment-method');
    this.finish = page.getByTestId('finish');
    this.paymentSuccess = page.getByTestId('payment-success-message');
    this.confirmation = page.getByText(/thanks for your order/i);
  }

  async proceed() {
    // Step 1: cart page
    await this.proceedButton.click();
    // Step 2: "you are already logged in" page
    await this.page.getByText(/you are already logged in/i).waitFor();
    await this.proceedButton.click();
    // Step 3: billing form is now visible
    await this.street.waitFor({ state: 'visible' });
  }

  async fillBilling(address) {
    await this.postalCode.fill(address.postal_code);
    await this.houseNumber.fill('42');
    await this.street.fill(address.street);
    await this.city.fill(address.city);
    await this.state.fill(address.state);
    await expect(this.proceedButton).toBeEnabled();
    await this.proceedButton.click();
  }
    async fillBillingPartial(address) {
    await this.postalCode.fill(address.postal_code);
    await this.street.fill(address.street);
  }

  async payCashOnDelivery() {
    await this.paymentMethod.selectOption('cash-on-delivery');
    await this.finish.click();
  }
}

module.exports = { CheckoutPage };