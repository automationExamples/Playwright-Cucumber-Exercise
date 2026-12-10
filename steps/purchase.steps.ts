import { When, Then, DataTable } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Purchase } from '../pages/purchase.page';

When('I open the shopping cart', async () => {
    await new Purchase(getPage()).openShoppingCart();
});

When('I select checkout', async () => {
    await new Purchase(getPage()).selectCheckout();
});

When('I enter the following checkout information:', async (dataTable: DataTable) => {
    const data = dataTable.rowsHash();

    await new Purchase(getPage()).enterCheckoutInformation(
        data['First Name'],
        data['Last Name'],
        data['Postal Code']
    );
});

When('I select continue', async () => {
    await new Purchase(getPage()).selectContinue();
});

When('I select finish', async () => {
    await new Purchase(getPage()).selectFinish();
});

When('I remove {string} from the shopping cart', async (productName: string) => {
    await new Purchase(getPage()).removeProductFromCart(productName);
});

Then('I should see the purchase confirmation {string}', async (expectedMessage: string) => {
    await new Purchase(getPage()).validatePurchaseConfirmation(expectedMessage);
});

Then('I should see {string} in the shopping cart', async (productName: string) => {
    await new Purchase(getPage()).validateProductInCart(productName);
});

Then('the shopping cart should be empty', async () => {
    await new Purchase(getPage()).validateEmptyCart();
});

Then('I should see the checkout error message {string}', async (expectedMessage: string) => {
    await new Purchase(getPage()).validateCheckoutErrorMessage(expectedMessage);
});
