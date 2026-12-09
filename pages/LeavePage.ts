
import { Page, Locator, expect } from "@playwright/test";

export class LeavePage {
    readonly page: Page;
    readonly leaveMenu: Locator;
    readonly configureMenu: Locator;
    readonly leaveTypesOption: Locator;
    readonly addButton: Locator;
    readonly leaveTypeName: Locator;
    readonly saveButton: Locator;
    readonly confirmDeleteButton: Locator;
    readonly leaveTypesTable: Locator;

    constructor(page: Page) {
        this.page = page;

        this.leaveMenu = page.getByRole("link", { name: "Leave" });
        this.configureMenu = page.getByText("Configure", { exact: true });
        this.leaveTypesOption = page.getByRole("menuitem", { name: "Leave Types" });
        this.addButton = page.getByRole("button", { name: "Add" });
        this.leaveTypeName = page.locator(
            '//label[text()="Name"]/../following-sibling::div//input'
        );
        this.saveButton = page.getByRole("button", { name: "Save" });
        this.confirmDeleteButton = page.getByRole("button", {
            name: "Yes, Delete"
        });

        this.leaveTypesTable = page.locator(".oxd-table");
    }

    async openLeaveTypes() {
        await this.leaveMenu.click();

        // Verify Leave List page is loaded
        await expect(
            this.page.getByRole("heading", { name: "Leave List", exact: true })
        ).toBeVisible();

        // Open Configure menu
        await this.configureMenu.click();

        // Select Leave Types
        await this.leaveTypesOption.click();

        // Verify Leave Types page
        await expect(
            this.page.getByRole("heading", { name: "Leave Types", exact: true })
        ).toBeVisible();
    }

    async addLeaveType(name: string) {
        await this.addButton.click();

        await this.leaveTypeName.fill(name);
        await this.saveButton.click();

        await expect(
            this.page.getByText("Successfully Saved", { exact: true })
        ).toBeVisible();
    }

    async verifyLeaveType(name: string) {
        const leaveTypeRow = this.leaveTypesTable
            .locator(".oxd-table-row")
            .filter({ hasText: name });

        await expect(leaveTypeRow).toBeVisible();
    }

    async deleteLeaveType(name: string) {
        const leaveTypeRow = this.leaveTypesTable
            .locator(".oxd-table-row")
            .filter({ hasText: name });

        // Click the Delete (trash) button
        await leaveTypeRow.getByRole("button").first().click();

        // Confirm deletion
        await this.confirmDeleteButton.click();

        // Verify the Leave Type is deleted
        await expect(leaveTypeRow).toHaveCount(0);
    }
}
