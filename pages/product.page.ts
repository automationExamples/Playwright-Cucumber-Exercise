import { expect, Locator, Page } from "@playwright/test"

export class Product {
    private readonly page: Page
    readonly addToCart: Locator;
    readonly sortDropdown: Locator;
    readonly productPrice: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addToCart = this.page.locator('button[id="add-to-cart-sauce-labs-backpack"]');
        this.sortDropdown = this.page.locator('.product_sort_container');
        this.productPrice = this.page.locator('.inventory_item_price');
    }

    // Functional methods

    public async addBackPackToCart() {
        await this.addToCart.click();
    }

    public async sortItemsBy(sort: string) {
        if (sort === 'Price (low to high)') {
            await this.sortDropdown.selectOption('lohi')
        } else if (sort === 'Price (high to low)') {
            await this.sortDropdown.selectOption('hilo')
        }
    }

    // Verification methods

    public async verifyItemsSortOrder(sort: string) {
        const priceTexts = await this.productPrice.allTextContents()
        const prices: number[] = []

        for (const price of priceTexts) {
            prices.push(Number(price.replace('$', '')))
        }

        expect(prices).toHaveLength(6)

        for (let i = 0; i < prices.length - 1; i++) {
            if (sort === 'Price (low to high)') {
                expect(prices[i]).toBeLessThanOrEqual(prices[i + 1])
            } else if (sort === 'Price (high to low)') {
                expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1])
            }
        }
    }

}
