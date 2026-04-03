import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import chalk from "chalk";

const log = chalk.blue;

async function dashboardTest() {
  let driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(new chrome.Options().addArguments("--remote-allow-origins=*"))
    .build();

  try {
    console.log(log("Opening SauceDemo..."));
    await driver.get("https://www.saucedemo.com/");

    let username = await driver.wait(until.elementLocated(By.id("user-name")), 10000);
    let password = await driver.findElement(By.id("password"));
    let loginBtn = await driver.findElement(By.id("login-button"));

    // Valid login
    await username.sendKeys("standard_user");
    await password.sendKeys("secret_sauce");
    await loginBtn.click();

    // Wait for dashboard
    await driver.wait(until.elementLocated(By.className("inventory_list")), 10000);
    console.log(log("Dashboard Test: PASS"));

  } catch (e) {
    console.log("Error:", e);
  } finally {
    console.log(log("Closing browser..."));
    
  }
}

dashboardTest();