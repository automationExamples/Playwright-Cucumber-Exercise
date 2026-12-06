import { expect, Locator, Page } from "@playwright/test"

export class Login {
    // suggest to move the password to .env file  or do encryptionfor security reason
    private readonly password: string = 'secret_sauce';

    private readonly page: Page;
    readonly passwordField: Locator;
    readonly userNameField: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.passwordField = this.page.locator('input[id="password"]');
        this.userNameField = this.page.locator('input[id="user-name"]');
        this.loginButton = this.page.locator('input[id="login-button"]');
        this.errorMessage = this.page.locator('[data-test="error"]');
    }

    // Functional methods

    public async loginAsUser(userName: string) {
        await this.userNameField.fill(userName);
        await this.passwordField.fill(this.password);
        await this.loginButton.click();
    }

    // Verification methods

    public async validateTitle(expectedTitle: string) {
        expect(await this.page.title()).toBe(expectedTitle);
    }

    public async verifyErrorMessage(expectedErrorMessage: string) {
        expect(await this.errorMessage.innerText()).toBe(expectedErrorMessage);
    }
}
