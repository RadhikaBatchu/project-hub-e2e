import { expect, Page, APIRequestContext } from "@playwright/test";
import { testIds } from "../constants/testIds";

export const login = async (page: Page, username: string, password: string) => {
  await page.goto("/");

  const usernameInput = page.getByTestId(testIds.login.usernameInput);
  const passwordInput = page.getByTestId(testIds.login.passwordInput);
  const submitButton = page.getByTestId(testIds.login.submitButton);

  await usernameInput.fill(username);
  await passwordInput.fill(password);
  await submitButton.click();

  await expect(page).toHaveURL("/projects");
};

export const apiLogin = async (request: APIRequestContext, username: string, password: string) => {
  const signInRequest = await request.post("/api/auth/login", {
    data: {
      username,
      password,
    },
  });

  expect(signInRequest.status()).toBe(200);

  const responseBody = await signInRequest.json();
  const token = responseBody.token;

  return token;
};
