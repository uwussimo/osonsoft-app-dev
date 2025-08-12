import { Code2, Globe, Smartphone, Wrench } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Native iOS and Android apps built with React Native. From concept to App Store in 2 weeks.",
  },
  {
    icon: Globe,
    title: "Web Applications",
    description:
      "Modern, responsive web apps using Next.js. Beautiful interfaces with rock-solid performance.",
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Tailored solutions for your unique needs. APIs, automation, and enterprise applications.",
  },
  {
    icon: Wrench,
    title: "Technical Consulting",
    description:
      "Strategic guidance on architecture, tech stack, and scaling. Expert advice when you need it.",
  },
];

export function Services() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto max-w-[980px] px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-[48px] leading-[1.1] font-semibold tracking-[-0.015em] mb-4">
            More than just apps.
            <br />
            We build digital solutions.
          </h2>
          <p className="text-[21px] leading-[1.4] text-[#86868B] max-w-[600px]">
            From mobile apps to enterprise software, we deliver end-to-end
            solutions that drive real business value.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white/50 backdrop-blur-xl border border-[#86868B]/10 rounded-2xl p-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[#1D1D1F] text-white flex items-center justify-center">
                  <service.icon size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[28px] font-medium tracking-[-0.015em] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[17px] leading-[1.5] text-[#86868B]">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
