import { expect, test } from "@playwright/test";
import { expectIndexable, expectNoindex } from "./helpers";

test("competition and resource pages are public and linked", async ({ page }) => {
  await page.goto("/competitions");
  await expectIndexable(page);
  await expect(page.getByRole("heading", { name: /找到适合你的大学生竞赛入口/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /全国大学生数字媒体科技作品及创意竞赛/ })).toBeVisible();
  await expect(page.locator('a[target="_blank"][rel="noopener noreferrer"]')).toHaveCount(14);
  await expect(page.getByText(/官方信息提醒/)).toHaveCount(0);
  await expect(page.getByText(/数字媒体 \/ 创意科技/)).toHaveCount(1);

  await page.goto("/resources");
  await expectIndexable(page);
  await expect(page.getByRole("heading", { name: /按备赛阶段找到你现在需要的资料/ })).toBeVisible();
  await expect(page.getByText(/策划书 \/ 项目计划书模板/)).toBeVisible();
  await expect(page.getByText(/竞赛经历沉淀/)).toBeVisible();
  await expect(page.getByRole("link", { name: /整理我的竞赛经历/ }).first()).toHaveAttribute("href", "/start?entry=build");
});

test("mobile home prioritizes competition entries", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /大学竞赛信息、备赛资料和简历辅助/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "回到首页" }).first()).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "找竞赛资源" }).first()).toHaveAttribute("href", "/resources");
  await expect(page.getByText(/先看一批真实赛事入口/)).toHaveCount(0);
});

test("desktop navigation removes account and keeps home action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "主导航" }).getByText("账号")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "回到首页" })).toHaveAttribute("href", "/");
});

test("resume assistant header link opens the first start step with build preselected", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop header navigation is hidden on mobile");

  await page.goto("/");

  const resumeAssistantLink = page.locator('header a[href="/start?entry=build&step=entry"]').first();
  await expect(resumeAssistantLink).toBeVisible();
  await resumeAssistantLink.click();

  await expect(page).toHaveURL(/\/start\?entry=build&step=entry/);
  await expectNoindex(page);
  await expect(page.locator('button[aria-pressed]')).toHaveCount(2);
  await expect(page.locator('button[aria-pressed="true"]')).toHaveCount(1);

  const selectedIndex = await page.locator('button[aria-pressed="true"]').evaluate((button) => {
    const siblings = Array.from(button.parentElement?.children ?? []);
    return siblings.indexOf(button);
  });
  expect(selectedIndex).toBe(1);
});

test("start entry step only offers the old resume and no resume paths", async ({ page }) => {
  await page.goto("/start?step=entry");
  await expectNoindex(page);
  await expect(page.locator('button[aria-pressed]')).toHaveCount(2);
  await expect(page.getByText("针对岗位优化")).toHaveCount(0);
});

test("legacy optimize entry falls back to the diagnosis path", async ({ page }) => {
  await page.goto("/start?entry=optimize");
  await expectNoindex(page);

  await page.locator('button[aria-pressed]').first().click();
  await page.locator("button").last().click();
  await page.locator('button[aria-pressed]').first().click();
  await page.locator("button").last().click();

  await expect(page).toHaveURL(/\/check/);
});
