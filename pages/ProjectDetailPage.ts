import { Page } from "@playwright/test";
import { testIds } from "../constants/testIds";
import { BasePage } from "./BasePage";

export class ProjectDetailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get projectName() {
    return this.page.getByTestId(testIds.detailPage.projectDetailName);
  }

  get itemRows() {
    return this.page
      .getByTestId(testIds.detailPage.projectItemTable)
      .getByTestId(testIds.detailPage.projectItemTableRow);
  }

  get itemCount() {
    return this.page.getByTestId(testIds.detailPage.itemsItemCount);
  }

  get membersSection() {
    return this.page.getByTestId(testIds.detailPage.memberSection);
  }

  async addItem(name: string, description?: string) {
    await this.page.getByTestId(testIds.detailPage.addItemButton).click();

    await this.page.getByTestId(testIds.detailPage.itemFormInput).fill(name);

    if (description) {
      await this.page.getByRole("textbox", { name: "Description" }).fill(description);
    }

    const submitButton = this.page.getByTestId(testIds.detailPage.itemFormSubmit);
    await submitButton.scrollIntoViewIfNeeded();
    await submitButton.click();
  }

  async deleteItem(name: string) {
    const row = this.itemRows.filter({ has: this.page.getByText(name) });
    await row.getByTestId(testIds.detailPage.itemDeleteButton).click();
    await this.deleteModalConfirm("Delete Item");
  }
}
