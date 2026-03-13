'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

const JOB_TITLES = [
  '产品经理', '数据分析师', '运营经理', '市场经理', '研发工程师',
  '财务分析师', 'HR', '设计师', '销售BD', '咨询顾问',
  '项目经理', '内容运营', '电商运营', '法务', '新媒体运营',
]

const VALUE_PROPS = [
  {
    num: '01',
    title: '诊断你真正的痛点',
    desc: '不是给你一堆通用建议，而是分析你具体的工作流程，找出最值得优化的 2-3 个环节',
  },
  {
    num: '02',
    title: '直接给你能用的工具',
    desc: '不教你写 prompt，直接生成你岗位专属的 AI 工作流，打开就能用',
  },
  {
    num: '03',
    title: '不是通用 AI，是你的专属工作台',
    desc: '记住你的输入习惯，每次只需要改不同的部分，30秒完成一次执行',
  },
]

const WORKSPACE_CARDS = [
  { color: '#E8A87C', name: '竞品分析报告', desc: '输入竞品名称，自动生成结构化分析', hours: '3.2', users: '2,847' },
  { color: '#9BB0D4', name: '周报自动生成', desc: '汇总本周工作记录，一键生成周报', hours: '1.5', users: '5,123' },
  { color: '#5A9A5E', name: '数据日报整理', desc: '连接数据源，每日自动输出关键指标', hours: '2.0', users: '1,932' },
  { color: '#C75B3A', name: '会议纪要提炼', desc: '上传录音或文字，提取行动项和决策', hours: '1.8', users: '3,461' },
  { color: '#B8B1A6', name: '客户跟进邮件', desc: '根据 CRM 记录生成个性化跟进邮件', hours: '2.5', users: '1,205' },
]

const BENEFITS = [
  '每月 2000 积分',
  'Workflow 自定义',
  '历史无限保留',
  '优先队列',
  '积分包 8 折',
]

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-bg">
      {/* ── Hero ── */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="flex flex-col md:flex-row md:items-center md:gap-16">
          <div className="flex-1 space-y-6">
            <span className="inline-block bg-brand-elevated rounded-full px-4 py-1.5 text-sm text-brand-text-secondary">
              12,847 人已找到自己的 AI 提效方案
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-black leading-tight text-brand-text">
              别学 AI 了，直接用起来
            </h1>
            <p className="text-brand-text-secondary text-lg max-w-md">
              告诉我你的工作，5分钟给你一套现成的 AI 工作流
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/diagnosis">
                <Button size="lg">开始工作流诊断 →</Button>
              </Link>
              <Link href="/quiz">
                <Button variant="secondary" size="lg">先测 AI 威胁指数</Button>
              </Link>
            </div>
          </div>

          <div className="hidden md:block flex-1 pt-8 md:pt-0">
            <div className="rotate-[1.5deg]">
              <Card className="max-w-sm ml-auto space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-brand-text-muted tracking-wider uppercase">诊断报告</span>
                  <span className="bg-brand-success-bg text-brand-success text-xs font-medium px-2.5 py-0.5 rounded-full">
                    已完成
                  </span>
                </div>

                <div className="flex gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-display font-bold text-brand-accent">72</div>
                    <div className="text-xs text-brand-text-muted mt-1">效率评分</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-display font-bold text-brand-success">5.5<span className="text-base font-normal">h</span></div>
                    <div className="text-xs text-brand-text-muted mt-1">每周可省</div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  {['竞品分析', '周报生成', '数据报告'].map((item) => (
                    <div key={item} className="flex items-center gap-3 bg-brand-elevated rounded-lg px-3 py-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
                      <span className="text-sm text-brand-text-secondary">{item}</span>
                      <span className="ml-auto text-xs text-brand-text-placeholder">可优化</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="border-y border-brand-border py-3 overflow-hidden whitespace-nowrap">
        <div className="inline-flex" style={{ animation: 'scroll 20s linear infinite' }}>
          {[...JOB_TITLES, ...JOB_TITLES].map((title, i) => (
            <span key={i} className="mx-6 text-brand-text-placeholder text-sm">
              {title}
            </span>
          ))}
        </div>
      </div>

      {/* ── Value Props ── */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-32 space-y-16">
        {VALUE_PROPS.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex items-start gap-6 md:gap-10"
          >
            <span className="text-[80px] font-display font-bold text-brand-elevated leading-none select-none hidden md:block">
              {item.num}
            </span>
            <div className="pt-2 md:pt-4 space-y-2">
              <span className="md:hidden text-sm font-mono text-brand-text-placeholder">{item.num}</span>
              <h3 className="font-display text-xl md:text-2xl font-bold text-brand-text">
                {item.title}
              </h3>
              <p className="text-brand-text-secondary leading-relaxed max-w-lg">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* ── Workspace Preview ── */}
      <section className="max-w-6xl mx-auto px-6 pb-24 md:pb-32">
        <h2 className="font-display text-2xl font-bold text-brand-text mb-6">热门工作台</h2>
        <div className="flex overflow-x-auto gap-4 snap-x snap-mandatory pb-4 -mx-6 px-6 scrollbar-hide">
          {WORKSPACE_CARDS.map((card) => (
            <Card
              key={card.name}
              hover
              className="min-w-[260px] snap-start flex flex-col gap-3 shrink-0"
            >
              <div className="flex items-center gap-2.5">
                <span className="block rounded" style={{ width: 10, height: 10, backgroundColor: card.color }} />
                <span className="font-medium text-brand-text text-sm">{card.name}</span>
              </div>
              <p className="text-brand-text-secondary text-sm leading-relaxed">{card.desc}</p>
              <div className="mt-auto flex items-center justify-between text-xs text-brand-text-muted pt-2">
                <span>每周节省 {card.hours} 小时</span>
                <span>{card.users} 人在用</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Quiz CTA ── */}
      <section className="bg-brand-inverted">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="font-display text-xl md:text-2xl font-bold text-brand-bg">
              你的工作被 AI 替代的风险有多高？
            </h2>
            <p className="text-brand-text-placeholder mt-1.5 text-sm">
              3 分钟测试，看看你的岗位 AI 威胁指数
            </p>
          </div>
          <Link href="/quiz" className="shrink-0">
            <Button variant="accent" size="lg">免费测试 →</Button>
          </Link>
        </div>
      </section>

      {/* ── Membership CTA ── */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-[480px] mx-auto text-center space-y-6">
          <div>
            <span className="inline-block bg-brand-accent text-white text-xs font-medium px-3 py-1 rounded-full mb-4">
              限时优惠
            </span>
            <div className="flex items-baseline justify-center gap-3">
              <span className="text-brand-text-muted line-through text-lg">¥199</span>
              <span className="font-display text-5xl font-black text-brand-text">¥99</span>
              <span className="text-brand-text-secondary">/月</span>
            </div>
          </div>

          <ul className="space-y-3 text-left max-w-[280px] mx-auto">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm text-brand-text-secondary">
                <span className="text-brand-success font-bold">✓</span>
                {b}
              </li>
            ))}
          </ul>

          <Link href="/pricing">
            <Button size="lg" className="w-full mt-2">查看会员方案 →</Button>
          </Link>
        </div>
      </section>

      {/* ── Social Proof Footer ── */}
      <div className="text-center pb-16 pt-4">
        <p className="font-mono text-xs text-brand-text-muted tracking-widest">
          👥 128,471 TESTED{'  '}⭐ 4.8 / 5.0
        </p>
      </div>
    </main>
  )
}
