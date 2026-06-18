import { Star } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";

const testimonials = [
  {
    quote:
      "Meridian found us a home that we didn't know we were looking for. Their instinct for what a place can feel like — not just what it looks like on paper — is something no other agent we've worked with has matched.",
    author: "Charlotte & David M.",
    location: "Northside",
  },
  {
    quote:
      "They handled a complicated chain sale with a calm authority that I found genuinely reassuring. Not once did I feel in the dark. I'd trust them with any transaction, at any price.",
    author: "James R.",
    location: "Financial District",
  },
  {
    quote:
      "We were relocating internationally and had no room for mistakes. Meridian made the entire process feel considered. They didn't waste our time with unsuitable properties, and they negotiated a result we're still grateful for.",
    author: "Yuki & Thomas N.",
    location: "Riverside",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#1A1A18]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <AnimatedSection className="text-center mb-14">
          <SectionLabel light>Client Stories</SectionLabel>
          <h2 className="font-cormorant italic text-[40px] md:text-[52px] font-normal text-white mt-3">
            What Our Clients Say
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.author} delay={i * 0.1}>
              <div className="border border-white/10 bg-white/5 p-8 h-full flex flex-col">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="font-cormorant italic text-[18px] text-white/90 leading-[1.7] flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <footer className="mt-8 pt-6 border-t border-white/10">
                  <p className="font-inter text-[13px] font-medium text-white">{t.author}</p>
                  <p className="font-inter text-[12px] text-white/40 uppercase tracking-[0.1em] mt-1">
                    {t.location}
                  </p>
                </footer>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
