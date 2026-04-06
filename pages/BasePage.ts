import { expect, Page } from "@playwright/test";
import { testIds } from "../constants/testIds";

export abstract class BasePage {
  constructor(protected page: Page) {}

  async goto(path: string) {
    await this.page.goto(path);
  }

  async getDeleteToast() {
    return this.page.getByTestId(testIds.global.toast);
  }

  async deleteModalConfirm(stringToConfirm: string) {
    await expect(this.page.getByText(stringToConfirm)).toBeVisible();
    await this.page.locator(".modal-actions").getByRole("button", { name: "Delete" }).click();
  }
}
