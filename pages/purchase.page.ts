import { Page } from "@playwright/test"

export class Purchase {
    private readonly page: Page
    private readonly cartLink: string = 'a[data-test="shopping-cart-link"]'
    private readonly checkoutButton: string = 'button[id="checkout"]'
    private readonly firstNameField: string = 'input[id="first-name"]'
    private readonly lastNameField: string = 'input[id="last-name"]'
    private readonly zipCodeField: string = 'input[id="postal-code"]'
    private readonly continueButton: string = 'input[id="continue"]'
    private readonly finishButton: string = 'button[id="finish"]'
    private readonly confirmationText: string = 'h2[data-test="complete-header"]'
    private readonly itemName: string = 'div[data-test="inventory-item-name"]'
    private readonly itemPrice: string = 'div[data-test="inventory-item-price"]'
    private readonly itemTotal: string = 'div[data-test="subtotal-label"]'
    private readonly tax: string = 'div[data-test="tax-label"]'
    private readonly total: string = 'div[data-test="total-label"]'

    constructor(page: Page) {
        this.page = page;
    }

    public async selectCart() {
        await this.page.locator(this.cartLink).click()
    }

    public async selectCheckout() {
        await this.page.locator(this.checkoutButton).click()
    }

    public async fillInCustomerDetails(firstName: string, lastName: string, zipCode: string) {
        await this.page.locator(this.firstNameField).fill(firstName)
        await this.page.locator(this.lastNameField).fill(lastName)
        await this.page.locator(this.zipCodeField).fill(zipCode)
    }

    public async selectContinue() {
        await this.page.locator(this.continueButton).click()
    }

    public async selectFinish() {
        await this.page.locator(this.finishButton).click()
    }

    public async validateConfirmationText(expectedText: string) {
        await this.validateText('confirmation text', this.confirmationText, expectedText)
    }

    public async validateItem(expectedName: string, expectedPrice: string) {
        await this.validateText('item name', this.itemName, expectedName)
        await this.validateText('item price', this.itemPrice, expectedPrice)
    }

    public async validateTotals(expectedItemTotal: string, expectedTax: string, expectedTotal: string) {
        await this.validateText('item total', this.itemTotal, `Item total: ${expectedItemTotal}`)
        await this.validateText('tax', this.tax, `Tax: ${expectedTax}`)
        await this.validateText('total', this.total, `Total: ${expectedTotal}`)
    }

    private async validateText(description: string, selector: string, expectedText: string) {
        const actualText = await this.page.locator(selector).textContent({ timeout: 5000 });
        if (actualText !== expectedText) {
          throw new Error(`Expected ${description} to be ${expectedText} but found ${actualText}`);
        }
    }
}
