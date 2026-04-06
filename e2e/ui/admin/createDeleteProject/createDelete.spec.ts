import { expect, test } from "../../../../fixtures";
import { filterStatuses } from "../../../../constants";
import { faker } from "@faker-js/faker";

// Doing it this way to have a clean data state without bloating the data
test.describe("GIVEN create and delete project functionality", () => {
  test.beforeEach(async ({ projectsPage }) => {
    await projectsPage.goto();
  });

  test.describe("WHEN a user creates a new project", () => {
    test("THEN the project should be displayed in the project list", async ({ projectsPage }) => {
      const projectName = faker.company.name();

      await projectsPage.createProject(projectName, filterStatuses.Active);

      const createdProjectRow = projectsPage.getProjectRow(projectName);
      await expect(createdProjectRow).toBeVisible();

      await projectsPage.deleteProject(projectName);

      const toast = await projectsPage.getDeleteToast();
      await expect(toast).toBeVisible();
      await expect(toast).toHaveText(/deleted/i);
    });
  });

  test.describe("WHEN a user tries to create a project with an existing name", () => {
    test("THEN an error message should be displayed", async ({ page, projectsPage }) => {
      const existingProjectName = "Alpha";

      await projectsPage.openNewProjectModal();
      await projectsPage.newProjectNameInput.fill(existingProjectName);
      await projectsPage.newProjectSubmitButton.scrollIntoViewIfNeeded();
      await projectsPage.newProjectSubmitButton.click();

      await expect(page.getByText("A project with this name already exists")).toBeVisible();
    });
  });
});
