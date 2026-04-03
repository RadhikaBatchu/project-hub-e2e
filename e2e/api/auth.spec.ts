import { test, expect } from "@playwright/test";
import { env } from "../../env";

test.describe("GIVEN Authentication API /login", () => {
  test.describe("WHEN a request to login with valid credentials is made", () => {
    test("THEN the user should receive a valid token", async ({ request }) => {
      const signInRequest = await request.post(`api/auth/login`, {
        data: {
          username: env.USERNAME,
          password: env.PASSWORD,
        },
      });

      expect(signInRequest.status()).toBe(200);

      const responseBody = await signInRequest.json();
      expect(responseBody).toHaveProperty("token");
    });
  });

  test.describe("WHEN a request to login with invalid credentials is made", () => {
    test("THEN the user should receive an error", async ({ request }) => {
      const signInRequest = await request.post(`api/auth/login`, {
        data: {
          username: "invalid_username",
          password: "invalid_password",
        },
      });

      expect(signInRequest.status()).toBe(401);

      const responseBody = await signInRequest.json();
      expect(responseBody).not.toHaveProperty("token");
      expect(responseBody).toHaveProperty("error");
      expect(responseBody.error).toBe("Invalid username or password");
    });
  });
});
