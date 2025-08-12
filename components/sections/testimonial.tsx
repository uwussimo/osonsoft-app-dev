import { Star } from "lucide-react";
import Image from "next/image";

export function Testimonial() {
  return (
    <section className="relative py-24 lg:py-32 bg-[#F5F5F7] overflow-hidden">
      <div className="container mx-auto max-w-[980px] px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-[40px] lg:text-[48px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
            Client Success Stories
          </h2>
          <p className="text-[19px] lg:text-[21px] text-[#86868B] max-w-[600px] mx-auto">
            See what our clients say about working with us.
          </p>
        </div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Featured testimonial */}
          <div className="bg-white rounded-3xl p-8 md:p-12">
            <div className="flex items-center gap-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-[#1D1D1F] text-[#1D1D1F]"
                  strokeWidth={1.5}
                />
              ))}
            </div>

            <blockquote className="mb-8">
              <p className="text-[28px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-8 leading-tight">
                &ldquo;Fastest and most reliable team I&apos;ve worked with.
                From idea to live product in 13 days.&rdquo;
              </p>
              <footer>
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden bg-[#F5F5F7]">
                    <Image
                      src="https://raw.githubusercontent.com/gilbarbara/logos/main/logos/fitbit.svg"
                      alt="Client logo"
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-[17px] text-[#1D1D1F]">
                      Sarah Chen
                    </div>
                    <div className="text-[15px] text-[#86868B]">
                      CEO & Founder, Fitbit
                    </div>
                  </div>
                </div>
              </footer>
            </blockquote>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { metric: "100+", label: "Apps Launched" },
              { metric: "14", label: "Days Average" },
              { metric: "5.0", label: "Client Rating" },
              { metric: "24/7", label: "Support" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="text-[32px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-2">
                  {stat.metric}
                </div>
                <div className="text-[17px] text-[#86868B]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
