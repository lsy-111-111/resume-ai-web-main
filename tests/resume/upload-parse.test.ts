import { describe, expect, it } from "vitest";
import { parseResumeUpload, ResumeUploadParseError, resumeUploadLimits } from "../../src/lib/resume/upload-parse";
import { renderResumePdf } from "../../src/lib/pdf/render-pdf";
import { pdfFixtureResume } from "../pdf/pdf-fixtures";

const docxFixtureBase64 =
  "UEsDBBQAAAAIAIquwlzJTxqw6wAAAK4BAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbH1QvU7DMBDeeQrLK4odGBBCSTrwMwJDeYCTfUks7LPlc0v79jht6YAK4933q69b7YIXW8zsIvXyRrVSIJloHU29/Fi/NPdScAGy4CNhL/fIcjVcdet9QhZVTNzLuZT0oDWbGQOwigmpImPMAUo986QTmE+YUN+27Z02kQpSacriIYfuCUfY+CKed/V9LJLRsxSPR+KS1UtIyTsDpeJ6S/ZXSnNKUFV54PDsEl9XgtQXExbk74CT7q0uk51F8Q65vEKoLP0Vs9U2mk2oSvW/zYWecRydwbN+cUs5GmSukwevzkgARz/99WHu4RtQSwMEFAAAAAgAiq7CXLmBRHGwAAAAKgEAAAsAAABfcmVscy8ucmVsc43POw7CMAwG4J1TRN5pWgaEUJMuCKkrKgeIEjeNaB5KwqO3JwMDIAZG278/y233sDO5YUzGOwZNVQNBJ70yTjM4D8f1DkjKwikxe4cMFkzQ8VV7wlnkspMmExIpiEsMppzDntIkJ7QiVT6gK5PRRytyKaOmQciL0Eg3db2l8d0A/mGSXjGIvWqADEvAf2w/jkbiwcurRZd/nPhKFFlEjZnB3UdF1atdFRYob+nHi/wJUEsDBBQAAAAIAIquwly/V6+PxQAAAEoBAAARAAAAd29yZC9kb2N1bWVudC54bWxlkMFuwyAMhu97Cov7SppDNEVJOLWnXaZuD0DBayMFGwFr2rcfpFKjdRL6jPnNb8uduroJLhjiyNSL7aYSgGTYjnTqxdfn/vVNQEyarJ6YsBc3jEINL93cWjY/DilBdqDYzr04p+RbKaM5o9Nxwx4pa98cnE45DSc5c7A+sMEYcwM3ybqqGun0SGLIlke2txJ9QShIg1IKlqPUI+RLXdXNPYVVWWX17/G57I8p7K4GJzh8vMPzv06WKQrDQr/wPqlctzD8AlBLAQIUABQAAAAIAIquwlzJTxqw6wAAAK4BAAATAAAAAAAAAAAAAACAAQAAAABbQ29udGVudF9UeXBlc10ueG1sUEsBAhQAFAAAAAgAiq7CXLmBRHGwAAAAKgEAAAsAAAAAAAAAAAAAAIABHAEAAF9yZWxzLy5yZWxzUEsBAhQAFAAAAAgAiq7CXL9Xr4/FAAAASgEAABEAAAAAAAAAAAAAAIAB9QEAAHdvcmQvZG9jdW1lbnQueG1sUEsFBgAAAAADAAMAuQAAAOkCAAAAAA==";

function arrayBufferFromBuffer(buffer: Buffer): ArrayBuffer {
  const arrayBuffer = new ArrayBuffer(buffer.byteLength);
  new Uint8Array(arrayBuffer).set(buffer);
  return arrayBuffer;
}

const textFixture = `
张同学 简历
华东示例大学 计算机科学与技术 2026 届
目标岗位：产品实习生
课程项目：校园活动报名系统，负责需求梳理、页面流程、数据字段整理和移动端验收。
项目结果：完成报名、审核、结果查询流程，整理复盘清单并推动后续活动准备效率提升。
校园经历：学生会活动执行，协调同学完成物料、通知、签到和现场反馈。
技能：Excel、SQL、用户访谈、原型设计、基础数据分析。
`;

describe("resume upload parsing", () => {
  it("extracts text from a text upload", async () => {
    const result = await parseResumeUpload({
      fileName: "resume.txt",
      type: "text/plain",
      data: arrayBufferFromBuffer(Buffer.from(textFixture))
    });

    expect(result.kind).toBe("text");
    expect(result.text).toContain("校园活动报名系统");
    expect(result.textLength).toBeGreaterThanOrEqual(resumeUploadLimits.minTextLength);
  });

  it("extracts text from a docx upload", async () => {
    const result = await parseResumeUpload({
      fileName: "resume.docx",
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      data: arrayBufferFromBuffer(Buffer.from(docxFixtureBase64, "base64"))
    });

    expect(result.kind).toBe("docx");
    expect(result.textLength).toBeGreaterThanOrEqual(resumeUploadLimits.minTextLength);
  });

  it("extracts text from a generated PDF upload", async () => {
    const pdf = await renderResumePdf(pdfFixtureResume, "tech-project");
    const result = await parseResumeUpload({
      fileName: "resume.pdf",
      type: "application/pdf",
      data: arrayBufferFromBuffer(Buffer.from(pdf))
    });

    expect(result.kind).toBe("pdf");
    expect(result.text).toContain("前端开发实习生");
  }, 45000);

  it("rejects unsupported files, short text, and oversized files", async () => {
    await expect(
      parseResumeUpload({
        fileName: "resume.png",
        type: "image/png",
        data: arrayBufferFromBuffer(Buffer.from("not a resume"))
      })
    ).rejects.toThrow(ResumeUploadParseError);

    await expect(
      parseResumeUpload({
        fileName: "resume.txt",
        type: "text/plain",
        data: arrayBufferFromBuffer(Buffer.from("太短"))
      })
    ).rejects.toThrow("TEXT_TOO_SHORT");

    await expect(
      parseResumeUpload({
        fileName: "resume.txt",
        type: "text/plain",
        data: new ArrayBuffer(resumeUploadLimits.maxBytes + 1)
      })
    ).rejects.toThrow("FILE_TOO_LARGE");
  });
});
