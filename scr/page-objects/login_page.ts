import { expect, Locator, Page, test } from "@playwright/test";
import { DashboardPage } from "./dashboard_page.ts";
import { RegistrationPage } from "./registration_page.ts";

export class LoginPage {
  private readonly page: Page;
  private readonly url = "https://tegb-frontend-88542200c6db.herokuapp.com/";
  private readonly userNameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly registrationButton: Locator;
  private readonly loginPageHeader: Locator;
  private readonly successfulRegistrationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userNameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.loginButton = page.locator('[data-testid="submit-button"]');
    this.registrationButton = page.locator('[data-testid="register-button"]');
    this.loginPageHeader = page.locator('[data-testid="login-title"]');
    this.successfulRegistrationMessage = page.locator(
      '[data-testid="success-message"]',
    );
  }

  async open() {
    await this.page.goto(this.url);
    return this;
  }

  async fillUsername(username: string) {
    await this.userNameInput.fill(username);
    return this;
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
    return this;
  }

  async clickLogin() {
    await this.loginButton.click();
    return new DashboardPage(this.page);
  }

  async clickRegistration() {
    await this.registrationButton.click();
    return new RegistrationPage(this.page);
  }

  async loginIntoPage(username: string, password: string) {
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    return new DashboardPage(this.page);
  }

  async assertLoginHeader(headerText: string) {
    await expect(
      this.loginPageHeader,
      "Page header should be visible",
    ).toBeVisible();
    await expect(
      this.loginPageHeader,
      "Page header should have text",
    ).toHaveText(headerText);
    return this;
  }

  async assertSuccessfulRegistrationMessage(registrationText: string) {
    await expect(
      this.successfulRegistrationMessage,
      "Successful registration message should be visible",
    ).toBeVisible();
    await expect(
      this.successfulRegistrationMessage,
      "Successful registration message should have text",
    ).toContainText(registrationText);
    return this;
  }
}
