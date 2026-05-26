"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-surface-container-lowest dark:bg-primary-container fixed top-0 w-full z-50 border-b border-outline-variant dark:border-primary shadow-sm h-20">
      <div className="flex justify-between items-center h-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <Link href="/" className="text-headline-md font-headline-md text-primary dark:text-primary-fixed uppercase tracking-tight">
          Princeton Overhead Door
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-label-md text-label-md transition-all ${
                  isActive
                    ? "text-primary font-bold border-b-2 border-primary pb-1 hover:bg-surface-container-low"
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        <div className="hidden lg:block">
          <a
            className="bg-on-tertiary-container text-on-primary font-label-md text-label-md px-4 py-2 rounded-DEFAULT hover:bg-tertiary-container transition-colors"
            href="tel:+6097990085"
          >
            Call Now: +6097990085
          </a>
        </div>
        <button
          className="md:hidden text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined text-[32px]">menu</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-surface-container-lowest dark:bg-primary-container border-b border-outline-variant shadow-lg flex flex-col p-4 gap-4">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-label-md text-label-md p-2 rounded ${
                  isActive
                    ? "bg-surface-container-low text-primary font-bold"
                    : "text-on-surface-variant"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <a
            className="bg-on-tertiary-container text-on-primary font-label-md text-label-md px-4 py-3 rounded-DEFAULT text-center mt-2"
            href="tel:+6097990085"
          >
            Call Now: +6097990085
          </a>
        </div>
      )}
    </nav>
  );
}
