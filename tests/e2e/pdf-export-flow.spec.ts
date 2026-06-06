import { expect, test } from "@playwright/test";
import { expectNoindex, seedResumeDraft } from "./helpers";

test("template selection can generate a PDF download", async ({ page }) => {
  test.setTimeout(120_000);
  await seedResumeDraft(page);

  await page.goto("/templates");
  await expect(page.getByRole("heading", { name: /简历模板/ })).toBeVisible();
  await page.getByRole("button", { name: /使用这个模板/ }).first().click();

  await expect(page).toHaveURL(/\/export/);
  await expectNoindex(page);

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: /下载 PDF 简历/ }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("resume.pdf");
  await expect(page.getByText("PDF 已生成").first()).toBeVisible();
});
