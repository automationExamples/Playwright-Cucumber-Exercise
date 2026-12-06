import { expect, Locator, Page } from '@playwright/test';

export class Purchase {
    private readonly page: Page;
    readonly cartButton: Locator;
    readonly checkoutButton: Locator;
    readonly firstNameField: Locator;
    readonly lastNameField: Locator;
    readonly postalCodeField: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly purchaseMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartButton = this.page.locator('.shopping_cart_link');
        this.checkoutButton = this.page.locator('#checkout');
        this.firstNameField = this.page.locator('#first-name');
        this.lastNameField = this.page.locator('#last-name');
        this.postalCodeField = this.page.locator('#postal-code');
        this.continueButton = this.page.locator('#continue');
        this.finishButton = this.page.locator('#finish');
        this.purchaseMessage = this.page.locator('.complete-header');
    }

    // Functional methods

    public async openTheCart() {
        await this.cartButton.click();
    }

    public async clickCheckoutButton() {
        await this.checkoutButton.click();
    }

    public async enterCheckoutInformation() {
        await this.firstNameField.fill('George');
        await this.lastNameField.fill('Kovalski');
        await this.postalCodeField.fill('28278');
    }

    public async clickContinueButton() {
        await this.continueButton.click();
    }

    public async clickFinishButton() {
        await this.finishButton.click();
    }

    // Verification methods

    public async verifyPurchaseMessage(expectedMessage: string) {
        expect(await this.purchaseMessage.innerText()).toBe(expectedMessage);
    }
}
