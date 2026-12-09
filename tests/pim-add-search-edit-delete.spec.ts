
import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PIMPage } from "../pages/PIMPage";
import { generateUniqueName } from "../utils/testData";

test("E2E: Login, add, search, edit and delete an employee in PIM, then logout", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const pimPage = new PIMPage(page);

    const firstName = "Jane";
    const updatedFirstName = "Janet";
    const lastName = generateUniqueName("Tester");

    // Login
    await loginPage.navigateToApplication();
    await loginPage.login(
        process.env.USERNAME!,
        process.env.PASSWORD!
    );
    await loginPage.verifyDashboard();

    // Open PIM
    await pimPage.openPIM();

    // Add employee
    await pimPage.addEmployee(firstName, lastName);

    // Search using unique last name
    await pimPage.searchEmployee(lastName);

    // Verify original employee details
    await pimPage.verifyEmployeeDetails(firstName, lastName);

    // Edit Jane to Janet
    await pimPage.editEmployee(lastName, updatedFirstName);

    // Search again using the same unique last name
    await pimPage.searchEmployee(lastName);

    // Verify updated employee details
    await pimPage.verifyEmployeeDetails(updatedFirstName, lastName);

    // Delete employee
    await pimPage.deleteEmployee(lastName);

    // Logout
    await loginPage.logout();
});
