"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Cog, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-oxford-800 text-white shadow-md border-b border-oxford-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-crimson-600 text-white shadow-sm group-hover:bg-crimson-500 transition-colors">
              <Cog className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-white">
                Red Machineries
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-oxford-200">
                &amp; Press Tools
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {siteConfig.navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    active
                      ? "bg-oxford-700 text-white border-b-2 border-crimson-500"
                      : "text-oxford-100 hover:bg-oxford-700/60 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="ml-4 inline-flex items-center gap-1.5 rounded-md bg-crimson-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-crimson-700 transition-colors"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-oxford-100 hover:bg-oxford-700 hover:text-white"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-oxford-700 bg-oxford-900 px-4 pt-3 pb-5 space-y-2">
          {siteConfig.navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-md px-3 py-2.5 text-base font-medium ${
                  active
                    ? "bg-oxford-700 text-white"
                    : "text-oxford-100 hover:bg-oxford-800 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-crimson-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-crimson-700"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
