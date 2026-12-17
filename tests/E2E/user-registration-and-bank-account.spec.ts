import { expect, test } from "@playwright/test";
import { LoginPage } from "../../scr/page-objects/login_page.ts";
import { tegbTexts } from "../../assets/dictionary";
import { createUser } from "../../assets/registrationUserData.ts";
import { AuthenticationApi } from "../../scr/api/authenticationApi.ts";
import { BankAccountApi } from "../../scr/api/bankAccountApi.ts";
import { DashboardPage } from "../../scr/page-objects/dashboard_page.ts";
import { createProfileData } from "../../assets/profileData.ts";

test("Registration", async ({ page, request }) => {
  const loginPage = new LoginPage(page);
  const user = createUser();
  const profileData = createProfileData();
  const accountBalance = 200.52;

  const authenticationApi = new AuthenticationApi(request);
  const bankAccountApi = new BankAccountApi(request);

  let accessToken = "";

  await test.step("1. Register new user trough front-end", async () => {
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
  });

  await test.step("2. Login trought API to access token", async () => {
    const response = await authenticationApi.login(
      user.username,
      user.password,
    );
    expect(response.status(), "Login API response is 201").toBe(201);
    const responseBody = await response.json();

    expect(typeof responseBody.access_token).toBe("string");
    expect(responseBody.access_token.length).toBeGreaterThan(0);

    accessToken = responseBody.access_token;
  });

  await test.step("3. Create bank account trough API", async () => {
    const response = await bankAccountApi.createAccount(
      accessToken,
      accountBalance,
    );
    expect(response.status(), "Create account API response is 201").toBe(201);
  });

  await test.step("4. Login to application with new user", async () => {
    await loginPage
      .loginIntoPage(user.username, user.password)
      .then((dashboard) =>
        dashboard.assertDashboardHeader(tegbTexts.dashboard.header),
      );
  });

  await test.step("5. Fill user profile data and save", async () => {});
});
