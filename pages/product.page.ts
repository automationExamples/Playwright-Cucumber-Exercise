import { Page, expect } from "@playwright/test"

export class Product {
    private readonly page: Page
    private readonly addToCart: string = 'button[id="add-to-cart-sauce-labs-backpack"]'
    private readonly sortDropdown: string = '.product_sort_container'
    private readonly priceLocators: string = '.inventory_item_price'

    constructor(page: Page) {
        this.page = page;
    }

    public async addBackPackToCart() {
        await this.page.locator(this.addToCart).click()
    }

    public async sortProducts(sortOption: string) {
        await this.page.locator(this.sortDropdown).selectOption(sortOption);
    }

    public async validateProductsSortedByPrice(expectedCount: number, sortOrder: string) {
        const prices = this.page.locator(this.priceLocators);

        await expect(prices).toHaveCount(expectedCount);

        const priceValues = await prices.allTextContents();

        const numericPrices = priceValues.map(
            price => parseFloat(price.replace('$', ''))
        );

        if (sortOrder !== 'ascending' && sortOrder !== 'descending') {
            throw new Error(`Invalid sort order: ${sortOrder}`);
        }

        const sortedPrices = [...numericPrices].sort(
            (a, b) => sortOrder === 'ascending' ? a - b : b - a
        );

        expect(
            numericPrices,
            `Products should be sorted by price in ${sortOrder} order`
        ).toEqual(sortedPrices);
    }
}
