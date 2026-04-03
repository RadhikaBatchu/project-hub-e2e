import { expect, test } from "@playwright/test";
import { env } from "../../../../env";
import { testIds } from "../../../../utils/testIds";
import { login } from "../../../../commands/login";
import { filterStatuses } from "../../../../constants";
import { selectOption } from "../../../../helpers/selectOption";

test.describe("GIVEN filtering", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, env.ADMIN_USERNAME, env.ADMIN_PASSWORD);
  });

  test.describe("WHEN a user applies a text filter", () => {
    test("THEN the results should be filtered accordingly", async ({ page }) => {
      const projectName = "Alpha";

      const searchInput = page.getByTestId(testIds.projects.searchInput);

      await expect(page.getByTestId(testIds.projects.projectTableRow)).not.toHaveCount(0);

      await searchInput.fill(projectName);

      const filteredProjects = page.getByTestId(testIds.projects.projectTableRow);
      await expect(filteredProjects).toHaveCount(1);
    });
  });

  test.describe("WHEN a user applies a text filter that matches no results", () => {
    test("THEN no results should be displayed", async ({ page }) => {
      const searchInput = page.getByTestId(testIds.projects.searchInput);

      await expect(page.getByTestId(testIds.projects.projectTableRow)).not.toHaveCount(0);

      await searchInput.fill("NonExistentProject");

      await expect(page.getByTestId(testIds.projects.projectsEmpty)).toBeVisible();
    });
  });

  test.describe("WHEN a user applies a status filter", () => {
    test("THEN the results should be filtered accordingly", async ({ page }) => {
      await selectOption(page, testIds.projects.statusFilter, filterStatuses.Completed);

      const filteredProjects = page.getByTestId(testIds.projects.projectTableRow);
      await expect(filteredProjects).toHaveCount(1);
    });
  });
});
