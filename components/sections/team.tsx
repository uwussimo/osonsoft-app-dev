"use client";

import { Github, Linkedin, Twitter, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { TeamModal } from "@/components/ui/team-modal";
import type { TeamMember } from "@/types/team";

const founder = {
  name: "Yusuf Abdurakhimov",
  role: "Founder & CEO",
  image: "/team/founder.jpg",
  bio: "Visionary tech leader with a passion for innovation. Building the future of software development.",
  social: {
    twitter: "https://twitter.com/usufkhalid",
    linkedin: "https://linkedin.com/in/usufkhalid",
    github: "https://github.com/usufkhalid",
  },
};

const team: TeamMember[] = [
  {
    name: "Alex Turner",
    role: "Lead Frontend Engineer",
    image: "/team/alex.jpg",
    bio: "React expert. Building beautiful, performant interfaces.",
  },
  {
    name: "Sarah Chen",
    role: "UI/UX Director",
    image: "/team/sarah.jpg",
    bio: "Creating intuitive, delightful user experiences.",
  },
  {
    name: "James Wilson",
    role: "Backend Architect",
    image: "/team/james.jpg",
    bio: "Scalable systems expert. AWS certified.",
  },
  {
    name: "Maya Patel",
    role: "Mobile Lead",
    image: "/team/maya.jpg",
    bio: "Native app wizard. iOS & Android expert.",
  },
  {
    name: "David Kim",
    role: "DevOps Engineer",
    image: "/team/david.jpg",
    bio: "CI/CD master. Infrastructure automation.",
  },
  {
    name: "Emma Liu",
    role: "Product Manager",
    image: "/team/emma.jpg",
    bio: "Strategic product development & roadmapping.",
  },
  {
    name: "Carlos Rodriguez",
    role: "Full Stack Developer",
    image: "/team/carlos.jpg",
    bio: "End-to-end application development.",
  },
  {
    name: "Nina Williams",
    role: "QA Lead",
    image: "/team/nina.jpg",
    bio: "Quality assurance & testing automation.",
  },
  {
    name: "Tom Anderson",
    role: "System Architect",
    image: "/team/tom.jpg",
    bio: "Complex systems design & implementation.",
  },
  {
    name: "Sophia Martinez",
    role: "Frontend Developer",
    image: "/team/sophia.jpg",
    bio: "Modern web technologies specialist.",
  },
  {
    name: "Ryan Chang",
    role: "Backend Developer",
    image: "/team/ryan.jpg",
    bio: "API design & database optimization.",
  },
  {
    name: "Lisa Johnson",
    role: "UX Researcher",
    image: "/team/lisa.jpg",
    bio: "User research & experience optimization.",
  },
  {
    name: "Kevin Park",
    role: "Mobile Developer",
    image: "/team/kevin.jpg",
    bio: "Cross-platform mobile development.",
  },
  {
    name: "Anna Kowalski",
    role: "Frontend Developer",
    image: "/team/anna.jpg",
    bio: "Performance optimization specialist.",
  },
  {
    name: "Michael Brown",
    role: "Backend Developer",
    image: "/team/michael.jpg",
    bio: "Microservices & cloud architecture.",
  },
  {
    name: "Rachel Green",
    role: "UI Designer",
    image: "/team/rachel.jpg",
    bio: "Visual design & brand consistency.",
  },
  {
    name: "Daniel Lee",
    role: "DevOps Engineer",
    image: "/team/daniel.jpg",
    bio: "Cloud infrastructure & security.",
  },
  {
    name: "Julia White",
    role: "Product Designer",
    image: "/team/julia.jpg",
    bio: "User-centered design solutions.",
  },
  {
    name: "Chris Taylor",
    role: "Full Stack Developer",
    image: "/team/chris.jpg",
    bio: "Versatile development across stack.",
  },
  {
    name: "Maria Garcia",
    role: "QA Engineer",
    image: "/team/maria.jpg",
    bio: "Quality assurance & user testing.",
  },
];

export function Team() {
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const executives = [founder, team[0], team[1], team[2]]; // First 4 are executives
  const teamMembers = team.slice(3); // Rest are team members

  return (
    <section className="py-24 overflow-hidden bg-[#F5F5F7]">
      <div className="container mx-auto max-w-[980px] px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-[56px] leading-[1.1] font-semibold tracking-[-0.015em] mb-4">
            Our team
          </h2>
          <p className="text-[21px] leading-[1.4] text-[#86868B] max-w-[580px]">
            We&apos;re a tight-knit team of designers and engineers, passionate
            about crafting exceptional digital experiences.
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
          {/* Founder Card */}
          <div className="md:col-span-7">
            <div className="group relative bg-white rounded-3xl p-10 h-full">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                <div className="w-[120px] h-[120px] relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1D1D1F] to-[#2D2D2F] flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/10" />
                  <div className="w-full h-full flex items-center justify-center text-white text-[28px] font-medium tracking-[-0.015em]">
                    {founder.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                </div>

                <div className="flex-grow text-center md:text-left">
                  <div className="space-y-3">
                    <h3 className="text-[28px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                      {founder.name}
                    </h3>
                    <p className="text-[17px] font-medium text-[#86868B]">
                      {founder.role}
                    </p>
                    <p className="text-[15px] leading-[1.5] text-[#86868B]">
                      {founder.bio}
                    </p>
                  </div>

                  <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
                    <Link
                      href={founder.social.github}
                      className="text-[#1D1D1F] hover:text-[#86868B] transition-colors duration-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={20} strokeWidth={1.5} />
                    </Link>
                    <Link
                      href={founder.social.twitter}
                      className="text-[#1D1D1F] hover:text-[#86868B] transition-colors duration-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Twitter size={20} strokeWidth={1.5} />
                    </Link>
                    <Link
                      href={founder.social.linkedin}
                      className="text-[#1D1D1F] hover:text-[#86868B] transition-colors duration-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin size={20} strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Executive Cards */}
          <div className="md:col-span-5 grid grid-cols-1 gap-6">
            {executives.slice(1).map((executive) => (
              <div
                key={executive.name}
                className="group relative bg-white rounded-2xl p-6"
              >
                <div className="flex items-center gap-5">
                  <div className="w-[72px] h-[72px] relative rounded-xl overflow-hidden bg-gradient-to-br from-[#1D1D1F] to-[#2D2D2F] flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/10" />
                    <div className="w-full h-full flex items-center justify-center text-white text-[19px] font-medium">
                      {executive.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-1">
                      {executive.name}
                    </h3>
                    <p className="text-[14px] font-medium text-[#86868B] mb-2">
                      {executive.role}
                    </p>
                    <p className="text-[14px] leading-[1.5] text-[#86868B] line-clamp-2">
                      {executive.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Team Card */}
        <div
          onClick={() => setIsTeamModalOpen(true)}
          className="group relative bg-white rounded-2xl p-8 transition-all duration-300 hover:bg-[#FAFAFA] cursor-pointer"
        >
          <div className="flex items-center gap-8">
            <div className="w-[88px] h-[88px] relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1D1D1F] to-[#2D2D2F] flex-shrink-0 flex items-center justify-center">
              <Users size={36} className="text-white" />
            </div>

            <div className="flex-grow">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                    Meet Our Dedicated Team
                  </h3>
                  <p className="text-[15px] font-medium text-[#86868B]">
                    20+ Talented Professionals
                  </p>
                </div>
                <div className="text-[#86868B] group-hover:text-[#1D1D1F] transition-colors duration-300">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </div>
              </div>
              <p className="text-[15px] leading-[1.5] text-[#86868B]">
                Our growing team of developers, designers, and specialists work
                together to bring your vision to life.
              </p>
            </div>
          </div>
        </div>

        {/* Team Modal */}
        <TeamModal
          isOpen={isTeamModalOpen}
          onClose={() => setIsTeamModalOpen(false)}
          teamMembers={teamMembers}
        />
      </div>
    </section>
  );
}
