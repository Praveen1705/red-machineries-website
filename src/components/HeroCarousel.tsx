"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function HeroCarousel() {
  const slides = siteConfig.heroSlides;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  const slide = slides[current];

  return (
    <section className="relative bg-oxford-900 text-white overflow-hidden">
      {/* Background Image Slide */}
      <div className="relative min-h-[520px] sm:min-h-[580px] flex items-center">
        <img
          src={slide.image}
          alt={slide.headline}
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-oxford-950/90 via-oxford-900/75 to-oxford-900/30" />

        {/* Slide Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-crimson-600/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white mb-5">
              {slide.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
              {slide.headline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-oxford-100 leading-relaxed">
              {slide.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={slide.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-md bg-crimson-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-crimson-700 transition-colors"
              >
                {slide.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={slide.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                {slide.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-oxford-950/60 text-white border border-white/20 hover:bg-crimson-600 transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-oxford-950/60 text-white border border-white/20 hover:bg-crimson-600 transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === current ? "w-8 bg-crimson-500" : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
