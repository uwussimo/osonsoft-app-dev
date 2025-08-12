import { ArrowRight, Star, Clock, Rocket, Zap } from "lucide-react";

const features = [
  {
    icon: Star,
    title: "Exceptional Quality",
    description:
      "Every pixel crafted to perfection, every interaction thoughtfully designed.",
    color: "#1D1D1F",
    metric: "5.0 Rating",
  },
  {
    icon: Clock,
    title: "Lightning Fast",
    description: "From concept to App Store in just 14 days. No compromises.",
    color: "#1D1D1F",
    metric: "14 Days",
  },
  {
    icon: Rocket,
    title: "Built to Scale",
    description:
      "Architecture that grows with your success, from MVP to millions of users.",
    color: "#1D1D1F",
    metric: "100+ Apps",
  },
  {
    icon: Zap,
    title: "Future-Proof",
    description:
      "Using the latest tech stack to ensure your app stays ahead of the curve.",
    color: "#1D1D1F",
    metric: "Latest Tech",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#F5F5F7]" />

      <div className="relative container mx-auto max-w-[980px] px-6">
        {/* Section header */}
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-[40px] lg:text-[48px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
            Designed for speed.
            <br />
            Built for success.
          </h2>
          <p className="text-[19px] lg:text-[21px] text-[#86868B] max-w-[600px] mx-auto">
            We combine Silicon Valley expertise with startup agility to deliver
            exceptional results.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Feature header */}
              <div className="flex items-start gap-6 mb-6">
                <div className="h-12 w-12 rounded-2xl flex items-center justify-center bg-[#1D1D1F]">
                  <feature.icon
                    className="h-6 w-6 text-white"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h3 className="text-[21px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-[17px] text-[#86868B]">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Feature metric */}
              <div className="flex items-center justify-between">
                <span className="text-[28px] font-semibold text-[#1D1D1F] tracking-[-0.015em]">
                  {feature.metric}
                </span>
                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-[#1D1D1F] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight
                    className="h-4 w-4 text-white"
                    strokeWidth={1.5}
                  />
                </div>
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 border border-[#86868B]/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
