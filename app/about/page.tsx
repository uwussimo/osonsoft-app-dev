import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const stats = [
  { value: "100+", label: "Apps Launched" },
  { value: "14", label: "Days Average" },
  { value: "5.0", label: "Client Rating" },
  { value: "98%", label: "Client Retention" },
];

const values = [
  {
    title: "Speed Without Compromise",
    description:
      "We believe in rapid development without sacrificing quality. Our proven process delivers exceptional results in record time.",
  },
  {
    title: "Client-First Approach",
    description:
      "Direct communication with our development team ensures your vision is understood and executed precisely.",
  },
  {
    title: "Technical Excellence",
    description:
      "We stay ahead of technology trends to build future-proof solutions that scale with your success.",
  },
];

const team = [
  {
    name: "Alex Chen",
    role: "Founder & CEO",
    image: "/team/alex.jpg",
  },
  {
    name: "Sarah Johnson",
    role: "Head of Product",
    image: "/team/sarah.jpg",
  },
  {
    name: "Michael Park",
    role: "Technical Director",
    image: "/team/michael.jpg",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F5F5F7]">
      {/* Header */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5F5F7]" />

        <div className="container relative mx-auto max-w-[980px] px-6">
          <div className="max-w-[600px]">
            <h1 className="text-[48px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
              About Us
            </h1>
            <p className="text-[21px] text-[#86868B] leading-tight">
              We&apos;re a team of product experts helping ambitious companies
              build exceptional apps.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-16">
        <div className="container mx-auto max-w-[980px] px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="relative group">
                <Card className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-xl p-8 text-center">
                  <div className="text-[40px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-[17px] text-[#86868B]">{stat.label}</div>
                </Card>
                <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#1D1D1F]/[0.08]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-[980px] px-6">
          <h2 className="text-[40px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-16 text-center">
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="relative group">
                <Card className="relative overflow-hidden rounded-3xl bg-[#F5F5F7]/60 backdrop-blur-xl p-8 h-full">
                  <h3 className="text-[24px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-4">
                    {value.title}
                  </h3>
                  <p className="text-[17px] text-[#86868B]">
                    {value.description}
                  </p>
                </Card>
                <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#1D1D1F]/[0.08]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-[980px] px-6">
          <h2 className="text-[40px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-16 text-center">
            Our Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="relative group">
                <Card className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-xl">
                  <div className="relative h-[320px] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8 text-center">
                    <h3 className="text-[21px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-2">
                      {member.name}
                    </h3>
                    <p className="text-[15px] text-[#86868B]">{member.role}</p>
                  </div>
                </Card>
                <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#1D1D1F]/[0.08]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto max-w-[980px] px-6">
          <div className="relative group">
            <Card className="relative overflow-hidden rounded-3xl bg-[#1D1D1F] p-12 text-center">
              <h2 className="text-[32px] font-semibold tracking-[-0.015em] text-white mb-6">
                Ready to build something amazing?
              </h2>
              <p className="text-[19px] text-white/60 mb-8 max-w-[500px] mx-auto">
                Get your proposal in 48 hours and start building next week.
              </p>
              <Button className="h-11 px-6 bg-white text-[#1D1D1F] hover:bg-white/90 text-[15px] font-medium">
                Get Your Proposal
                <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
              </Button>
            </Card>
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/[0.08]" />
          </div>
        </div>
      </section>
    </div>
  );
}
