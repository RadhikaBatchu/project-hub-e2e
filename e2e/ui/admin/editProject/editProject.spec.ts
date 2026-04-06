import { expect, test } from "../../../../fixtures";
import { faker } from "@faker-js/faker";

test.describe("GIVEN a admin edits an existing project", () => {
  test.beforeEach(async ({ projectsPage }) => {
    await projectsPage.goto();
  });

  test.describe("WHEN they add a new task", () => {
    test("THEN it should be displayed in the task list", async ({ page, projectsPage, projectDetailPage }) => {
      const projectName = "Alpha";
      const itemName = faker.hacker.phrase();

      await projectsPage.goToProjectDetail(projectName);

      await expect(projectDetailPage.projectName).toHaveText(projectName);

      const initialItemCount = await projectDetailPage.itemRows.count();
      await expect(projectDetailPage.itemCount).toHaveText(`${initialItemCount}`);

      await projectDetailPage.addItem(itemName, faker.lorem.sentence());

      await expect(projectDetailPage.itemCount).toHaveText(`${initialItemCount + 1}`);

      const newItemRow = projectDetailPage.itemRows.filter({ has: page.getByText(itemName) });
      await expect(newItemRow).toBeVisible();

      // Cleanup - delete the created task
      await projectDetailPage.deleteItem(itemName);

      const toast = await projectDetailPage.getDeleteToast();
      await expect(toast).toBeVisible();
      await expect(toast).toHaveText(/deleted/i);
    });
  });

  test("THEN they should be able to view member section", async ({ projectsPage, projectDetailPage }) => {
    await projectsPage.goToProjectDetail("Alpha");

    await expect(projectDetailPage.membersSection).toBeVisible();
  });
});
