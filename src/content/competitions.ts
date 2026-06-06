export type Competition = {
  id: string;
  name: string;
  category: string;
  summary: string;
  sourceUrl: string;
  featured: boolean;
};

export const competitions = [
  {
    id: "digital-media-creative-tech",
    name: "全国大学生数字媒体科技作品及创意竞赛",
    category: "数字媒体 / 创意科技",
    summary: "适合数字媒体、交互设计、影像、创意科技方向学生，强调作品导向和展示表达。",
    sourceUrl: "https://www.cmit.cn/html/tongzhigonggao/show-144-45738-1.html",
    featured: true
  },
  {
    id: "future-aircraft-design",
    name: "“创新杯”第十二届全国未来飞行器设计大赛",
    category: "航空航天 / 工程设计",
    summary: "适合航空、机械、工程、控制、材料等方向，重点关注飞行器方案和工程论证。",
    sourceUrl: "https://csaa.org.cn/c/2026-03-23/641581.shtml",
    featured: true
  },
  {
    id: "vocational-innovation-entrepreneurship",
    name: "第九届中华职业教育创新创业大赛",
    category: "创新创业 / 职业教育",
    summary: "适合职教、创新创业、项目实践类团队，强调项目计划、路演和成果转化。",
    sourceUrl:
      "https://zhzjcxcy.com/#/infoDetail?websiteResourceId=1277955422018088960&lightIndex=0&newsId=1277688119686832128&newsTypeId=658611382660186112&newsType=5&currentPage=1&pageSize=10&moduleType=6",
    featured: false
  },
  {
    id: "iot-design",
    name: "全国大学生物联网设计竞赛",
    category: "物联网 / 工程实践",
    summary: "适合 IoT、嵌入式、传感器、硬件原型方向，突出场景、设备和方案落地。",
    sourceUrl: "https://iot.sjtu.edu.cn/show.aspx?info_lb=36&info_id=6061&flag=2",
    featured: true
  },
  {
    id: "youth-tech-challenge",
    name: "2026年度中国青年科技创新“揭榜挂帅”擂台赛",
    category: "科技创新 / 揭榜攻关",
    summary: "适合围绕真实问题做技术攻关的团队，突出命题制、揭榜制和成果导向。",
    sourceUrl: "https://it.ouc.edu.cn/2026/0527/c21608a529602/page.htm",
    featured: true
  },
  {
    id: "career-planning",
    name: "教育部第三届全国大学生职业规划大赛",
    category: "职业规划 / 成长发展",
    summary: "适合求职规划、成长路径、职业探索内容，与简历整理和经历复盘自然衔接。",
    sourceUrl: "http://www.moe.gov.cn/srcsite/A15/s7063/202510/t20251021_1417550.html",
    featured: false
  },
  {
    id: "low-altitude-industry",
    name: "第二届低空产业创新大赛",
    category: "低空经济 / 产业创新",
    summary: "适合低空经济、无人机、产业方案、商业场景设计方向，重视产业理解和方案表达。",
    sourceUrl: "https://www.cannews.com.cn/dikongjingji/2026/04-09/Zr5y3O6r.html",
    featured: false
  },
  {
    id: "ican-innovation-entrepreneurship",
    name: "iCAN大学生创新创业大赛",
    category: "创新创业 / 综合实践",
    summary: "适合跨学科创新创业项目，突出团队、原型、商业验证和路演能力。",
    sourceUrl: "https://g-ican.com/home/index",
    featured: false
  },
  {
    id: "ai-application-scenarios",
    name: "第四届全国人工智能应用场景创新挑战赛",
    category: "人工智能 / 应用场景",
    summary: "适合 AI 应用、行业场景、智能产品方向，强调场景化问题和应用价值。",
    sourceUrl: "https://cicas.cn/News/Detail/303",
    featured: true
  },
  {
    id: "green-development",
    name: "第二届中国青年绿色发展创新大赛",
    category: "绿色发展 / 可持续创新",
    summary: "适合低碳、环保、绿色技术、公益创新方向，关注可持续议题和社会价值。",
    sourceUrl: "https://main.yeeol.com/cybs_home.html?id=42",
    featured: false
  },
  {
    id: "xuechuangbei-business-simulation",
    name: "第十三届“学创杯”全国大学生创业综合模拟演训活动",
    category: "商业模拟 / 创业演训",
    summary: "适合经管、商科、创新创业课程团队，强调商业模拟、经营决策和复盘。",
    sourceUrl: "http://www.bster.cn/cyds/article/detail_view?id=2082",
    featured: false
  },
  {
    id: "business-elite-innovation",
    name: "2026年全国高校商业精英挑战赛创新创业竞赛",
    category: "商业精英 / 创新创业",
    summary: "适合商赛、商业计划书、市场分析和路演团队，适合作为资料准备入口。",
    sourceUrl: "https://www.ccpitcsc.org/eduxq/4857",
    featured: false
  },
  {
    id: "mechanical-innovation-design",
    name: "第十二届全国大学生机械创新设计大赛",
    category: "机械创新 / 设计制造",
    summary: "适合机械、自动化、产品结构、工程设计方向，突出结构、原型和制造。",
    sourceUrl: "https://umic.moocollege.com/home/newsContain/detail?newsId=102880",
    featured: true
  },
  {
    id: "3d-digital-innovation-design",
    name: "全国三维数字化创新设计大赛",
    category: "三维数字化 / 工业设计",
    summary: "适合 3D 建模、数字孪生、工业设计、三维可视化方向，强调模型与表达能力。",
    sourceUrl: "https://3dds.3ddl.net/index.php?ctl=Informationlist&met=newsdetails&id=714",
    featured: false
  }
] satisfies Competition[];

export const competitionCategories = Array.from(new Set(competitions.map((competition) => competition.category)));

export const featuredCompetitions = competitions.filter((competition) => competition.featured);
