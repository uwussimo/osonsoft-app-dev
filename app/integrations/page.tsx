"use client";

import { Integrations } from "@/components/sections/integrations";

export default function IntegrationsPage() {
  return (
    <>
      <div className="pt-32 pb-16 bg-[#F5F5F7]">
        <div className="container mx-auto max-w-[980px] px-6">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[80px] leading-[1.1] font-semibold tracking-[-0.015em] mb-6 text-[#1D1D1F]">
              Integrations
            </h1>
            <p className="text-[28px] leading-[1.4] text-[#86868B] max-w-[680px]">
              Connect your app with powerful tools and services. Build better,
              ship faster, and scale with confidence.
            </p>
          </div>
        </div>
      </div>
      <Integrations />
    </>
  );
}
