import { NextResponse } from "next/server";
import { parseResumeUpload, ResumeUploadParseError, resumeUploadLimits } from "@/lib/resume/upload-parse";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const errorMessages: Record<string, string> = {
  EMPTY_FILE: "文件为空，请重新选择一份简历文件。",
  FILE_TOO_LARGE: "文件过大，请上传 6MB 以内的 PDF、DOCX 或文本文件。",
  UNSUPPORTED_FILE_TYPE: "暂时只支持 PDF、DOCX、TXT 或 Markdown 文件。",
  TEXT_TOO_SHORT: "文件中可识别的文字太少，请确认文件内容完整后重试。",
  PARSE_FAILED: "文件解析失败，请换一份 PDF/DOCX 或导出为文本后重试。"
};

function parseErrorResponse(error: ResumeUploadParseError) {
  const code = error.message;

  return NextResponse.json(
    {
      error: code,
      message: errorMessages[code] ?? "文件解析失败，请稍后重试。",
      limits: resumeUploadLimits
    },
    { status: 400 }
  );
}

export async function POST(request: Request) {
  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "INVALID_FORM_DATA", message: "上传内容格式不正确。" }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "FILE_REQUIRED", message: "请选择一份本地简历文件。" }, { status: 400 });
  }

  try {
    const result = await parseResumeUpload({
      fileName: file.name,
      type: file.type,
      data: await file.arrayBuffer()
    });

    return NextResponse.json({
      text: result.text,
      kind: result.kind,
      textLength: result.textLength,
      limits: resumeUploadLimits
    });
  } catch (error) {
    if (error instanceof ResumeUploadParseError) {
      return parseErrorResponse(error);
    }

    return NextResponse.json({ error: "PARSE_FAILED", message: errorMessages.PARSE_FAILED }, { status: 500 });
  }
}
