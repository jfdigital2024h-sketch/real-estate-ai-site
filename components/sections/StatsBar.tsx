"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate, useReducedMotion } from "framer-motion";
import { useEffect } from "react";

const stats = [
  { value: 2.4, prefix: "$", suffix: "B", label: "Total Sales" },
  { value: 840, prefix: "", suffix: "+", label: "Happy Families" },
  { value: 32, prefix: "", suffix: "", label: "Neighborhoods" },
  { value: 4.9, prefix: "", suffix: "★", label: "Average Rating" },
];

function CountUp({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const display = useTransform(motionVal, (v) => {
    const formatted = value % 1 !== 0 ? v.toFixed(1) : Math.round(v).toString();
    return `${prefix}${formatted}${suffix}`;
  });

  useEffect(() => {
    if (inView && !shouldReduce) {
      animate(motionVal, value, { duration: 1.8, ease: "easeOut" });
    } else if (inView) {
      motionVal.set(value);
    }
  }, [inView, motionVal, value, shouldReduce]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      {display}
    </motion.span>
  );
}

export function StatsBar() {
  return (
    <section className="border-y border-gold/40 bg-gradient-to-r from-cream to-gold-light/40">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-y-2 md:divide-y-0 md:divide-x divide-[#E2DDD5]">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-8 py-2 md:py-0">
              <p className="font-cormorant text-[36px] md:text-[40px] font-medium text-ink">
                <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="font-inter text-[11px] uppercase tracking-[0.15em] font-medium text-slate mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
