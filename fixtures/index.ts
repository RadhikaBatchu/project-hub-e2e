import { test as base } from "@playwright/test";
import { ProjectsPage } from "../pages/ProjectsPage";
import { ProjectDetailPage } from "../pages/ProjectDetailPage";

type Pages = {
  projectsPage: ProjectsPage;
  projectDetailPage: ProjectDetailPage;
};

export const test = base.extend<Pages>({
  projectsPage: async ({ page }, use) => {
    await use(new ProjectsPage(page));
  },
  projectDetailPage: async ({ page }, use) => {
    await use(new ProjectDetailPage(page));
  },
});

export { expect } from "@playwright/test";
