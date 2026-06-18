"use client";

import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, Square, ArrowRight } from "lucide-react";
import { Property } from "@/lib/types";

const statusLabel: Record<Property["status"], string> = {
  available: "For Sale",
  new: "New",
  sold: "Sold",
};

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="group block">
      <article className="border border-[#E2DDD5] overflow-hidden">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Status tag */}
          <span className="absolute top-4 left-4 bg-[#1A1A18] text-white text-[11px] font-inter font-medium tracking-wide px-3 py-1">
            {property.type === "rent" ? "For Rent" : statusLabel[property.status]}
          </span>
        </div>

        {/* Content */}
        <div className="p-5 border-t border-[#E2DDD5]">
          <p className="font-cormorant text-2xl font-medium text-ink">
            {property.priceLabel}
          </p>
          <p className="font-inter text-[14px] font-medium text-ink mt-1">
            {property.address}
          </p>
          <div className="flex items-center gap-4 mt-3 text-[13px] font-inter text-slate">
            <span className="flex items-center gap-1">
              <Bed size={14} />
              {property.beds} Bed
            </span>
            <span className="flex items-center gap-1">
              <Bath size={14} />
              {property.baths} Bath
            </span>
            <span className="flex items-center gap-1">
              <Square size={14} />
              {property.sqft.toLocaleString()} sq ft
            </span>
          </div>
          <div className="mt-4 flex items-center gap-1 font-inter text-[13px] font-medium text-slate group-hover:text-gold transition-colors duration-200">
            View Property <ArrowRight size={13} />
          </div>
        </div>
      </article>
    </Link>
  );
}
