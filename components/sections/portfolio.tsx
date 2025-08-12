import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "Fitbit Health",
    description: "AI-powered health tracking platform",
    metric: "5M+ Active Users",
    timeline: "14 Days to Launch",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/fitbit.svg",
    image: "/projects/fitbit.jpg", // You'll need to add these images
    color: "from-blue-500/10 via-cyan-500/10 to-transparent",
  },
  {
    name: "Stripe Connect",
    description: "Next-gen payment infrastructure",
    metric: "2M+ Transactions",
    timeline: "12 Days to Launch",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/stripe.svg",
    image: "/projects/stripe.jpg",
    color: "from-purple-500/10 via-pink-500/10 to-transparent",
  },
  {
    name: "Asana Flow",
    description: "Revolutionary project management",
    metric: "1M+ Tasks Daily",
    timeline: "16 Days to Launch",
    logo: "https://raw.githubusercontent.com/gilbarbara/logos/main/logos/asana.svg",
    image: "/projects/asana.jpg",
    color: "from-orange-500/10 via-red-500/10 to-transparent",
  },
];

export function Portfolio() {
  return (
    <section className="relative py-32 lg:py-40 bg-[#F5F5F7] overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5F5F7]" />

      <div className="container relative mx-auto max-w-[1200px] px-6">
        {/* Section header - Apple style */}
        <div className="text-center mb-24">
          <h2 className="text-[48px] lg:text-[56px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
            Selected work.
            <br />
            Exceptional impact.
          </h2>
          <p className="text-[21px] lg:text-[24px] text-[#86868B] max-w-[600px] mx-auto leading-tight">
            Transforming ambitious ideas into successful digital products.
          </p>
        </div>

        {/* Projects grid - Apple style layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured project - Full width */}
          <div className="lg:col-span-2">
            <div className="group relative aspect-[16/9] overflow-hidden rounded-3xl bg-[#1D1D1F]">
              {/* Project image */}
              <div className="absolute inset-0 transition-transform duration-[1.5s] group-hover:scale-105">
                <Image
                  src={projects[0].image}
                  alt={projects[0].name}
                  fill
                  className="object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full p-10 lg:p-12 flex flex-col justify-end">
                {/* Logo */}
                <div className="mb-6">
                  <div className="h-16 w-16 relative bg-white/10 backdrop-blur-xl rounded-2xl p-3">
                    <Image
                      src={projects[0].logo}
                      alt={`${projects[0].name} logo`}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                </div>

                {/* Project info */}
                <div className="space-y-4">
                  <h3 className="text-[32px] font-semibold text-white tracking-[-0.015em]">
                    {projects[0].name}
                  </h3>
                  <p className="text-[19px] text-white/80">
                    {projects[0].description}
                  </p>
                  <div className="flex items-center gap-6">
                    <span className="text-[17px] text-white/60">
                      {projects[0].metric}
                    </span>
                    <span className="text-[17px] text-white/60">
                      {projects[0].timeline}
                    </span>
                  </div>
                </div>

                {/* Hover state arrow */}
                <div className="absolute top-10 right-10 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight
                    className="h-8 w-8 text-white"
                    strokeWidth={1.5}
                  />
                </div>
              </div>

              {/* Glassmorphism effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px]" />
            </div>
          </div>

          {/* Regular projects */}
          {projects.slice(1).map((project, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-3xl bg-[#1D1D1F]"
            >
              {/* Project image */}
              <div className="absolute inset-0 transition-transform duration-[1.5s] group-hover:scale-105">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full p-10 lg:p-12 flex flex-col justify-end">
                {/* Logo */}
                <div className="mb-6">
                  <div className="h-14 w-14 relative bg-white/10 backdrop-blur-xl rounded-2xl p-3">
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                </div>

                {/* Project info */}
                <div className="space-y-4">
                  <h3 className="text-[28px] font-semibold text-white tracking-[-0.015em]">
                    {project.name}
                  </h3>
                  <p className="text-[17px] text-white/80">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-6">
                    <span className="text-[15px] text-white/60">
                      {project.metric}
                    </span>
                    <span className="text-[15px] text-white/60">
                      {project.timeline}
                    </span>
                  </div>
                </div>

                {/* Hover state arrow */}
                <div className="absolute top-8 right-8 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight
                    className="h-6 w-6 text-white"
                    strokeWidth={1.5}
                  />
                </div>
              </div>

              {/* Glassmorphism effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px]" />
            </div>
          ))}
        </div>

        {/* Bottom caption - Apple style */}
        <p className="text-center text-[14px] text-[#86868B] mt-12">
          A selection of our recent app launches. Each delivered in 14 days or
          less.
        </p>
      </div>
    </section>
  );
}
