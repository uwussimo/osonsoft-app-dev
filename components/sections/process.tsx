import { Phone, FileText, Code as CodeIcon, Rocket } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Initial Call",
    description:
      "We'll meet to discuss your project goals and ensure we have the right team for your needs.",
    timing: "Day 1",
    color: "#1D1D1F",
  },
  {
    icon: FileText,
    title: "Discovery Phase",
    description:
      "We'll provide a project-based cost and commit to that budget and timeline until completion.",
    timing: "Day 2-3",
    color: "#1D1D1F",
  },
  {
    icon: CodeIcon,
    title: "Development",
    description:
      "Our team meticulously develops your app with daily updates and iterative improvements.",
    timing: "Weeks 2-9",
    color: "#1D1D1F",
  },
  {
    icon: Rocket,
    title: "App Launch",
    description:
      "We handle the entire launch process, ensuring your app goes live smoothly on all platforms.",
    timing: "Week 3",
    color: "#1D1D1F",
  },
];

export function Process() {
  return (
    <section className="relative py-32 lg:py-40 bg-white overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5F5F7] to-white" />

      <div className="container relative mx-auto max-w-[980px] px-6">
        {/* Section header - Apple style */}
        <div className="text-center mb-24">
          <h2 className="text-[48px] lg:text-[56px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
            How we work.
          </h2>
          <p className="text-[21px] lg:text-[24px] text-[#86868B] max-w-[600px] mx-auto leading-tight">
            A streamlined process that delivers quality at unprecedented speed.
          </p>
        </div>

        {/* Process grid - 2x2 layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative transform transition-all duration-500 hover:-translate-y-1"
            >
              {/* Process card */}
              <div className="relative overflow-hidden rounded-3xl bg-[#F5F5F7] h-full">
                <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent" />

                {/* Content */}
                <div className="relative p-10 lg:p-12">
                  {/* Step number */}
                  <div className="absolute top-8 right-8 text-[56px] font-bold text-black/[0.03]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Icon */}
                  <div className="mb-8">
                    <div className="h-16 w-16 rounded-[24px] bg-[#1D1D1F] flex items-center justify-center">
                      <step.icon
                        className="h-8 w-8 text-white"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  {/* Timing badge */}
                  <div className="inline-flex h-8 items-center rounded-full bg-black/5 px-4 text-[14px] font-medium text-[#1D1D1F] mb-6">
                    {step.timing}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-[28px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-4">
                    {step.title}
                  </h3>
                  <p className="text-[17px] text-[#86868B] leading-relaxed">
                    {step.description}
                  </p>

                  {/* Bottom highlight */}
                  <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#1D1D1F]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Card border */}
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#1D1D1F]/[0.08]" />
            </div>
          ))}
        </div>

        {/* Bottom caption - Apple style */}
        <p className="text-center text-[14px] text-[#86868B] mt-12">
          Our proven delivery system has successfully launched over 100 apps.
        </p>
      </div>
    </section>
  );
}
