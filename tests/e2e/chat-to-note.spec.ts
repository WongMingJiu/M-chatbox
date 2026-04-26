import { expect, test } from "@playwright/test";

test("user can go from chat to confirmed note", async ({ page }) => {
  await page.goto("/workspace");
  await expect(
    page.getByRole("heading", { name: "Recent Conversations" }).first(),
  ).toBeVisible();

  await page.getByRole("button", { name: "New Project" }).click();
  await page.getByLabel("Project name").fill("Launch Plan");
  await page.getByRole("link", { name: "Create project" }).click();
  await page
    .getByPlaceholder("Message the project...")
    .fill("Summarize this plan.");
  await page.getByRole("button", { name: "Send" }).click();
  await page.getByRole("button", { name: "Create note draft" }).click();
  await page.getByRole("button", { name: "Confirm and save" }).last().click();
  await expect(page.getByText("Saved to Notes")).toBeVisible();
});
