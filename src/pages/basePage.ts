import { Page, Locator } from '@playwright/test';

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async waitForElement(locator: Locator): Promise<void> {
        await locator.waitFor();
    }

    async clickElement(locator: Locator): Promise<void> {
        await locator.click();
    }

    async fillInput(locator: Locator, text: string): Promise<void> {
        await locator.fill(text);
    }

    async getText(locator: Locator): Promise<string> {
        return await locator.textContent() || '';
    }

    async isElementVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async verifyPageHeader(text : string) : Promise<boolean> {
        return await this.page.getByRole('heading', {level: 1, name: text}).isVisible();
    }
}