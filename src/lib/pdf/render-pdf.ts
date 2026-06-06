import { chromium } from "playwright";
import type { ResumeTemplateId } from "@/content/templates";
import type { Resume } from "@/types/resume";
import { buildResumePdfHtml } from "./templates";

export async function renderResumePdf(resume: Resume, templateId?: ResumeTemplateId) {
  const browser = await chromium.launch({
    headless: true,
    args: ["--disable-gpu", "--no-sandbox"]
  });

  try {
    const page = await browser.newPage({
      viewport: {
        width: 794,
        height: 1123
      }
    });

    await page.setContent(buildResumePdfHtml(resume, templateId), { waitUntil: "load" });
    await page.emulateMedia({ media: "print" });
    await page.evaluate(() => document.fonts.ready);

    return await page.pdf({
      format: "A4",
      preferCSSPageSize: true,
      printBackground: true,
      margin: {
        top: "12mm",
        right: "13mm",
        bottom: "12mm",
        left: "13mm"
      }
    });
  } finally {
    await browser.close();
  }
}
