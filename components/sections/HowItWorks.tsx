import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";

const steps = [
  {
    number: "01",
    title: "Consultation",
    body: "We learn what matters to you — lifestyle, budget, timeline. Every detail shapes what comes next.",
  },
  {
    number: "02",
    title: "Curated Search",
    body: "We hand-select properties that genuinely match your criteria. You won't wade through unsuitable listings.",
  },
  {
    number: "03",
    title: "Expert Guidance",
    body: "We negotiate, handle due diligence, and advise at every turn with honesty and discretion.",
  },
  {
    number: "04",
    title: "Move In",
    body: "We stay involved until you have keys in hand — and beyond, if you ever need us.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-cream border-t border-[#E2DDD5]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <AnimatedSection className="text-center mb-16">
          <SectionLabel>The Process</SectionLabel>
          <h2 className="font-cormorant text-[36px] md:text-[52px] font-normal text-ink mt-3 leading-[1.15]">
            From Search to Keys —<br />Made Simple
          </h2>
        </AnimatedSection>

        {/* Steps */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-0">
          {/* Connector line on desktop */}
          <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-gold/30" />

          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.12} className="relative flex flex-col md:items-center md:text-center px-0 md:px-6">
              {/* Step number */}
              <span className="font-cormorant text-[64px] font-light text-ink/10 leading-none select-none">
                {step.number}
              </span>
              {/* Gold dot on desktop connector */}
              <div className="hidden md:block absolute top-6 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-gold" />

              <h3 className="font-inter text-[15px] font-medium text-ink mt-3">{step.title}</h3>
              <p className="font-inter text-[14px] text-slate leading-[1.7] mt-2">{step.body}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
