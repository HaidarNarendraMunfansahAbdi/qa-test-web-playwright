import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { CustomWorld } from './world';

setDefaultTimeout(30 * 1000);

Before(async function (this: CustomWorld) {
    // headless: false agar browser terlihat berjalan saat live demo nanti
    this.browser = await chromium.launch({ headless: false, slowMo: 150 });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, scenario) {
    if (this.page && scenario.result?.status === Status.FAILED) {
        const screenshot = await this.page.screenshot({ fullPage: true });
        this.attach(screenshot, 'image/png');
    }
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
});