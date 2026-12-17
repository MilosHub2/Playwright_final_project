import { APIRequestContext, APIResponse } from "@playwright/test";

export class BankAccountApi {
  constructor(private readonly request: APIRequestContext) {}

  async createAccount(
    token: string,
    startBalance: number,
  ): Promise<APIResponse> {
    return await this.request.post("/tegb/accounts/create", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        startBalance,
        type: "Test",
      },
    });
  }
}
