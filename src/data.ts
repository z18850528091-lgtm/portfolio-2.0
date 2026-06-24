/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Experience, BeyondItem } from './types';

export const PERSONAL_INFO = {
  name: '赵睿达',
  engName: 'Ruida Zhao',
  role: 'UI / UX Designer',
  tagline: '致力于在用户目标、商业价值与技术可行之间找到最优解。',
  engTagline: 'Striving for optimal synergy between user goals, business values, and technical feasibility.',
  bio: '具备完整商业项目 UI/UX 实战经验，深耕小程序、Web、PC 多端设计，参与腾讯体系、工具类、交易类多款线上产品落地；擅长以用户研究、业务目标为导向平衡视觉、交互与技术实现，熟练搭建组件化设计体系提效。做事严谨细致，适应互联网快速迭代节奏，沟通协作能力突出，能够独立承接从需求到上线全链路设计工作；持续探索 AI 赋能设计的工作方法，持续沉淀设计方法论，目标打造兼顾商业价值与用户口碑的优质产品体验。',
  engBio: 'Possessing comprehensive UI/UX hands-on experience in commercial projects, deep-diving into multi-platform design across Mini Programs, Web, and PC interfaces. Actively participated in the landing of multiple online products including Tencent ecosystems, utility tools, and transactional platforms. Excel at balancing visuals, interactions, and technical implementations with a user-research and business-goal oriented mindset. Skilled in building component-based design systems to boost efficiency. Highly rigorous and meticulous, swiftly adapting to the fast-paced iterative cycle of the internet. Strong communication and collaboration skills, with the ability to independently manage the full-link design workflow from requirements to final launch. Continuously exploring design methodologies empowered by AI tools, constantly refining design systems, and aiming to build premium product experiences that harmonize both commercial value and user acclaim.',
  skills: [
    { category: '视觉与全链路UI (UI/UX Lifecycle)', list: ['产品需求端到端全链路交付与体验推演', '自适应微动交互组件库定制 (Figma Tokens & Auto-layout)', '多平台设计走查落地与像素级像素复现 (100% 细节修正率)'] },
    { category: 'AI智能化赋能 (AI-Assisted Workflows)', list: ['Midjourney & WebUI (SD) 前沿视觉输出与设计提效', 'ChatGPT 基础工作流构建与创意灵感打样', '智能工作台画布等新型多模态形态研究'] },
    { category: '综合软硬技能 (Cross-Functional Capabilities)', list: ['出色的业务场景理解与设计指标分析能力', '敏锐的时效趋势洞察力与极简化秩序美学', '流畅的跨职能、研发等多方双语沟通协作'] }
  ],
  stats: [
    { value: '3+', label: '名企/大项目实战案例', engLabel: 'Top Practice Cases' },
    { value: '10+', label: '已上线与交付工具形态', engLabel: 'Shipped & Handed Applets' },
    { value: '100%', label: '设计走查高还原率', engLabel: 'Inspection Rate' },
    { value: '2026', label: '福州大学毕业(211双一流)', engLabel: 'Class of 2026 (211 Grad)' }
  ],
  contact: {
    email: '3257177036@qq.com',
    wechat: '188-5052-8091',
    location: '福建省厦门市 (Xiamen, Fujian)',
    socials: [
      { name: 'Dribbble', url: 'https://dribbble.com', icon: 'Dribbble' },
      { name: 'Behance', url: 'https://behance.net', icon: 'ExternalLink' },
      { name: 'Github', url: 'https://github.com', icon: 'Github' }
    ]
  }
};

export const PROJECTS: Project[] = [
  {
    id: 'tiejia-mobile',
    title: '铁甲二手机移动端体验优化',
    subtitle: '二手大型工程设备交易全链路体验重塑与界面设计',
    category: 'mobile',
    tags: ['产品体验优化', '用研与分析', '交易闭环', 'UI规范'],
    description: '面向二手工程设备交易平台，统筹参与移动端全链路体验优化。覆盖买车、卖车、估价、评价等关键核心链路。通过早期用研分析与中后期界面设计、统一微视觉，打通直觉操作大闭环。',
    image: '/src/assets/images/regenerated_image_1782160904646.png',
    year: '2024',
    role: '产品体验设计师',
    metrics: ['搜索过滤器找车效率显著重构', '经纪人沟通体验流畅度改善', '多指标表单上传流程精简操作项'],
    caseStudy: {
      overview: '面对二手工程设备行业多属性、强线下、高金额的特性，既有移动端应用界面常有信息层级混乱、检索条件繁杂的问题。本项目专注针对买车、卖车、估价、评价等核心功能及经纪人联络卡片进行从底至上的全端链路用户体验优化。',
      challenge: '机械设备技术细节上百条，如何在受限的手提手机屏幕上极高效率陈列其检测报告、工作时长等核心硬件依据，降解用户检索心智负荷，同时提升交易信赖度与中介撮合质量？',
      process: '前期深入开展用户场景访谈与深度主流竞品对照分析，全面梳理在浏览、议价与多表单上传时所遇的认知漏斗与卡点，细化流程模型。中后期合力参与界面交互指南、视觉规范的落地统一。围绕搜索高转化率的目标，对细节、表格多重展示形式进行阶梯状提亮排布。',
      outcome: '通过精巧的自校准筛选系统精简化重构，移动端搜索及选车转化率获得提升，经纪人与买家沟通漏斗显著收窄，表单录入项操作路径明显提速，获得了杰出而流畅的全闭环交易体验。',
      designSpecs: {
        typography: ['Inter', 'Space Grotesk'],
        colors: [
          { name: '铁甲力量黄', hex: '#F5A623' },
          { name: '机械矿深灰', hex: '#1E2022' },
          { name: '警示跃动橙', hex: '#FF5A00' }
        ],
        grid: 'Standard mobile fluid grid layout with 16px safe margins'
      }
    }
  },
  {
    id: 'light-ai-canvas',
    title: 'Light AI 画布与多端智能工具',
    subtitle: '云效看盘、智能画布与轻量组件资产重塑',
    category: 'web',
    tags: ['AI 画布', '组件库建设', '腾讯 SSV', 'Web & Mobile 协同'],
    description: '在厦门两万里实习期间，深度承担 Light AI 画布相关视觉推推演，协助搭建并积极维护前端组件库。同时承担腾讯 SSV 社会价值相关协作平台的多终端（移动端与Web服务端）高画质界面输出与落地规范。',
    image: '/src/assets/images/regenerated_image_1782161880063.png',
    year: '2025',
    role: 'UX / UI 核心设计师',
    metrics: ['设计资产跨团队复用率攀升', '单页面高还原度出图周期精减约15%', '多机型走查红线完成度突破 100%'],
    caseStudy: {
      overview: '在厦门两万里团队，围绕 Light AI 画布与腾讯 SSV 社会价值看盘，提供前沿的交互与视觉推演。主导了多端自适应布局、色彩系统以及跨团队的高复用核心组件资产库搭建。',
      challenge: 'AI 画布节点关系错综复杂、看板指标极其庞大，如何在多终端、不同尺寸下展示非线性的图节点、保障信息排布呼吸感并保证开发的高拟真度还原？',
      process: '基于 Figma Tokens 建立自适应网格骨架，梳理上百个原子和分子级组件。对画布中的节点连接关系、拖拽减震、卡片浮动包络等进行了深入的多维度动效微调。',
      outcome: '通过精巧的自校准，实现组件的高度自由搭接，对齐布局，极大减轻了与开发关于动画阻尼、高分辨率适配时的沟通对立。',
      designSpecs: {
        typography: ['Inter', 'Space Grotesk', 'Fira Code'],
        colors: [
          { name: '画布幽暗蓝', hex: '#0B0F19' },
          { name: '腾讯微蓝', hex: '#1F66FF' },
          { name: 'AI点睛紫', hex: '#8B5CF6' }
        ],
        grid: 'Flexible Column bento frame with 8px atom micro spacing'
      }
    }
  },
  {
    id: 'ludashi-suite',
    title: '鲁大师实用效率桌面与工具体验',
    subtitle: '超级回收站、桌面时钟及清理大师系统级应用交互突破',
    category: 'web',
    tags: ['超级回收站', 'PC端弹窗', '鲁大师工具', '桌面时钟'],
    description: '在鲁大师实习期间，独立负责超级回收站、精致桌面时钟、清理大师等高频千万级流量工具卡片及PC客户端全局弹窗交互、UI设计，全面统一多平台的视觉语言和流畅性。',
    image: '/src/assets/images/regenerated_image_1782162660580.png',
    year: '2025',
    role: 'UI设计师',
    metrics: ['旗下超级回收站等多模块已上线上线', 'PC端弹窗信息获取耗时显著减弱', '全平台客户端视觉大统一率极佳'],
    caseStudy: {
      overview: '在鲁大师团队，专注高质、高可用系统核心小软件 of 视觉与轻盈交互重造。基于 PRD 迅速定位，摒弃旧式拟物冗杂风格，让系统效率感知更清晰、极速。',
      challenge: '当用户遇到垃圾清理、磁盘预警时，容易有焦虑感。怎样在超常拥挤、有限的 PC 底栏弹窗内以极简图表将庞大容量完美轻巧地展示，并且绝对保障高质跟信息辨识度的极简对称？',
      process: '独辟蹊径构建扁平、抗眩调高对比度色卡。主导超级回收站悬浮微面板、桌面艺术时钟及智能垃圾扫描结果的数值圆环反馈。对 PC 桌面右下角高频通知的气泡宽度、热手边界、动画回弹和淡入时长进行像素级微秒测试。',
      outcome: '不仅视觉品质脱胎换骨，并且几款工具上线运行后获得了千万级用户高赞反馈。其完美高精走查极得开发团队认可，并在公司内推广。',
      designSpecs: {
        typography: ['JetBrains Mono', 'Segoe UI', 'System Default'],
        colors: [
          { name: '鲁大生机绿', hex: '#19D65E' },
          { name: '极致微沉金', hex: '#1C1D21' },
          { name: '闪电速蓝', hex: '#2AA5FF' }
        ],
        grid: 'Pixel-perfect Modular Panel Constraint Layout'
      }
    }
  },
  {
    id: 'tencent-tanyuan',
    title: '其他项目',
    subtitle: '文化数字看盘详情页与高频弹窗微交互体验设计',
    category: 'mobile',
    tags: ['探元小程序', '弹窗动效', '详情页架构', '爱奇艺换肤'],
    description: '负责腾讯探元博物馆小程序极优详情页面的设计升级，优化移动长轴页面阅读排班秩序；独立主导野朋友小程序弹窗、多个二级页面及爱奇艺换肤界面的设计走查与高百分百反馈修正。',
    image: '/src/assets/images/regenerated_image_1782234432789.png',
    year: '2025',
    role: 'UX/UI设计师',
    metrics: ['优化页面详情层级认知流速', '野朋友二级页走查细节问题100%完成率', '爱奇艺多设备皮肤换装顺利兼容'],
    caseStudy: {
      overview: '参与包含探元（博物馆文化数字化探索）、野朋友（社交互助多层弹出）及爱奇艺特定换肤等多重知名 IP 的多款移动轻型高频轻形态体验。重点针对碎片化信息排版与触手微交互反馈执行设计精细打磨。',
      challenge: '文博卡片长详情字数极密、视觉高压，如何让零散的历史文献与高清图片呼吸律动？高频弹窗在不同高像素屏下如何缩减打扰度？',
      process: '对探元小程序的详情视觉进行大换血，构建自适应视网膜比例 of 图文双拼骨架。在野朋友项目中，统一整理 20+ 个边缘、居中高阻尼弹出动效样式，紧扣交付还原，让开发在数行 CSS 代码内达成极限完美的无顿挫动画。',
      outcome: '用户浏览详情停留深度及效率取得明显回暖，获得了卓越的细节走查满分修复成就官子，得到了业务单元的高度赞誉。',
      designSpecs: {
        typography: ['Inter UI', 'System Default'],
        colors: [
          { name: '博物馆暖玉色', hex: '#F5F5ED' },
          { name: '科技重墨', hex: '#0052D9' },
          { name: '活力潮粉', hex: '#FF5E97' }
        ],
        grid: 'Flexible Multi-screen Responsive Grid Constraint'
      }
    }
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'two-myriads',
    role: 'UX / UI 设计师 (UX / UI Designer Intern)',
    company: '厦门两万里 - 体验设计部',
    location: '厦门 / 实习经历',
    period: '2025.11 - 至今',
    description: '参与腾讯 SSV 公益、探元小程序、LightAI 画布、野朋友、爱奇艺换肤等多平台项目，负责多端 UI 视觉、组件库搭建、设计落地全流程工作',
    bullets: [
      '1. 承接腾讯 SSV 系列项目，独立完成移动端、Web 端全套界面视觉设计，输出标准化设计稿，完整参与需求评审、设计交付、研发走查全流程，保障页面视觉还原度。',
      '2. 负责 LightAI 画布视觉体系搭建，协同团队梳理通用控件、页面模板，迭代维护项目组件库，提升团队设计复用率，减少重复制图工作量。',
      '3. 主导腾讯探元博物馆小程序详情页改版，重构信息层级与视觉动线，优化内容展示逻辑，将单页面设计交付周期缩短 15%。',
      '4. 独立完成野朋友小程序弹窗、二级列表、个人中心等多页面设计，跟进研发全周期反馈修正，页面细节问题整改完成率 100%，零线上视觉 bug。',
      '5. 支撑爱奇艺皮肤换肤专项需求，输出多套皮肤界面视觉方案，适配不同主题色系统，保障产品视觉统一性与切换流畅度。'
    ],
    tags: ['腾讯 SSV', 'Light AI画布', '腾讯探元', '野朋友小程序', '爱奇艺换肤']
  },
  {
    id: 'ludashi',
    role: 'UI 设计师 (UI Designer Intern)',
    company: '鲁大师科技股份有限公司',
    location: '实习经历',
    period: '2025.06 - 2025.09',
    description: '负责 PC 端 & 移动端工具类产品 UI 迭代，独立完成功能模块视觉设计，跟进产品版本上线与持续体验优化',
    bullets: [
      '1. 根据产品 PRD 输出完整 PC 客户端、移动端界面设计方案，常态化参与设计走查，对齐前端还原标准，推动设计方案落地上线。',
      '2. 跟进产品月度版本迭代，持续优化界面信息层级、操作交互与视觉质感，降低用户操作认知成本。',
      '3. 独立负责超级回收站、桌面时钟、清理大师三大核心工具模块整套界面设计，全部随版本正式上线，服务海量工具用户。',
      '4. 统筹 PC 端弹窗标准化设计，统一弹窗尺寸、信息排版、按钮规范，兼顾信息传递效率与全产品视觉一致性。'
    ],
    tags: ['实用效率工具链', '超级回收站', '桌面艺术时钟', 'PC气泡弹窗', '多维走查落地']
  },
  {
    id: 'tiejia',
    role: '产品体验优化设计师 (Product UX Optimizer - Intern)',
    company: '铁甲二手机项目组',
    location: '项目合作',
    period: '2024.10 - 2024.12',
    bullets: [
      '面向二手工程大型机械设备买卖重型垂直交易，参与移动端全闭环链路体验升级，覆盖买车、卖车、机械估价与履约评价等。',
      '主持大样本用户场景走访、需求画像分析，梳理提炼多层次体验障碍，绘制全套高质原型并驱动小组交互评审大方向。',
      '深化多端设计指南及颜色系统的优化配置，根据开发落地标准独立交付搜索器、详细装备页、中介联络块、文件信息上传等重点微界面，紧紧围绕提升找车效率、理顺信息认知、剪除发布冗余步骤完成多项优化。'
    ],
    tags: ['机械交易全链路', '用研画像分析', '搜索与筛项精简化', '经纪人微卡片']
  }
];

export const BEYOND_ITEMS: BeyondItem[] = [
  {
    id: 'art-and-ai',
    title: '智能进化：前沿 Midjourney、WebUI 与创意提示工程深度流转',
    category: 'AI-POWERED INSPIRED CREATIVE',
    description: '通过搭建 Stable Diffusion 与 中英文专属微调大模型，将 Midjourney 的高精度材质质感与 UI 视觉微动效结合，极速完成复杂的多机型应用与创意界面微磨砂玻璃质感设计打样。',
    image: '/src/assets/images/beyond_design_photo_1781855394408.jpg',
    year: '2024 - 2026',
    story: '对我个人而言，AI 设计绝对不仅是一个画图的工具，而是作为整个 UI 创意脑暴的效率中控台。通过深度部署 WebUI 与建立工作流，我能够在几分钟内就得到极具磨砂流体视差感的 UI 面板雏形。然后在 Figma 中对其进行手工细节提炼，建立完整的 Auto-layout 组件。这极大扩宽了我在“高阶概念界面设计”上的创意上限，让我能把绝大部分精力集中在打磨逻辑底模、规范大一统和无极走查等核心高门槛体验上。'
  },
  {
    id: 'college-products',
    title: '创意人机交互：高校产品设计人机工程学探讨与版式探索',
    category: 'PRODUCT DESIGNERS CONCEPTS',
    description: '在福州大学期间，深度研修创意表达、人机工程学与版式设计等。这让我对物质世界中的尺寸、握持摩擦阻尼、视觉第一注意层级和结构美学有了天然的直觉沉淀。',
    image: 'https://picsum.photos/seed/generative/800/600',
    year: '2022 - 2026',
    story: '产品设计背景使我具备了一种独特的工程物理视角：像素不仅是屏幕上的彩色斑点，更是能引起身体机械回应的按压和手部拉伸体验。将大学研修的人机工效学控制热区，与移动端找车、或者是桌面的清理工具按钮进行深度绑定，使得设计更具人性。结合版式设计上的多维留白和骨架比例图推延，使得每一个字、每一条分割线都可以自然呼吸，不造作、不累赘。'
  },
  {
    id: 'analog-haptic',
    title: '微秒级滑动阻尼：移动端微交互音效声震联合探讨',
    category: 'MICRO-INTERACTIONS HAPTOLOGY',
    description: '通过对多款移动端小程序上的点击、按压及滑块进行精细的毫秒级调试，搭建模拟真实回弹、加速与物理减振阻尼的状态机。打造无言而喻、极具诗意的高级心理舒适心流。',
    image: 'https://picsum.photos/seed/synth/800/600',
    year: '2024 - 2025',
    story: '界面不仅仅是拿来看的，它需要被感受。研究如何将系统触觉反馈（Haptic Sync）与画面的展开、弹窗的弹出幅度对齐。通过模拟物理世界中类似高级镜头旋转时的段落感，将这种包络线代入弹窗、滑动抽屉里，使得每一次交互都能给予指尖极爽而清晰的肯定答复。'
  }
];
