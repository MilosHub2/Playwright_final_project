import test, { Page, Locator, expect } from "@playwright/test";
import { DashboardPage } from "./dashboard_page.ts";

export class EditProfilePage {
  private readonly page: Page;
  private readonly nameInput: Locator;
  private readonly surnameInput: Locator;
  private readonly emailInput: Locator;
  private readonly phoneNumberInput: Locator;
  private readonly ageInput: Locator;
  private readonly saveChangesButton: Locator;
  private readonly editProfilePageHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('input[data-testid="change-name-input"]');
    this.surnameInput = page.locator(
      'input[data-testid="change-surname-input"]',
    );
    this.emailInput = page.locator('input[data-testid="change-email-input"]');
    this.phoneNumberInput = page.locator(
      'input[data-testid="change-phone-input"]',
    );
    this.ageInput = page.locator('input[data-testid="change-age-input"]');
    this.saveChangesButton = page.locator(
      'button[data-testid="save-changes-button"]',
    );
    this.editProfilePageHeader = page.locator(
      'h2[data-testid="profile-details-title"]',
    );
  }

  async fillName(username: string) {
    await this.nameInput.fill(username);
    return this;
  }

  async fillSurname(surname: string) {
    await this.surnameInput.fill(surname);
    return this;
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
    return this;
  }

  async fillPhoneNumber(phoneNumber: string) {
    await this.phoneNumberInput.fill(phoneNumber);
    return this;
  }

  async fillAge(age: string) {
    await this.ageInput.fill(age);
    return this;
  }

  async fillFullInformation(
    username: string,
    surname: string,
    email: string,
    phoneNumber: string,
    age: string,
  ) {
    await test.step("Fill all the information in profile edit", async () => {
      await this.nameInput.fill(username);
      await this.surnameInput.fill(surname);
      await this.emailInput.fill(email);
      await this.phoneNumberInput.fill(phoneNumber);
      await this.ageInput.fill(age);
    });
    return this;
  }

  async clickSaveChanges() {
    await this.saveChangesButton.click();
    return new DashboardPage(this.page);
  }

  async assertEditPageHeader(headerText: string) {
    await expect(
      this.editProfilePageHeader,
      "Editprofile page header should be visible",
    ).toBeVisible();
    await expect(
      this.editProfilePageHeader,
      "Editprofile page header should have text",
    ).toHaveText(headerText);
    return this;
  }
}
