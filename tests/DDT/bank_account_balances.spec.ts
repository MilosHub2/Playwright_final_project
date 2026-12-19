import { expect, test } from "@playwright/test";
import bankAccountBalances from "../../assets/ddt/bank_account_balances.json" with { type: "json" };
import { createUser } from "../../assets/registrationUserData.ts";
import { LoginPage } from "../../scr/page-objects/login_page.ts";
import { AuthenticationApi } from "../../scr/api/authenticationApi.ts";
import { BankAccountApi } from "../../scr/api/bankAccountApi.ts";
import { tegbTexts } from "../../assets/dictionary.ts";

test.describe("Data driven tests - Bank account balance", () => {
  bankAccountBalances.forEach((accountData, index) => {
    test(`${index + 1}. DDT verify balance ${accountData.balance}`, async ({
      page,
      request,
    }) => {
      // Test data
      const user = createUser();
      const accountType = "Test";
      // Page objects
      const loginPage = new LoginPage(page);
      const authenticationApi = new AuthenticationApi(request);
      const bankAccountApi = new BankAccountApi(request);

      // registration of the user trough frontend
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
      // login API
      const loginResponse = await authenticationApi.login(
        user.username,
        user.password,
      );

      expect(loginResponse.status()).toBe(201);

      const responseBody = await loginResponse.json();
      const accesToken = responseBody.access_token;

      expect(accesToken).toBeTruthy();
      // Create Bank Account api
      const accountResponse = await bankAccountApi.createAccount(
        accesToken,
        accountData.balance,
      );

      expect(accountResponse.status()).toBe(201);
      const accountRespnseBody = await accountResponse.json();

      // Login and verify account
      await loginPage
        .loginIntoPage(user.username, user.password)
        .then((dashboard) =>
          dashboard
            .assertDashboardHeader(tegbTexts.dashboard.header)
            .then((dashboard) =>
              dashboard.assertBankAccountDetails(
                accountRespnseBody.accountNumber,
                accountData.balance,
                accountType,
              ),
            ),
        );
    });
  });
});
