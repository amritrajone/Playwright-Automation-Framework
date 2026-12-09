
import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { LeavePage } from "../pages/LeavePage";
import { generateUniqueName } from "../utils/testData";

test("E2E: Login, add, verify and delete a Leave Type, then logout", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const leavePage = new LeavePage(page);

    const leaveTypeName = generateUniqueName("Study Leave ");

    // Login
    await loginPage.navigateToApplication();
    await loginPage.login(
        process.env.USERNAME!,
        process.env.PASSWORD!
    );
    await loginPage.verifyDashboard();

    // Open Leave Types
    await leavePage.openLeaveTypes();

    // Add Leave Type
    await leavePage.addLeaveType(leaveTypeName);

    // Verify Leave Type
    await leavePage.verifyLeaveType(leaveTypeName);

    // Delete Leave Type
    await leavePage.deleteLeaveType(leaveTypeName);

    // Logout
    await loginPage.logout();
});
