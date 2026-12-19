import { expect, Locator, Page } from "@playwright/test";
import { LoginPage } from "./login_page.ts";
import { EditProfilePage } from "./edit_profile_page.ts";
import { ProfileData } from "../../assets/profileData.ts";

export class DashboardPage {
  private readonly page: Page;
  //Header
  readonly dashboardHeader: Locator;
  readonly dashboardPageHeader: Locator;
  readonly editProfileButton: Locator;
  readonly logOutButton: Locator;
  readonly logo: Locator;
  //Left menu
  readonly dashboardSidebar: Locator;
  readonly sidebarNav: Locator;
  readonly menuHome: Locator;
  readonly menuAccounts: Locator;
  readonly menuTransactions: Locator;
  readonly menuSupport: Locator;
  //Dashboard content
  readonly dashboardContent: Locator;
  readonly profileDetailsTitle: Locator;
  readonly accountsSection: Locator;
  readonly accountsTitle: Locator;
  readonly accountNumberHeading: Locator;
  readonly accountBalanceHeading: Locator;
  readonly accountTypeHeading: Locator;
  //Profile
  readonly profileSection: Locator;
  readonly profileName: Locator;
  readonly profileSurname: Locator;
  readonly profileEmail: Locator;
  readonly profilePhoneNumber: Locator;
  readonly profileAge: Locator;
  //Bank account
  readonly accountNumber: Locator;
  readonly accountBalance: Locator;
  readonly accountType: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardPageHeader = page.locator('span[data-testid="app-title"]');
    this.editProfileButton = page.locator(
      'button[data-testid="toggle-edit-profile-button"]',
    );
    this.logOutButton = page.locator('button[data-testid="logout-button"]');
    this.profileName = page.locator('div[data-testid="name"]');
    this.profileSurname = page.locator('div[data-testid="surname"]');
    this.profileEmail = page.locator('div[data-testid="email"]');
    this.profilePhoneNumber = page.locator('div[data-testid="phone"]');
    this.profileAge = page.locator('div[data-testid="age"]');
    this.accountNumber = page.locator('td[data-testid="account-number"]');
    this.accountBalance = page.locator('td[data-testid="account-balance"]');
    this.accountType = page.locator('td[data-testid="account-type"]');
    this.dashboardHeader = page.locator(
      'header[data-testid="dashboard-header"]',
    );
    this.logo = page.locator('img[data-testid="logo-img"]');
    this.dashboardSidebar = page.locator(
      'aside[data-testid="dashboard-sidebar"]',
    );
    this.sidebarNav = page.locator('nav[data-testid="sidebar-nav"]');
    this.menuHome = page.locator('a[data-testid="menu-home"]');
    this.menuAccounts = page.locator('button[data-testid="menu-accounts"]');
    this.menuTransactions = page.locator(
      'button[data-testid="menu-transactions"]',
    );
    this.menuSupport = page.locator('a[data-testid="menu-support"]');
    this.accountsSection = page.locator(
      'main[data-testid="dashboard-content"]',
    );
    this.profileDetailsTitle = page.locator(
      'h2[data-testid="profile-details-title"]',
    );
    this.accountsSection = page.locator('div[data-testid="accounts-section"]');
    this.accountsTitle = page.locator('h2[data-testid="accounts-title"]');
    this.accountNumberHeading = page.locator(
      'th[data-testid="account-number-heading"]',
    );
    this.accountBalanceHeading = page.locator(
      'th[data-testid="account-balance-heading"]',
    );
    this.accountTypeHeading = page.locator(
      'th[data-testid="account-type-heading"]',
    );
    this.dashboardContent = page.locator(
      'main[data-testid="dashboard-content"]',
    );
    this.profileSection = page.locator('div[data-testid="account-summary"]');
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
      this.dashboardPageHeader,
      "Dashboard page header should be visible",
    ).toBeVisible();
    await expect(
      this.dashboardPageHeader,
      "Dashboard page header should have text",
    ).toHaveText(headerText);
    return this;
  }

  async assertProfileDetails(profileData: ProfileData) {
    await expect(this.profileName, "Assert profile name").toContainText(
      profileData.name,
    );
    await expect(this.profileSurname, "Assert profile surname").toContainText(
      profileData.surname,
    );
    await expect(this.profileEmail, "Assert profile email").toContainText(
      profileData.email,
    );
    await expect(
      this.profilePhoneNumber,
      "Assert profile phone number",
    ).toContainText(profileData.phoneNumber);
    await expect(this.profileAge, "Assert profile age").toContainText(
      profileData.age,
    );
    return this;
  }

  async assertBankAccountDetails(
    accountNumber: string,
    accountBalance: number,
    accountType: string,
  ) {
    await expect(this.accountNumber, "Assert account number").toContainText(
      accountNumber,
    );
    await expect(
      this.accountNumber,
      "Assert account number visibility",
    ).toBeVisible();

    await expect(this.accountBalance, "Assert account balance").toContainText(
      accountBalance.toFixed(2),
    );
    await expect(
      this.accountBalance,
      "Assert account balance visibility",
    ).toBeVisible();
    await expect(this.accountType, "Assert account type").toContainText(
      accountType,
    );
    return this;
  }
}
