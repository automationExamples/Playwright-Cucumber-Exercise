import { When, Then } from '@cucumber/cucumber';
import { getPage } from '../playwrightUtilities';
import { Product } from '../pages/product.page';

Then('I will add the backpack to the cart', async () => {
  await new Product(getPage()).addBackPackToCart();
});

When('I sort the products by {string}', async (sortOption) => {
  await new Product(getPage()).sortProducts(sortOption);
});

Then('all {int} products should be sorted by price in {string} order', async (expectedCount, sortOrder) => {
  await new Product(getPage()).validateProductsSortedByPrice(expectedCount, sortOrder);
});
