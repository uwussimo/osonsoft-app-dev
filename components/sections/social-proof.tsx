"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const projects = [
  {
    name: "Tesla Fleet",
    image: "/projects/tesla-app.png",
    logo: "/companies/tesla.svg",
    description: "Fleet management & vehicle tracking",
  },
  {
    name: "Uber Direct",
    image: "/projects/uber-app.png",
    logo: "/companies/uber.svg",
    description: "Last-mile delivery platform",
  },
  {
    name: "Airbnb Hosts",
    image: "/projects/airbnb-app.png",
    logo: "/companies/airbnb.svg",
    description: "Property management suite",
  },
  {
    name: "Spotify Connect",
    image: "/projects/spotify-app.png",
    logo: "/companies/spotify.svg",
    description: "Device synchronization platform",
  },
  {
    name: "Adobe Create",
    image: "/projects/adobe-app.png",
    logo: "/companies/adobe.svg",
    description: "Mobile creation tools",
  },
  {
    name: "Slack Teams",
    image: "/projects/slack-app.png",
    logo: "/companies/slack.svg",
    description: "Enterprise collaboration",
  },
  // Duplicate first few items for seamless loop
  {
    name: "Tesla Fleet",
    image: "/projects/tesla-app.png",
    logo: "/companies/tesla.svg",
    description: "Fleet management & vehicle tracking",
  },
  {
    name: "Uber Direct",
    image: "/projects/uber-app.png",
    logo: "/companies/uber.svg",
    description: "Last-mile delivery platform",
  },
];

export function SocialProof() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    let animationFrameId: number;
    let startTime: number;
    const duration = 60000; // 60 seconds for one complete loop
    const totalWidth = scrollElement.scrollWidth / 2;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = (elapsed % duration) / duration;

      if (scrollElement) {
        scrollElement.scrollLeft = progress * totalWidth;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <section className="py-24 overflow-hidden bg-[#F5F5F7]">
      <div className="container mx-auto max-w-[980px] px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-[48px] leading-[1.1] font-semibold tracking-[-0.015em] mb-4">
            Trusted by industry leaders
          </h2>
          <p className="text-[21px] leading-[1.4] text-[#86868B] max-w-[580px]">
            We&apos;ve helped some of the world&apos;s most innovative companies
            build exceptional mobile experiences.
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#F5F5F7] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#F5F5F7] to-transparent z-10 pointer-events-none" />

        <div
          ref={scrollRef}
          className="overflow-x-hidden whitespace-nowrap pb-8 scrollbar-hide"
        >
          <div className="inline-flex gap-6 px-6">
            {projects.map((project, index) => (
              <div
                key={`${project.name}-${index}`}
                className="relative bg-white rounded-2xl p-6 w-[360px] inline-block"
              >
                <div className="aspect-[3/4] relative mb-6 rounded-xl overflow-hidden bg-[#1D1D1F]">
                  {/* Replace with actual app screenshots */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/10" />
                  <div className="w-full h-full flex items-center justify-center text-white">
                    <div className="w-16 h-16 relative">
                      {/* Replace with actual company logos */}
                      <div className="absolute inset-0 bg-white/10 rounded-xl" />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-6 h-6 relative rounded-md overflow-hidden bg-[#1D1D1F]">
                      {/* Company logo */}
                    </div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                      {project.name}
                    </h3>
                  </div>
                  <p className="text-[15px] text-[#86868B]">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
