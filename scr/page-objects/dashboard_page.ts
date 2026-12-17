import { expect, Locator, Page } from "@playwright/test";
import { LoginPage } from "./login_page.ts";
import { EditProfilePage } from "./edit_profile_page.ts";

export class DashboardPage {
  private readonly page: Page;
  private readonly dashBoardPageHeader: Locator;
  private readonly editProfileButton: Locator;
  private readonly logOutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashBoardPageHeader = page.locator('span[data-testid="app-title"]');
    this.editProfileButton = page.locator(
      'button[data-testid="toggle-edit-profile-button"]',
    );
    this.logOutButton = page.locator('button[data-testid="logout-button"]');
  }

  async clickLogOut() {
    await this.logOutButton.click();
    return new LoginPage(this.page);
  }

  async clickEditProfile() {
    await this.editProfileButton.click();
    return new EditProfilePage(this.page);
  }

  async assertDashboardHeader(headerText: string) {
    await expect(
      this.dashBoardPageHeader,
      "Dashboard page header should be visible",
    ).toBeVisible();
    await expect(
      this.dashBoardPageHeader,
      "Dashboard page header should have text",
    ).toHaveText(headerText);
    return this;
  }
}
