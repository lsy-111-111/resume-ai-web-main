"use client";

import { Fragment, type ReactNode } from "react";

type MarkdownDiagnosisReportProps = {
  markdown: string;
  isStreaming: boolean;
};

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong className="font-bold text-slate-950" key={`${part}-${index}`}>
          {part.slice(2, -2)}
        </strong>
      );
    }

    return <Fragment key={`${part}-${index}`}>{part}</Fragment>;
  });
}

function collectList(lines: string[], startIndex: number, ordered: boolean) {
  const items: string[] = [];
  let index = startIndex;
  const pattern = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;

  while (index < lines.length && pattern.test(lines[index].trim())) {
    items.push(lines[index].trim().replace(pattern, ""));
    index += 1;
  }

  return { items, nextIndex: index };
}

function collectParagraph(lines: string[], startIndex: number) {
  const parts: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line || /^#{1,3}\s+/.test(line) || /^\d+\.\s+/.test(line) || /^[-*]\s+/.test(line)) {
      break;
    }

    parts.push(line);
    index += 1;
  }

  return { text: parts.join(" "), nextIndex: index };
}

function renderMarkdown(markdown: string) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    const key = `${index}-${line}`;

    if (!line) {
      index += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h4 className="mt-6 text-lg font-bold text-slate-950" key={key}>
          {renderInline(line.slice(4))}
        </h4>
      );
      index += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h3 className="mt-8 border-t border-slate-200 pt-6 text-2xl font-bold text-slate-950" key={key}>
          {renderInline(line.slice(3))}
        </h3>
      );
      index += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h2 className="mt-6 text-2xl font-bold text-slate-950" key={key}>
          {renderInline(line.slice(2))}
        </h2>
      );
      index += 1;
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const { items, nextIndex } = collectList(lines, index, true);
      blocks.push(
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-8 text-slate-700" key={key}>
          {items.map((item, itemIndex) => (
            <li key={`${item}-${itemIndex}`}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      index = nextIndex;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const { items, nextIndex } = collectList(lines, index, false);
      blocks.push(
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-8 text-slate-700" key={key}>
          {items.map((item, itemIndex) => (
            <li key={`${item}-${itemIndex}`}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      index = nextIndex;
      continue;
    }

    const { text, nextIndex } = collectParagraph(lines, index);
    blocks.push(
      <p className="mt-4 text-base leading-8 text-slate-700" key={key}>
        {renderInline(text)}
      </p>
    );
    index = nextIndex;
  }

  return blocks;
}

export function MarkdownDiagnosisReport({ markdown, isStreaming }: MarkdownDiagnosisReportProps) {
  return (
    <section className="rounded-card border border-slate-200 bg-white p-6 shadow-soft" data-testid="diagnosis-markdown-report">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-950">简历诊断报告</h2>
        {isStreaming ? <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">生成中</span> : null}
      </div>
      <div className="mt-2 min-h-72">{markdown ? renderMarkdown(markdown) : <p className="mt-4 text-sm text-slate-500">DeepSeek 正在生成诊断报告...</p>}</div>
    </section>
  );
}
