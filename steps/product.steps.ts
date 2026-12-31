import { Then } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Product } from '../pages/product.page';

Then('I will add the backpack to the cart', async () => {
  await new Product(getPage()).addBackPackToCart();
});

Then('I will sort the items by {string}', async (sortOption) => {
  await new Product(getPage()).sortItems(sortOption);
});

Then('all 6 items should be sorted by price {string}', async (order) => {
  await new Product(getPage()).validateItemsSortedByPrice(order);
});