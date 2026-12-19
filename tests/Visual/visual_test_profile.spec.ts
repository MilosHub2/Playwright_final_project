import { expect, test } from "@playwright/test";
import { DashboardPage } from "../../scr/page-objects/dashboard_page.ts";
import { LoginPage } from "../../scr/page-objects/login_page.ts";

test.describe("Visual test - Dashboard - profile", () => {
  test("Visual test - Filled user profil", async ({ page }) => {
    const loginpage = new LoginPage(page);

    await loginpage
      .open()
      .then((login) =>
        login.loginIntoPage(
          process.env.TEGB_USERNAME!,
          process.env.TEGB_PASSWORD!,
        ),
      );

    const dashboardPage = new DashboardPage(page);
    await expect(dashboardPage.profileSection).toBeVisible();
    await expect(dashboardPage.profileDetailsTitle).toContainText(
      "Detaily Profilu",
    );
    await expect(dashboardPage.profileSection).toHaveScreenshot(
      "filled_user_profile.png",
      {
        maxDiffPixels: 30,
      },
    );
  });
});
