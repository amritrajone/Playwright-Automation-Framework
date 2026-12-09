
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PIMPage } from "../pages/PIMPage";
import { generateUniqueName } from "../utils/testData";

test("E2E: Login, add, search, verify and delete an employee in PIM, then logout", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const pimPage = new PIMPage(page);

    const firstName = "John";
    const lastName = generateUniqueName("Tester");

    // Login
    await loginPage.navigateToApplication();
    await loginPage.login(
        process.env.USERNAME!,
        process.env.PASSWORD!
    );
    await loginPage.verifyDashboard();

    // Add employee
    await pimPage.openPIM();
    await pimPage.addEmployee(firstName, lastName);

    // Search employee
    await pimPage.searchEmployee(lastName);
    await pimPage.verifyEmployeeExists(lastName);

    // Delete employee
    await pimPage.deleteEmployee(lastName);

    // Logout
    await loginPage.logout();
});
