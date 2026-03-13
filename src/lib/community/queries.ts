import type { CaseCard } from '@/types'
import { JOB_SLUGS, JOB_TO_SLUG } from '@/data/job-slugs'

interface CaseWithSteps extends CaseCard {
  steps?: string[]
}

const MOCK_CASES: CaseWithSteps[] = [
  // 产品经理
  {
    id: 'pm-001',
    industry: '互联网',
    jobTitle: '产品经理',
    workflowName: '竞品分析报告',
    timeBefore: '8小时/周',
    timeAfter: '1.5小时/周',
    hoursSavedPerWeek: 6.5,
    beforeDesc: '手动搜索竞品动态，整理截图，逐条对比功能差异，撰写PPT报告给团队',
    afterDesc: 'AI 自动抓取竞品更新，生成结构化对比表格和趋势分析，一键导出报告',
    isSeedContent: true,
    steps: [
      '输入竞品名称列表和关注维度',
      'AI 自动检索各竞品近期更新、评价和市场动态',
      '生成功能对比矩阵和差异化分析',
      '自动撰写竞品分析报告（含图表）',
      '导出为PPT/Markdown格式',
    ],
  },
  {
    id: 'pm-002',
    industry: 'SaaS',
    jobTitle: '产品经理',
    workflowName: 'PRD文档撰写',
    timeBefore: '6小时/周',
    timeAfter: '1小时/周',
    hoursSavedPerWeek: 5,
    beforeDesc: '从零开始撰写PRD，反复修改格式，手动补充用户故事和验收标准',
    afterDesc: 'AI 根据简要需求描述，自动生成完整PRD，包含用户故事、流程图描述和验收标准',
    isSeedContent: true,
    steps: [
      '输入需求背景和核心功能点',
      'AI 生成需求概述、用户故事和功能拆解',
      '自动补充异常流程和边界条件',
      '生成验收标准和优先级建议',
      '输出标准化PRD文档',
    ],
  },
  {
    id: 'pm-003',
    industry: '金融科技',
    jobTitle: '产品经理',
    workflowName: '用户反馈归类',
    timeBefore: '4小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 3.5,
    beforeDesc: '人工阅读上百条用户反馈，手动分类标签，汇总高频问题',
    afterDesc: 'AI 自动分析反馈情感倾向，按功能模块分类，输出优先级排序的问题清单',
    isSeedContent: true,
    steps: [
      '导入用户反馈数据（评论/工单/问卷）',
      'AI 进行情感分析和主题聚类',
      '按功能模块自动归类',
      '输出高频问题排行和改进建议',
    ],
  },
  // 数据分析师
  {
    id: 'da-001',
    industry: '电商',
    jobTitle: '数据分析师',
    workflowName: '周报数据整理',
    timeBefore: '5小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 4.5,
    beforeDesc: '从多个数据源手动导出数据，拼接Excel表格，制作图表，撰写数据周报',
    afterDesc: 'AI 自动拉取数据，生成可视化图表和洞察摘要，一键输出周报',
    isSeedContent: true,
    steps: [
      '配置数据源和指标口径',
      'AI 自动提取并清洗多源数据',
      '生成关键指标趋势图和同比环比分析',
      '自动撰写数据洞察和异常归因',
      '输出周报文档',
    ],
  },
  {
    id: 'da-002',
    industry: '游戏',
    jobTitle: '数据分析师',
    workflowName: 'SQL查询编写',
    timeBefore: '6小时/周',
    timeAfter: '1小时/周',
    hoursSavedPerWeek: 5,
    beforeDesc: '根据业务方口头需求，手动编写复杂SQL，反复调试和优化查询性能',
    afterDesc: '用自然语言描述查询需求，AI 生成优化的SQL语句并解释逻辑',
    isSeedContent: true,
    steps: [
      '输入表结构和自然语言查询需求',
      'AI 生成SQL查询语句',
      '自动优化查询性能（索引建议等）',
      '生成查询逻辑说明文档',
    ],
  },
  {
    id: 'da-003',
    industry: '零售',
    jobTitle: '数据分析师',
    workflowName: '异常数据检测',
    timeBefore: '3小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 2.5,
    beforeDesc: '肉眼检查报表数据，手动设置预警规则，发现问题后逐一排查原因',
    afterDesc: 'AI 自动监测数据异常波动，定位可能原因，推送预警报告',
    isSeedContent: true,
    steps: [
      '配置监控指标和正常波动范围',
      'AI 持续扫描数据变化',
      '检测到异常时自动归因分析',
      '推送预警报告及处理建议',
    ],
  },
  // 财务分析师
  {
    id: 'fa-001',
    industry: '制造业',
    jobTitle: '财务分析师',
    workflowName: '财务报表编制',
    timeBefore: '10小时/周',
    timeAfter: '2小时/周',
    hoursSavedPerWeek: 8,
    beforeDesc: '手动汇总各部门财务数据，核对科目余额，编制三大报表，反复检查勾稽关系',
    afterDesc: 'AI 自动汇总核对数据，生成标准化报表，自动校验勾稽关系',
    isSeedContent: true,
    steps: [
      '导入各部门原始财务数据',
      'AI 自动核对科目余额和辅助账',
      '生成资产负债表、利润表、现金流量表',
      '自动校验表间勾稽关系并标记差异',
      '输出报表及审计底稿',
    ],
  },
  {
    id: 'fa-002',
    industry: '投资',
    jobTitle: '财务分析师',
    workflowName: '尽职调查报告',
    timeBefore: '12小时/周',
    timeAfter: '3小时/周',
    hoursSavedPerWeek: 9,
    beforeDesc: '手动收集目标公司公开信息，阅读年报/招股书，逐项核查财务数据',
    afterDesc: 'AI 自动提取关键财务指标，生成风险评估和行业对标分析',
    isSeedContent: true,
    steps: [
      '输入目标公司名称和调查范围',
      'AI 提取公开财报和行业数据',
      '自动计算关键财务比率和趋势',
      '生成风险评估矩阵',
      '输出尽调报告初稿',
    ],
  },
  // 运营经理
  {
    id: 'ops-001',
    industry: '互联网',
    jobTitle: '运营经理',
    workflowName: '活动策划方案',
    timeBefore: '6小时/周',
    timeAfter: '1.5小时/周',
    hoursSavedPerWeek: 4.5,
    beforeDesc: '搜索行业案例获取灵感，从头撰写活动方案，设计用户路径和奖励机制',
    afterDesc: 'AI 根据活动目标和预算，生成完整策划方案含时间线、预算分配和预期ROI',
    isSeedContent: true,
    steps: [
      '输入活动目标、预算和目标用户画像',
      'AI 分析历史活动数据和行业案例',
      '生成活动策划方案（主题/形式/奖励）',
      '输出时间线和分工表',
      '预估活动ROI和关键指标',
    ],
  },
  {
    id: 'ops-002',
    industry: 'SaaS',
    jobTitle: '运营经理',
    workflowName: '用户分层运营',
    timeBefore: '5小时/周',
    timeAfter: '1小时/周',
    hoursSavedPerWeek: 4,
    beforeDesc: '手动分析用户行为数据，建立分层模型，为每层用户制定运营策略',
    afterDesc: 'AI 自动聚类用户行为，生成分层画像和对应的触达策略',
    isSeedContent: true,
    steps: [
      '导入用户行为数据',
      'AI 进行用户聚类分析',
      '生成用户分层画像',
      '为每层生成运营策略和触达文案',
    ],
  },
  // 市场经理
  {
    id: 'mkt-001',
    industry: '消费品',
    jobTitle: '市场经理',
    workflowName: '营销文案撰写',
    timeBefore: '8小时/周',
    timeAfter: '1.5小时/周',
    hoursSavedPerWeek: 6.5,
    beforeDesc: '构思创意角度，反复修改文案风格，为不同渠道调整版本，等待审批反馈',
    afterDesc: 'AI 根据品牌调性和渠道特点，批量生成多版本文案并优化SEO关键词',
    isSeedContent: true,
    steps: [
      '输入产品卖点和目标受众',
      '选择投放渠道（微信/抖音/小红书等）',
      'AI 生成多版本文案（含标题和正文）',
      '自动适配各渠道格式和字数限制',
      '输出A/B测试建议',
    ],
  },
  {
    id: 'mkt-002',
    industry: '教育',
    jobTitle: '市场经理',
    workflowName: '市场调研分析',
    timeBefore: '10小时/周',
    timeAfter: '2小时/周',
    hoursSavedPerWeek: 8,
    beforeDesc: '搜索行业报告，阅读大量资料，手动整理数据和观点，撰写调研报告',
    afterDesc: 'AI 自动聚合行业数据，提取关键趋势和竞争格局，生成调研报告',
    isSeedContent: true,
    steps: [
      '输入调研主题和关注维度',
      'AI 检索并分析行业报告和公开数据',
      '提取关键趋势和市场规模数据',
      '生成竞争格局分析',
      '输出完整调研报告',
    ],
  },
  // 研发工程师
  {
    id: 'eng-001',
    industry: '互联网',
    jobTitle: '研发工程师',
    workflowName: 'Code Review',
    timeBefore: '5小时/周',
    timeAfter: '1小时/周',
    hoursSavedPerWeek: 4,
    beforeDesc: '逐行阅读PR代码，检查风格一致性、潜在bug和性能问题，撰写Review意见',
    afterDesc: 'AI 自动扫描代码变更，识别潜在问题并生成详细Review意见',
    isSeedContent: true,
    steps: [
      '提交PR触发自动扫描',
      'AI 分析代码变更和上下文',
      '检测潜在bug、安全漏洞和性能问题',
      '生成Review意见和修改建议',
    ],
  },
  {
    id: 'eng-002',
    industry: 'SaaS',
    jobTitle: '研发工程师',
    workflowName: '技术文档撰写',
    timeBefore: '4小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 3.5,
    beforeDesc: '阅读代码理解逻辑，手动撰写API文档和架构说明，维护文档与代码同步',
    afterDesc: 'AI 自动解析代码库，生成API文档和架构图描述，检测文档过期部分',
    isSeedContent: true,
    steps: [
      '指定代码目录或模块',
      'AI 解析代码结构和注释',
      '生成API文档（参数/返回值/示例）',
      '生成架构说明和流程描述',
    ],
  },
  // HR/HRBP
  {
    id: 'hr-001',
    industry: '互联网',
    jobTitle: 'HR/HRBP',
    workflowName: '简历筛选',
    timeBefore: '8小时/周',
    timeAfter: '1小时/周',
    hoursSavedPerWeek: 7,
    beforeDesc: '逐份阅读简历，对照JD手动筛选，记录筛选理由，整理候选人清单',
    afterDesc: 'AI 自动匹配简历与JD，评分排序候选人，生成筛选报告和面试问题建议',
    isSeedContent: true,
    steps: [
      '上传JD和简历批量文件',
      'AI 解析简历关键信息',
      '自动匹配JD要求并评分',
      '生成候选人排序清单',
      '为Top候选人生成面试问题建议',
    ],
  },
  {
    id: 'hr-002',
    industry: '制造业',
    jobTitle: 'HR/HRBP',
    workflowName: '员工满意度分析',
    timeBefore: '6小时/周',
    timeAfter: '1小时/周',
    hoursSavedPerWeek: 5,
    beforeDesc: '设计问卷、收集回复、手动统计分析结果、制作分析报告',
    afterDesc: 'AI 自动分析问卷数据，识别关键问题维度，生成改进建议报告',
    isSeedContent: true,
    steps: [
      '导入员工满意度问卷数据',
      'AI 进行多维度统计分析',
      '识别满意度低分维度和关联因素',
      '生成改进建议和行动计划',
    ],
  },
  // 设计师
  {
    id: 'dsg-001',
    industry: '互联网',
    jobTitle: '设计师',
    workflowName: '设计需求拆解',
    timeBefore: '3小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 2.5,
    beforeDesc: '与产品反复沟通需求细节，手动整理设计任务清单和排期',
    afterDesc: 'AI 根据PRD自动拆解设计任务，估算工时，生成设计排期表',
    isSeedContent: true,
    steps: [
      '输入PRD文档或需求描述',
      'AI 识别所有需设计的页面和组件',
      '自动拆解设计任务并估算工时',
      '生成设计排期和优先级建议',
    ],
  },
  // 销售BD
  {
    id: 'sales-001',
    industry: 'SaaS',
    jobTitle: '销售BD',
    workflowName: '客户背景调研',
    timeBefore: '4小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 3.5,
    beforeDesc: '手动搜索客户公司信息，查看新闻、融资、业务动态，整理客户画像',
    afterDesc: 'AI 自动聚合客户公司信息，生成客户画像和切入点建议',
    isSeedContent: true,
    steps: [
      '输入客户公司名称',
      'AI 检索公司基本信息和近期动态',
      '分析业务痛点和潜在需求',
      '生成客户画像和销售切入点建议',
    ],
  },
  {
    id: 'sales-002',
    industry: '企业服务',
    jobTitle: '销售BD',
    workflowName: '销售邮件撰写',
    timeBefore: '3小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 2.5,
    beforeDesc: '针对不同客户手动撰写个性化邮件，调整话术和卖点',
    afterDesc: 'AI 根据客户画像自动生成个性化跟进邮件，适配不同销售阶段',
    isSeedContent: true,
    steps: [
      '选择客户和当前销售阶段',
      'AI 分析客户历史沟通记录',
      '生成个性化邮件内容',
      '提供多版本话术选择',
    ],
  },
  // 咨询顾问
  {
    id: 'con-001',
    industry: '管理咨询',
    jobTitle: '咨询顾问',
    workflowName: '行业研究报告',
    timeBefore: '12小时/周',
    timeAfter: '3小时/周',
    hoursSavedPerWeek: 9,
    beforeDesc: '大量搜索行业资料，阅读研报和新闻，手动整理数据，撰写深度分析报告',
    afterDesc: 'AI 自动聚合行业数据和研究成果，生成结构化行业分析报告',
    isSeedContent: true,
    steps: [
      '输入行业领域和研究问题',
      'AI 检索行业报告、政策文件和市场数据',
      '生成行业概览和市场规模分析',
      '分析竞争格局和趋势预判',
      '输出完整行业研究报告',
    ],
  },
  // 项目经理
  {
    id: 'pjm-001',
    industry: '互联网',
    jobTitle: '项目经理',
    workflowName: '项目周报汇总',
    timeBefore: '4小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 3.5,
    beforeDesc: '收集各组进度更新，手动整合成周报，标注风险和依赖关系',
    afterDesc: 'AI 自动汇总各组更新，识别风险和阻塞项，生成项目周报',
    isSeedContent: true,
    steps: [
      '各组提交进度更新（文字/表格）',
      'AI 自动汇总并结构化信息',
      '识别延期风险和依赖阻塞',
      '生成项目周报和下周计划',
    ],
  },
  // 内容运营
  {
    id: 'co-001',
    industry: '媒体',
    jobTitle: '内容运营',
    workflowName: '内容选题策划',
    timeBefore: '5小时/周',
    timeAfter: '1小时/周',
    hoursSavedPerWeek: 4,
    beforeDesc: '浏览热点话题，分析竞品内容，手动策划选题并撰写内容大纲',
    afterDesc: 'AI 自动追踪热点和行业趋势，生成选题建议和内容大纲',
    isSeedContent: true,
    steps: [
      '输入内容领域和目标受众',
      'AI 分析近期热点和行业趋势',
      '生成选题建议列表（含流量预估）',
      '为每个选题生成内容大纲',
    ],
  },
  // 电商运营
  {
    id: 'eco-001',
    industry: '电商',
    jobTitle: '电商运营',
    workflowName: '商品标题优化',
    timeBefore: '4小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 3.5,
    beforeDesc: '研究搜索关键词，参考爆款标题，手动优化每个商品的标题和描述',
    afterDesc: 'AI 分析搜索趋势和竞品标题，批量生成优化后的商品标题',
    isSeedContent: true,
    steps: [
      '导入商品列表和当前标题',
      'AI 分析搜索关键词趋势',
      '参考同品类爆款标题模式',
      '批量生成优化标题和五点描述',
    ],
  },
  // 法务
  {
    id: 'legal-001',
    industry: '互联网',
    jobTitle: '法务',
    workflowName: '合同审核',
    timeBefore: '6小时/周',
    timeAfter: '1小时/周',
    hoursSavedPerWeek: 5,
    beforeDesc: '逐条阅读合同条款，对照公司模板标记差异，撰写审核意见',
    afterDesc: 'AI 自动对比合同与标准模板，标记风险条款，生成审核意见书',
    isSeedContent: true,
    steps: [
      '上传待审合同和公司标准模板',
      'AI 逐条对比条款差异',
      '识别风险条款和缺失条款',
      '生成审核意见和修改建议',
    ],
  },
  // 研究员
  {
    id: 'res-001',
    industry: '券商',
    jobTitle: '研究员',
    workflowName: '研报撰写',
    timeBefore: '15小时/周',
    timeAfter: '4小时/周',
    hoursSavedPerWeek: 11,
    beforeDesc: '阅读大量公告和财报，手动整理数据建模，撰写深度研究报告',
    afterDesc: 'AI 自动提取关键数据，辅助建模分析，生成研报初稿',
    isSeedContent: true,
    steps: [
      '输入研究标的和分析框架',
      'AI 提取公告、财报关键数据',
      '辅助构建估值模型',
      '生成研报初稿（含图表）',
      '标注需要人工验证的关键假设',
    ],
  },
  // 采购专员
  {
    id: 'proc-001',
    industry: '制造业',
    jobTitle: '采购专员',
    workflowName: '供应商比价分析',
    timeBefore: '5小时/周',
    timeAfter: '1小时/周',
    hoursSavedPerWeek: 4,
    beforeDesc: '收集多家供应商报价，手动制作比价表，分析性价比和交期',
    afterDesc: 'AI 自动整理报价数据，生成多维度比价分析和推荐方案',
    isSeedContent: true,
    steps: [
      '导入各供应商报价单',
      'AI 提取并标准化报价数据',
      '多维度对比（价格/质量/交期/服务）',
      '生成比价分析报告和推荐排序',
    ],
  },
  // 客服主管
  {
    id: 'cs-001',
    industry: '电商',
    jobTitle: '客服主管',
    workflowName: '工单分析报告',
    timeBefore: '4小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 3.5,
    beforeDesc: '手动统计工单类型分布，分析客诉原因，撰写周报和改进方案',
    afterDesc: 'AI 自动分类工单，识别高频问题根因，生成分析报告和改进建议',
    isSeedContent: true,
    steps: [
      '导入近期工单数据',
      'AI 自动分类和标签工单',
      '识别高频问题和根因',
      '生成客服质量报告和改进建议',
    ],
  },
  // 行政
  {
    id: 'adm-001',
    industry: '互联网',
    jobTitle: '行政',
    workflowName: '会议纪要整理',
    timeBefore: '3小时/周',
    timeAfter: '0.5小时/周',
    hoursSavedPerWeek: 2.5,
    beforeDesc: '听录音逐字记录，整理发言要点，标注待办事项并分发',
    afterDesc: 'AI 自动转录会议录音，提取关键决议和待办事项，生成结构化纪要',
    isSeedContent: true,
    steps: [
      '上传会议录音或导入实时转录',
      'AI 自动识别发言人和内容',
      '提取关键讨论点和决议',
      '生成待办事项清单（含负责人）',
      '输出标准化会议纪要',
    ],
  },
  // 新媒体运营
  {
    id: 'sm-001',
    industry: '消费品',
    jobTitle: '新媒体运营',
    workflowName: '社媒内容创作',
    timeBefore: '8小时/周',
    timeAfter: '2小时/周',
    hoursSavedPerWeek: 6,
    beforeDesc: '构思创意，撰写不同平台的内容，设计配图文案，排期发布',
    afterDesc: 'AI 根据品牌调性批量生成多平台内容，自动适配各平台格式',
    isSeedContent: true,
    steps: [
      '输入本周产品/活动主题',
      'AI 生成多平台内容（小红书/抖音/微信等）',
      '自动适配各平台格式和风格',
      '生成配图提示词和发布排期',
    ],
  },
  // 战略规划
  {
    id: 'str-001',
    industry: '集团',
    jobTitle: '战略规划',
    workflowName: '战略分析框架',
    timeBefore: '10小时/周',
    timeAfter: '3小时/周',
    hoursSavedPerWeek: 7,
    beforeDesc: '收集行业数据，进行PEST/SWOT分析，手动制作战略分析PPT',
    afterDesc: 'AI 自动整合行业数据，生成多维度战略分析框架和建议',
    isSeedContent: true,
    steps: [
      '输入业务领域和战略问题',
      'AI 收集宏观经济和行业数据',
      '自动进行PEST/SWOT/五力分析',
      '生成战略选项和评估矩阵',
      '输出战略分析报告',
    ],
  },
]

export async function getCasesByJob(
  jobSlug: string,
  filter?: string,
): Promise<CaseCard[]> {
  const jobTitle = JOB_SLUGS[jobSlug]
  if (!jobTitle) return []

  let cases = MOCK_CASES.filter((c) => c.jobTitle === jobTitle)
  if (filter && filter !== '全部') {
    cases = cases.filter((c) => c.workflowName.includes(filter))
  }
  return cases
}

export async function getJobStats(): Promise<
  { jobTitle: string; slug: string; count: number; avgHoursSaved: number }[]
> {
  const statsMap = new Map<
    string,
    { total: number; count: number; slug: string }
  >()

  for (const c of MOCK_CASES) {
    const slug = JOB_TO_SLUG[c.jobTitle] ?? ''
    const existing = statsMap.get(c.jobTitle)
    if (existing) {
      existing.total += c.hoursSavedPerWeek
      existing.count += 1
    } else {
      statsMap.set(c.jobTitle, {
        total: c.hoursSavedPerWeek,
        count: 1,
        slug,
      })
    }
  }

  return Array.from(statsMap.entries()).map(
    ([jobTitle, { total, count, slug }]) => ({
      jobTitle,
      slug,
      count,
      avgHoursSaved: Math.round((total / count) * 10) / 10,
    }),
  )
}

export async function getCaseById(
  caseId: string,
): Promise<CaseWithSteps | null> {
  return MOCK_CASES.find((c) => c.id === caseId) ?? null
}

export async function getAllCases(): Promise<CaseCard[]> {
  return MOCK_CASES
}

export function getWorkflowFilters(cases: CaseCard[]): string[] {
  const set = new Set(cases.map((c) => c.workflowName))
  return Array.from(set)
}
