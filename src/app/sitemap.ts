import type { MetadataRoute } from 'next'
import { getIdeas } from '@/lib/notion'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  const ideas = await getIdeas()

  // 모든 아이디어 페이지
  const ideaUrls = ideas.map((idea) => ({
    url: `${baseUrl}/ideas/${idea.slug}`,
    lastModified: new Date(idea.createdAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  // 모든 카테고리 페이지
  const categories = new Set<string>()
  ideas.forEach((idea) => {
    idea.category.forEach((cat) => categories.add(cat))
  })

  const categoryUrls = Array.from(categories).map((category) => ({
    url: `${baseUrl}/categories/${encodeURIComponent(category)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    ...ideaUrls,
    ...categoryUrls,
  ]
}
