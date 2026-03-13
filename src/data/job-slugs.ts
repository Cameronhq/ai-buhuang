export const JOB_SLUGS: Record<string, string> = {
  'product-manager': '产品经理',
  'data-analyst': '数据分析师',
  'finance-analyst': '财务分析师',
  'operations': '运营经理',
  'marketing': '市场经理',
  'engineer': '研发工程师',
  'hr': 'HR/HRBP',
  'designer': '设计师',
  'sales': '销售BD',
  'consultant': '咨询顾问',
  'project-manager': '项目经理',
  'content-ops': '内容运营',
  'ecommerce-ops': '电商运营',
  'legal': '法务',
  'researcher': '研究员',
  'procurement': '采购专员',
  'customer-service': '客服主管',
  'admin': '行政',
  'social-media': '新媒体运营',
  'strategy': '战略规划',
}

export const SLUG_TO_JOB = JOB_SLUGS
export const JOB_TO_SLUG = Object.fromEntries(
  Object.entries(JOB_SLUGS).map(([k, v]) => [v, k]),
)
