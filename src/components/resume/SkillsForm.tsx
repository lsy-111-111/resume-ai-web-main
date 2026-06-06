"use client";

import { Textarea } from "@/components/ui/Textarea";
import type { CertificateItem, SkillItem } from "@/types/resume";

type SkillsFormProps = {
  skills: SkillItem[];
  certificates: CertificateItem[];
  onSkillsChange: (skills: SkillItem[]) => void;
  onCertificatesChange: (certificates: CertificateItem[]) => void;
};

function toRows(items: Array<{ name: string }>) {
  return items.map((item) => item.name).join("\n");
}

function createId(prefix: string, index: number) {
  return `${prefix}-${Date.now()}-${index}`;
}

export function SkillsForm({ skills, certificates, onSkillsChange, onCertificatesChange }: SkillsFormProps) {
  return (
    <div className="grid gap-6">
      <div>
        <h2 className="text-lg font-bold text-slate-950">技能证书</h2>
        <p className="mt-1 text-sm text-slate-500">每行写一个技能或证书，后续模板和 PDF 会复用这里的数据。</p>
      </div>

      <label className="grid gap-2 text-sm font-semibold text-slate-700">
        技能
        <Textarea
          onChange={(event) =>
            onSkillsChange(
              event.target.value
                .split("\n")
                .map((name, index) => ({ id: skills[index]?.id ?? createId("skill", index), name: name.trim(), level: "" }))
                .filter((item) => item.name)
            )
          }
          placeholder={"例如：\nExcel 数据透视表\nFigma 原型设计\nReact / TypeScript"}
          value={toRows(skills)}
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold text-slate-700">
        证书
        <Textarea
          onChange={(event) =>
            onCertificatesChange(
              event.target.value
                .split("\n")
                .map((name, index) => ({ id: certificates[index]?.id ?? createId("cert", index), name: name.trim(), issuedBy: "", issuedAt: "" }))
                .filter((item) => item.name)
            )
          }
          placeholder={"例如：\n大学英语六级\n普通话二级甲等\n计算机二级"}
          value={toRows(certificates)}
        />
      </label>
    </div>
  );
}
