import type { MetadataRoute } from 'next'
import { JOB_SLUGS } from '@/data/job-slugs'
import { getCasesByJob } from '@/lib/community/queries'

const BASE_URL = 'https://aibuhuang.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/quiz`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/diagnosis`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/pricing`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/community`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
  ]

  const jobSlugs = Object.keys(JOB_SLUGS)

  const communityJobPages: MetadataRoute.Sitemap = jobSlugs.map((slug) => ({
    url: `${BASE_URL}/community/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const jobLandingPages: MetadataRoute.Sitemap = jobSlugs.map((slug) => ({
    url: `${BASE_URL}/jobs/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const casePages: MetadataRoute.Sitemap = []
  for (const slug of jobSlugs) {
    const cases = await getCasesByJob(slug)
    for (const c of cases) {
      casePages.push({
        url: `${BASE_URL}/community/${slug}/${c.id}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })
    }
  }

  return [
    ...staticPages,
    ...communityJobPages,
    ...jobLandingPages,
    ...casePages,
  ]
}
