import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly addBackpackButton: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;
    readonly burgerMenuButton: Locator;
    readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('.title');
        this.addBackpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
        this.burgerMenuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
    }

    async addBackpackToCart() {
        await this.addBackpackButton.click();
    }

    async openCartPage() {
        await this.cartLink.click();
    }

    async logout() {
        await this.burgerMenuButton.click();
        await this.logoutLink.click();
    }
}