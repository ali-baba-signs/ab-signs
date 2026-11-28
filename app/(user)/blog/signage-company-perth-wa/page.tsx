import type { Metadata } from 'next'
import Link from 'next/link'
import { BlogPostLayout, blogMetadata, FaqItem, SuburbGrid } from '@/components/content/blog/blog-post-layout'

const slug = 'signage-company-perth-wa'

export const metadata: Metadata = blogMetadata(slug)

const faqs = [
  { question: "How much do custom signs cost in Perth?", answer: "Pricing depends on the type of sign, size, materials, quantity and whether installation is needed. A pull up banner or Coreflute sign costs far less than a large illuminated shopfront. That is why we provide custom quotes so you pay for what your project actually needs." },
  { question: "How long does it take to produce a sign?", answer: "Simple items such as banners, flags and Coreflute signs are generally quicker to produce than custom fabricated shopfront signs. Timeframes vary with the product and our current workload, so we will confirm an estimate when you request your quote." },
  { question: "Do I need council approval for my sign?", answer: "Some signs, particularly larger or illuminated shopfront and freestanding signs, may require approval from your local council or landlord. Requirements vary by location and sign type. We can point you in the right direction, but we recommend checking with your council before installing." },
  { question: "Can you design my sign for me?", answer: "Yes. If you already have artwork, we will prepare it for print. If you only have an idea or a logo, our team can create a design for you to review and approve before production." },
  { question: "What is the difference between a vinyl banner and a fabric banner?", answer: "A vinyl banner is hard-wearing and weather-resistant, which makes it ideal for outdoor use. A fabric banner has a premium, non-glare finish that suits indoor displays, events and exhibitions. For fences and windy sites, a fence mesh banner is usually the better choice." },
  { question: "Which flag is better, a feather flag or a teardrop flag?", answer: "Both are excellent for attracting attention outdoors. A feather flag is tall and narrow, ideal for roadside visibility, while a teardrop flag has a rounded shape that displays your graphic well even in light wind. Tell us where you will use it and we will recommend the best fit." },
]

export default function SignageCompanyPerthPage() {
  return (
    <BlogPostLayout slug={slug} faqs={faqs}>
      <p>Your signage is often the first thing a customer notices about your business. Whether you run a café in Cannington, a trade business in Canning Vale or a new retail store in Armadale, the right sign turns passers-by into customers. We are a Perth signage company that designs, prints and installs custom business signs for businesses of every size across Western Australia. From a single <Link href="/products/pull-up-banner">pull up banner</Link> for your next expo to full <Link href="/products/custom-quote-shop-front-signs">shop front signs</Link>, we handle the whole job so you can focus on running your business.</p>
      <h2>Professional Signage Company in Perth WA</h2>
      <p>Perth&apos;s climate is tough on signs. Strong sun, coastal wind and sudden storms can fade, warp and tear poor-quality products within months. That is why we build every sign for local conditions, using UV-stable inks, durable substrates and fixings suited to Western Australian weather.</p>
      <p>We are a local team that understands how Perth businesses operate. We know the suburbs, the council requirements and the competition on your street. Our job is to make sure your brand stands out for the right reasons: clear, professional and built to last.</p>
      <p>Learn more about who we are on our <Link href="/about-us">about us</Link> page, or <Link href="/contact">contact our team</Link> to talk through your project.</p>
      <h2>Our Complete Signage Services</h2>
      <p>One supplier for everything means consistent branding and fewer headaches. Here is what we offer.</p>
      <h3><strong>Shop Front Signs Perth</strong></h3>
      <p>Your shopfront is your hardest-working marketing asset, seen by every customer who walks or drives past. Our <Link href="/products/custom-quote-shop-front-signs">shop front signs</Link> are custom-quoted to suit your building, your frontage and your budget. Options include illuminated signs, flat panels, dimensional lettering and window graphics. We help you choose materials and sizes that suit your premises, and we can advise on what is typically needed for approvals.</p>
      <h3><strong>Custom Business Signs</strong></h3>
      <p>No two businesses are the same, so we do not believe in one-size-fits-all signage. We produce custom business signs in the shapes, sizes and finishes that match your brand, including wall signs, directional signs, reception signs, office door signs and more. Send us your logo and ideas, and we will turn them into a sign that looks sharp and communicates clearly.</p>
      <h3><strong>Banner Printing Perth</strong></h3>
      <p>Banners are one of the most cost-effective ways to promote a sale, event or new opening. Our <Link href="/products/vinyl-banners">vinyl banner</Link> range is tough, weather-resistant and ideal for outdoor use, while a <Link href="/products/fabric-banner">fabric banner</Link> gives a softer, premium finish for indoor displays, events and trade shows. Both are printed in vivid, full-colour detail and finished with hems and eyelets ready to hang.</p>
      <p>For fences, building sites and large outdoor areas, our <Link href="/products/fence-mesh-banner">fence mesh banner</Link> options let wind pass through, reducing strain on the fence while keeping your message highly visible. Our <Link href="/products/fence-mesh-banner">mesh banners</Link> are a favourite for construction sites, sporting clubs and schools.</p>
      <h3><strong>A-Frame Signs</strong></h3>
      <p>A-frames are the simple, portable way to pull foot traffic off the footpath and into your shop. Display your daily specials, promotions or opening hours, then fold it away at close. They suit cafés, salons, gyms, real estate offices and retailers, and we can print double-sided graphics so your message works from both directions.</p>
      <h3><strong>Vehicle Signage Perth</strong></h3>
      <p>Every trip your van, ute or company car makes is free advertising. Vehicle signage puts your name, phone number and services in front of thousands of people each week. We offer full wraps, partial wraps, door decals and magnetic signs, designed to suit your vehicle and installed neatly for a clean, professional finish.</p>
      <h3><strong>Real Estate Signs</strong></h3>
      <p>Strong real estate signage helps properties and agents get noticed. We produce sale and lease boards, open-for-inspection signs and agency branding that is clear from the road. Lightweight and durable <Link href="/products/coreflute-signs">Coreflute signs</Link> are a popular choice for inspections and short campaigns because they are affordable, easy to place and simple to replace.</p>
      <h3><strong>Safety Signs Perth</strong></h3>
      <p>Safety signage protects your people and keeps your business compliant. We supply clear, durable safety signs for workplaces, warehouses, building sites and public areas, including warning, prohibition, mandatory and emergency signs. Tell us your requirements and we will recommend the right materials and sizes for your environment.</p>
      <h3><strong>Outdoor Signage Perth</strong></h3>
      <p>Outdoor signs have to work harder. Our range includes eye-catching promotional flags such as a <Link href="/products/feather-flag">feather flag</Link> or <Link href="/products/teardrop-flag">teardrop flag</Link>, which move in the breeze and draw attention from the road. They are perfect for car yards, market stalls, grand openings and sporting events. Combine them with banners, Coreflute signs and shopfront signage for a complete outdoor presence.</p>
      <h2>Custom Sign Design, Printing and Installation</h2>
      <p>Getting a sign made should be easy. Our process is simple and transparent from the first conversation to the final installation.</p>
      <ol>
        <li><strong>Consultation:</strong> Tell us what you need, where the sign will go and what you want it to achieve. We will ask the right questions and recommend suitable options.</li>
        <li><strong>Design:</strong> We create artwork that suits your brand, or work with your existing files. You review a proof and request changes before anything is printed.</li>
        <li><strong>Printing and production:</strong> Using high-quality printers and durable materials, we produce your signs with sharp detail and accurate colour.</li>
        <li><strong>Installation and delivery:</strong> Depending on the product, we can arrange installation or deliver your order ready to use.</li>
      </ol>
      <p>Because design, printing and installation are handled together, there is no passing your job between suppliers, and no confusion when something needs adjusting.</p>
      <h2>Signage Solutions for Different Industries</h2>
      <p>We work with Perth businesses across a wide range of sectors, and each one has different signage needs.</p>
      <ul>
        <li><strong>Retail and hospitality:</strong> Eye-catching shopfronts, A-frames, window graphics and menu signs that bring customers through the door.</li>
        <li><strong>Construction and trades:</strong> Fence mesh banners, safety signs, site signage and vehicle branding that keep jobs compliant and your name visible.</li>
        <li><strong>Real estate:</strong> Sale boards, Coreflute inspection signs and agency branding that make listings stand out.</li>
        <li><strong>Events and promotions:</strong> A pull up banner, feather flag or teardrop flag that is quick to set up, easy to transport and impossible to miss.</li>
        <li><strong>Schools, clubs and community groups:</strong> Affordable banners and signs for fundraisers, sporting events and open days.</li>
        <li><strong>Offices and professional services:</strong> Reception signs, door signs and wayfinding that reflect a professional image.</li>
      </ul>
      <p>Whatever your industry, we will match the product to your goal, location and budget.</p>
      <h2>Why Choose Our Perth Signage Company</h2>
      <ul>
        <li><strong>Local knowledge:</strong> We understand Perth conditions and build signs to handle them.</li>
        <li><strong>Quality materials:</strong> Durable substrates and inks selected for outdoor performance and long-lasting colour.</li>
        <li><strong>One-stop service:</strong> Design, printing and installation under one roof for a smoother experience.</li>
        <li><strong>Wide product range:</strong> From banners and flags to shopfronts and vehicles, you will not need to shop around.</li>
        <li><strong>Custom quotes:</strong> Prices are tailored to your project rather than forced into a fixed package.</li>
        <li><strong>Friendly, clear communication:</strong> You will always know what is happening with your order and what to expect next.</li>
      </ul>
      <p>When you choose a signage partner, you are choosing the people who will represent your brand in public. We take that seriously.</p>
      <h2>Our Signage Projects and Portfolio</h2>
      <p>Our work speaks for itself. Our portfolio includes shopfront upgrades, event banner packages, construction site signage, vehicle graphics and promotional flag displays for businesses across Perth. Each project starts with a clear brief and ends with signage that looks great and performs in real conditions.</p>
      <p>Want to see how we could help your business? <Link href="/contact">Contact our team</Link> to discuss your idea, and browse our product pages for inspiration, from a simple pull up banner to a full shopfront.</p>
      <h2>Areas We Serve Across Perth</h2>
      <p>We proudly serve businesses throughout Perth&apos;s southern and south-eastern suburbs, including:</p>
      <SuburbGrid suburbs={["Southern River", "Canning Vale", "Jandakot", "Forrestdale", "Maddington", "Cannington", "Gosnells", "Piara Waters", "Harrisdale", "Armadale", "Kelmscott"]} />
      <p>Whether you are in an industrial unit in Jandakot, a retail strip in Gosnells or a new development in Harrisdale or Piara Waters, our team can help you find the right signage. If your suburb is not listed, get in touch, as we regularly help customers across greater Perth.</p>
      <h2>Frequently Asked Questions</h2>
      <div className="not-prose">
        <FaqItem question="How much do custom signs cost in Perth?">Pricing depends on the type of sign, size, materials, quantity and whether installation is needed. A <Link href="/products/pull-up-banner">pull up banner</Link> or Coreflute sign costs far less than a large illuminated shopfront. That is why we provide custom quotes so you pay for what your project actually needs.</FaqItem>
        <FaqItem question="How long does it take to produce a sign?">Simple items such as banners, flags and Coreflute signs are generally quicker to produce than custom fabricated shopfront signs. Timeframes vary with the product and our current workload, so we will confirm an estimate when you request your quote.</FaqItem>
        <FaqItem question="Do I need council approval for my sign?">Some signs, particularly larger or illuminated shopfront and freestanding signs, may require approval from your local council or landlord. Requirements vary by location and sign type. We can point you in the right direction, but we recommend checking with your council before installing.</FaqItem>
        <FaqItem question="Can you design my sign for me?">Yes. If you already have artwork, we will prepare it for print. If you only have an idea or a logo, our team can create a design for you to review and approve before production.</FaqItem>
        <FaqItem question="What is the difference between a vinyl banner and a fabric banner?">A <Link href="/products/vinyl-banners">vinyl banner</Link> is hard-wearing and weather-resistant, which makes it ideal for outdoor use. A <Link href="/products/fabric-banner">fabric banner</Link> has a premium, non-glare finish that suits indoor displays, events and exhibitions. For fences and windy sites, a <Link href="/products/fence-mesh-banner">fence mesh banner</Link> is usually the better choice.</FaqItem>
        <FaqItem question="Which flag is better, a feather flag or a teardrop flag?">Both are excellent for attracting attention outdoors. A <Link href="/products/feather-flag">feather flag</Link> is tall and narrow, ideal for roadside visibility, while a <Link href="/products/teardrop-flag">teardrop flag</Link> has a rounded shape that displays your graphic well even in light wind. Tell us where you will use it and we will recommend the best fit.</FaqItem>
      </div>
      <h2>Request a Free Signage Quote</h2>
      <p>Ready to get your business noticed? Tell us about your project and we will come back to you with a clear, no-obligation quote. Whether you need a single banner or a complete signage package, our friendly team is here to help.</p>
      <p><Link href="/contact"><strong>Contact our team</strong></Link>{' '}<strong>today to request your free signage quote</strong>, or learn more about us on our <Link href="/about-us">about us</Link> page. Let&apos;s create signage that gets your Perth business seen.</p>
    </BlogPostLayout>
  )
}
