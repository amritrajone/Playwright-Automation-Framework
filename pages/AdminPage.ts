
import { Page, Locator, expect } from "@playwright/test";

export class AdminPage {
    readonly page: Page;
    readonly adminMenu: Locator;
    readonly jobMenu: Locator;
    readonly jobTitlesOption: Locator;
    readonly addButton: Locator;
    readonly jobTitleInput: Locator;
    readonly saveButton: Locator;
    readonly jobTitlesTable: Locator;
    readonly confirmDeleteButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.adminMenu = page.getByRole("link", { name: "Admin" });
        this.jobMenu = page.getByText("Job", { exact: true });
        this.jobTitlesOption = page.getByText("Job Titles", {
            exact: true
        });

        this.addButton = page.getByRole("button", { name: "Add" });
        this.jobTitleInput = page.locator(
            '//label[text()="Job Title"]/../following-sibling::div//input'
        );
        this.saveButton = page.getByRole("button", { name: "Save" });

        this.jobTitlesTable = page.locator(".oxd-table");
        this.confirmDeleteButton = page.getByRole("button", {
            name: "Yes, Delete"
        });
    }

    async openJobTitles() {
        await this.adminMenu.click();

        await expect(
            this.page.getByRole("heading", { name: /User Management/ })
        ).toBeVisible();

        await this.jobMenu.click();
        await this.jobTitlesOption.click();

        await expect(
            this.page.getByRole("heading", {
                name: "Job Titles",
                exact: true
            })
        ).toBeVisible();
    }

    async addJobTitle(name: string) {
        await this.addButton.click();
        await this.jobTitleInput.fill(name);
        await this.saveButton.click();

        await expect(
            this.page.getByText("Successfully Saved", { exact: true })
        ).toBeVisible();
    }

    async verifyJobTitle(name: string) {
        const jobTitleRow = this.jobTitlesTable
            .locator(".oxd-table-row")
            .filter({ hasText: name });

        await expect(jobTitleRow).toBeVisible();
    }

    async deleteJobTitle(name: string) {
        const jobTitleRow = this.jobTitlesTable
            .locator(".oxd-table-row")
            .filter({ hasText: name });

        // Click the delete action. Confirm its position from the UI.
        await jobTitleRow.getByRole("button").first().click();

        await this.confirmDeleteButton.click();

        await expect(jobTitleRow).toHaveCount(0);
    }
}
