import { expect, test } from "../../../../fixtures";

test.describe("GIVEN filtering", () => {
  test.beforeEach(async ({ projectsPage }) => {
    await projectsPage.goto();
  });

  test.describe("WHEN a user applies a text filter", () => {
    test("THEN the results should be filtered accordingly", async ({ projectsPage }) => {
      await expect(projectsPage.projectRows).not.toHaveCount(0);
      await projectsPage.filterByText("Alpha");
      await expect(projectsPage.projectRows).toHaveCount(1);
    });
  });

  test.describe("WHEN a user applies a text filter that matches no results", () => {
    test("THEN no results should be displayed", async ({ projectsPage }) => {
      await expect(projectsPage.projectRows).not.toHaveCount(0);
      await projectsPage.filterByText("NonExistentProject");
      await expect(projectsPage.emptyState).toBeVisible();
    });
  });
});
