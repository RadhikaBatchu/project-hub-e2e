import { test, expect } from "@playwright/test";
import { testIds } from "../../../constants/testIds";
import { env } from "../../../env";
import AxeBuilder from "@axe-core/playwright";

test.describe("GIVEN Authentication journey", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test.describe("WHEN user inputs valid credentials", () => {
    test("THEN user should be able to login successfully", async ({ page }) => {
      const usernameInput = page.getByTestId(testIds.login.usernameInput);
      const passwordInput = page.getByTestId(testIds.login.passwordInput);

      const submitButton = page.getByTestId(testIds.login.submitButton);

      await usernameInput.fill(env.USERNAME);
      await passwordInput.fill(env.PASSWORD);
      await submitButton.click();

      await expect(page.getByRole("heading", { name: "Projects" })).toBeVisible();
    });
  });

  test.describe("WHEN user inputs invalid credentials", () => {
    test("THEN the inputs should be cleared after submitting", async ({ page }) => {
      const usernameInput = page.getByTestId(testIds.login.usernameInput);
      const passwordInput = page.getByTestId(testIds.login.passwordInput);

      const submitButton = page.getByTestId(testIds.login.submitButton);

      await usernameInput.fill("invalid");
      await passwordInput.fill("wrongpassword");
      await submitButton.click();

      // The app is not displaying any error messages, it just refreshes the page and clear the inputs, so we will check if the inputs are cleared after submitting invalid credentials
      await expect(usernameInput).toHaveValue("");
      await expect(passwordInput).toHaveValue("");
    });
  });

  test("THEN should have no accessibility violations", async ({ page }) => {
    const results = await new AxeBuilder({ page }).disableRules(["region", "landmark-one-main"]).analyze();
    expect(results.violations).toEqual([]);
  });
});
