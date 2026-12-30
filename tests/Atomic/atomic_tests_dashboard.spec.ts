import { expect, test } from "@playwright/test";
import { LoginPage } from "../../scr/page-objects/login_page.ts";
import { tegbTexts } from "../../assets/dictionary.ts";
import { DashboardPage } from "../../scr/page-objects/dashboard_page.ts";

test.describe("Atomic tests - Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage
      .open()
      .then((login) =>
        login.loginIntoPage(
          process.env.TEGB_USERNAME!,
          process.env.TEGB_PASSWORD!,
        ),
      );
  });
  // Non destructive test - Dashboard and content
  test("Dashboard structure and content tests", async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await test.step("Header tests", async () => {
      await expect.soft(dashboard.dashboardHeader).toBeVisible();
      await expect.soft(dashboard.logo).toBeVisible();
      await expect.soft(dashboard.dashboardPageHeader).toBeVisible();
      await expect
        .soft(dashboard.dashboardPageHeader)
        .toHaveText("TEG#B Dashboard");
      await expect.soft(dashboard.logOutButton).toBeVisible();
      await expect.soft(dashboard.logOutButton).toHaveText("Odhlásit se");
    });

    await test.step("Left menu tests", async () => {
      await expect.soft(dashboard.dashboardSidebar).toBeVisible();
      await expect.soft(dashboard.sidebarNav).toBeVisible();
      await expect.soft(dashboard.menuHome).toBeVisible();
      await expect.soft(dashboard.menuHome).toContainText("Domů");
      await expect.soft(dashboard.menuAccounts).toBeVisible();
      await expect.soft(dashboard.menuAccounts).toContainText("Účty");
      await expect.soft(dashboard.menuTransactions).toBeVisible();
      await expect.soft(dashboard.menuTransactions).toContainText("Transakce");
      await expect.soft(dashboard.menuSupport).toBeVisible();
      await expect.soft(dashboard.menuSupport).toContainText("Podpora");
    });

    await test.step("Dashboard Content tests", async () => {
      await expect.soft(dashboard.dashboardContent).toBeVisible();
      await expect.soft(dashboard.profileDetailsTitle).toBeVisible();
      await expect
        .soft(dashboard.profileDetailsTitle)
        .toContainText("Detaily Profilu");
      await expect.soft(dashboard.editProfileButton).toBeVisible();
      await expect
        .soft(dashboard.editProfileButton)
        .toContainText("Upravit profil");
      await expect.soft(dashboard.profileName).toBeVisible();
      await expect.soft(dashboard.profileSurname).toBeVisible();
      await expect.soft(dashboard.profileEmail).toBeVisible();
      await expect.soft(dashboard.profilePhoneNumber).toBeVisible();
      await expect.soft(dashboard.profileAge).toBeVisible();
      await expect.soft(dashboard.accountsSection).toBeVisible();
      await expect.soft(dashboard.accountsTitle).toBeVisible();
      await expect.soft(dashboard.accountsTitle).toContainText("Účty");
      await expect.soft(dashboard.accountNumberHeading).toBeVisible();
      await expect
        .soft(dashboard.accountNumberHeading)
        .toContainText("Číslo účtu");
      await expect.soft(dashboard.accountBalanceHeading).toBeVisible();
      await expect
        .soft(dashboard.accountBalanceHeading)
        .toContainText("Zůstatek");
      await expect.soft(dashboard.accountTypeHeading).toBeVisible();
      await expect.soft(dashboard.accountTypeHeading).toContainText("Typ účtu");
    });
  });
  // destructive test
  test("Logout button functionality test", async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard
      .clickLogOut()
      .then((login) => login.assertLoginHeader(tegbTexts.login.header));
  });
});
