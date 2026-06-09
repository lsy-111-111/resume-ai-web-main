export type CompetitionDetail = {
  intro: string;
  participationPath: string;
  userValue: string;
  resumeBullets: string[];
};

export type CompetitionCoverImage = {
  src: string;
  alt: string;
  sourceName: string;
  sourceUrl: string;
  kind: "official" | "notice" | "fallback";
};

export type Competition = {
  id: string;
  name: string;
  category: string;
  summary: string;
  sourceUrl: string;
  featured: boolean;
  coverImage: CompetitionCoverImage;
  detail: CompetitionDetail;
};

export const competitions = [
  {
    id: "digital-media-creative-tech",
    name: "全国大学生数字媒体科技作品及创意竞赛",
    category: "数字媒体 / 创意科技",
    summary: "适合数字媒体、交互设计、影像、创意科技方向学生，强调作品导向和展示表达。",
    sourceUrl: "https://www.cmit.cn/html/tongzhigonggao/show-144-45738-1.html",
    featured: true,
    coverImage: {
      src: "/competition-posters/digital-media-creative-tech.webp",
      alt: "全国大学生数字媒体科技作品及创意竞赛宣传图",
      sourceName: "数媒竞赛官网通知图",
      sourceUrl: "https://www.cmit.cn/uploadfile/2025/0831/20250831775260.png",
      kind: "notice"
    },
    detail: {
      intro:
        "适合数字媒体、交互设计、视觉传达、动画影像、AIGC与创意编程方向学生。赛事侧重“科技+创意”的完整作品，不只看概念，还看选题、用户体验、技术实现、视觉表达与展示叙事；官方通知提到其设有自主命题和指定命题，并鼓励跨专业、跨学校组队。",
      participationPath:
        "参加途径通常是关注数媒竞赛官网和学校创新创业/教务通知，确定赛道后以团队提交作品、说明材料、演示视频等，先走校赛或赛区赛，再冲全国总决赛。备赛建议同步保留作品链接、过程截图、用户调研和迭代记录。",
      userValue:
        "你能收获的是一套可展示的作品集项目：研究生申请或保研复试中，它能证明你把设计、技术和社会议题结合成成果；求职时可写成“完成AIGC交互作品/数字影像项目，负责原型、视觉或技术实现，并获得赛区/全国奖项”。是否直接加分以学校政策为准，但它非常适合包装成项目经历、作品集入口和面试展示素材。对用户的直接吸引点是：即使未获国奖，也能沉淀为作品链接、展板和作品集，后续继续用于夏令营材料、面试作品展示和社媒传播。",
      resumeBullets: [
        "AIGC/交互/影像作品集项目",
        "用户体验、视觉表达、技术实现",
        "可用于作品链接、复试展示和面试案例"
      ]
    }
  },
  {
    id: "future-aircraft-design",
    name: "“创新杯”第十二届全国未来飞行器设计大赛",
    category: "航空航天 / 工程设计",
    summary: "适合航空、机械、工程、控制、材料等方向，重点关注飞行器方案和工程论证。",
    sourceUrl: "https://csaa.org.cn/c/2026-03-23/641581.shtml",
    featured: true,
    coverImage: {
      src: "/competition-posters/future-aircraft-design.webp",
      alt: "“创新杯”第十二届全国未来飞行器设计大赛赛道主题图",
      sourceName: "赛道主题图",
      sourceUrl: "https://csaa.org.cn/c/2026-03-23/641581.shtml",
      kind: "fallback"
    },
    detail: {
      intro:
        "适合航空航天、机械、能源动力、控制、材料、工业设计等学生。2026届主题聚焦可重复使用空天飞机，要求围绕构型、动力、气动、热防护、导航制导控制、回收与商业场景做系统论证；它不是单纯画概念图，而是训练“需求-方案-参数-风险-成本”的工程闭环。",
      participationPath:
        "参加途径一般是按所在省市分赛区通知报名，个人或团队均可，作品提交电子版设计图、三视图、内部布局图和文字报告，最终经分赛区推荐进入全国评审。备赛时要提前明确队内分工：总体、气动、结构、控制、仿真和报告各有人负责。",
      userValue:
        "你能收获的是很强的工程叙事资产：申请研究生时可证明航空总体设计、建模仿真、文献论证与工程可行性分析能力；找工作时可写成“完成空天飞机总体方案与关键系统设计，负责气动布局/动力选型/报告撰写”。对航天院所、无人机、仿真、CAE、智能制造岗位尤其有说服力，奖项能成为简历上的高辨识度工科项目。对用户的直接吸引点是：它能把抽象的工科课程变成系统方案，后续可延展为课程设计、论文选题、导师面谈材料和技术作品集。",
      resumeBullets: ["航空总体方案和工程论证", "建模仿真、气动布局、动力选型", "适合航天、无人机、CAE岗位"]
    }
  },
  {
    id: "vocational-innovation-entrepreneurship",
    name: "第九届中华职业教育创新创业大赛",
    category: "创新创业 / 职业教育",
    summary: "适合职教、创新创业、项目实践类团队，强调项目计划、路演和成果转化。",
    sourceUrl:
      "https://zhzjcxcy.com/#/infoDetail?websiteResourceId=1277955422018088960&lightIndex=0&newsId=1277688119686832128&newsTypeId=658611382660186112&newsType=5&currentPage=1&pageSize=10&moduleType=6",
    featured: false,
    coverImage: {
      src: "/competition-posters/vocational-innovation-entrepreneurship.webp",
      alt: "第九届中华职业教育创新创业大赛赛道主题图",
      sourceName: "赛道主题图",
      sourceUrl:
        "https://zhzjcxcy.com/#/infoDetail?websiteResourceId=1277955422018088960&lightIndex=0&newsId=1277688119686832128&newsTypeId=658611382660186112&newsType=5&currentPage=1&pageSize=10&moduleType=6",
      kind: "fallback"
    },
    detail: {
      intro:
        "适合高职、本科层次职业教育、应用技术型本科和中职团队，尤其适合把专业技能做成可展示、可路演、可转化项目的学生。第九届具身智能赛道包含四足机器人远程操控、人形机器人任务挑战、四足机器人道路识别、机器人与无人机协作等赛项，强调真实设备、真实任务和现场操作。",
      participationPath:
        "参加途径通常是先看省级中华职业教育社或学校创新创业学院通知，由学校推荐团队报名；具身智能赛道多为3名选手、1-2名指导教师，按省级推荐进入全国决赛。备赛要准备设备调试记录、任务演示视频、路演PPT和故障处理方案。",
      userValue:
        "你能收获的是“职业技能+创新创业”的双重证明：升学、专升本或研究生申请中，可体现实践技能、团队协作和项目落地能力；就业时可突出机器人控制、无人机协同、现场调试、路演答辩等能力。对智能制造、机器人、机电、电子信息、自动化运维和职业教育相关岗位都很适合，尤其能弥补简历中真实设备项目不足的问题。对用户的直接吸引点是：它把“会操作设备”转化为可被看见的成绩，获奖后也便于申请学校综测、技能竞赛认定或项目孵化资源。",
      resumeBullets: ["机器人/无人机真实设备任务", "现场调试、故障处理、路演答辩", "适合智能制造和机电岗位"]
    }
  },
  {
    id: "iot-design",
    name: "全国大学生物联网设计竞赛",
    category: "物联网 / 工程实践",
    summary: "适合 IoT、嵌入式、传感器、硬件原型方向，突出场景、设备和方案落地。",
    sourceUrl: "https://iot.sjtu.edu.cn/show.aspx?info_lb=36&info_id=6061&flag=2",
    featured: true,
    coverImage: {
      src: "/competition-posters/iot-design.webp",
      alt: "全国大学生物联网设计竞赛赛道主题图",
      sourceName: "赛道主题图",
      sourceUrl: "https://iot.sjtu.edu.cn/show.aspx?info_lb=36&info_id=6061&flag=2",
      kind: "fallback"
    },
    detail: {
      intro:
        "适合IoT、嵌入式、通信、传感器、自动化、软硬件系统集成方向学生。赛事以促进物联网等新一代信息技术相关专业建设和人才培养为目标，往届参赛高校、团队和企业支持规模都较大。它更看重“场景是否真、设备是否通、数据是否跑得起来”。",
      participationPath:
        "参加途径是关注竞赛官网和学校教务/学院通知，通常以团队注册、选赛区、提交方案、代码、硬件原型和演示材料，经过分赛区再进入全国阶段。备赛建议选择真实痛点场景，如智慧农业、工业监测、低功耗终端、边缘计算或校园物联应用。",
      userValue:
        "你能收获的是一段很实用的工程项目经历：研究生申请中可证明硬件选型、协议通信、系统联调和论文/专利潜力；求职时可写成“完成传感采集-云端平台-可视化闭环，负责嵌入式开发/后端/算法”。对嵌入式、物联网产品、测试、售前方案和边缘AI岗位价值高，作品演示视频还能直接用于面试讲解。对用户的直接吸引点是：哪怕结果只是赛区奖，也能留下硬件照片、系统架构图、代码仓库和演示视频，便于后续继续迭代成毕业设计或创业项目。",
      resumeBullets: ["传感采集-云端平台-可视化闭环", "嵌入式、通信协议、系统联调", "可延展为毕业设计或创业项目"]
    }
  },
  {
    id: "youth-tech-challenge",
    name: "2026年度中国青年科技创新“揭榜挂帅”擂台赛",
    category: "科技创新 / 揭榜攻关",
    summary: "适合围绕真实问题做技术攻关的团队，突出命题制、揭榜制和成果导向。",
    sourceUrl: "https://it.ouc.edu.cn/2026/0527/c21608a529602/page.htm",
    featured: true,
    coverImage: {
      src: "/competition-posters/youth-tech-challenge.webp",
      alt: "2026年度中国青年科技创新“揭榜挂帅”擂台赛赛道主题图",
      sourceName: "赛道主题图",
      sourceUrl: "https://it.ouc.edu.cn/2026/0527/c21608a529602/page.htm",
      kind: "fallback"
    },
    detail: {
      intro:
        "适合已经有技术积累、实验数据或原型成果的团队。它依托“挑战杯”体系，用真实榜题牵引青年做科研攻关，2026年聚焦新一代信息技术、人工智能、新能源、新材料、高端装备、机器人、生物医药、种业科技和海洋科技等前沿领域，核心是对准问题提交可验证方案。",
      participationPath:
        "参加途径是通过“挑战杯”相关平台或学校团委/学院通知申报学生赛道，可个人或团队参赛，团队人数和指导教师按通知限制，先完成报名，再围绕榜题攻关、初审、终审擂台答辩。建议优先选择自己已有论文、专利、实验平台或导师资源支撑的榜题。",
      userValue:
        "你能收获的是高含金量的“真实命题攻关”标签：研究生申请时能证明你有问题定义、技术路线、实验验证和成果转化意识；求职时可强调与发榜企业/科研需求对接、解决实际痛点，并可能获得奖金、实习绿色通道或就业直通机会。具体加分以学校政策为准，但它很适合塑造科研型和产业型双重竞争力。对用户的直接吸引点是：榜题自带行业背书，用户不需要自己解释问题价值，评委、导师和招聘方更容易理解这段经历为什么重要。",
      resumeBullets: ["真实榜题科研攻关", "技术路线、实验验证、成果转化", "可能连接实习、就业和企业资源"]
    }
  },
  {
    id: "career-planning",
    name: "教育部第三届全国大学生职业规划大赛",
    category: "职业规划 / 成长发展",
    summary: "适合求职规划、成长路径、职业探索内容，与简历整理和经历复盘自然衔接。",
    sourceUrl: "http://www.moe.gov.cn/srcsite/A15/s7063/202510/t20251021_1417550.html",
    featured: false,
    coverImage: {
      src: "/competition-posters/career-planning.webp",
      alt: "教育部第三届全国大学生职业规划大赛赛道主题图",
      sourceName: "赛道主题图",
      sourceUrl: "http://www.moe.gov.cn/srcsite/A15/s7063/202510/t20251021_1417550.html",
      kind: "fallback"
    },
    detail: {
      intro:
        "适合所有需要梳理职业方向、求职定位和个人经历的学生，尤其适合简历还“散”、不知道怎么讲成长故事的人。第三届大赛面向学生设置成长赛道和就业赛道：成长赛道关注职业目标、持续行动和能力提升；就业赛道关注岗位认知、能力匹配和求职表达。",
      participationPath:
        "参加途径通常是通过全国大学生职业规划大赛平台报名，由学校组织校赛，再进入省赛和全国总决赛；材料包括职业目标、行动计划、支撑经历、就业能力证明、展示PPT等。准备时要把课程、竞赛、实习、项目统一到一个明确目标岗位或升学方向上。",
      userValue:
        "你能收获的是直接服务求职的成果：它帮助你把零散经历整理成清晰职业逻辑；研究生申请中可体现自我规划、学术/职业目标和综合素质；找工作时可转化为更强的自我介绍、岗位匹配话术和简历主线。它不一定以技术奖项取胜，但对提高表达、面试转化和职业定位非常有效，适合作为赛途简历工具的自然入口。对用户的直接吸引点是：参赛过程本身就会倒逼用户完成简历梳理、经历筛选和表达训练，赛后可直接转化为求职材料升级。",
      resumeBullets: ["职业目标和经历主线梳理", "自我介绍、岗位匹配、面试表达", "直接连接简历优化和求职准备"]
    }
  },
  {
    id: "low-altitude-industry",
    name: "第二届低空产业创新大赛",
    category: "低空经济 / 产业创新",
    summary: "适合低空经济、无人机、产业方案、商业场景设计方向，重视产业理解和方案表达。",
    sourceUrl: "https://www.cannews.com.cn/dikongjingji/2026/04-09/Zr5y3O6r.html",
    featured: false,
    coverImage: {
      src: "/competition-posters/low-altitude-industry.webp",
      alt: "第二届低空产业创新大赛赛道主题图",
      sourceName: "赛道主题图",
      sourceUrl: "https://www.cannews.com.cn/dikongjingji/2026/04-09/Zr5y3O6r.html",
      kind: "fallback"
    },
    detail: {
      intro:
        "适合无人机、航空、通信、导航、控制、人工智能、农业科技、城市治理和商业方案方向学生。赛事以“智驭低空，创联世界”为主题，围绕低空产业的政、端、网、云、用五大要素设置学生组“启航赛道”和专业组“领航赛道”，鼓励解决真实产业场景问题。",
      participationPath:
        "参加途径是进入大赛官网注册报名并提交项目，作品形式包括PPT、商业计划书、现场路演、赛事答辩和可选实机演示，入围后在南京等赛场展示。可选场景包括低空监视、反制、巡田监测、机载气象观测、物流配送、应急救援或城市治理。",
      userValue:
        "你能收获的是站在热门产业风口上的项目资产：研究生申请中可证明交叉学科能力、系统设计能力和产业洞察；求职时可写成“完成低空场景解决方案，负责无人机感知/通信/算法/商业落地分析”。对无人机公司、低空经济平台、智慧城市、安防和农业科技岗位有吸引力，也适合沉淀成商业计划书和路演作品。对用户的直接吸引点是：低空经济关注度高，用户可以借赛事把“无人机兴趣”升级成有政策、产业、技术和商业场景支撑的完整经历。",
      resumeBullets: ["低空经济场景方案", "无人机、通信、感知、商业落地", "适合智慧城市、安防、农业科技"]
    }
  },
  {
    id: "ican-innovation-entrepreneurship",
    name: "iCAN大学生创新创业大赛",
    category: "创新创业 / 综合实践",
    summary: "适合跨学科创新创业项目，突出团队、原型、商业验证和路演能力。",
    sourceUrl: "https://g-ican.com/home/index",
    featured: false,
    coverImage: {
      src: "/competition-posters/ican-innovation-entrepreneurship.webp",
      alt: "iCAN大学生创新创业大赛赛道主题图",
      sourceName: "赛道主题图",
      sourceUrl: "https://g-ican.com/home/index",
      kind: "fallback"
    },
    detail: {
      intro:
        "适合有原型、有创意产品或想把技术变成商业项目的跨学科团队。iCAN强调原创创新和创业实践，常见赛道包括创新、创业、挑战类项目，既适合传感器、智能硬件、AI应用、信息系统，也适合有明确用户痛点的产品服务方案。",
      participationPath:
        "参加途径是关注iCAN官网和学校通知，按所在赛区组队报名，准备项目说明书、商业计划书、演示视频、答辩PPT和原创性材料，通常经历校内、区域、全国多级选拔。备赛重点是把技术原型、用户场景、商业模式和团队分工讲成一个完整故事。",
      userValue:
        "你能收获的是一套“产品经理+技术负责人+创业者”视角的完整经历：研究生申请中，它能证明你具备独立选题、原型开发、用户验证和跨学科协作能力；求职时可写成“从0到1完成可演示产品，负责需求分析/硬件开发/算法/市场验证”。对产品、研发、交互、运营和创投相关岗位都容易转化为简历亮点。对用户的直接吸引点是：它不要求用户一开始就有成熟公司，更适合从校园原型切入，把小创意包装成可路演、可验证、可迭代的项目。",
      resumeBullets: ["从0到1产品原型", "需求分析、市场验证、路演答辩", "适合产品、研发、运营岗位"]
    }
  },
  {
    id: "ai-application-scenarios",
    name: "第四届全国人工智能应用场景创新挑战赛",
    category: "人工智能 / 应用场景",
    summary: "适合 AI 应用、行业场景、智能产品方向，强调场景化问题和应用价值。",
    sourceUrl: "https://cicas.cn/News/Detail/303",
    featured: true,
    coverImage: {
      src: "/competition-posters/ai-application-scenarios.webp",
      alt: "第四届全国人工智能应用场景创新挑战赛赛道主题图",
      sourceName: "赛道主题图",
      sourceUrl: "https://cicas.cn/News/Detail/303",
      kind: "fallback"
    },
    detail: {
      intro:
        "适合AI算法、数据、智能产品、行业解决方案和创业团队。2026第四届赛事由中国人工智能学会主办，围绕“场景驱动·数智强国”，设置开放场景和产业命题两类模式，覆盖AI+时空智能、文旅、绿色农牧、工业安全、具身智能、机器人、智能交通、智能海洋工程等专题。",
      participationPath:
        "参加途径是在CICAS官网报名，提交项目信息、核心技术、应用案例、商业计划书、路演PPT、知识产权等材料，经过网络选拔、专项晋级赛和总决赛。高校种子组适合尚未注册公司的学生团队，成员可覆盖专科、本科、硕博，并需要教师指导。",
      userValue:
        "你能收获的是“AI落地能力”证明：申请研究生时可体现算法与场景结合、工程化案例和成果转化；求职时可直指AI产品、算法工程、解决方案和行业数字化岗位。相比只做模型训练，这类竞赛更强调行业问题、数据来源、部署路径和商业价值，适合把AI项目从“Demo”升级成可讲清楚的应用案例。对用户的直接吸引点是：AI竞赛很多，但这个更强调应用场景，能帮助用户摆脱“只会调模型”的印象，展示产品化和行业理解。",
      resumeBullets: ["AI场景化解决方案", "算法、工程化、部署和商业价值", "适合AI产品、算法、解决方案岗位"]
    }
  },
  {
    id: "green-development",
    name: "第二届中国青年绿色发展创新大赛",
    category: "绿色发展 / 可持续创新",
    summary: "适合低碳、环保、绿色技术、公益创新方向，关注可持续议题和社会价值。",
    sourceUrl: "https://main.yeeol.com/cybs_home.html?id=42",
    featured: false,
    coverImage: {
      src: "/competition-posters/green-development.webp",
      alt: "第二届中国青年绿色发展创新大赛宣传图",
      sourceName: "绿色发展创新大赛活动页 banner",
      sourceUrl: "https://main.yeeol.com/images/bh_bn_01.jpg",
      kind: "notice"
    },
    detail: {
      intro:
        "适合关注双碳、环保、能源、材料、循环经济、农业协同、公益养老和可持续商业的学生团队。赛事以绿色发展创新创业项目为核心，关注能源绿色低碳转型、生物基化学品和材料绿色智造、二氧化碳综合利用、资源循环利用、多污染物协同治理等产业命题。",
      participationPath:
        "参加途径是关注中国青年创业就业基金会或大赛官方页面，按创新组、创业组、公益组、行业命题组等方向提交项目材料，团队人数和指导教师按通知执行，经过初赛、半决赛、决赛路演答辩。准备时要突出减排逻辑、社会价值、商业可行性和落地资源。",
      userValue:
        "你能收获的是“ESG+创新创业”的稀缺标签：研究生申请中可证明社会责任、公共议题研究和交叉创新能力；求职时适合投递新能源、环保咨询、ESG、公益项目、产业研究和政府/园区创新服务岗位。对非纯技术学生也友好，因为商业模式、调研、政策理解和路演表达都能形成贡献。对用户的直接吸引点是：绿色议题容易连接政策、公益和产业需求，用户可以用它补强“社会价值感”，让简历不只呈现技能，还呈现责任与判断力。",
      resumeBullets: ["双碳、环保、ESG项目", "政策理解、社会价值、商业可行性", "适合新能源、咨询、公益和产业研究"]
    }
  },
  {
    id: "xuechuangbei-business-simulation",
    name: "第十三届“学创杯”全国大学生创业综合模拟演训活动",
    category: "商业模拟 / 创业演训",
    summary: "适合经管、商科、创新创业课程团队，强调商业模拟、经营决策和复盘。",
    sourceUrl: "http://www.bster.cn/cyds/article/detail_view?id=2082",
    featured: false,
    coverImage: {
      src: "/competition-posters/xuechuangbei-business-simulation.webp",
      alt: "第十三届“学创杯”全国大学生创业综合模拟演训活动宣传图",
      sourceName: "学创杯通知配图",
      sourceUrl: "http://www.bster.cn/cyds/dam/userfiles/images/20251201-170344967.jpg",
      kind: "notice"
    },
    detail: {
      intro:
        "适合经管、商科、财会、金融、市场营销以及想系统训练商业决策的学生。它定位为国家级创业模拟演训，常见赛项包括创业综合模拟、数字营销模拟和财务决策模拟，通过软件平台模拟企业研发、生产、采购、销售、财务和营销竞争。",
      participationPath:
        "参加途径一般是学院或创新创业中心组织校赛报名，常见团队为3人，经过校内选拔后参加省赛和国赛；备赛重点不是背概念，而是理解指标、分工决策、复盘经营逻辑。建议提前固定角色，如CEO、营销、财务或运营，并形成每轮决策复盘表。",
      userValue:
        "你能收获的是一段可量化的商业实战经历：研究生申请或商科面试中可证明数据分析、经营决策和团队协作；求职时可写成“负责市场策略/财务测算/运营决策，在虚拟企业竞争中提升利润、现金流和综合评分”。对管培生、产品运营、市场、财务分析岗位很实用，也适合把结果整理成STAR经历。对用户的直接吸引点是：它门槛相对清晰，适合没有真实创业项目的商科学生先拿到一段可复盘、可量化、可面试讲述的竞赛经历。",
      resumeBullets: ["商业模拟经营和复盘", "财务测算、市场策略、运营决策", "适合管培、运营、市场、财务分析"]
    }
  },
  {
    id: "business-elite-innovation",
    name: "2026年全国高校商业精英挑战赛创新创业竞赛",
    category: "商业精英 / 创新创业",
    summary: "适合商赛、商业计划书、市场分析和路演团队，适合作为资料准备入口。",
    sourceUrl: "https://www.ccpitcsc.org/eduxq/4857",
    featured: false,
    coverImage: {
      src: "/competition-posters/business-elite-innovation.webp",
      alt: "2026年全国高校商业精英挑战赛创新创业竞赛宣传图",
      sourceName: "商业精英挑战赛通知配图",
      sourceUrl: "http://bdjdmcyc.oss-cn-beijing.aliyuncs.com/ccpitcsc/1778227376054/%E5%9B%BE%E7%89%871.png",
      kind: "notice"
    },
    detail: {
      intro:
        "适合商科、经管、国际贸易、市场营销、数据分析及跨专业创业团队。2026年竞赛设置创业计划、流通业经营模拟、营销模拟决策、创业研究专题、数据智能体应用等赛道，参赛对象覆盖中国境内高校全日制学生，专业限制较少。",
      participationPath:
        "参加途径是根据学校或赛区通知，先完成知识赛、校赛或院校报名，再组建3-5人团队，准备商业计划书、案例分析报告、研究论文、模拟经营决策或数据智能体方案，逐级晋级省赛、全国总决赛和精英赛。建议把行业数据、用户访谈和AI工具使用过程留痕。",
      userValue:
        "你能收获的是商业表达与实战分析能力：研究生申请中可作为商业研究、创新创业和数据应用成果；就业时可把经历写进咨询、市场、运营、管培、数据分析岗位简历，突出市场洞察、商业模型、团队路演和工具应用。它对非技术学生很友好，也适合用AI工具做差异化优势，形成更容易被面试官理解的商业项目。对用户的直接吸引点是：赛道覆盖商业计划、模拟经营和数据智能体，用户可以按自己的优势选择“创意型”“分析型”或“AI应用型”路线。",
      resumeBullets: ["商业计划、模拟经营、数据智能体", "市场洞察、商业模型、路演表达", "适合咨询、市场、管培、数据分析"]
    }
  },
  {
    id: "mechanical-innovation-design",
    name: "第十二届全国大学生机械创新设计大赛",
    category: "机械创新 / 设计制造",
    summary: "适合机械、自动化、产品结构、工程设计方向，突出结构、原型和制造。",
    sourceUrl: "https://umic.moocollege.com/home/newsContain/detail?newsId=102880",
    featured: true,
    coverImage: {
      src: "/competition-posters/mechanical-innovation-design.webp",
      alt: "第十二届全国大学生机械创新设计大赛赛道主题图",
      sourceName: "赛道主题图",
      sourceUrl: "https://umic.moocollege.com/home/newsContain/detail?newsId=102880",
      kind: "fallback"
    },
    detail: {
      intro:
        "适合机械、自动化、机电、材料、工业设计、智能制造等工科学生，是典型的“设计-制造-调试-展示”型竞赛。第十二届常规赛主题为“灵巧·智能，美好生活”，内容包括特定水产品初加工机械、叶菜洁净化处理包装一体化机械、高性能仿生蝴蝶等。",
      participationPath:
        "参加途径通常由学校组织推荐报名，学生小组参赛，每队人数和指导教师有限制，经过校赛、省赛或区域赛后进入全国决赛。备赛要尽早完成需求分析、机构方案、CAD建模、样机加工、运动验证和答辩材料，避免只停留在概念图阶段。",
      userValue:
        "你能收获的是硬核工程成果：研究生申请中可证明机械原理、结构设计、制造工艺、控制联调和实验验证能力；求职时可写成“完成某某机械装置从方案设计到样机调试，负责CAD建模/机构优化/加工装配”。对机械设计、设备研发、智能制造、工艺和自动化岗位含金量高，实物样机照片会显著增强简历可信度。对用户的直接吸引点是：实物样机、加工过程和调试问题都能成为面试细节，比单纯课程成绩更能说明用户真的做过工程项目。",
      resumeBullets: ["机械结构、样机制造、调试验证", "CAD建模、机构优化、加工装配", "适合机械设计、设备研发、智能制造"]
    }
  },
  {
    id: "3d-digital-innovation-design",
    name: "全国三维数字化创新设计大赛",
    category: "三维数字化 / 工业设计",
    summary: "适合 3D 建模、数字孪生、工业设计、三维可视化方向，强调模型与表达能力。",
    sourceUrl: "https://3dds.3ddl.net/index.php?ctl=Informationlist&met=newsdetails&id=714",
    featured: false,
    coverImage: {
      src: "/competition-posters/3d-digital-innovation-design.webp",
      alt: "全国三维数字化创新设计大赛宣传图",
      sourceName: "3D大赛官网通知配图",
      sourceUrl:
        "https://shop-3d.oss-cn-beijing.aliyuncs.com/upload/media/plantform/7a31f66b360f9893a4b7a38a5c73d8cb/image/20260605/178064890877072334008047026854-png-52342370-d6ef-09e7-5b04-7aae9e46ab2a.png",
      kind: "notice"
    },
    detail: {
      intro:
        "适合数字工业设计、三维建模、BIM、智能制造、数字文旅、XR、游戏动画、元宇宙空间和AI+3D方向学生。2026第19届主题强调“Ai3D数实融合 全民共创”，开放赛项常覆盖数字工业设计、数字人居设计、数字文化设计、元宇宙创建等方向。",
      participationPath:
        "参加途径是关注3D大赛官网和学校创新创业/教务通知，注册账号、组建团队、按赛项提交三维模型、作品链接、设计说明、演示视频和报名表，经过校内选拔、复赛、总决赛。备赛时要同时准备源文件、渲染图、交互演示和设计逻辑说明。",
      userValue:
        "你能收获的是可视化作品集和数字化设计能力证明：研究生申请中可展示建模、仿真、AI辅助设计和跨媒介表达；求职时适合投递工业设计、建筑BIM、数字孪生、游戏/XR、三维可视化岗位。相比普通课程作业，竞赛作品更容易形成公开链接、展板和项目复盘，是设计类与数字化岗位非常直观的证明材料。对用户的直接吸引点是：成果天然适合截图、视频和线上展示，用户能把建模能力、审美表达和数字化工具熟练度集中呈现出来。",
      resumeBullets: ["三维建模、数字孪生、XR/元宇宙", "渲染图、交互演示、设计说明", "适合BIM、工业设计、三维可视化"]
    }
  }
] satisfies Competition[];

export const competitionCategories = Array.from(new Set(competitions.map((competition) => competition.category)));

export const featuredCompetitions = competitions.filter((competition) => competition.featured);
