import { APIRequestContext, APIResponse } from "@playwright/test";

export class AuthenticationApi {
  constructor(private readonly request: APIRequestContext) {}

  async login(username: string, password: string): Promise<APIResponse> {
    return await this.request.post("/tegb/login", {
      data: {
        username,
        password,
      },
    });
  }
}
