import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

Given('user is on the SauceDemo login page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page!);
    await loginPage.open();
});

Given('user is logged in to the Products page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page!);
    const inventoryPage = new InventoryPage(this.page!);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.pageTitle).toHaveText('Products');
});

When(
    'user logs in with username {string} and password {string}',
    async function (this: CustomWorld, username: string, password: string) {
        const loginPage = new LoginPage(this.page!);
        await loginPage.login(username, password);
    }
);

Then('user should be redirected to the Products page', async function (this: CustomWorld) {
    const inventoryPage = new InventoryPage(this.page!);
    await expect(this.page!).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
});

Then(
    'user should see an error message containing {string}',
    async function (this: CustomWorld, expectedMessage: string) {
        const loginPage = new LoginPage(this.page!);
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText(expectedMessage);
    }
);

When(
    'user adds {string} to the cart and opens the Cart page',
    async function (this: CustomWorld, _productName: string) {
        const inventoryPage = new InventoryPage(this.page!);
        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.openCartPage();
    }
);

Then(
    'user should see {string} listed in the Cart page',
    async function (this: CustomWorld, productName: string) {
        const cartPage = new CartPage(this.page!);
        await expect(this.page!).toHaveURL(/cart\.html/);
        await expect(cartPage.pageTitle).toHaveText('Your Cart');
        await expect(cartPage.cartItemName).toHaveText(productName);
    }
);

When('user opens the sidebar menu and clicks Logout', async function (this: CustomWorld) {
    const inventoryPage = new InventoryPage(this.page!);
    await inventoryPage.logout();
});

Then('user should be returned to the login page', async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page!);
    await expect(this.page!).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
});