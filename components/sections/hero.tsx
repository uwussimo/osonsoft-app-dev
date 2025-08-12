import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, StarIcon } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FBFBFD] pt-[120px] lg:pt-[140px] pb-8">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FBFBFD] via-white to-[#F5F5F7] opacity-50" />

      <div className="container relative mx-auto max-w-[980px] px-6">
        {/* Main content */}
        <div className="flex flex-col items-center text-center">
          {/* Overline text */}
          <div className="mb-2 text-zinc-600 text-[21px] font-semibold tracking-[-0.015em]">
            App Development Reimagined
          </div>

          {/* Main headline - Apple style large text */}
          <h1 className="text-[48px] sm:text-[56px] lg:text-[80px] font-bold tracking-[-0.025em] text-[#1D1D1F] mb-8">
            <span className="block">Idea Today.</span>
            <span className="block">App in 2 Weeks.</span>
          </h1>

          {/* Subheadline - Apple style description */}
          <p className="text-[21px] sm:text-[24px] lg:text-[28px] text-[#86868B] max-w-[600px] leading-tight mb-12">
            Transform your concept into a launch-ready mobile app in just 14
            days — fast, polished, and built to scale.
          </p>

          {/* CTA section */}
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-16">
            <Button size="lg" className="h-12 px-8 text-[17px] font-medium">
              Get Your Free Proposal
              <ArrowRight className="ml-2 h-5 w-5" strokeWidth={1.5} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 border-black text-black hover:bg-black/5 text-[17px] font-medium shadow-sm transition-colors"
            >
              See Our Work
            </Button>
          </div>

          {/* App showcase section */}
          <div className="relative w-full max-w-[1200px] mx-auto">
            {/* Background blur effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#1D1D1F]/5 via-black/5 to-[#1D1D1F]/5 rounded-full blur-[100px]" />

            {/* App showcase grid */}
            <div className="relative grid grid-cols-3 gap-6 p-8">
              {/* App previews */}
              <div className="aspect-[9/16] relative bg-[#F5F5F7] rounded-[48px] overflow-hidden shadow-2xl transform -rotate-12">
                <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent" />
              </div>
              <div className="aspect-[9/16] relative bg-[#F5F5F7] rounded-[48px] overflow-hidden shadow-2xl transform translate-y-8">
                <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent" />
              </div>
              <div className="aspect-[9/16] relative bg-[#F5F5F7] rounded-[48px] overflow-hidden shadow-2xl transform rotate-12">
                <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent" />
              </div>
            </div>

            {/* Stats overlay */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-12 py-6 px-12 bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-zinc-200">
              <div className="text-center">
                <div className="text-[32px] font-semibold text-[#1D1D1F] tracking-[-0.015em]">
                  14
                </div>
                <div className="text-[15px] text-[#86868B]">Days Average</div>
              </div>
              <div className="text-center">
                <div className="text-[32px] font-semibold text-[#1D1D1F] tracking-[-0.015em]">
                  5.0
                </div>
                <div className="text-[15px] text-[#86868B]">Client Rating</div>
              </div>
              <div className="text-center">
                <div className="text-[32px] font-semibold text-[#1D1D1F] tracking-[-0.015em]">
                  100+
                </div>
                <div className="text-[15px] text-[#86868B]">Apps Launched</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
