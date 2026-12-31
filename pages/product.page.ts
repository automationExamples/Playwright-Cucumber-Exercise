import { expect, Page } from "@playwright/test"

export class Product {
    private readonly page: Page
    private readonly addToCart: string = 'button[id="add-to-cart-sauce-labs-backpack"]'
    private readonly sortDropdown: string = '[data-test="product-sort-container"]'
    private readonly itemPrices: string = '[data-test="inventory-item-price"]'

    constructor(page: Page) {
        this.page = page;
    }

    public async addBackPackToCart() {
        await this.page.locator(this.addToCart).click()
    }

    public async sortItems(sortOption: string) {
        await this.page.locator(this.sortDropdown).selectOption({ label: sortOption })
    }

    public async validateItemsSortedByPrice(order: string) {
        const prices = this.page.locator(this.itemPrices);
        await expect(prices).toHaveCount(6);

        const priceValues = await prices.allTextContents();
        const numericPrices = priceValues.map(price => parseFloat(price.replace('$', '')));

        const expected = [...numericPrices].sort((a, b) => order === 'asc' ? a - b : b - a);
        expect(numericPrices).toEqual(expected);
    }
}