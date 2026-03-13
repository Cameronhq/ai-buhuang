export interface QuizOption {
  text: string
  score: number
}

export interface QuizQuestion {
  question: string
  tag: string
  options: QuizOption[]
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: '你每周花多少时间整理会议纪要和行动项？',
    tag: '会议纪要',
    options: [
      { text: '几乎不需要整理，团队有完善的协作流程', score: 0 },
      { text: '每周1-2小时，简单记录要点即可', score: 1 },
      { text: '每周3-5小时，需要详细记录并分发给相关人员', score: 2 },
      { text: '每周超过5小时，会议多且每次都需要完整的纪要', score: 3 },
    ],
  },
  {
    question: '你撰写报告和文档的方式是怎样的？',
    tag: '报告文档',
    options: [
      { text: '很少写报告，主要通过口头或即时通讯沟通', score: 0 },
      { text: '偶尔写，内容以独创分析为主，AI很难替代', score: 1 },
      { text: '每周需要写2-3份报告，有固定模板和格式要求', score: 2 },
      { text: '大量报告工作，主要是汇总数据和填充模板', score: 3 },
    ],
  },
  {
    question: '你日常做数据分析的方式是？',
    tag: '数据分析',
    options: [
      { text: '工作不太涉及数据分析', score: 0 },
      { text: '需要深度分析，自己建模和挖掘洞察', score: 1 },
      { text: '定期从系统导出数据，做趋势汇总和对比', score: 2 },
      { text: '大量重复性的数据提取、清洗和制表工作', score: 3 },
    ],
  },
  {
    question: '你通常如何收集和整理工作所需的信息？',
    tag: '信息收集',
    options: [
      { text: '主要通过人脉和线下渠道获取独家信息', score: 0 },
      { text: '综合多种来源，需要大量判断和筛选', score: 1 },
      { text: '定期从固定渠道搜集，整理成标准格式', score: 2 },
      { text: '每天花大量时间在网上搜索和复制粘贴信息', score: 3 },
    ],
  },
  {
    question: '你工作中的沟通汇报模式是怎样的？',
    tag: '沟通汇报',
    options: [
      { text: '沟通是工作核心，需要大量面对面说服和谈判', score: 0 },
      { text: '沟通较多，但更多是创意性的讨论和头脑风暴', score: 1 },
      { text: '日常需要准备汇报PPT和周报，格式相对固定', score: 2 },
      { text: '大量时间花在写周报日报、整理汇报材料上', score: 3 },
    ],
  },
  {
    question: '你每周有多少工作是明显重复性的？',
    tag: '重复性工作',
    options: [
      { text: '几乎没有，每天面临的情况都不同', score: 0 },
      { text: '约20%是重复的，但大部分需要创造性思考', score: 1 },
      { text: '约50%是重复的流程和操作', score: 2 },
      { text: '超过70%是按固定流程执行的重复工作', score: 3 },
    ],
  },
  {
    question: '你在格式化、排版和文档美化上花多少时间？',
    tag: '格式排版',
    options: [
      { text: '几乎不需要，工作产出不涉及文档排版', score: 0 },
      { text: '偶尔需要，但占比很小', score: 1 },
      { text: '每周3-5小时在调整PPT、Excel格式和排版', score: 2 },
      { text: '每周超过5小时，大量时间花在美化文档和制作模板', score: 3 },
    ],
  },
  {
    question: '你做竞品分析或行业研究的方式是？',
    tag: '竞品研究',
    options: [
      { text: '工作不涉及竞品或行业研究', score: 0 },
      { text: '深度研究为主，需要实地调研和专家访谈', score: 1 },
      { text: '定期收集公开信息，整理对比表格和分析报告', score: 2 },
      { text: '大量时间花在搜索、截图和整理竞品资料上', score: 3 },
    ],
  },
  {
    question: '你处理客户/用户反馈的方式是怎样的？',
    tag: '反馈处理',
    options: [
      { text: '不直接面对客户或用户反馈', score: 0 },
      { text: '主要处理复杂投诉，需要情商和谈判技巧', score: 1 },
      { text: '定期分类和统计反馈，生成分析报告', score: 2 },
      { text: '每天花大量时间回复相似的问题和处理常见反馈', score: 3 },
    ],
  },
  {
    question: '你目前工作中使用AI工具的情况是？',
    tag: '工具使用',
    options: [
      { text: '已经深度使用AI工具，大幅提升了效率', score: 0 },
      { text: '偶尔使用ChatGPT等工具辅助工作', score: 1 },
      { text: '听说过但还没有在工作中系统使用', score: 2 },
      { text: '完全不了解AI工具，所有工作都靠手动完成', score: 3 },
    ],
  },
]
