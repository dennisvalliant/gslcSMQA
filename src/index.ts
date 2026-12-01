import { Builder, Browser, By, until } from "selenium-webdriver";

const URL = "https://www.saucedemo.com/";
const USERNAME = "standard_user";
const PASSWORD = "secret_sauce";

function assert(condition: boolean, message: string) {
    if (!condition) throw new Error(message);
}

async function main() {
    const driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();
    await driver.manage().window().maximize();

    try {
        await driver.get(URL);
        console.log("[INFO] Opened:", await driver.getCurrentUrl());

        const usernameInput = await driver.wait(until.elementLocated(By.id("user-name")), 10000);
        await usernameInput.sendKeys(USERNAME);
        await driver.findElement(By.id("password")).sendKeys(PASSWORD);
        console.log("[INFO] Entered username and password");

        await driver.findElement(By.id("login-button")).click();
        console.log("[INFO] Clicked login button");

        const titleEl = await driver.wait(until.elementLocated(By.className("title")), 10000);
        await driver.wait(until.elementIsVisible(titleEl), 10000);

        const currentUrl = await driver.getCurrentUrl();
        const titleText = await titleEl.getText();
        assert(currentUrl.includes("inventory.html"), `URL is not the inventory page (got ${currentUrl})`);
        assert(titleText === "Products", `Expected header 'Products', got '${titleText}'`);
        console.log("[INFO] Current URL:", currentUrl);
        console.log("[INFO] Page header :", titleText);

        console.log("\n=== TEST RESULT: PASSED (Login successful) ===");
    } catch (err) {
        console.error(`\n=== TEST RESULT: FAILED (${(err as Error).message}) ===`);
        process.exitCode = 1;
    } finally {
        await driver.sleep(5000);
        await driver.quit();
    }
}

main().catch(console.error);