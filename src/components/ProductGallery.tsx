"use client";

import { useState } from "react";
import type { ProductPhoto } from "@/data/products";

interface ProductGalleryProps {
  productName: string;
  photos: ProductPhoto[];
}

export default function ProductGallery({ productName, photos }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = photos[selectedIndex] || photos[0];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-oxford-900 shadow-sm">
        <div className="aspect-[4/3] relative">
          <img
            src={current.src}
            alt={`${productName} — ${current.caption}`}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="bg-oxford-900 px-4 py-2.5 text-xs text-oxford-100 border-t border-oxford-800">
          {current.caption}
        </div>
      </div>

      {photos.length > 1 && (
        <div className="grid grid-cols-3 gap-3">
          {photos.map((photo, index) => (
            <button
              key={`${photo.src}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`overflow-hidden rounded-lg border-2 transition-all text-left ${
                selectedIndex === index
                  ? "border-crimson-600 ring-2 ring-crimson-600/20"
                  : "border-slate-200 opacity-75 hover:opacity-100"
              }`}
            >
              <div className="aspect-[4/3] bg-oxford-900">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="h-full w-full object-cover"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
