import { Then, When } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Product } from '../pages/product.page';

// Functional steps

When('I add the backpack to the cart', async () => {
  await new Product(getPage()).addBackPackToCart();
});

When('I sort all items by order - {string}', async (sort) => {
  await new Product(getPage()).sortItemsBy(sort);
});

// Verification steps

Then('I verify all items are sorted correctly by order - {string}', async (sort) => {
  await new Product(getPage()).verifyItemsSortOrder(sort);
});
