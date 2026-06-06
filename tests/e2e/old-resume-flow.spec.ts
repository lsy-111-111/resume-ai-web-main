import { expect, test } from "@playwright/test";
import { expectNoindex, oldResumeText } from "./helpers";

test("old resume path can stream a markdown diagnosis report", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /大学竞赛信息、备赛资料和简历辅助/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /查看竞赛信息/ }).first()).toBeVisible();

  await page.goto("/start?entry=check");
  await expect(page).toHaveURL(/\/start\?entry=check/);
  await expectNoindex(page);

  await page.getByRole("button", { name: /应届/ }).click();
  await page.getByRole("button", { name: /下一步/ }).click();
  await page.getByRole("button", { name: /产品/ }).click();
  await page.getByRole("button", { name: /开始诊断简历/ }).click();

  await expect(page).toHaveURL(/\/check/);
  await expectNoindex(page);
  await page.locator('input[type="file"]').setInputFiles({
    name: "resume.txt",
    mimeType: "text/plain",
    buffer: Buffer.from(oldResumeText)
  });
  await expect(page.getByText(/已识别/)).toBeVisible();
  await page.getByRole("button", { name: /生成诊断/ }).click();

  await expect(page.getByTestId("diagnosis-score-card")).toBeVisible();
  await expect(page.getByTestId("diagnosis-markdown-report")).toContainText(/优势诊断/);
  await expect(page.getByRole("heading", { name: "关键问题" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /进入编辑器/ })).toHaveCount(0);
  await expect(page).toHaveURL(/\/check/);
});
