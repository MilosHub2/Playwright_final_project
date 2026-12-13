import { expect, test } from "@playwright/test";
import { LoginPage } from "../../scr/page-objects/login_page.ts";
import { tegbTexts } from "../../assets/dictionary";
import { createUser } from "../../assets/registrationUserData.ts";
import { AuthenticationApi } from "../../scr/api/authenticationApi.ts";

test("Registration", async ({ page, request }) => {
  const loginpage = new LoginPage(page);
  const user = createUser();

  const authenticationApi = new AuthenticationApi(request);

  await loginpage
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

  await test.step("2. Login trought API to access token", async () => {
    const response = await authenticationApi.login(
      user.username,
      user.password,
    );
    expect(response.status(), "Login API response is 201").toBe(201);
    const responseBody = await response.json();

    expect(typeof responseBody.access_token).toBe("string");
    expect(responseBody.access_token.length).toBeGreaterThan(0);
  });
});
