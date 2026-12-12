import { test, expect } from "@playwright/test";
import { LoginPage } from "../scr/page-objects/login_page.ts";
import { tegbTexts } from "../assets/dictionary";

test("has title", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
});

test("Login", async ({ page }) => {
  const loginpage = new LoginPage(page);

  await loginpage
    .open()
    .then((login) => login.assertLoginHeader(tegbTexts.login.header))
    .then((login) => login.loginIntoPage("Milan", "Zubmudorsti666"));
});

test("Registration", async ({ page }) => {
  const loginpage = new LoginPage(page);

  await loginpage
    .open()
    .then((login) => login.assertLoginHeader(tegbTexts.login.header))
    .then((login) => login.clickRegistration())
    .then((registration) =>
      registration.assertRegistrationHeader(tegbTexts.login.header),
    )
    .then((registration) =>
      registration.fillAndSubmitRegistrationForm(
        "Michala",
        "Jozef666",
        "milos.zak444@gmail.com",
      ),
    )
    .then((login) =>
      login.assertSuccessfulRegistrationMessage(
        tegbTexts.login.successfulRegistrationMessage,
      ),
    );
});
