import { Page, Locator, expect } from "@playwright/test";
import { LoginPage } from "./login_page.ts";

export class RegistrationPage {
  private readonly page: Page;
  private readonly userNameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly emailInput: Locator;
  private readonly registerButton: Locator;
  private readonly backToLoginButton: Locator;
  private readonly registrationPageHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userNameInput = page.locator('input[data-testid="username-input"]');
    this.passwordInput = page.locator('input[data-testid="password-input"]');
    this.emailInput = page.locator('input[data-testid="email-input"]');
    this.registerButton = page.locator('button[data-testid="submit-button"]');
    this.backToLoginButton = page.locator(
      'button[data-testid="back-to-login-button"]',
    );
    this.registrationPageHeader = page.locator(
      'h1[data-testid="registration-title"]',
    );
  }

  async fillUsername(username: string) {
    await this.userNameInput.fill(username);
    return this;
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
    return this;
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
    return this;
  }

  async clickRegistration() {
    await this.registerButton.click();
    return new LoginPage(this.page);
  }

  async clickBackToLogin() {
    await this.backToLoginButton.click();
    return new LoginPage(this.page);
  }

  async fillAndSubmitRegistrationForm(
    username: string,
    password: string,
    email: string,
  ) {
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.emailInput.fill(email);
    await this.registerButton.click();
    return new LoginPage(this.page);
  }

  async assertRegistrationHeader(headerText: string) {
    await expect(
      this.registrationPageHeader,
      "Page header should be visible",
    ).toBeVisible();
    await expect(
      this.registrationPageHeader,
      "Page header should have text",
    ).toHaveText(headerText);
    return this;
  }
}
