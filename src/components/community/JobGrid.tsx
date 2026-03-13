import Link from 'next/link'
import { Card } from '@/components/ui/Card'

interface JobStat {
  jobTitle: string
  slug: string
  count: number
  avgHoursSaved: number
}

interface JobGridProps {
  stats: JobStat[]
}

export function JobGrid({ stats }: JobGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <Link key={stat.slug} href={`/community/${stat.slug}`}>
          <Card hover className="text-center">
            <h3 className="text-base font-semibold text-brand-text">
              {stat.jobTitle}
            </h3>
            <p className="mt-2 text-sm text-brand-text-secondary">
              {stat.count} 个案例
            </p>
            <p className="mt-1 text-sm font-medium text-brand-accent">
              平均每周省 {stat.avgHoursSaved} 小时
            </p>
          </Card>
        </Link>
      ))}
    </div>
  )
}
