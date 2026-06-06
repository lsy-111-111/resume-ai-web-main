import type { Resume } from "../../src/types/resume";

export const pdfFixtureResume: Resume = {
  basicInfo: {
    name: "林同学",
    phone: "13800000000",
    email: "student@example.com",
    school: "华东示例大学",
    major: "计算机科学与技术",
    degree: "学士",
    graduationDate: "2026.06",
    location: "上海"
  },
  target: {
    jobTitle: "前端开发实习生",
    industry: "互联网",
    city: "上海",
    stage: "大三",
    keywords: ["React", "TypeScript", "校园项目"]
  },
  education: [
    {
      id: "edu-1",
      school: "华东示例大学",
      major: "计算机科学与技术",
      degree: "学士",
      startDate: "2022.09",
      endDate: "2026.06",
      highlights: "主修数据结构、操作系统、数据库课程。"
    }
  ],
  internships: [],
  projects: [
    {
      id: "project-1",
      organization: "课程项目",
      title: "校园活动报名系统",
      startDate: "2025.03",
      endDate: "2025.06",
      description: "负责 React 页面、表单校验和移动端适配，覆盖报名、审核和结果查询流程。",
      result: "在课程展示中完成 2 页边界以内的 PDF 导出验证。"
    }
  ],
  campusExperiences: [
    {
      id: "campus-1",
      organization: "学生会",
      title: "活动执行",
      startDate: "2024.09",
      endDate: "2025.01",
      description: "协调 6 名同学完成活动物料、通知和现场签到。",
      result: "沉淀复盘清单，减少后续活动准备遗漏。"
    }
  ],
  skills: [
    { id: "skill-1", name: "TypeScript", level: "熟悉" },
    { id: "skill-2", name: "Tailwind CSS", level: "熟悉" }
  ],
  certificates: [
    {
      id: "cert-1",
      name: "大学英语四级",
      issuedBy: "教育部教育考试院",
      issuedAt: "2024.06"
    }
  ],
  templateId: "modern-campus",
  diagnosisSummary: {
    score: 82,
    topIssues: ["项目结果可以更具体"],
    updatedAt: "2026-05-30T00:00:00.000Z"
  },
  updatedAt: "2026-05-30T00:00:00.000Z"
};
