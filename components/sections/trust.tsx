const stats = [
  {
    value: "14",
    unit: "Days",
    description: "From concept to App Store.",
    detail: "Industry average is 97 days.",
  },
  {
    value: "5.0",
    unit: "Rating",
    description: "From verified enterprise clients.",
    detail: "Across 100+ app launches.",
  },
  {
    value: "24/7",
    unit: "Support",
    description: "Dedicated development team.",
    detail: "Direct access. No middlemen.",
  },
];

export function Trust() {
  return (
    <section className="relative py-32 lg:py-40 bg-[#F5F5F7] overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5F5F7]" />

      <div className="container relative mx-auto max-w-[980px] px-6">
        {/* Main headline - Apple style */}
        <div className="text-center mb-24">
          <h2 className="text-[48px] lg:text-[56px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-6">
            Built on trust.
            <br />
            Proven by results.
          </h2>
          <p className="text-[21px] lg:text-[24px] text-[#86868B] max-w-[600px] mx-auto leading-tight">
            We don&apos;t just build apps. We build trust through consistent,
            exceptional delivery.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="relative group">
              {/* Card with Apple-style gradient */}
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_2px_4px_rgba(0,0,0,0.04)]">
                <div className="absolute inset-0 bg-gradient-to-b from-white to-[#F5F5F7] opacity-50" />

                {/* Content */}
                <div className="relative p-10 lg:p-12">
                  {/* Main stat */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-[56px] lg:text-[64px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                      {stat.value}
                    </span>
                    <span className="text-[21px] text-[#86868B]">
                      {stat.unit}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-[19px] font-semibold text-[#1D1D1F] mb-2">
                    {stat.description}
                  </p>
                  <p className="text-[17px] text-[#86868B]">{stat.detail}</p>

                  {/* Bottom highlight */}
                  <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#1D1D1F]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#1D1D1F]/[0.08]" />
            </div>
          ))}
        </div>

        {/* Bottom caption - Apple style */}
        <p className="text-center text-[14px] text-[#86868B] mt-12">
          Based on data from over 100 enterprise app launches in 2023.
        </p>
      </div>
    </section>
  );
}
