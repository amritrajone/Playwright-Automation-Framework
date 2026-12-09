
import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { AdminPage } from "../pages/AdminPage";
import { generateUniqueName } from "../utils/testData";

test("E2E: Login, add, verify and delete a Job Title, then logout", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const adminPage = new AdminPage(page);

    const jobTitle = generateUniqueName("Automation Engineer ");

    await loginPage.navigateToApplication();
    await loginPage.login(
        process.env.USERNAME!,
        process.env.PASSWORD!
    );
    await loginPage.verifyDashboard();

    await adminPage.openJobTitles();
    await adminPage.addJobTitle(jobTitle);
    await adminPage.verifyJobTitle(jobTitle);
    await adminPage.deleteJobTitle(jobTitle);

    await loginPage.logout();
});
