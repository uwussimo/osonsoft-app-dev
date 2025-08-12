"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BASE_URL =
  "https://raw.githubusercontent.com/gilbarbara/logos/main/logos";

const FEATURED_INTEGRATIONS = [
  {
    name: "Next.js",
    logo: `${BASE_URL}/nextjs-icon.svg`,
    category: "Web Development",
  },
  {
    name: "React Native",
    logo: `${BASE_URL}/react.svg`,
    category: "Mobile Development",
  },
  {
    name: "Claude",
    logo: `${BASE_URL}/claude-icon.svg`,
    category: "AI & ML",
  },
  {
    name: "AWS",
    logo: `${BASE_URL}/aws.svg`,
    category: "Cloud Infrastructure",
  },
  {
    name: "Supabase",
    logo: `${BASE_URL}/supabase-icon.svg`,
    category: "Database",
  },
  {
    name: "Docker",
    logo: `${BASE_URL}/docker-icon.svg`,
    category: "DevOps",
  },
  {
    name: "Stripe",
    logo: `${BASE_URL}/stripe.svg`,
    category: "Payments",
  },
  {
    name: "Firebase",
    logo: `${BASE_URL}/firebase-icon.svg`,
    category: "Backend Services",
  },
  {
    name: "Vercel",
    logo: `${BASE_URL}/vercel-icon.svg`,
    category: "Deployment",
  },
  {
    name: "TypeScript",
    logo: `${BASE_URL}/typescript-icon.svg`,
    category: "Development",
  },
];

export function IntegrationsCarousel() {
  const [position1, setPosition1] = useState(0);
  const [position2, setPosition2] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const itemWidth = 232; // 200px width + 32px gap
    const totalWidth = itemWidth * FEATURED_INTEGRATIONS.length;

    // Set initial positions
    setPosition2(totalWidth);

    const animate = () => {
      setPosition1((prev) => {
        if (prev <= -totalWidth) return totalWidth;
        return prev - 1;
      });
      setPosition2((prev) => {
        if (prev <= -totalWidth) return totalWidth;
        return prev - 1;
      });
    };

    const interval = setInterval(animate, 20);

    return () => clearInterval(interval);
  }, []);

  const IntegrationCard = ({
    item,
  }: {
    item: (typeof FEATURED_INTEGRATIONS)[0];
  }) => (
    <div className="flex-none w-[200px] bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 mb-4 relative">
          <div className="absolute inset-0 rounded-xl bg-[#F5F5F7]" />
          <Image
            src={item.logo}
            alt={item.name}
            fill
            className="object-contain p-3"
            priority={true}
          />
        </div>
        <h4 className="text-[17px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-1">
          {item.name}
        </h4>
        <p className="text-[14px] text-[#86868B]">{item.category}</p>
      </div>
    </div>
  );

  const Track = ({ position }: { position: number }) => (
    <div
      className="absolute left-0 flex gap-8 transition-transform duration-[0ms] will-change-transform"
      style={{
        transform: `translateX(${position}px)`,
        backfaceVisibility: "hidden",
      }}
    >
      {FEATURED_INTEGRATIONS.map((item) => (
        <IntegrationCard key={item.name} item={item} />
      ))}
    </div>
  );

  return (
    <section className="py-24 overflow-hidden bg-[#F5F5F7]">
      <div className="container mx-auto max-w-[980px] px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-[48px] leading-[1.1] font-semibold tracking-[-0.015em] mb-4">
            Powerful Integrations
          </h2>
          <p className="text-[21px] leading-[1.4] text-[#86868B] max-w-[580px]">
            Connect your app with industry-leading tools and services. Build
            better, ship faster.
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#F5F5F7] to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#F5F5F7] to-transparent z-10" />

          <div
            ref={containerRef}
            className="relative overflow-hidden h-[280px]"
          >
            <Track position={position1} />
            <Track position={position2} />
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <Link
            href="/integrations"
            className="inline-flex items-center gap-2 px-6 h-12 text-[15px] font-medium rounded-xl bg-[#1D1D1F] text-white transition-all duration-300 hover:bg-[#000]"
          >
            Browse All Integrations
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
