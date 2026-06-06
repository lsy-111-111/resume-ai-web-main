import { expect, test } from "@playwright/test";
import { expectNoindex, resumeDraftStorageKey } from "./helpers";

test("no resume path starts builder without forced login", async ({ page }) => {
  await page.goto("/start?entry=build");
  await expect(page).toHaveURL(/\/start\?entry=build/);

  await page.getByRole("button", { name: /找实习/ }).click();
  await page.getByRole("button", { name: /下一步/ }).click();
  await page.getByRole("button", { name: /产品/ }).click();
  await page.getByRole("button", { name: /开始生成简历/ }).click();

  await expect(page).toHaveURL(/\/builder/);
  await expectNoindex(page);
  await expect(page.getByRole("heading", { name: /基础信息/ }).first()).toBeVisible();
  await page.getByLabel(/姓名/).fill("李同学");
  await page.getByLabel(/学校/).first().fill("华东示例大学");

  const draft = await page.evaluate((key) => window.localStorage.getItem(key), resumeDraftStorageKey);
  expect(draft).toContain("李同学");
});
