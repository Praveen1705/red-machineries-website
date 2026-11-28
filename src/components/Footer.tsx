import Link from "next/link";
import { Cog, Clock, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { PRODUCT_CATEGORIES } from "@/data/products";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-oxford-900 text-oxford-100 border-t border-oxford-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Summary */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-crimson-600 text-white">
                <Cog className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <span className="block text-base font-bold text-white">
                  Red Machineries
                </span>
                <span className="block text-[11px] uppercase tracking-wider text-oxford-300">
                  &amp; Press Tools
                </span>
              </div>
            </Link>
            <p className="text-sm text-oxford-200 leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-oxford-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Machine Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Machine Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category)}`}
                    className="text-oxford-200 hover:text-white transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Hours & Enquiries */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Enquiries &amp; Hours
            </h3>
            <ul className="space-y-3 text-sm text-oxford-200">
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-crimson-500 mt-0.5 shrink-0" />
                <span>{siteConfig.contact.businessHours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare className="h-4 w-4 text-crimson-500 mt-0.5 shrink-0" />
                <span>
                  Have a machine requirement? Send your specifications through our{" "}
                  <Link
                    href="/contact"
                    className="text-white underline decoration-crimson-500 underline-offset-4 hover:text-crimson-100"
                  >
                    online enquiry form
                  </Link>
                  .
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-oxford-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-oxford-300">
          <p>
            © {year} {siteConfig.companyName}. All rights reserved.
          </p>
          <p>Custom Industrial Machinery · Hydraulic Presses · Turnkey Commissioning</p>
        </div>
      </div>
    </footer>
  );
}
