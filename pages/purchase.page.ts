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
        const actualText = await this.page.locator(this.confirmationText).textContent({ timeout: 5000 });
        if (actualText !== expectedText) {
          throw new Error(`Expected confirmation text to be ${expectedText} but found ${actualText}`);
        }
    }
}
