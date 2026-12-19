import { expect, test } from "@playwright/test";
import { LoginPage } from "../../scr/page-objects/login_page.ts";
import { tegbTexts } from "../../assets/dictionary.ts";
import { createUser } from "../../assets/registrationUserData.ts";
import { AuthenticationApi } from "../../scr/api/authenticationApi.ts";
import { BankAccountApi } from "../../scr/api/bankAccountApi.ts";
import { createProfileData } from "../../assets/profileData.ts";

test.describe("E2E - User registration and bank account management", () => {
  test("User can register, create a bank account, update profile and log out", async ({
    page,
    request,
  }) => {
    // Test data
    const loginPage = new LoginPage(page);
    const user = createUser();
    const profileData = createProfileData();
    const accountBalance = 200.52;

    //API clients
    const authenticationApi = new AuthenticationApi(request);
    const bankAccountApi = new BankAccountApi(request);

    //Register new user
    await loginPage
      .open()
      .then((login) => login.assertLoginHeader(tegbTexts.login.header))
      .then((login) => login.clickRegistration())
      .then((registration) =>
        registration.assertRegistrationHeader(tegbTexts.login.header),
      )
      .then((registration) =>
        registration.fillAndSubmitRegistrationForm(
          user.username,
          user.password,
          user.email,
        ),
      )
      .then((login) =>
        login.assertSuccessfulRegistrationMessage(
          tegbTexts.login.successfulRegistrationMessage,
        ),
      );

    //Authenticate the new userAPI and retrieve access token
    const response = await authenticationApi.login(
      user.username,
      user.password,
    );
    expect(response.status(), "Login API response is 201").toBe(201);
    const responseBody = await response.json();

    expect(typeof responseBody.access_token).toBe("string");
    expect(responseBody.access_token.length).toBeGreaterThan(0);

    const accessToken = responseBody.access_token;

    //Create a new bank account via API
    const accountResponse = await bankAccountApi.createAccount(
      accessToken,
      accountBalance,
    );
    expect(accountResponse.status(), "Create account API response is 201").toBe(
      201,
    );
    const accountResponseBody = await accountResponse.json();

    const accountNumber = accountResponseBody.accountNumber;
    const accountType = accountResponseBody.accountType;
    const accountBalanceFromApi = accountResponseBody.balance;

    // Log in trough frontend and verify dashboard - log out
    await loginPage
      .loginIntoPage(user.username, user.password)
      .then((dashboard) =>
        dashboard.assertDashboardHeader(tegbTexts.dashboard.header),
      )
      .then((dashboard) => dashboard.clickEditProfile())
      .then((editProfile) =>
        editProfile.assertEditPageHeader(tegbTexts.editprofile.header),
      )
      .then((editProfile) =>
        editProfile.fillFullInformation(
          profileData.name,
          profileData.surname,
          profileData.email,
          profileData.phoneNumber,
          profileData.age,
        ),
      )
      .then((editProfile) => editProfile.clickSaveChanges())
      .then((dashboard) => dashboard.assertProfileDetails(profileData))
      .then((dashboard) =>
        dashboard.assertBankAccountDetails(
          accountNumber,
          accountBalanceFromApi,
          accountType,
        ),
      )
      .then((dashboard) => dashboard.clickLogOut())
      .then((login) => login.assertLoginHeader(tegbTexts.login.header));
  });
});
