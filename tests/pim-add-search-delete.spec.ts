
import { test, expect } from "@playwright/test";
import * as allure from "allure-js-commons";

import { LoginPage } from "../pages/LoginPage";
import { PIMPage } from "../pages/PIMPage";
import { generateUniqueName } from "../utils/testData";

test("E2E: Login, add, search, verify and delete an employee in PIM, then logout", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const pimPage = new PIMPage(page);

    const firstName = "John";
    const lastName = generateUniqueName("Tester");

    // Allure metadata
    await allure.epic("OrangeHRM");
    await allure.feature("PIM");
    await allure.story("Employee Management");
    await allure.severity("critical");
    await allure.owner("QA Automation");

    // Login
    await allure.step("Login to OrangeHRM", async () => {
        await loginPage.navigateToApplication();
        await loginPage.login(
            process.env.USERNAME!,
            process.env.PASSWORD!
        );
        await loginPage.verifyDashboard();
    });

    // Add employee
    await allure.step("Add a new employee", async () => {
        await pimPage.openPIM();
        await pimPage.addEmployee(firstName, lastName);
    });

    // Search employee
    await allure.step("Search and verify employee", async () => {
        await pimPage.searchEmployee(lastName);
        await pimPage.verifyEmployeeExists(lastName);
    });

    // Delete employee
    await allure.step("Delete employee", async () => {
        await pimPage.deleteEmployee(lastName);
    });

    // Logout
    await allure.step("Logout from OrangeHRM", async () => {
        await loginPage.logout();
    });
});
