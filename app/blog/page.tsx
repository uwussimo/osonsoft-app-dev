import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Game On: Must-Have Paid Apple Games for 2025",
    excerpt:
      "Top Apple Apps Paid games continue to thrive despite an ocean of free alternatives.",
    date: "July 28, 2025",
    category: "Mobile Gaming",
    image: "/blog/gaming.jpg",
    slug: "must-have-paid-apple-games-2025",
  },
  {
    title:
      "All About Replit Pricing in 2025: What Small Businesses Need to Know",
    excerpt:
      "Whether you're launching an internal tool, prototyping a SaaS product, or running dev experiments, you need flexible environments and minimal setup time.",
    date: "July 25, 2025",
    category: "Development",
    image: "/blog/replit.jpg",
    slug: "replit-pricing-2025",
  },
  {
    title:
      "From Manual to Magical: How Every Business Can Grow Faster With Custom Software",
    excerpt:
      "Your business has momentum; don't let outdated tools hold you back.",
    date: "July 23, 2025",
    category: "Business",
    image: "/blog/custom-software.jpg",
    slug: "business-growth-with-custom-software",
  },
];

export default function BlogPage() {
  return (
    <div className="bg-[#F5F5F7]">
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5F5F7]" />

        <div className="container relative mx-auto max-w-[980px] px-6">
          <div className="max-w-[600px]">
            <h1 className="text-[48px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
              News & Insights
            </h1>
            <p className="text-[21px] text-[#86868B] leading-tight">
              Latest updates, guides, and insights about app development and
              technology.
            </p>
          </div>
        </div>
      </section>

      {/* Blog posts grid */}
      <section className="py-16">
        <div className="container mx-auto max-w-[980px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group relative"
              >
                <article className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-xl h-full">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-[12px] text-[#86868B]">
                        {post.date}
                      </span>
                      <span className="text-[12px] text-[#86868B]">
                        {post.category}
                      </span>
                    </div>

                    <h2 className="text-[21px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-3 line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-[15px] text-[#86868B] mb-6 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center text-[15px] text-[#1D1D1F] font-medium">
                      Read More
                      <ArrowRight
                        className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>
                </article>

                {/* Card border */}
                <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#1D1D1F]/[0.08]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
