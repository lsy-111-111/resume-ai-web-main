import { Buffer } from "node:buffer";
import mammoth from "mammoth";

type PdfParseModule = typeof import("pdf-parse");

export type ResumeUploadKind = "pdf" | "docx" | "text";

export type ParsedResumeUpload = {
  text: string;
  kind: ResumeUploadKind;
  textLength: number;
};

export class ResumeUploadParseError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "ResumeUploadParseError";
  }
}

export const resumeUploadLimits = {
  maxBytes: 6 * 1024 * 1024,
  minTextLength: 80,
  maxTextLength: 8000
} as const;

const supportedExtensions = new Set(["pdf", "docx", "txt", "md"]);

function normalizeText(value: string) {
  return value.replace(/\u0000/g, "").replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}

function fileExtension(fileName: string) {
  return fileName.split(".").pop()?.toLowerCase() ?? "";
}

export function getResumeUploadKind(fileName: string, type: string): ResumeUploadKind {
  const extension = fileExtension(fileName);

  if (extension === "pdf" || type === "application/pdf") {
    return "pdf";
  }

  if (
    extension === "docx" ||
    type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return "docx";
  }

  if (extension === "txt" || extension === "md" || type.startsWith("text/")) {
    return "text";
  }

  throw new ResumeUploadParseError("UNSUPPORTED_FILE_TYPE");
}

export function validateResumeUploadFile(fileName: string, type: string, byteLength: number) {
  if (byteLength <= 0) {
    throw new ResumeUploadParseError("EMPTY_FILE");
  }

  if (byteLength > resumeUploadLimits.maxBytes) {
    throw new ResumeUploadParseError("FILE_TOO_LARGE");
  }

  const extension = fileExtension(fileName);
  if (extension && !supportedExtensions.has(extension)) {
    throw new ResumeUploadParseError("UNSUPPORTED_FILE_TYPE");
  }

  return getResumeUploadKind(fileName, type);
}

async function loadPdfParseModule(): Promise<PdfParseModule> {
  if (process.env.VITEST) {
    return import("pdf-parse");
  }

  const loadPdfParse = new Function("specifier", "return import(specifier)") as (specifier: string) => Promise<PdfParseModule>;
  return loadPdfParse("pdf-parse");
}

async function extractPdfText(buffer: Buffer) {
  const { PDFParse } = await loadPdfParseModule();
  const parser = new PDFParse({ data: buffer });

  try {
    const result = await parser.getText();
    return result.text;
  } finally {
    await parser.destroy().catch(() => undefined);
  }
}

async function extractDocxText(buffer: Buffer) {
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}

function assertTextLength(text: string) {
  if (text.length < resumeUploadLimits.minTextLength) {
    throw new ResumeUploadParseError("TEXT_TOO_SHORT");
  }

  if (text.length > resumeUploadLimits.maxTextLength) {
    return text.slice(0, resumeUploadLimits.maxTextLength);
  }

  return text;
}

export async function parseResumeUpload(input: { fileName: string; type: string; data: ArrayBuffer }): Promise<ParsedResumeUpload> {
  const buffer = Buffer.from(input.data);
  const kind = validateResumeUploadFile(input.fileName, input.type, buffer.byteLength);

  let rawText = "";

  try {
    if (kind === "pdf") {
      rawText = await extractPdfText(buffer);
    } else if (kind === "docx") {
      rawText = await extractDocxText(buffer);
    } else {
      rawText = buffer.toString("utf8");
    }
  } catch (error) {
    throw new ResumeUploadParseError("PARSE_FAILED", { cause: error });
  }

  const text = assertTextLength(normalizeText(rawText));

  return {
    text,
    kind,
    textLength: text.length
  };
}
