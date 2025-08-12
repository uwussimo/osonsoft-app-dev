import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    title: "Peanut",
    subtitle: "Social Platform",
    description:
      "A beautifully crafted platform connecting women through their journey of motherhood.",
    metrics: [
      { label: "Active Users", value: "5M+" },
      { label: "Timeline", value: "8 weeks" },
      { label: "App Store Rating", value: "4.9" },
    ],
    image: "/case-studies/peanut.jpg",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/facebook.svg",
    slug: "peanut",
    color: "from-blue-500/10 via-cyan-500/10 to-transparent",
  },
  {
    title: "Clapper",
    subtitle: "Video Platform",
    description:
      "Real community-driven social media platform without filters or algorithms.",
    metrics: [
      { label: "Downloads", value: "1M+" },
      { label: "Timeline", value: "12 weeks" },
      { label: "Daily Videos", value: "50K+" },
    ],
    image: "/case-studies/clapper.jpg",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/tiktok.svg",
    slug: "clapper",
    color: "from-purple-500/10 via-pink-500/10 to-transparent",
  },
  {
    title: "Forbes Councils",
    subtitle: "Professional Network",
    description: "Members-only network for industry leaders and executives.",
    metrics: [
      { label: "Members", value: "2K+" },
      { label: "Timeline", value: "16 weeks" },
      { label: "Engagement", value: "89%" },
    ],
    image: "/case-studies/forbes.jpg",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/forbes.svg",
    slug: "forbes-councils",
    color: "from-orange-500/10 via-red-500/10 to-transparent",
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="bg-[#F5F5F7]">
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5F5F7]" />

        <div className="container relative mx-auto max-w-[980px] px-6">
          <div className="max-w-[600px]">
            <h1 className="text-[48px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
              Case Studies
            </h1>
            <p className="text-[21px] text-[#86868B] leading-tight">
              Discover how we help ambitious companies transform their ideas
              into successful products.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16">
        <div className="container mx-auto max-w-[980px] px-6">
          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="group block relative"
              >
                <article className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-xl">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Image Section */}
                    <div className="relative h-[300px] lg:h-auto overflow-hidden">
                      <Image
                        src={study.image}
                        alt={study.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                    </div>

                    {/* Content Section */}
                    <div className="p-8 lg:p-12 flex flex-col justify-between">
                      {/* Logo */}
                      <div className="h-12 w-12 relative bg-white rounded-xl p-2 shadow-sm mb-8">
                        <Image
                          src={study.logo}
                          alt={`${study.title} logo`}
                          fill
                          className="object-contain p-1"
                        />
                      </div>

                      {/* Text Content */}
                      <div>
                        <div className="text-[15px] text-[#86868B] mb-2">
                          {study.subtitle}
                        </div>
                        <h2 className="text-[32px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-4">
                          {study.title}
                        </h2>
                        <p className="text-[17px] text-[#86868B] mb-8">
                          {study.description}
                        </p>

                        {/* Metrics */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                          {study.metrics.map((metric, idx) => (
                            <div key={idx}>
                              <div className="text-[24px] font-semibold text-[#1D1D1F] mb-1">
                                {metric.value}
                              </div>
                              <div className="text-[14px] text-[#86868B]">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* CTA */}
                        <div className="flex items-center text-[15px] text-[#1D1D1F] font-medium">
                          View Case Study
                          <ArrowRight
                            className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>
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
