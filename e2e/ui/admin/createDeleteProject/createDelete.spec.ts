import { expect, test } from "@playwright/test";
import { env } from "../../../../env";
import { testIds } from "../../../../utils/testIds";
import { login } from "../../../../commands/login";
import { filterStatuses } from "../../../../constants";
import { selectOption } from "../../../../helpers/selectOption";
import { faker } from "@faker-js/faker";

// Doing it this way to have a clean data state without bloating the data
test.describe("GIVEN create and delete project functionality", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, env.ADMIN_USERNAME, env.ADMIN_PASSWORD);
  });

  test.describe("WHEN a user creates a new project", () => {
    test("THEN the project should be displayed in the project list", async ({ page }) => {
      const projectName = faker.company.name();

      const newProjectButton = page.getByTestId(testIds.projects.newProjectButton);
      await newProjectButton.click();

      await page.getByTestId(testIds.projects.newProjectModal).isVisible();

      const newProjectNameInput = page.getByTestId(testIds.projects.newProjectNameInput);
      await newProjectNameInput.fill(projectName);

      await selectOption(page, testIds.projects.newProjectStatusSelect, filterStatuses.Active);

      const newProjectSubmitButton = page.getByTestId(testIds.projects.newProjectSubmitButton);
      await newProjectSubmitButton.click();

      const createdProjectRow = page.getByTestId(testIds.projects.projectTableRow).filter({
        has: page.getByText(projectName),
      });
      await expect(createdProjectRow).toBeVisible();

      await createdProjectRow.getByTestId(testIds.projects.deleteProjectButton).click();

      // Modal header -- the content can be moved to separate locators file if needed
      await expect(page.getByText("Delete project")).toBeVisible();

      // Using css classes and role to pinpoint the element since they do no have test id and the text is not unique
      await page.locator(".modal-actions").getByRole("button", { name: "Delete" }).click();

      const toast = page.getByTestId(testIds.global.toast);
      await expect(toast).toBeVisible();
      await expect(toast).toHaveText(/deleted/i);
    });
  });

  test.describe("WHEN a user tries to create a project with an existing name", () => {
    test("THEN an error message should be displayed", async ({ page }) => {
      const existingProjectName = "Alpha";

      const newProjectButton = page.getByTestId(testIds.projects.newProjectButton);
      await newProjectButton.click();

      await page.getByTestId(testIds.projects.newProjectModal).isVisible();

      const newProjectNameInput = page.getByTestId(testIds.projects.newProjectNameInput);
      await newProjectNameInput.fill(existingProjectName);

      const newProjectSubmitButton = page.getByTestId(testIds.projects.newProjectSubmitButton);
      await newProjectSubmitButton.click();

      const errorMessage = page.getByText("A project with this name already exists");
      await expect(errorMessage).toBeVisible();
    });
  });
});
