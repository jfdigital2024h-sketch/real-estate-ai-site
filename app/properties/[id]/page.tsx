import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, Square, ChevronRight, ArrowLeft, MapPin, Star } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPropertyById, properties } from "@/lib/properties";
import { InquiryForm } from "./InquiryForm";

export async function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = getPropertyById(id);
  return {
    title: property ? `${property.title} — Meridian` : "Property Not Found",
    description: property?.description,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-[72px] bg-cream min-h-screen">
        {/* Hero image */}
        <div className="relative w-full h-[50vh]">
          <Image
            src={property.image}
            alt={property.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>

        {/* Breadcrumb */}
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-5 border-b border-[#E2DDD5]">
          <nav className="flex items-center gap-2 font-inter text-[13px] text-slate">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <ChevronRight size={13} />
            <Link href="/properties" className="hover:text-gold transition-colors">Properties</Link>
            <ChevronRight size={13} />
            <span className="text-ink">{property.title}</span>
          </nav>
        </div>

        {/* Back link */}
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-6">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 font-inter text-[13px] text-slate hover:text-gold transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Listings
          </Link>
        </div>

        {/* Content */}
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left — Details */}
            <div className="lg:col-span-3">
              <p className="font-inter text-[11px] uppercase tracking-[0.15em] text-gold font-medium">
                {property.neighborhood}
              </p>
              <h1 className="font-cormorant text-[40px] md:text-[56px] font-normal text-ink mt-2 leading-[1.1]">
                {property.title}
              </h1>
              <div className="flex items-center gap-2 mt-3 font-inter text-[14px] text-slate">
                <MapPin size={14} />
                {property.address}
              </div>

              {/* Key stats */}
              <div className="flex flex-wrap gap-6 mt-6 py-6 border-y border-[#E2DDD5]">
                <div className="flex items-center gap-2 font-inter text-[14px] text-ink">
                  <Bed size={16} className="text-gold" />
                  {property.beds} Bedrooms
                </div>
                <div className="flex items-center gap-2 font-inter text-[14px] text-ink">
                  <Bath size={16} className="text-gold" />
                  {property.baths} Bathrooms
                </div>
                <div className="flex items-center gap-2 font-inter text-[14px] text-ink">
                  <Square size={16} className="text-gold" />
                  {property.sqft.toLocaleString()} sq ft
                </div>
              </div>

              {/* Description */}
              <div className="mt-8">
                <h2 className="font-cormorant text-[26px] font-normal text-ink mb-3">About This Property</h2>
                <p className="font-inter text-[16px] leading-[1.7] text-slate">{property.description}</p>
              </div>

              {/* Features */}
              <div className="mt-10">
                <h2 className="font-cormorant text-[26px] font-normal text-ink mb-5">Property Features</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 font-inter text-[14px] text-ink">
                      <Star size={12} className="fill-gold text-gold shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Photo grid */}
              <div className="mt-12">
                <h2 className="font-cormorant text-[26px] font-normal text-ink mb-5">Gallery</h2>
                <div className="grid grid-cols-3 gap-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="relative aspect-[4/3]">
                      <Image
                        src={property.image}
                        alt={`${property.title} view ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 33vw, 20vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Sticky card */}
            <div className="lg:col-span-2">
              <div className="lg:sticky lg:top-[90px]">
                <div className="border border-[#E2DDD5] p-8">
                  <p className="font-cormorant text-[40px] font-medium text-ink">
                    {property.priceLabel}
                  </p>
                  <p className="font-inter text-[12px] uppercase tracking-[0.1em] text-slate mt-1">
                    {property.type === "rent" ? "Per Month" : "Asking Price"}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#E2DDD5] flex flex-col gap-3">
                    <div className="flex justify-between font-inter text-[14px]">
                      <span className="text-slate">Type</span>
                      <span className="text-ink font-medium capitalize">
                        {property.type === "sale" ? "For Sale" : "For Rent"}
                      </span>
                    </div>
                    <div className="flex justify-between font-inter text-[14px]">
                      <span className="text-slate">Status</span>
                      <span className="text-ink font-medium capitalize">{property.status}</span>
                    </div>
                    <div className="flex justify-between font-inter text-[14px]">
                      <span className="text-slate">Neighborhood</span>
                      <span className="text-ink font-medium">{property.neighborhood}</span>
                    </div>
                  </div>

                  {/* Inquiry form */}
                  <div className="mt-8 pt-8 border-t border-[#E2DDD5]">
                    <h3 className="font-cormorant text-[22px] font-normal text-ink mb-5">
                      Request a Viewing
                    </h3>
                    <InquiryForm propertyTitle={property.title} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
