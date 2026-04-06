import { Page, expect } from "@playwright/test";
import { testIds } from "../constants/testIds";
import { BasePage } from "./BasePage";

export class ProjectsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get projectRows() {
    return this.page.getByTestId(testIds.projects.projectTableRow);
  }

  get emptyState() {
    return this.page.getByTestId(testIds.projects.projectsEmpty);
  }

  get newProjectButton() {
    return this.page.getByTestId(testIds.projects.newProjectButton);
  }

  get newProjectModal() {
    return this.page.getByTestId(testIds.projects.newProjectModal);
  }

  get newProjectNameInput() {
    return this.page.getByTestId(testIds.projects.newProjectNameInput);
  }

  get newProjectSubmitButton() {
    return this.page.getByTestId(testIds.projects.newProjectSubmitButton);
  }

  async goto() {
    await super.goto("/projects");
  }

  getProjectRow(name: string) {
    return this.projectRows.filter({ has: this.page.getByText(name) });
  }

  goToProjectDetail(name: string) {
    return this.getProjectRow(name).getByText(name).click();
  }

  async filterByText(text: string) {
    await this.page.getByTestId(testIds.projects.searchInput).fill(text);
  }

  async filterByStatus(status: string) {
    await this.page.getByTestId(testIds.projects.statusFilter).selectOption(status);
  }

  async openNewProjectModal() {
    await this.newProjectButton.click();
    await expect(this.newProjectModal).toBeVisible();
  }

  async createProject(name: string, status: string) {
    await this.openNewProjectModal();
    await this.newProjectNameInput.fill(name);
    await this.page.getByTestId(testIds.projects.newProjectStatusSelect).selectOption(status);
    await this.newProjectSubmitButton.scrollIntoViewIfNeeded();
    await this.newProjectSubmitButton.click();
  }

  async deleteProject(name: string) {
    const row = this.getProjectRow(name);
    await row.getByTestId(testIds.projects.deleteProjectButton).click();
    await this.deleteModalConfirm("Delete project");
  }
}
