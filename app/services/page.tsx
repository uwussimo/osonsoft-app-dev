import {
  Code2,
  Globe,
  Smartphone,
  Wrench,
  Server,
  Brush,
  Gauge,
  Shield,
} from "lucide-react";
import { Integrations } from "@/components/sections/integrations";

const services = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform apps built with React Native. From concept to App Store in 2 weeks.",
    features: [
      "iOS & Android Development",
      "React Native Expertise",
      "Native Performance",
      "App Store Optimization",
      "Push Notifications",
      "Offline Support",
    ],
  },
  {
    icon: Globe,
    title: "Web Applications",
    description:
      "Modern, responsive web apps using Next.js. Beautiful interfaces with rock-solid performance.",
    features: [
      "Next.js Development",
      "React Applications",
      "Progressive Web Apps",
      "Real-time Features",
      "SEO Optimization",
      "Performance Tuning",
    ],
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Scalable and secure backend services built with modern technologies.",
    features: [
      "API Development",
      "Database Design",
      "Cloud Architecture",
      "Microservices",
      "Authentication",
      "Load Balancing",
    ],
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Tailored solutions for your unique business needs and challenges.",
    features: [
      "Enterprise Solutions",
      "Integration Services",
      "Legacy Modernization",
      "Process Automation",
      "Data Analytics",
      "Custom APIs",
    ],
  },
  {
    icon: Brush,
    title: "UI/UX Design",
    description:
      "User-centered design that delivers exceptional digital experiences.",
    features: [
      "User Research",
      "Interface Design",
      "Prototyping",
      "Design Systems",
      "User Testing",
      "Brand Guidelines",
    ],
  },
  {
    icon: Shield,
    title: "Security Services",
    description:
      "Comprehensive security solutions to protect your digital assets.",
    features: [
      "Security Audits",
      "Penetration Testing",
      "Compliance Review",
      "Authentication",
      "Data Encryption",
      "Security Training",
    ],
  },
  {
    icon: Wrench,
    title: "Technical Consulting",
    description:
      "Expert guidance on architecture, tech stack, and scaling strategies.",
    features: [
      "Architecture Review",
      "Tech Stack Selection",
      "Scalability Planning",
      "Code Reviews",
      "Best Practices",
      "Team Training",
    ],
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    description:
      "Enhance your application's speed, reliability, and user experience.",
    features: [
      "Load Testing",
      "Performance Audits",
      "Caching Strategy",
      "Database Tuning",
      "CDN Setup",
      "Monitoring",
    ],
  },
];

export default function Services() {
  return (
    <main className="pt-32 pb-24 bg-[#F5F5F7]">
      <div className="container mx-auto max-w-[980px] px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h1 className="text-[56px] leading-[1.1] font-semibold tracking-[-0.015em] mb-4">
            Our Services
          </h1>
          <p className="text-[21px] leading-[1.4] text-[#86868B] max-w-[580px]">
            Comprehensive software development and consulting services to help
            you build exceptional digital experiences.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white rounded-2xl p-8 transition-all duration-300"
            >
              <div className="flex items-start gap-6 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#1D1D1F] text-white flex items-center justify-center flex-shrink-0">
                  <service.icon size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="text-[24px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-2">
                    {service.title}
                  </h2>
                  <p className="text-[17px] leading-[1.5] text-[#86868B]">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-[15px] text-[#1D1D1F]"
                  >
                    <div className="w-1 h-1 rounded-full bg-[#1D1D1F]" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <a
            href="/estimate"
            className="inline-flex items-center justify-center h-12 px-8 text-[15px] font-medium text-white bg-[#1D1D1F] rounded-full transition-colors duration-300 hover:bg-[#2D2D2F]"
          >
            Get Free Estimate
          </a>
        </div>

        {/* Integrations Section */}
        <Integrations />
      </div>
    </main>
  );
}
