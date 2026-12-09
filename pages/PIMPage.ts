
import { Page, Locator, expect } from "@playwright/test";

export class PIMPage {
    readonly page: Page;
    readonly pimMenu: Locator;
    readonly addButton: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly saveButton: Locator;
    readonly employeeName: Locator;
    readonly searchButton: Locator;
    readonly employeeTable: Locator;
    readonly personalDetailsHeading: Locator;
    readonly employeeInformationHeading: Locator;
    readonly confirmDeleteButton: Locator;
    readonly editFirstName: Locator;
    readonly updateSaveButton: Locator;
    readonly employeeId: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pimMenu = page.getByRole("link", { name: "PIM" });
        this.addButton = page.getByRole("button", { name: "Add" });
        this.firstName = page.locator('input[name="firstName"]');
        this.lastName = page.locator('input[name="lastName"]');
        this.saveButton = page.getByRole("button", { name: "Save" });
        this.employeeName = page.locator(
            '//label[text()="Employee Name"]/../following-sibling::div//input'
        );
        this.searchButton = page.getByRole("button", { name: "Search" });
        this.employeeTable = page.locator(".oxd-table");
        this.personalDetailsHeading = page.getByRole("heading", {
            name: "Personal Details",
            exact: true
        });
        this.employeeInformationHeading = page.getByRole("heading", {
            name: "Employee Information",
            exact: true
        });
        this.confirmDeleteButton = page.getByRole("button", {
            name: "Yes, Delete"
        });
        this.editFirstName = this.page.locator('input[name="firstName"]');
        //this.updateSaveButton = this.page.getByRole("button", { name: "Save" }).first();
        this.updateSaveButton = this.page
            .locator(".orangehrm-horizontal-padding")
            .filter({ has: this.editFirstName })
            .getByRole("button", { name: "Save" });
        this.employeeId = page.locator(
            '//label[text()="Employee Id"]/../following-sibling::div//input'
        );
    }

    async openPIM() {
        await this.pimMenu.click();
        // Verify Employee List page
        await expect(this.page).toHaveURL(/pim\/viewEmployeeList/);
        // Verify search field is visible
        await expect(this.employeeName).toBeVisible();
    }
    async addEmployee(first: string, last: string) {
        await this.addButton.click();

        await this.firstName.fill(first);
        await this.lastName.fill(last);

        // Generate a unique Employee ID
        const uniqueId = Date.now().toString().slice(-8);

        await this.employeeId.fill(uniqueId);

        await this.saveButton.click();

        // Verify successful employee creation
        await expect(
            this.page.getByText("Successfully Saved", { exact: true })
        ).toBeVisible();
    }

    async searchEmployee(last: string) {
        await this.openPIM();

        // Search using unique last name
        await this.employeeName.fill(last);

        // Select matching employee from autocomplete
        const suggestion = this.page
            .locator(".oxd-autocomplete-option")
            .filter({ hasText: last });

        await expect(suggestion.first()).toBeVisible();
        await suggestion.first().click();

        await this.searchButton.click();
    }

    async verifyEmployeeExists(last: string) {
        const employeeRow = this.employeeTable
            .locator(".oxd-table-row")
            .filter({ hasText: last });

        await expect(employeeRow).toBeVisible();
    }

    async deleteEmployee(last: string) {
        const employeeRow = this.employeeTable
            .locator(".oxd-table-row")
            .filter({ hasText: last });

        await employeeRow.getByRole("button").last().click();
        await this.confirmDeleteButton.click();

        await expect(employeeRow).toHaveCount(0);
    }


    async editEmployee(currentLastName: string, updatedFirstName: string) {

        const employeeRow = this.employeeTable
            .locator(".oxd-table-row")
            .filter({ hasText: currentLastName });

        // Open employee details
        await employeeRow.getByRole("button").first().click();

        // Wait for Personal Details page
        await expect(this.personalDetailsHeading).toBeVisible();

        // Wait until employee details are loaded
        await expect(this.editFirstName).toBeVisible();
        await expect(this.editFirstName).toHaveValue("Jane");

        // Update first name
        await this.editFirstName.fill(updatedFirstName);

        // Verify updated value
        await expect(this.editFirstName).toHaveValue(updatedFirstName);

        // Save changes
        await this.updateSaveButton.click();

        // Wait for successful update
        await expect(
            this.page.getByText("Successfully Updated", { exact: true })
        ).toBeVisible();

        // Verify saved value
        await expect(this.editFirstName).toHaveValue(updatedFirstName);
    }


    async verifyEmployeeDetails(first: string, last: string) {
        const employeeRow = this.employeeTable
            .locator(".oxd-table-row")
            .filter({ hasText: last });

        await expect(employeeRow).toBeVisible();
        await expect(employeeRow).toContainText(first);
        await expect(employeeRow).toContainText(last);
    }



}

