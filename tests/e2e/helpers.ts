import { expect, type Page } from "@playwright/test";
import { pdfFixtureResume } from "../pdf/pdf-fixtures";

export const resumeDraftStorageKey = "resume-ai:resume-draft";

export async function seedResumeDraft(page: Page) {
  await page.addInitScript(
    ({ key, resume }) => {
      window.localStorage.setItem(key, JSON.stringify(resume));
    },
    { key: resumeDraftStorageKey, resume: pdfFixtureResume }
  );
}

export async function expectNoindex(page: Page) {
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
}

export async function expectIndexable(page: Page) {
  await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute("content", /noindex/);
}

export const oldResumeText = `
张同学
华东示例大学 计算机科学与技术 2026 届
目标岗位：产品实习生
课程项目：校园活动报名系统，负责需求梳理、页面流程、数据字段整理和移动端验收。
项目结果：完成报名、审核、结果查询流程，整理复盘清单并推动后续活动准备效率提升。
校园经历：学生会活动执行，协调 6 名同学完成物料、通知、签到和现场反馈。
技能：Excel、SQL、用户访谈、原型设计、基础数据分析。
`;
