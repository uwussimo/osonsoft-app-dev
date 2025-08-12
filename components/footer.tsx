import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About", href: "/about" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
  ],
  services: [
    { name: "Mobile Apps", href: "/services#mobile" },
    { name: "Web Apps", href: "/services#web" },
    { name: "Custom Software", href: "/services#custom" },
    { name: "Staff Augmentation", href: "/services#staff" },
  ],
  resources: [
    { name: "Documentation", href: "/docs" },
    { name: "Help Center", href: "/help" },
    { name: "Privacy", href: "/privacy" },
    { name: "Terms", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#86868B]/10">
      <div className="container mx-auto max-w-[1024px] px-6">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="text-[28px] font-semibold text-[#1D1D1F] tracking-[-0.015em] mb-4 block"
            >
              osonsoft
            </Link>
            <p className="text-[15px] text-[#86868B] mb-8 max-w-[320px]">
              We transform ideas into exceptional mobile apps in record time.
              Silicon Valley expertise with startup agility.
            </p>
            <div className="space-y-4">
              <Link
                href="mailto:hello@osonsoft.com"
                className="flex items-center gap-3 text-[14px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                hello@osonsoft.com
              </Link>
              <Link
                href="tel:+1234567890"
                className="flex items-center gap-3 text-[14px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                +1 (234) 567-890
              </Link>
              <div className="flex items-center gap-3 text-[14px] text-[#86868B]">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
                San Francisco, CA
              </div>
            </div>
          </div>

          {/* Links columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12">
            <div>
              <h3 className="text-[12px] font-semibold text-[#1D1D1F] uppercase tracking-wider mb-6">
                Company
              </h3>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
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
                    <Link
                      href={link.href}
                      className="text-[14px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold text-[#1D1D1F] uppercase tracking-wider mb-6">
                Resources
              </h3>
              <ul className="space-y-4">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="py-6 border-t border-[#86868B]/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-[12px] text-[#86868B]">
              © {new Date().getFullYear()} Osonsoft. All rights reserved.
            </div>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-[12px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[12px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
              >
                Terms of Service
              </Link>
              <Link
                href="/sitemap"
                className="text-[12px] text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
