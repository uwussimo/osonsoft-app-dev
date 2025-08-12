import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About", href: "#" },
    { name: "Process", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
  ],
  services: [
    { name: "Mobile Apps", href: "#" },
    { name: "Web Apps", href: "#" },
    { name: "Custom Software", href: "#" },
    { name: "Staff Augmentation", href: "#" },
  ],
  legal: [
    { name: "Privacy", href: "#" },
    { name: "Terms", href: "#" },
    { name: "Security", href: "#" },
    { name: "Sitemap", href: "#" },
  ],
  social: [
    { name: "Twitter", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "GitHub", href: "#" },
    { name: "Dribbble", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-white">
      {/* Main footer */}
      <div className="container mx-auto max-w-[1024px] px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="text-[28px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-4">
              osonsoft
            </div>
            <p className="text-[17px] text-[#86868B] mb-8 max-w-[400px]">
              We transform ideas into exceptional mobile apps in record time.
              Silicon Valley expertise with startup agility.
            </p>
            <div className="space-y-4">
              <a
                href="mailto:hello@osonsoft.com"
                className="flex items-center gap-3 text-[15px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                hello@osonsoft.com
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center gap-3 text-[15px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                +1 (234) 567-890
              </a>
              <div className="flex items-center gap-3 text-[15px] text-[#86868B]">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
                San Francisco, CA
              </div>
            </div>
          </div>

          {/* Links columns */}
          <div>
            <h3 className="text-[12px] font-semibold text-[#1D1D1F] uppercase tracking-wider mb-6">
              Company
            </h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[15px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold text-[#1D1D1F] uppercase tracking-wider mb-6">
              Services
            </h3>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[15px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold text-[#1D1D1F] uppercase tracking-wider mb-6">
              Connect
            </h3>
            <ul className="space-y-4">
              {footerLinks.social.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[15px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="border-t border-[#86868B]/10">
        <div className="container mx-auto max-w-[1024px] px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-[12px] text-[#86868B]">
              © {new Date().getFullYear()} Osonsoft. All rights reserved.
            </div>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[12px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
