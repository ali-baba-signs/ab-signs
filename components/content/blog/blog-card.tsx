import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Megaphone } from 'lucide-react'
import type { BlogPost } from '@/lib/content/blog-posts'

export function BlogCover({ post, sizes, priority = false }: { post: BlogPost; sizes: string; priority?: boolean }) {
  if (post.image) {
    return (
      <Image
        src={post.image.src}
        alt={post.image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    )
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary via-primary/80 to-foreground/80">
      <Megaphone className="h-14 w-14 text-primary-foreground/90" aria-hidden />
    </div>
  )
}

export function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        featured ? 'md:flex-row' : ''
      }`}
    >
      <div className={`relative aspect-[16/10] w-full overflow-hidden bg-muted ${featured ? 'md:w-3/5 md:shrink-0 md:self-center md:aspect-[16/9]' : ''}`}>
        <BlogCover
          post={post}
          priority={featured}
          sizes={featured ? '(min-width: 768px) 60vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
        />
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? 'md:justify-center md:p-8' : ''}`}>
        <div className="flex items-center text-xs font-bold uppercase tracking-wider">
          <span className="whitespace-nowrap rounded-full bg-primary/10 px-3 py-1 text-primary">{post.category}</span>
        </div>
        <h2 className={`mt-4 font-bold leading-snug group-hover:text-primary ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
          {post.title}
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-bold text-primary">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  )
}
