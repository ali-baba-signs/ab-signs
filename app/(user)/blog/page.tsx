import type { Metadata } from 'next'
import { ContentPage } from '@/components/content/content-page'
import { BlogCard } from '@/components/content/blog/blog-card'
import { blogPosts } from '@/lib/content/blog-posts'

export const metadata: Metadata = {
  title: 'Signage Guides & Blog | Alibaba Signs',
  description:
    'Discover expert signage tips, custom sign ideas, banner printing solutions, business branding advice, and the latest signage trends in Perth. Learn how Alibaba Signs helps businesses stand out.',
  alternates: { canonical: '/blog' },
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts
  return (
    <ContentPage
      eyebrow="Blog"
      title="Signage guides & ideas"
      intro="Practical advice on banners, flags, shop front signs and promotional printing for Perth businesses, from choosing materials to understanding costs."
    >
      <BlogCard post={featured} featured />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </ContentPage>
  )
}
