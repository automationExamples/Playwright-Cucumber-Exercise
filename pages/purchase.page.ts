import { Page, expect } from '@playwright/test';

export class Purchase {
    private readonly page: Page;
    private readonly shoppingCart = '.shopping_cart_link';
    private readonly checkoutButton = '#checkout';
    private readonly firstNameField = '#first-name';
    private readonly lastNameField = '#last-name';
    private readonly postalCodeField = '#postal-code';
    private readonly continueButton = '#continue';
    private readonly finishButton = '#finish';
    private readonly confirmationMessage = '.complete-header';
    private readonly checkoutErrorMessage = '[data-test="error"]';
    private readonly cartItems = '.cart_item';
    private readonly cartBadge = '.shopping_cart_badge';

    constructor(page: Page) {
        this.page = page;
    }

    public async openShoppingCart() {
        await this.page.locator(this.shoppingCart).click();
    }

    public async selectCheckout() {
        await this.page.locator(this.checkoutButton).click();
    }

    public async enterCheckoutInformation(
        firstName: string,
        lastName: string,
        postalCode: string
    ) {
        await this.page.locator(this.firstNameField).fill(firstName);
        await this.page.locator(this.lastNameField).fill(lastName);
        await this.page.locator(this.postalCodeField).fill(postalCode);
    }

    public async selectContinue() {
        await this.page.locator(this.continueButton).click();
    }

    public async selectFinish() {
        await this.page.locator(this.finishButton).click();
    }

    public async validatePurchaseConfirmation(expectedMessage: string) {
        const confirmation = this.page.locator(this.confirmationMessage);

        await expect(confirmation).toBeVisible();
        await expect(confirmation).toHaveText(expectedMessage);
    }

    public async validateProductInCart(productName: string) {
        const product = this.page.locator(this.cartItems)
            .filter({ hasText: productName });

        await expect(product).toBeVisible();
        await expect(product.locator('.inventory_item_name')).toHaveText(productName);
    }

    public async removeProductFromCart(productName: string) {
        const product = this.page.locator(this.cartItems).filter({ hasText: productName });
        await product.getByRole('button', { name: 'Remove' }).click();
    }

    public async validateEmptyCart() {
        await expect(this.page.locator(this.cartItems)).toHaveCount(0);
        await expect(this.page.locator(this.cartBadge)).toHaveCount(0);
    }

    public async validateCheckoutErrorMessage(expectedMessage: string) {
        const error = this.page.locator(this.checkoutErrorMessage);

        await expect(error).toBeVisible();
        await expect(error).toHaveText(expectedMessage);
        await expect(this.page).toHaveURL(/checkout-step-one\.html$/);
    } 
}
