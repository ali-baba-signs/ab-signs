import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/content/blog-posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://alibabasigns.com.au'
  const pages = ['', '/products', '/design', '/about-us', '/contact', '/blog', '/faq', '/policies', '/terms-of-service', '/privacy-policy', '/refund-returns-policy', '/shipping-policy', '/warranty-disclaimer', '/cookie-policy', '/sitemap'].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '/products' ? ('daily' as const) : ('monthly' as const),
    priority: path === '' ? 1 : path === '/products' ? 0.9 : 0.6,
  }))
  const posts = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))
  return [...pages, ...posts]
}
