import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
    private emailInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private errorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#submit');
        this.errorMessage = page.locator('#error');
    }

    async login(email: string, password: string): Promise<void> {
        await this.fillInput(this.emailInput, email);
        await this.fillInput(this.passwordInput, password);
        await this.clickElement(this.loginButton);
    }

    async getErrorMessage(): Promise<string> {
        await this.waitForElement(this.errorMessage);
        return await this.getText(this.errorMessage);
    }

    async isErrorMessageVisible(): Promise<boolean> {
        await this.waitForElement(this.errorMessage);
        return await this.isElementVisible(this.errorMessage);
    }
}