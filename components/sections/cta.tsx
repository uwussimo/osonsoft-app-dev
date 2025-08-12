import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="relative py-24 bg-[#F5F5F7] overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5F5F7] w-full" />

      <div className="container relative mx-auto max-w-[980px] px-6">
        <div className="max-w-[640px] mx-auto">
          {/* Card container */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-xl p-12 text-center">
              {/* Main content */}
              <h2 className="text-[32px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-4">
                Ready to build something amazing?
              </h2>
              <p className="text-[19px] text-[#86868B] leading-tight mb-8">
                Get your proposal in 48 hours.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
                <Button className="w-full sm:w-auto h-11 px-6 text-[15px] font-medium">
                  Get Your Proposal
                  <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
                </Button>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto h-11 px-6 border-[#1D1D1F] text-[#1D1D1F] hover:bg-[#1D1D1F]/5 text-[15px] font-medium"
                >
                  Schedule a Call
                </Button>
              </div>

              {/* Contact info */}
              <div className="text-[14px] text-[#86868B]">
                or call us at{" "}
                <a
                  href="tel:+1234567890"
                  className="text-[#1D1D1F] hover:text-[#1D1D1F]/80 transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </div>

              {/* Bottom highlight */}
              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#1D1D1F]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Card border */}
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#1D1D1F]/[0.08]" />
          </div>

          {/* Bottom caption - Apple style */}
          <p className="text-center text-[14px] text-[#86868B] mt-6">
            Typically respond within 24 hours during business days.
          </p>
        </div>
      </div>
    </section>
  );
}
