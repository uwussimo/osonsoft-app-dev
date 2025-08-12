"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { IntegrationsFilter } from "./integrations-filter";

const BASE_URL =
  "https://raw.githubusercontent.com/gilbarbara/logos/main/logos";

const integrations = [
  {
    category: "Startup Essentials",
    items: [
      {
        name: "Supabase",
        logo: `${BASE_URL}/supabase.svg`,
        description: "Open source Firebase alternative",
      },
      {
        name: "Resend",
        logo: `${BASE_URL}/resend.svg`,
        description: "Modern email API platform",
      },
      {
        name: "Clerk",
        logo: `${BASE_URL}/clerk.svg`,
        description: "Authentication & user management",
      },
      {
        name: "Upstash",
        logo: `${BASE_URL}/upstash.svg`,
        description: "Serverless Redis & Kafka",
      },
      {
        name: "PlanetScale",
        logo: `${BASE_URL}/planetscale.svg`,
        description: "Serverless MySQL platform",
      },
      {
        name: "Railway",
        logo: `${BASE_URL}/railway.svg`,
        description: "Instant deployment platform",
      },
    ],
  },
  {
    category: "Mobile & Cross-platform",
    items: [
      {
        name: "Expo",
        logo: `${BASE_URL}/expo-icon.svg`,
        description: "Rapid React Native development",
      },
      {
        name: "React Native",
        logo: `${BASE_URL}/react.svg`,
        description: "Native mobile apps",
      },
      {
        name: "App Store",
        logo: `${BASE_URL}/apple-app-store.svg`,
        description: "iOS distribution",
      },
      {
        name: "Google Play",
        logo: `${BASE_URL}/google-play-icon.svg`,
        description: "Android distribution",
      },
      {
        name: "Firebase",
        logo: `${BASE_URL}/firebase-icon.svg`,
        description: "Mobile backend & analytics",
      },
      {
        name: "OneSignal",
        logo: `${BASE_URL}/onesignal.svg`,
        description: "Push notifications",
      },
    ],
  },
  {
    category: "Web Development",
    items: [
      {
        name: "Next.js",
        logo: `${BASE_URL}/nextjs-icon.svg`,
        description: "React framework for production",
      },
      {
        name: "React",
        logo: `${BASE_URL}/react.svg`,
        description: "UI development",
      },
      {
        name: "Tailwind CSS",
        logo: `${BASE_URL}/tailwindcss-icon.svg`,
        description: "Utility-first CSS",
      },
      {
        name: "TypeScript",
        logo: `${BASE_URL}/typescript-icon.svg`,
        description: "Type-safe JavaScript",
      },
      {
        name: "Vercel",
        logo: `${BASE_URL}/vercel-icon.svg`,
        description: "Deployment platform",
      },
      {
        name: "Cloudflare",
        logo: `${BASE_URL}/cloudflare-icon.svg`,
        description: "CDN & security",
      },
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      {
        name: "NestJS",
        logo: `${BASE_URL}/nestjs.svg`,
        description: "Node.js framework",
      },
      {
        name: "Express",
        logo: `${BASE_URL}/express.svg`,
        description: "Web framework for Node.js",
      },
      {
        name: "Node.js",
        logo: `${BASE_URL}/nodejs-icon.svg`,
        description: "JavaScript runtime",
      },
      {
        name: "PostgreSQL",
        logo: `${BASE_URL}/postgresql.svg`,
        description: "Relational database",
      },
      {
        name: "MongoDB",
        logo: `${BASE_URL}/mongodb.svg`,
        description: "NoSQL database",
      },
      {
        name: "Redis",
        logo: `${BASE_URL}/redis.svg`,
        description: "In-memory database",
      },
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      {
        name: "OpenAI",
        logo: `${BASE_URL}/openai.svg`,
        description: "GPT-4, DALL·E, Whisper APIs",
      },
      {
        name: "Claude",
        logo: `${BASE_URL}/claude-icon.svg`,
        description: "Claude 3 Opus & Sonnet",
      },
      {
        name: "Hugging Face",
        logo: `${BASE_URL}/hugging-face-icon.svg`,
        description: "100K+ ML models & APIs",
      },
      {
        name: "Stability AI",
        logo: `${BASE_URL}/stability-ai.svg`,
        description: "Stable Diffusion & more",
      },
      {
        name: "Midjourney",
        logo: `${BASE_URL}/midjourney.svg`,
        description: "Advanced image generation",
      },
      {
        name: "Replicate",
        logo: `${BASE_URL}/replicate.svg`,
        description: "AI model deployment",
      },
      {
        name: "Cohere",
        logo: `${BASE_URL}/cohere.svg`,
        description: "Embeddings & RAG",
      },
      {
        name: "Pinecone",
        logo: `${BASE_URL}/pinecone.svg`,
        description: "Vector database for AI",
      },
      {
        name: "LangChain",
        logo: `${BASE_URL}/langchain.svg`,
        description: "LLM application framework",
      },
      {
        name: "Vercel AI SDK",
        logo: `${BASE_URL}/vercel-icon.svg`,
        description: "AI streaming & deployment",
      },
      {
        name: "Google AI",
        logo: `${BASE_URL}/google-gemini.svg`,
        description: "Gemini Pro & Ultra",
      },
      {
        name: "Azure OpenAI",
        logo: `${BASE_URL}/azure.svg`,
        description: "Enterprise AI solutions",
      },
    ],
  },
  {
    category: "DevOps & Cloud",
    items: [
      {
        name: "Docker",
        logo: `${BASE_URL}/docker-icon.svg`,
        description: "Containerization",
      },
      {
        name: "GitHub Actions",
        logo: `${BASE_URL}/github-actions.svg`,
        description: "CI/CD automation",
      },
      {
        name: "AWS",
        logo: `${BASE_URL}/aws.svg`,
        description: "Cloud infrastructure",
      },
      {
        name: "Digital Ocean",
        logo: `${BASE_URL}/digital-ocean-icon.svg`,
        description: "Cloud platform",
      },
      {
        name: "Kubernetes",
        logo: `${BASE_URL}/kubernetes.svg`,
        description: "Container orchestration",
      },
      {
        name: "Terraform",
        logo: `${BASE_URL}/terraform.svg`,
        description: "Infrastructure as code",
      },
    ],
  },
  {
    category: "Analytics & Monitoring",
    items: [
      {
        name: "Mixpanel",
        logo: `${BASE_URL}/mixpanel.svg`,
        description: "Product analytics",
      },
      {
        name: "Sentry",
        logo: `${BASE_URL}/sentry-icon.svg`,
        description: "Error tracking",
      },
      {
        name: "DataDog",
        logo: `${BASE_URL}/datadog-icon.svg`,
        description: "Performance monitoring",
      },
      {
        name: "Segment",
        logo: `${BASE_URL}/segment.svg`,
        description: "Customer data platform",
      },
      {
        name: "PostHog",
        logo: `${BASE_URL}/posthog.svg`,
        description: "Product analytics",
      },
    ],
  },
  {
    category: "CRM & Business",
    items: [
      {
        name: "Salesforce",
        logo: `${BASE_URL}/salesforce.svg`,
        description: "CRM integration",
      },
      {
        name: "HubSpot",
        logo: `${BASE_URL}/hubspot.svg`,
        description: "Marketing automation",
      },
      {
        name: "Stripe",
        logo: `${BASE_URL}/stripe.svg`,
        description: "Payments",
      },
      {
        name: "Twilio",
        logo: `${BASE_URL}/twilio.svg`,
        description: "Communications",
      },
      {
        name: "Intercom",
        logo: `${BASE_URL}/intercom-icon.svg`,
        description: "Customer messaging",
      },
      {
        name: "Zendesk",
        logo: `${BASE_URL}/zendesk.svg`,
        description: "Customer support",
      },
    ],
  },
];

export function Integrations() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredIntegrations = useMemo(() => {
    return integrations
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          const matchesSearch =
            !searchQuery ||
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase());

          const matchesCategory =
            activeCategory === "all" || category.category === activeCategory;

          return matchesSearch && matchesCategory;
        }),
      }))
      .filter((category) => category.items.length > 0);
  }, [activeCategory, searchQuery]);

  return (
    <section className="py-24 overflow-hidden bg-[#F5F5F7]">
      <div className="container mx-auto max-w-[980px] px-6">
        {/* <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-[48px] leading-[1.1] font-semibold tracking-[-0.015em] mb-4">
            Seamless Integrations
          </h2>
          <p className="text-[21px] leading-[1.4] text-[#86868B] max-w-[580px]">
            Connect your app with the tools you already use. We support
            integrations with leading platforms and services.
          </p>
        </div> */}

        <IntegrationsFilter
          categories={integrations.map((cat) => cat.category)}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
        />

        <div className="space-y-16">
          {filteredIntegrations.map((category) => (
            <div key={category.category}>
              <h3 className="text-[28px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-8">
                {category.category}
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="group relative bg-white rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="w-24 h-24 mb-6 relative">
                        <div className="absolute inset-0 rounded-2xl bg-[#F5F5F7] group-hover:bg-[#FAFAFA] transition-colors duration-300" />
                        <Image
                          src={item.logo}
                          alt={item.name}
                          fill
                          className="object-contain p-4"
                          priority={true}
                        />
                      </div>
                      <h4 className="text-[19px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-2">
                        {item.name}
                      </h4>
                      <p className="text-[15px] text-[#86868B]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
