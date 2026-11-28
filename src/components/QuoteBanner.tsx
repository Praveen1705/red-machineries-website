import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface QuoteBannerProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
}

export default function QuoteBanner({
  title = "Ready to Discuss Your Machine Requirement?",
  description = "Share your component drawing, target cycle time, or tonnage requirement and our engineering team will prepare a tailored technical quotation.",
  buttonLabel = "Get a Quote",
  href = "/contact",
}: QuoteBannerProps) {
  return (
    <section className="bg-oxford-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 rounded-2xl bg-oxford-900/70 border border-oxford-700 p-8 sm:p-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {title}
            </h2>
            <p className="mt-3 text-oxford-200 text-base leading-relaxed">
              {description}
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-md bg-crimson-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-crimson-700 transition-colors"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
