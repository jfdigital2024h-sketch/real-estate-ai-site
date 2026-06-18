import { Search, TrendingUp, BarChart2, CheckCircle } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

const features = [
  {
    icon: Search,
    title: "Curated Listings",
    description: "Every property we represent meets our exacting standards for quality, character, and location.",
  },
  {
    icon: TrendingUp,
    title: "Expert Negotiation",
    description: "We advocate fiercely on your behalf, with a track record of outcomes that speak for themselves.",
  },
  {
    icon: BarChart2,
    title: "Market Intelligence",
    description: "18 years of data and relationships give our clients an edge no algorithm can replicate.",
  },
  {
    icon: CheckCircle,
    title: "Seamless Process",
    description: "From first viewing to final signature, we handle the complexity so you can focus on what matters.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="features" className="py-24 bg-cream border-t border-[#E2DDD5]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          {/* Left */}
          <AnimatedSection className="lg:col-span-2">
            <SectionLabel>Why Meridian</SectionLabel>
            <h2 className="font-cormorant text-[36px] md:text-[46px] font-normal text-ink mt-3 leading-[1.15]">
              A Firm Built on<br />Discreet Excellence
            </h2>
            <p className="font-inter text-[16px] leading-[1.7] text-slate mt-6">
              We believe the best real estate relationships are built quietly — through listening, through precision, through a genuine understanding of what home means to each person we work with.
            </p>
            <Button href="#" variant="outline" className="mt-8">
              Meet the Team
            </Button>

            {/* Pull quote */}
            <blockquote className="mt-10 pt-8 border-t border-[#E2DDD5]">
              <p className="font-cormorant italic text-[20px] text-ink leading-[1.6]">
                &ldquo;They didn&apos;t just find us a property. They found us a place to belong.&rdquo;
              </p>
              <footer className="font-inter text-[12px] text-slate uppercase tracking-[0.1em] mt-3">
                — James & Elspeth R., West Village
              </footer>
            </blockquote>
          </AnimatedSection>

          {/* Right — 2×2 grid */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.08}>
                <div className="border border-[#E2DDD5] p-7 h-full">
                  <f.icon size={20} className="text-gold" />
                  <h3 className="font-inter text-[15px] font-medium text-ink mt-4">{f.title}</h3>
                  <p className="font-inter text-[14px] text-slate leading-[1.7] mt-2">{f.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
