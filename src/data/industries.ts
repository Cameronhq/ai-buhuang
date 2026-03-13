export interface Industry {
  id: string
  name: string
  icon: string
}

export const INDUSTRIES: Industry[] = [
  { id: 'internet', name: '互联网/科技', icon: '💻' },
  { id: 'finance', name: '金融', icon: '🏦' },
  { id: 'ecommerce', name: '电商/零售', icon: '🛒' },
  { id: 'education', name: '教育', icon: '📚' },
  { id: 'healthcare', name: '医疗健康', icon: '🏥' },
  { id: 'manufacturing', name: '制造业', icon: '🏭' },
  { id: 'media', name: '传媒/广告', icon: '📺' },
  { id: 'realestate', name: '房地产', icon: '🏢' },
  { id: 'consulting', name: '咨询', icon: '💼' },
  { id: 'legal', name: '法律', icon: '⚖️' },
  { id: 'government', name: '政府/事业单位', icon: '🏛️' },
  { id: 'energy', name: '能源/环保', icon: '⚡' },
  { id: 'other', name: '其他', icon: '🔧' },
]
