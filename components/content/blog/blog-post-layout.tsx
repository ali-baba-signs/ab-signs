import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown, ChevronRight, MapPin } from 'lucide-react'
import { getBlogPost, getRelatedPosts } from '@/lib/content/blog-posts'
import { BlogCard, BlogCover } from './blog-card'

type Faq = { question: string; answer: string }

export function blogMetadata(slug: string): Metadata {
  const post = getBlogPost(slug)
  return {
    title: post.metaTitle,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      title: post.metaTitle,
      description: post.description,
      url: `/blog/${slug}`,
      images: post.image ? [{ url: post.image.src, alt: post.image.alt }] : undefined,
    },
  }
}

export function BlogPostLayout({ slug, faqs, children }: { slug: string; faqs?: Faq[]; children: ReactNode }) {
  const post = getBlogPost(slug)
  const related = getRelatedPosts(slug)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      image: post.image ? `https://alibabasigns.com.au${post.image.src}` : undefined,
      mainEntityOfPage: `https://alibabasigns.com.au/blog/${slug}`,
      publisher: { '@type': 'Organization', name: 'Alibaba Signs' },
    },
    faqs?.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }
      : null,
  ].filter(Boolean)

  return (
    <main className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:pt-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="line-clamp-1 text-foreground">{post.title}</span>
          </nav>
          <h1 className="mt-6 max-w-5xl text-3xl font-black leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-5 max-w-4xl text-lg leading-8 text-muted-foreground">{post.excerpt}</p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border bg-muted shadow-sm">
            <BlogCover post={post} priority sizes="(min-width: 1152px) 1152px, 100vw" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12">
        <article className="blog-prose">{children}</article>

        <aside className="mt-14 rounded-2xl bg-primary p-8 text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-black">Need help with your signage?</h2>
          <p className="mt-3 leading-7 text-primary-foreground/90">
            Tell us what you need and where it will go. We will recommend the right product and send a clear, no-obligation quote.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-lg bg-background px-5 py-3 text-sm font-bold text-foreground transition hover:opacity-90">
              Get a free quote
            </Link>
            <Link href="/products" className="rounded-lg border border-primary-foreground/40 px-5 py-3 text-sm font-bold transition hover:bg-primary-foreground/10">
              Browse products
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t bg-secondary/30">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-2xl font-black sm:text-3xl">Related articles</h2>
              <Link href="/blog" className="text-sm font-bold text-primary hover:underline">View all</Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

export function FaqItem({ question, children }: { question: string; children: ReactNode }) {
  return (
    <details className="group mb-3 rounded-xl border bg-card px-5 py-4 open:shadow-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
        {question}
        <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-3 leading-7 text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline">{children}</div>
    </details>
  )
}

export function BlogFigure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string
  alt: string
  width?: number
  height?: number
  caption?: string
}) {
  return (
    <figure className="not-prose my-8">
      {width && height ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 1024px) 768px, 100vw"
          className="mx-auto h-auto w-full max-w-3xl rounded-2xl border bg-muted"
        />
      ) : (
        <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl border bg-muted">
          <Image src={src} alt={alt} fill sizes="(min-width: 768px) 448px, 100vw" className="object-cover" />
        </div>
      )}
      {caption && <figcaption className="mt-2 text-center text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

export function BlogTable({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-xl border">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm leading-6 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_td]:border-t [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_th]:bg-primary/10 [&_th]:px-4 [&_th]:py-3 [&_th]:font-bold [&_th]:text-foreground [&_tbody_tr:nth-child(even)]:bg-muted/40 [&_td]:text-muted-foreground [&_td:first-child]:font-semibold [&_td:first-child]:text-foreground">
        {children}
      </table>
    </div>
  )
}

type Suburb = string | { name: string; href?: string }

export function SuburbGrid({ suburbs }: { suburbs: Suburb[] }) {
  return (
    <ul className="not-prose my-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
      {suburbs.map((s) => {
        const { name, href } = typeof s === 'string' ? { name: s, href: undefined } : s
        const inner = (
          <>
            <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />
            {name}
          </>
        )
        return (
          <li key={name}>
            {href ? (
              <Link
                href={href}
                className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm font-medium transition hover:border-primary/50 hover:text-primary"
              >
                {inner}
              </Link>
            ) : (
              <span className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm font-medium">{inner}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
