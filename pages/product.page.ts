import { Page } from "@playwright/test"

export class Product {
    private readonly page: Page
    private readonly addToCart: string = 'button[id="add-to-cart-sauce-labs-backpack"]'
    private readonly sortDropdown: string = 'select[data-test="product-sort-container"]'
    private readonly itemPrice: string = 'div[data-test="inventory-item-price"]'

    constructor(page: Page) {
        this.page = page;
    }

    public async addBackPackToCart() {
        await this.page.locator(this.addToCart).click()
    }

    public async sortItemsBy(sortOption: string) {
        await this.page.locator(this.sortDropdown).selectOption({ label: sortOption })
    }

    public async validateItemsSortedByPrice(expectedCount: number, order: string) {
        if (order !== 'ascending' && order !== 'descending') {
          throw new Error(`Expected order to be ascending or descending but found ${order}`);
        }

        const priceTexts = await this.page.locator(this.itemPrice).allTextContents();
        const prices = priceTexts.map((priceText) => Number(priceText.replace('$', '')));
        if (prices.length !== expectedCount) {
          throw new Error(`Expected ${expectedCount} items but found ${prices.length}`);
        }

        const isSorted = prices.every((price, index) => {
          if (index === 0) return true;
          const previousPrice = prices[index - 1];
          return order === 'ascending' ? previousPrice <= price : previousPrice >= price;
        });
        if (!isSorted) {
          throw new Error(`Expected prices in ${order} order but found ${priceTexts.join(', ')}`);
        }
    }
}