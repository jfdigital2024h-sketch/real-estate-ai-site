import { getFeaturedProperties } from "@/lib/properties";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export function FeaturedProperties() {
  const featured = getFeaturedProperties();

  return (
    <section id="listings" className="py-24 bg-cream">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <AnimatedSection className="text-center mb-14">
          <SectionLabel>Featured Listings</SectionLabel>
          <h2 className="font-cormorant text-[40px] md:text-[52px] font-normal text-ink mt-3">
            Hand-Picked Properties
          </h2>
          <p className="font-inter text-[16px] leading-[1.7] text-slate mt-4 max-w-lg mx-auto">
            Each listing is personally vetted by our team for quality, location, and value.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((property, i) => (
            <AnimatedSection key={property.id} delay={i * 0.08}>
              <PropertyCard property={property} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-14">
          <Button href="/properties" variant="outline">
            View All Properties
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}
