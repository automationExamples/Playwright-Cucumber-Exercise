import { Then } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Purchase } from '../pages/purchase.page';

Then('I will select the cart', async () => {
  await new Purchase(getPage()).selectCart();
});

Then('I will select checkout', async () => {
  await new Purchase(getPage()).selectCheckout();
});

Then('I will fill in the first name {string}, last name {string} and zip code {string}', async (firstName, lastName, zipCode) => {
  await new Purchase(getPage()).fillInCustomerDetails(firstName, lastName, zipCode);
});

Then('I will select continue', async () => {
  await new Purchase(getPage()).selectContinue();
});

Then('I will select finish', async () => {
  await new Purchase(getPage()).selectFinish();
});

Then('I should see the confirmation text {string}', async (expectedText) => {
  await new Purchase(getPage()).validateConfirmationText(expectedText);
});

Then('I should see the item {string} with price {string}', async (itemName, itemPrice) => {
  await new Purchase(getPage()).validateItem(itemName, itemPrice);
});

Then('I should see the item total {string}, tax {string} and total {string}', async (itemTotal, tax, total) => {
  await new Purchase(getPage()).validateTotals(itemTotal, tax, total);
});
