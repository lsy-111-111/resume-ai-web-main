import { describe, expect, it } from "vitest";
import { renderResumePdf } from "../../src/lib/pdf/render-pdf";
import { sanitizeResume } from "../../src/lib/pdf/sanitize-resume";
import { buildResumePdfHtml } from "../../src/lib/pdf/templates";
import { pdfFixtureResume } from "./pdf-fixtures";

describe("PDF resume rendering", () => {
  it("cleans empty fields and unsafe characters before export", () => {
    const resume = sanitizeResume({
      ...pdfFixtureResume,
      projects: [
        ...pdfFixtureResume.projects,
        {
          id: "empty",
          organization: "   ",
          title: "",
          startDate: "",
          endDate: "",
          description: "\u0000",
          result: ""
        }
      ],
      skills: [...pdfFixtureResume.skills, { id: "empty-skill", name: "   ", level: "" }]
    });

    expect(resume.projects).toHaveLength(1);
    expect(resume.skills).toHaveLength(2);
    expect(resume.projects[0].description).not.toContain("\u0000");
  });

  it("builds safe Chinese HTML for the selected template", () => {
    const html = buildResumePdfHtml(
      {
        ...pdfFixtureResume,
        basicInfo: {
          ...pdfFixtureResume.basicInfo,
          name: "<林同学>"
        }
      },
      "tech-project"
    );

    expect(html).toContain("lang=\"zh-CN\"");
    expect(html).toContain("&lt;林同学&gt;");
    expect(html).toContain("前端开发实习生");
    expect(html).toContain("项目经历");
    expect(html).toContain("TypeScript");
    expect(html).not.toContain("<林同学>");
  });

  it("renders a real PDF buffer with Playwright", async () => {
    const pdf = await renderResumePdf(pdfFixtureResume, "modern-campus");

    expect(pdf.byteLength).toBeGreaterThan(1000);
    expect(pdf.subarray(0, 4).toString()).toBe("%PDF");
  }, 30000);
});
