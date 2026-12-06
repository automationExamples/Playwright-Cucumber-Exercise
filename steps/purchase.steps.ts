import { Then, When } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Purchase } from '../pages/purchase.page';

// Functional steps

When('I open the cart', async () => {
    await new Purchase(getPage()).openTheCart();
});

When('I click Checkout', async () => {
    await new Purchase(getPage()).clickCheckoutButton();
});

When('I enter the checkout information', async () => {
    await new Purchase(getPage()).enterCheckoutInformation();
});

When('I click Continue', async () => {
    await new Purchase(getPage()).clickContinueButton();
});

When('I click Finish', async () => {
    await new Purchase(getPage()).clickFinishButton();
});

// Verification steps

Then('I verify the purchase message {string}', async (expectedMessage) => {
    await new Purchase(getPage()).verifyPurchaseMessage(expectedMessage);
});
