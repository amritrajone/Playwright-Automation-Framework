
import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config({ override: true });

export default defineConfig({
    testDir: "./tests",

    // Execution settings
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: 1,
    timeout: 30000,

    // Assertion timeout
    expect: {
        timeout: 5000
    },

    // Reporters
    reporter: [
        ["list"],
        ["html", { open: "never" }],
        ["allure-playwright"]
    ],

    // Browser settings
    use: {
        baseURL: process.env.URL || "https://opensource-demo.orangehrmlive.com/",
        browserName: "chromium",
        headless: !!process.env.CI,

        viewport: {
            width: 1920,
            height: 1080
        },

        screenshot: "only-on-failure",
        video: "retain-on-failure",
        trace: "retain-on-failure"
    },

    projects: [
        {
            name: "chromium",
            use: {
                ...devices["Desktop Chrome"]
            }
        }
    ],

    outputDir: "test-results/"
});
