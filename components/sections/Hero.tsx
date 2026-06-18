"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

const heroStats = [
  { value: "240+", label: "Sales" },
  { value: "18 Yrs", label: "Experience" },
  { value: "96%", label: "Retention" },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", shouldReduce ? "0%" : "-10%"]);

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section ref={containerRef} className="relative h-screen min-h-[600px] flex">
      {/* Left panel — image */}
      <div className="relative w-1/2 hidden md:block overflow-hidden">
        <motion.div style={{ y: imageY }} className="absolute inset-0 scale-110">
          <Image
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=85"
            alt="Meridian luxury property exterior"
            fill
            priority
            className="object-cover"
            sizes="50vw"
          />
        </motion.div>
        {/* Gold vertical rule */}
        <div className="absolute right-0 top-0 bottom-0 w-px bg-gold z-10" />
      </div>

      {/* Mobile image */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80"
          alt="Meridian luxury property exterior"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/50" />
      </div>

      {/* Right panel — content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full md:w-1/2 bg-cream flex flex-col justify-center px-8 md:px-14 lg:px-24 py-20 md:py-0"
      >
        <motion.div variants={item}>
          <SectionLabel>Boutique Real Estate · Est. 2008</SectionLabel>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-cormorant italic font-light text-[64px] md:text-[80px] lg:text-[96px] leading-[1.0] text-ink mt-8"
        >
          Exceptional<br />Homes.<br />
          <span className="not-italic font-normal text-gold">Expertly Placed.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="font-inter text-[17px] leading-[1.8] text-slate mt-8 max-w-[360px]"
        >
          We match discerning buyers and sellers with properties that are genuinely worth their time — across the city&apos;s most sought-after addresses.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap gap-4 mt-10">
          <Button href="/properties" variant="solid" className="px-8 py-4 text-[15px]">
            Explore Properties
          </Button>
          <Button href="#how-it-works" variant="outline" className="px-8 py-4 text-[15px]">
            How We Work
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={item}
          className="flex items-center gap-6 mt-12 pt-8 border-t border-[#E2DDD5]"
        >
          {heroStats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-6">
              <div>
                <p className="font-cormorant text-xl font-medium text-ink">{stat.value}</p>
                <p className="font-inter text-[11px] uppercase tracking-[0.12em] text-slate mt-0.5">
                  {stat.label}
                </p>
              </div>
              {i < heroStats.length - 1 && (
                <div className="w-px h-8 bg-[#E2DDD5]" />
              )}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
