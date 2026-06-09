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
  await expect(page.getByTestId("competition-card")).toHaveCount(14);
  await expect(page.getByTestId("competition-cover-image")).toHaveCount(14);
  await expect(page.getByTestId("competition-cover-image").first()).toBeVisible();

  const competitionCardBoxes = await page.getByTestId("competition-card").evaluateAll((cards) =>
    cards.map((card) => {
      const rect = card.getBoundingClientRect();
      return { top: rect.top, bottom: rect.bottom, left: rect.left, width: rect.width };
    })
  );
  for (let index = 1; index < competitionCardBoxes.length; index += 1) {
    expect(competitionCardBoxes[index].top).toBeGreaterThanOrEqual(competitionCardBoxes[index - 1].bottom - 1);
    expect(Math.abs(competitionCardBoxes[index].left - competitionCardBoxes[0].left)).toBeLessThan(2);
    expect(Math.abs(competitionCardBoxes[index].width - competitionCardBoxes[0].width)).toBeLessThan(2);
  }

  const firstCompetitionCard = page.getByTestId("competition-card").filter({ hasText: "全国大学生数字媒体科技作品及创意竞赛" }).first();
  await firstCompetitionCard.getByRole("button", { name: /查看竞赛详情/ }).click();
  const dialog = page.getByRole("dialog", { name: /全国大学生数字媒体科技作品及创意竞赛/ });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "比赛介绍" })).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "参加途径" })).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "你能收获什么" })).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "适合写进简历" })).toBeVisible();
  await expect(dialog.getByText(/以所在学校和学院政策为准/)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await firstCompetitionCard.getByRole("button", { name: /查看竞赛详情/ }).click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "关闭竞赛详情" }).click();
  await expect(dialog).toBeHidden();

  await page.evaluate(() => {
    document.addEventListener(
      "click",
      (event) => {
        const target = event.target;
        if (target instanceof Element && target.closest('a[target="_blank"]')) {
          event.preventDefault();
        }
      },
      { capture: true, once: true }
    );
  });
  await firstCompetitionCard.getByRole("link", { name: /打开官方链接/ }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.goto("/resources");
  await expectIndexable(page);
  await expect(page.getByRole("heading", { name: /把项目里的获奖图片集中展示/ })).toBeVisible();
  await expect(page.getByText(/策划书 \/ 项目计划书模板/)).toHaveCount(0);
  await expect(page.getByText(/竞赛经历沉淀/)).toHaveCount(0);
  await expect(page.getByTestId("competition-gallery-card")).toHaveCount(10);
  await expect(page.locator('a[href*="achievement-"]')).toHaveCount(0);
  await expect(page.locator('a[href*="project-result-"]')).toHaveCount(10);

  await page.waitForFunction(() => {
    const images = Array.from(document.querySelectorAll('[data-testid="competition-gallery-card"] img'));
    return images.length === 10 && images.every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0);
  });
  const galleryImagesLoaded = await page.locator('[data-testid="competition-gallery-card"] img').evaluateAll((images) =>
    images.every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)
  );
  expect(galleryImagesLoaded).toBe(true);
});

test("competition detail is a scrollable bottom sheet on mobile", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile bottom sheet is only asserted on mobile");

  await page.goto("/competitions");
  await page
    .getByTestId("competition-card")
    .filter({ hasText: "全国大学生数字媒体科技作品及创意竞赛" })
    .first()
    .getByRole("button", { name: /查看竞赛详情/ })
    .click();

  const dialog = page.getByRole("dialog", { name: /全国大学生数字媒体科技作品及创意竞赛/ });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveCSS("overflow-y", "auto");

  const box = await dialog.boundingBox();
  const viewport = page.viewportSize();
  expect(box).not.toBeNull();
  expect(viewport).not.toBeNull();

  if (box && viewport) {
    expect(box.height).toBeLessThanOrEqual(viewport.height * 0.9);
    expect(box.y + box.height).toBeGreaterThanOrEqual(viewport.height - 2);
  }
});

test("mobile home prioritizes clear entry cards", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /大学竞赛信息、备赛资料和简历辅助/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "回到首页" }).first()).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "找竞赛资源" }).first()).toHaveAttribute("href", "/resources");
  await expect(page.getByTestId("home-entry-card")).toHaveCount(3);
  await expect(page.getByText(/竞赛情报板/)).toHaveCount(0);
  await expect(page.getByTestId("home-competition-item")).toHaveCount(0);
});

test("desktop navigation removes account and keeps home action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "主导航" }).getByText("账号")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "回到首页" })).toHaveAttribute("href", "/");
});

test("desktop navigation highlights current section", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop header navigation is hidden on mobile");

  const cases = [
    { label: "竞赛资源", url: "/resources" },
    { label: "竞赛信息", url: "/competitions" },
    { label: "模板", url: "/templates" },
    { label: "简历助手", url: "/start?entry=build&step=entry" }
  ];

  for (const item of cases) {
    await page.goto(item.url);

    const nav = page.getByRole("navigation", { name: "主导航" });
    await expect(nav.getByRole("link", { name: item.label })).toHaveAttribute("aria-current", "page");
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  }

  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "主导航" }).locator('[aria-current="page"]')).toHaveCount(0);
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
