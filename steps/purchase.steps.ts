import { Then } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Purchase } from '../pages/purchase.page';

Then('I will select the cart', async () => {
  await new Purchase(getPage()).selectCart();
});

Then('I will select Checkout', async () => {
  await new Purchase(getPage()).selectCheckout();
});

Then('I will enter the checkout information {string} {string} {string}', async (firstName, lastName, postalCode) => {
  await new Purchase(getPage()).enterCheckoutInformation(firstName, lastName, postalCode);
});

Then('I will select Continue', async () => {
  await new Purchase(getPage()).selectContinue();
});

Then('I should see the checkout error message {string}', async (expectedErrorMessage) => {
  await new Purchase(getPage()).validateErrorMessage(expectedErrorMessage);
});

Then('I will select Finish', async () => {
  await new Purchase(getPage()).selectFinish();
});

Then('I should see the text {string}', async (expectedText) => {
  await new Purchase(getPage()).validateCompleteText(expectedText);
});
