"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Services", href: "/services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-[#86868B]/10"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-[1024px]">
        <div className="flex items-center justify-between h-[48px] px-6">
          {/* Logo */}
          <Link
            href="/"
            className="text-[19px] font-semibold text-[#1D1D1F] tracking-[-0.015em]"
          >
            osonsoft
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-[12px] font-medium transition-colors duration-300 ${
                  pathname === item.href
                    ? "text-[#1D1D1F]"
                    : "text-[#86868B] hover:text-[#1D1D1F]"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="h-4 w-[1px] bg-[#86868B]/10" />
            <Link
              href="tel:+1234567890"
              className="flex items-center gap-2 text-[12px] font-medium text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
            >
              <Phone className="h-3 w-3" />
              (234) 567-890
            </Link>
            <Button size="sm" className="h-9 text-[12px] font-medium">
              Get Estimate
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-8 h-8 flex items-center justify-center text-[#1D1D1F] transition-opacity"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? (
              <X size={24} strokeWidth={1.5} />
            ) : (
              <Menu size={24} strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden fixed inset-x-0 top-[48px] bg-white/80 backdrop-blur-xl border-b border-[#86868B]/10 transition-all duration-300 ${
            isOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="container mx-auto max-w-[1024px] px-6 py-4">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-[15px] font-medium transition-colors duration-300 ${
                    pathname === item.href
                      ? "text-[#1D1D1F]"
                      : "text-[#86868B] hover:text-[#1D1D1F]"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="h-[1px] w-full bg-[#86868B]/10 my-2" />
              <Link
                href="tel:+1234567890"
                className="flex items-center gap-2 text-[15px] font-medium text-[#86868B] hover:text-[#1D1D1F] transition-colors duration-300"
              >
                <Phone className="h-4 w-4" />
                (234) 567-890
              </Link>
              <Button className="w-full text-[15px] font-medium mt-2">
                Get Estimate
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
