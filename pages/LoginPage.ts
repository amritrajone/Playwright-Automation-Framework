
import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly userDropdown: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator('input[name="username"]');
        this.password = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');
        this.userDropdown = page.locator(".oxd-userdropdown-tab");
        this.logoutButton = page.getByText("Logout", { exact: true });
    }

    async navigateToApplication() {
        await this.page.goto("/");
    }

    async login(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async verifyDashboard() {
        await expect(
            this.page.getByRole("heading", { name: "Dashboard" })
        ).toBeVisible();
    }

    async logout() {
        await this.userDropdown.click();
        await this.logoutButton.click();
        await expect(this.loginButton).toBeVisible();
    }
}
