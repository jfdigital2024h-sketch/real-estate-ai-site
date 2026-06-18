"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { properties } from "@/lib/properties";

const neighborhoods = [...new Set(properties.map((p) => p.neighborhood))];

type SaleFilter = "all" | "sale" | "rent";
type BedsFilter = 0 | 1 | 2 | 3 | 4;

export default function PropertiesPage() {
  const [saleFilter, setSaleFilter] = useState<SaleFilter>("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [beds, setBeds] = useState<BedsFilter>(0);
  const [selectedNeighborhoods, setSelectedNeighborhoods] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (saleFilter !== "all" && p.type !== saleFilter) return false;
      if (minPrice && p.price < Number(minPrice)) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      if (beds > 0 && p.beds < beds) return false;
      if (selectedNeighborhoods.length > 0 && !selectedNeighborhoods.includes(p.neighborhood))
        return false;
      return true;
    });
  }, [saleFilter, minPrice, maxPrice, beds, selectedNeighborhoods]);

  const toggleNeighborhood = (n: string) => {
    setSelectedNeighborhoods((prev) =>
      prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]
    );
  };

  const Filters = () => (
    <div className="flex flex-col gap-8">
      {/* Type */}
      <div>
        <p className="font-inter text-[11px] uppercase tracking-[0.15em] font-medium text-slate mb-3">
          Listing Type
        </p>
        {(["all", "sale", "rent"] as SaleFilter[]).map((t) => (
          <label key={t} className="flex items-center gap-2 cursor-pointer mb-2">
            <input
              type="radio"
              name="type"
              checked={saleFilter === t}
              onChange={() => setSaleFilter(t)}
              className="accent-gold"
            />
            <span className="font-inter text-[14px] text-ink capitalize">
              {t === "all" ? "All" : t === "sale" ? "For Sale" : "For Rent"}
            </span>
          </label>
        ))}
      </div>

      {/* Price */}
      <div>
        <p className="font-inter text-[11px] uppercase tracking-[0.15em] font-medium text-slate mb-3">
          Price Range
        </p>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full border border-[#E2DDD5] px-3 py-2 font-inter text-[13px] text-ink bg-transparent focus:outline-none focus:border-gold"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full border border-[#E2DDD5] px-3 py-2 font-inter text-[13px] text-ink bg-transparent focus:outline-none focus:border-gold"
          />
        </div>
      </div>

      {/* Beds */}
      <div>
        <p className="font-inter text-[11px] uppercase tracking-[0.15em] font-medium text-slate mb-3">
          Bedrooms
        </p>
        <div className="flex flex-wrap gap-2">
          {([0, 1, 2, 3, 4] as BedsFilter[]).map((b) => (
            <button
              key={b}
              onClick={() => setBeds(b)}
              className={`px-3 py-1.5 font-inter text-[13px] border transition-colors ${
                beds === b
                  ? "border-gold bg-gold text-ink"
                  : "border-[#E2DDD5] text-ink hover:border-gold"
              }`}
            >
              {b === 0 ? "Any" : `${b}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Neighborhoods */}
      <div>
        <p className="font-inter text-[11px] uppercase tracking-[0.15em] font-medium text-slate mb-3">
          Neighborhood
        </p>
        <div className="flex flex-col gap-2">
          {neighborhoods.map((n) => (
            <label key={n} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedNeighborhoods.includes(n)}
                onChange={() => toggleNeighborhood(n)}
                className="accent-gold"
              />
              <span className="font-inter text-[14px] text-ink">{n}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Navbar />
      <main className="pt-[72px] min-h-screen bg-cream">
        {/* Header */}
        <div className="border-b border-[#E2DDD5] bg-cream">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12">
            <h1 className="font-cormorant text-[48px] md:text-[64px] font-normal text-ink">
              All Properties
            </h1>
            <p className="font-inter text-[14px] text-slate mt-2">
              Showing {filtered.length} of {properties.length} properties
            </p>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12">
          <div className="flex gap-10">
            {/* Sidebar — desktop */}
            <aside className="hidden lg:block w-64 shrink-0">
              <Filters />
            </aside>

            {/* Mobile filter button */}
            <div className="lg:hidden w-full mb-4">
              <button
                onClick={() => setDrawerOpen(true)}
                className="flex items-center gap-2 font-inter text-[14px] font-medium text-ink border border-[#E2DDD5] px-4 py-2"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>
            </div>

            {/* Results */}
            <div className="flex-1">
              {filtered.length === 0 ? (
                <div className="text-center py-20">
                  <p className="font-cormorant text-[28px] text-ink">No properties match your filters.</p>
                  <p className="font-inter text-[14px] text-slate mt-2">Try adjusting your criteria.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filtered.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div
              className="flex-1 bg-ink/40"
              onClick={() => setDrawerOpen(false)}
            />
            <div className="w-80 bg-cream h-full overflow-y-auto p-8">
              <div className="flex justify-between items-center mb-8">
                <p className="font-inter text-[15px] font-medium text-ink">Filters</p>
                <button onClick={() => setDrawerOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <Filters />
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
