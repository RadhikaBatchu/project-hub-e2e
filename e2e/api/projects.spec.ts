import { test, expect } from "@playwright/test";
import { env } from "../../env";
import { apiLogin } from "../../commands/login";

test.describe("GIVEN /projects API", () => {
  test.describe("WHEN a request to fetch projects is made", () => {
    test("THEN the user should receive a list of projects", async ({ request }) => {
      const token = await apiLogin(request, env.USERNAME, env.PASSWORD);

      const projectsResponse = await request.get(`api/projects`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      expect(projectsResponse.status()).toBe(200);

      const projects = await projectsResponse.json();

      expect(Array.isArray(projects)).toBe(true);
      expect(projects.length).toBeGreaterThan(0);

      const project = projects[0];
      expect(project).toHaveProperty("id");
      expect(project).toHaveProperty("name");
      expect(project).toHaveProperty("status");
    });
  });
});
