import { MetadataRoute } from 'next'
import fs from 'node:fs'
import path from 'node:path'
import { getAllPosts } from '@/lib/blog'
import { SITE_URL, SERVICE_AREA_CITIES, citySlug } from '@/lib/site'

function fileMtime(relPath: string): Date {
  try {
    return fs.statSync(path.join(process.cwd(), relPath)).mtime
  } catch {
    return new Date('2026-01-01')
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const homeMtime = fileMtime('app/page.tsx')
  const serwisMtime = fileMtime('app/serwis/page.tsx')
  const blogMtime = fileMtime('app/blog/page.tsx')
  const cityMtime = fileMtime('app/serwis-drukarek/[miasto]/page.tsx')

  return [
    {
      url: SITE_URL,
      lastModified: homeMtime,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/serwis`,
      lastModified: serwisMtime,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: blogMtime,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...SERVICE_AREA_CITIES.map((city) => ({
      url: `${SITE_URL}/serwis-drukarek/${citySlug(city)}`,
      lastModified: cityMtime,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...getAllPosts().map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ]
}
