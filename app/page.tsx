import { Hero } from "@/components/sections/hero";
import { Trust as Features } from "@/components/sections/trust";
import { Process } from "@/components/sections/process";
import { Portfolio } from "@/components/sections/portfolio";
import { Testimonial } from "@/components/sections/testimonial";
import { CTA } from "@/components/sections/cta";
import { Comparison } from "@/components/sections/comparison";
import { Services } from "@/components/sections/services";
import { Team } from "@/components/sections/team";
import { SocialProof } from "@/components/sections/social-proof";
import { IntegrationsCarousel } from "@/components/sections/integrations-carousel";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Portfolio />
      <Process />
      <Comparison />
      <Testimonial />
      <Services />
      <Team />
      <SocialProof />
      <IntegrationsCarousel />
      <CTA />
    </>
  );
}
