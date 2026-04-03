import { Page } from "@playwright/test";

export const selectOption = async (page: Page, selectTestId: string, optionValue: string) => {
  const selectElement = page.getByTestId(selectTestId);
  await selectElement.selectOption(optionValue);
};
