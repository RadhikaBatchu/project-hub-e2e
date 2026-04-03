import { expect, test } from "@playwright/test";
import { env } from "../../../../env";
import { testIds } from "../../../../utils/testIds";
import { login } from "../../../../commands/login";
import { faker } from "@faker-js/faker";

test.describe("GIVEN a admin edits an existing project", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, env.ADMIN_USERNAME, env.ADMIN_PASSWORD);
  });

  test.describe("WHEN they add a new task", () => {
    test("THEN it should be displayed in the task list", async ({ page }) => {
      const projectName = "Alpha";
      const itemName = faker.hacker.phrase();

      await page.getByText(projectName).click();

      const projectDetailName = page.getByTestId(testIds.detailPage.projectDetailName);
      await expect(projectDetailName).toHaveText(projectName);

      const itemsTable = page.getByTestId(testIds.detailPage.projectItemTable);
      const itemRows = itemsTable.getByTestId(testIds.detailPage.projectItemTableRow);

      const initialItemCount = await itemRows.count();

      expect(page.getByTestId(testIds.detailPage.itemsItemCount)).toHaveText(`${initialItemCount}`);

      await page.getByTestId(testIds.detailPage.addItemButton).click();

      const addItemNameInput = page.getByTestId(testIds.detailPage.itemFormInput);
      await addItemNameInput.fill(itemName);

      const addItemDescriptionInput = page.getByRole("textbox", { name: "Description" });
      await addItemDescriptionInput.fill(faker.lorem.sentence());

      const addItemSubmitButton = page.getByTestId(testIds.detailPage.itemFormSubmit);
      await addItemSubmitButton.click();

      expect(page.getByTestId(testIds.detailPage.itemsItemCount)).toHaveText(`${initialItemCount + 1}`);

      const newItemRow = itemRows.filter({
        has: page.getByText(itemName),
      });
      await expect(newItemRow).toBeVisible();

      // Cleanup - delete the created task
      await newItemRow.getByTestId(testIds.detailPage.itemDeleteButton).click();

      await expect(page.getByText("Delete Item")).toBeVisible();

      // Using css classes and role to pinpoint the element since they do no have test id and the text is not unique
      await page.locator(".modal-actions").getByRole("button", { name: "Delete" }).click();

      const toast = page.getByTestId(testIds.global.toast);
      await expect(toast).toBeVisible();
      await expect(toast).toHaveText(/deleted/i);
    });
  });

  test("THEN they should be able to view member section", async ({ page }) => {
    const projectName = "Alpha";

    await page.getByText(projectName).click();

    const membersSection = page.getByTestId(testIds.detailPage.memberSection);
    await expect(membersSection).toBeVisible();
  });
});
