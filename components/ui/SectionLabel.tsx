"use client";

interface SectionLabelProps {
  children: React.ReactNode;
  light?: boolean;
}

export function SectionLabel({ children, light = false }: SectionLabelProps) {
  return (
    <p
      className={`font-inter text-[11px] uppercase tracking-[0.15em] font-medium ${
        light ? "text-gold-light" : "text-gold"
      }`}
    >
      {children}
    </p>
  );
}
