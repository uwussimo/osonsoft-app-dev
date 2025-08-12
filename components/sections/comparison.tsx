import { Check } from "lucide-react";

const comparisonData = [
  {
    aspect: "Development Timeline",
    traditional: "6+ months of back and forth",
    osonsoft: "2-week sprints, 3-week delivery",
    description: "Ship your product 6x faster without compromising quality.",
  },
  {
    aspect: "Project Planning",
    traditional: "Weeks of meetings and proposals",
    osonsoft: "48-hour detailed scope delivery",
    description: "Start building while others are still planning.",
  },
  {
    aspect: "Development Team",
    traditional: "Overseas team, language barriers",
    osonsoft: "US-based senior developers",
    description: "Direct communication. No middlemen. No delays.",
  },
  {
    aspect: "Project Management",
    traditional: "Multiple layers of management",
    osonsoft: "Direct access to product experts",
    description: "Talk directly to the people building your product.",
  },
];

export function Comparison() {
  return (
    <section className="relative py-32 lg:py-40 bg-[#F5F5F7] overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5F5F7]" />

      <div className="container relative mx-auto max-w-[980px] px-6">
        {/* Section header - Apple style */}
        <div className="text-center mb-24">
          <h2 className="text-[48px] lg:text-[56px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
            The difference is
            <br />
            in the details.
          </h2>
          <p className="text-[21px] lg:text-[24px] text-[#86868B] max-w-[600px] mx-auto leading-tight">
            See why leading startups choose us over traditional agencies.
          </p>
        </div>

        {/* Comparison grid - Apple style */}
        <div className="space-y-12">
          {comparisonData.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white/60 backdrop-blur-xl rounded-3xl p-12 shadow-sm transition-all duration-500 hover:shadow-md"
            >
              {/* Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <div>
                  {/* Aspect title */}
                  <h3 className="text-[28px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-8">
                    {item.aspect}
                  </h3>

                  {/* Comparison table */}
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#1D1D1F]/5 flex items-center justify-center mt-1">
                        <span className="w-2 h-0.5 bg-[#1D1D1F]" />
                      </div>
                      <div>
                        <div className="text-[17px] text-[#1D1D1F] font-medium mb-1">
                          Traditional Agency
                        </div>
                        <div className="text-[15px] text-[#86868B]">
                          {item.traditional}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#1D1D1F] flex items-center justify-center mt-1">
                        <Check
                          className="h-4 w-4 text-white"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div>
                        <div className="text-[17px] text-[#1D1D1F] font-medium mb-1">
                          Osonsoft
                        </div>
                        <div className="text-[15px] text-[#86868B]">
                          {item.osonsoft}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="lg:border-l lg:border-[#1D1D1F]/[0.08] lg:pl-12">
                  <div className="text-[19px] text-[#1D1D1F] leading-relaxed">
                    {item.description}
                  </div>
                </div>
              </div>

              {/* Card border */}
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#1D1D1F]/[0.08]" />
            </div>
          ))}
        </div>

        {/* Bottom caption - Apple style */}
        <div className="mt-12 text-center">
          <p className="text-[21px] text-[#1D1D1F] font-semibold mb-2">
            Ready to build something amazing?
          </p>
          <p className="text-[17px] text-[#86868B]">
            Get your proposal in 48 hours and start building tomorrow.
          </p>
        </div>
      </div>
    </section>
  );
}
