import type { Metadata } from 'next'
import { ContentPage } from '@/components/content/content-page'
import { BlogCard } from '@/components/content/blog/blog-card'
import { guidePosts, locationPosts } from '@/lib/content/blog-posts'

export const metadata: Metadata = {
  title: 'Signage Guides & Blog | Alibaba Signs',
  description:
    'Discover expert signage tips, custom sign ideas, banner printing solutions, business branding advice, and the latest signage trends in Perth. Learn how Alibaba Signs helps businesses stand out.',
  alternates: { canonical: '/blog' },
}

export default function BlogPage() {
  const [featured, ...rest] = guidePosts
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

      <section id="signage-by-suburb" className="scroll-mt-24 border-t pt-12">
        <p className="text-sm font-black uppercase tracking-widest text-primary">Local guides</p>
        <h2 className="mt-2 text-3xl font-black">Signage by suburb</h2>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Local signage advice for businesses across Perth&apos;s southern and south-eastern suburbs.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {locationPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </ContentPage>
  )
}
