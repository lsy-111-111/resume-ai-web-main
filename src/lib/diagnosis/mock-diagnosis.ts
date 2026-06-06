import { jobCategories } from "@/content/jobs";
import type { DiagnosisIssue, DiagnosisReport, DiagnosisSuggestion, RewriteExample } from "@/types/diagnosis";
import type { TargetJobId } from "@/types/start";

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function clampScore(score: number) {
  return Math.max(52, Math.min(92, score));
}

function getTargetLabel(targetJob: TargetJobId) {
  return jobCategories.find((job) => job.id === targetJob)?.label ?? "目标岗位";
}

function createIssues(targetJob: TargetJobId, textLength: number): DiagnosisIssue[] {
  const targetLabel = getTargetLabel(targetJob);
  const shortTextIssue: DiagnosisIssue | null =
    textLength < 600
      ? {
          id: "issue-content-thin",
          title: "经历内容偏少，招聘方难判断你的贡献",
          detail: "当前文本有效信息较少，建议补充项目背景、你负责的动作、协作对象和最后产出。",
          priority: "high",
          section: "项目 / 实习 / 校园经历"
        }
      : null;

  return [
    shortTextIssue,
    {
      id: "issue-result-missing",
      title: "多处经历缺少结果或复盘信息",
      detail: "如果只写负责、参与、协助，简历会显得像任务清单。建议补充交付物、影响范围、反馈或复盘结论。",
      priority: "high",
      section: "经历描述"
    },
    {
      id: "issue-job-keywords",
      title: `${targetLabel}相关关键词不够集中`,
      detail: `建议把与${targetLabel}相关的方法、工具、能力放到每段经历的前半部分，方便筛选时快速识别。`,
      priority: "medium",
      section: "求职目标"
    },
    {
      id: "issue-structure",
      title: "教育、项目、技能之间的层级还可以更清楚",
      detail: "建议按基础信息、教育经历、项目/实习、校园经历、技能证书组织，不要把不同模块混在一段里。",
      priority: "medium",
      section: "简历结构"
    },
    {
      id: "issue-verification",
      title: "部分表达需要用户补充事实依据",
      detail: "如果要写数据、奖项、证书或项目结果，需要确认来源真实，不能让 AI 自动编造。",
      priority: "low",
      section: "真实性"
    }
  ].filter(Boolean) as DiagnosisIssue[];
}

function createSuggestions(issues: DiagnosisIssue[]): DiagnosisSuggestion[] {
  return issues.map((issue) => ({
    id: `suggestion-${issue.id}`,
    issueId: issue.id,
    title: issue.priority === "high" ? "优先修改" : issue.priority === "medium" ? "建议本轮优化" : "提交前复核",
    action:
      issue.priority === "high"
        ? "先补充这一项，再进入编辑器整理成结构化经历。"
        : issue.priority === "medium"
          ? "在编辑器中调整模块顺序和关键词位置。"
          : "导出前手动确认，不让 AI 替你决定事实。",
    priority: issue.priority
  }));
}

function createRewriteExamples(targetJob: TargetJobId): RewriteExample[] {
  const targetLabel = getTargetLabel(targetJob);

  return [
    {
      id: "rewrite-activity",
      before: "参与社群活动运营，负责内容发布。",
      after: `围绕${targetLabel}相关活动目标整理发布计划，完成社群内容更新、用户提醒和反馈收集，帮助团队复盘活动效果。`,
      notes: ["把参与改成具体动作", "不编造数据", "保留可由用户验证的结果"]
    },
    {
      id: "rewrite-project",
      before: "做过一个课程项目，主要负责调研和汇报。",
      after: "在课程项目中整理用户访谈问题、归纳需求共性，并输出汇报材料，支持小组明确后续方案重点。",
      notes: ["补充方法", "说明产出", "避免无依据的量化数字"]
    }
  ];
}

export function createMockDiagnosis(resumeText: string, targetJob: TargetJobId): DiagnosisReport {
  const textLength = resumeText.trim().length;
  const completeness = clampScore(58 + Math.floor(textLength / 80));
  const expression = clampScore(64 + Math.floor(textLength / 180));
  const jobMatch = clampScore(60 + (resumeText.includes(getTargetLabel(targetJob)) ? 12 : 4));
  const overall = Math.round(completeness * 0.35 + expression * 0.35 + jobMatch * 0.3);
  const issues = createIssues(targetJob, textLength);

  return {
    id: createId("diagnosis"),
    targetJob,
    scores: {
      overall,
      completeness,
      expression,
      jobMatch
    },
    issues,
    suggestions: createSuggestions(issues),
    rewriteExamples: createRewriteExamples(targetJob),
    riskNotes: ["Mock 诊断仅用于验证交互，真实 AI 接入后仍需用户确认内容真实性。", "不得根据诊断结果编造公司、项目、数据、奖项、学校或证书。"],
    createdAt: new Date().toISOString()
  };
}
