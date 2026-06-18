import Link from "next/link";
import { Camera, Briefcase, X } from "lucide-react";

const footerColumns = [
  {
    title: "About",
    links: [
      { label: "Our Story", href: "#" },
      { label: "Meet the Team", href: "#" },
      { label: "Journal", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Properties",
    links: [
      { label: "All Listings", href: "/properties" },
      { label: "For Sale", href: "/properties" },
      { label: "For Rent", href: "/properties" },
      { label: "New Listings", href: "/properties" },
    ],
  },
  {
    title: "Neighborhoods",
    links: [
      { label: "Midtown", href: "#" },
      { label: "West Village", href: "#" },
      { label: "Riverside", href: "#" },
      { label: "Arts District", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Accessibility", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#1A1A18] text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-16 pb-8">
        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-12 border-b border-white/10">
          <Link href="/" className="font-cormorant italic text-3xl">
            Meridian<span className="text-gold">.</span>
          </Link>

          <nav className="flex items-center gap-6">
            {footerColumns[0].links.slice(0, 2).map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="font-inter text-[14px] text-white/60 hover:text-gold transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link href="#" aria-label="Instagram" className="text-white/60 hover:text-gold transition-colors">
              <Camera size={18} />
            </Link>
            <Link href="#" aria-label="LinkedIn" className="text-white/60 hover:text-gold transition-colors">
              <Briefcase size={18} />
            </Link>
            <Link href="#" aria-label="X / Twitter" className="text-white/60 hover:text-gold transition-colors">
              <X size={18} />
            </Link>
          </div>
        </div>

        {/* Middle columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-12">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="font-inter text-[11px] uppercase tracking-[0.15em] font-medium text-white/40 mb-4">
                {col.title}
              </p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-inter text-[14px] text-white/60 hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10">
          <p className="font-inter text-[13px] text-white/40">
            © 2024 Meridian Real Estate. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="font-inter text-[13px] text-white/40 hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="font-inter text-[13px] text-white/40 hover:text-gold transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
