import { test, expect } from "@playwright/test";
import { AuthenticationApi } from "../../scr/api/authenticationApi.ts";

test("Assert response status 201 and acces token existence for login API", async ({
  request,
}) => {
  const authenticationApi = new AuthenticationApi(request);
  const response = await authenticationApi.login(
    process.env.TEGB_USERNAME!,
    process.env.TEGB_PASSWORD!,
  );

  expect(response.status(), "Login API response is 201").toBe(201);
  const responseBody = await response.json();

  expect(typeof responseBody.access_token).toBe("string");
  expect(responseBody.access_token.length).toBeGreaterThan(0);
});
