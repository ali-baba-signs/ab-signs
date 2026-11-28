export type BlogPost = {
  slug: string
  title: string
  metaTitle: string
  description: string
  excerpt: string
  category: string
  readMinutes: number
  image?: { src: string; alt: string }
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'signage-company-perth-wa',
    title: 'Signage Company Perth In WA – Custom Business Signs & Printing',
    metaTitle: 'Signage Company Perth WA | Custom Business Signs | Alibaba Signs',
    description:
      'Perth signage company for shop front signs, banners, vehicle signage, safety and real estate signs. Design, printing and installation across Perth WA.',
    excerpt:
      'Shop front signs, banners, A-frames, vehicle, real estate and safety signage. Everything a Perth business needs, designed, printed and installed by one local team.',
    category: 'Business Signage',
    readMinutes: 8,
    image: { src: '/blog/signage-company-perth.jpg', alt: 'Custom business signage by a Perth signage company' },
  },
  {
    slug: 'custom-printed-tablecloths-in-perth',
    title: 'Custom Printed Tablecloths for Businesses, Events and Promotions',
    metaTitle: 'Custom Printed Tablecloths Perth | Branded Table Covers | Alibaba Signs',
    description:
      'Custom printed tablecloths for Perth businesses, markets, trade shows and events. Choose sizes, shapes and fabrics, design online and order from Alibaba Signs.',
    excerpt:
      'Turn a plain table into a branded display. Sizes, shapes, fabrics and design tips for markets, trade shows, retail and hospitality.',
    category: 'Promotional Products',
    readMinutes: 12,
    image: { src: '/blog/custom-printed-tablecloths.jpg', alt: 'Custom printed branded tablecloth on an event table' },
  },
  {
    slug: 'custom-banner-printing-perth-wa',
    title: 'Custom Banner Printing Perth WA – Quality Banners for Every Business',
    metaTitle: 'Custom Banner Printing Perth WA | Vinyl, Mesh & Fabric | Alibaba Signs',
    description:
      'Custom banner printing in Perth WA: PVC vinyl, mesh, fabric, pull up and double-sided banners in custom sizes with eyelets, hems and design support.',
    excerpt:
      'PVC vinyl, mesh, fabric, pull up and double-sided banners: which to choose, the sizes and finishing options, and how our banner printing process works.',
    category: 'Banners',
    readMinutes: 9,
    image: { src: '/blog/custom-banner-printing.jpg', alt: 'Custom printed outdoor banners in Perth' },
  },
  {
    slug: 'who-installs-fence-mesh-banners-perth-wa',
    title: 'Who Installs Fence Mesh Banners in Perth WA? Alibaba Signs Does',
    metaTitle: 'Who Installs Fence Mesh Banners in Perth WA? | Alibaba Signs',
    description:
      'Alibaba Signs designs, prints and installs fence mesh banners across Perth WA for building sites, sports clubs, schools and developers. Get a quote.',
    excerpt:
      'Print and installation from one team. How we measure, print, finish and fit fence mesh banners for building sites, clubs, schools and developments.',
    category: 'Installation',
    readMinutes: 7,
    image: { src: '/blog/fence-mesh-banner-installation.jpg', alt: 'Fence mesh banner installed on a site fence in Perth' },
  },
  {
    slug: 'custom-shop-front-signs-cost-perth',
    title: 'How Much Do Custom Shop Front Signs Cost in Perth?',
    metaTitle: 'How Much Do Custom Shop Front Signs Cost in Perth? | Alibaba Signs',
    description:
      'What affects the cost of custom shop front signs in Perth: size, materials, illumination, design, installation and approvals, plus tips to get the best value.',
    excerpt:
      'Size, materials, illumination, installation and approvals all shape the price. Here is what drives the cost and how to get the best value.',
    category: 'Pricing Guides',
    readMinutes: 8,
    image: { src: '/blog/shop-front-signs-cost.jpg', alt: 'Illuminated custom shop front sign in Perth' },
  },
  {
    slug: 'best-real-estate-open-home-signs-perth',
    title: 'Best Real Estate Open Home Signs in Perth',
    metaTitle: 'Best Real Estate Open Home Signs in Perth | Alibaba Signs',
    description:
      'The best open home signs for Perth real estate agents: Coreflute arrows, feather and teardrop flags, banners and pull ups, plus design tips that bring in buyers.',
    excerpt:
      'Coreflute arrows, flags, banners and pull ups that guide buyers to the door, with design tips and setups for open homes, auctions and land releases.',
    category: 'Real Estate',
    readMinutes: 7,
  },
  {
    slug: 'best-promotional-flags-and-banners-perth-wa',
    title: 'Best Promotional Flags and Banners in Perth WA',
    metaTitle: 'Best Promotional Flags and Banners in Perth WA | Alibaba Signs',
    description:
      'Compare feather flags, teardrop flags, vinyl, fabric, mesh and pull up banners for Perth promotions, with design tips and the best combinations for your business.',
    excerpt:
      'Feather flags, teardrop flags, vinyl, fabric, mesh and pull up banners compared, and how to combine them for openings, sales and events.',
    category: 'Flags & Banners',
    readMinutes: 8,
    image: { src: '/blog/promotional-flags-and-banners.jpg', alt: 'Promotional feather flags and banners outside a Perth business' },
  },
  {
    slug: 'banner-printing-cost-perth-wa',
    title: 'How Much Does Banner Printing Cost in Perth WA?',
    metaTitle: 'How Much Does Banner Printing Cost in Perth WA? | Alibaba Signs',
    description:
      'What affects banner printing prices in Perth WA: size, material, quantity, design, finishing and installation, and how vinyl, mesh, fabric and pull up banners compare.',
    excerpt:
      'Size, material, quantity, finishing and installation explained, plus how vinyl, mesh, fabric and pull up banners compare on cost.',
    category: 'Pricing Guides',
    readMinutes: 8,
    image: { src: '/blog/vinyl-banner.jpg', alt: 'Full-colour printed vinyl banner' },
  },
  {
    slug: 'pvc-vs-mesh-banners-which-is-best',
    title: 'PVC vs Mesh Banners: Which Is Best?',
    metaTitle: 'PVC vs Mesh Banners: Which Is Best? | Alibaba Signs Perth',
    description:
      'Compare PVC and mesh banners side by side. Learn which suits your fence, wall, shopfront or event in Perth, then get a quote from Alibaba Signs.',
    excerpt:
      'Wind, print quality, durability, coverage and cost compared side by side, so you can pick the right banner for your fence, wall or shopfront.',
    category: 'Comparisons',
    readMinutes: 8,
    image: { src: '/blog/fence-mesh-banner.jpg', alt: 'Mesh banner on a fence compared with a PVC banner' },
  },
]

export function getBlogPost(slug: string): BlogPost {
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) throw new Error(`Unknown blog post: ${slug}`)
  return post
}

export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  const current = getBlogPost(slug)
  const others = blogPosts.filter((p) => p.slug !== slug)
  const sameCategory = others.filter((p) => p.category === current.category)
  return [...sameCategory, ...others.filter((p) => p.category !== current.category)].slice(0, count)
}
