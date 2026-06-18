"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Phone, Mail, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

interface FormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
  interest: string;
}

const contactDetails = [
  { icon: Phone, label: "+1 (212) 555 0184" },
  { icon: Mail, label: "hello@meridianrealestate.com" },
  { icon: MapPin, label: "14 Marlowe Court, Suite 400, New York, NY 10001" },
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (_data: FormData) => {
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-cream border-t border-[#E2DDD5]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left */}
          <AnimatedSection>
            <SectionLabel>Contact Us</SectionLabel>
            <h2 className="font-cormorant text-[36px] md:text-[48px] font-normal text-ink mt-3 leading-[1.15]">
              Let&apos;s Find Your<br />Next Property
            </h2>
            <p className="font-inter text-[16px] leading-[1.7] text-slate mt-6">
              Whether you&apos;re at the beginning of your search or ready to move, a conversation with our team is always the right first step. We work exclusively with those who value a considered, personal approach.
            </p>

            <ul className="mt-10 flex flex-col gap-5">
              {contactDetails.map((c) => (
                <li key={c.label} className="flex items-start gap-4">
                  <c.icon size={18} className="text-gold mt-0.5 shrink-0" />
                  <span className="font-inter text-[15px] text-ink">{c.label}</span>
                </li>
              ))}
            </ul>

            <p className="font-inter text-[13px] text-slate mt-8 uppercase tracking-[0.1em]">
              Office Hours: Mon – Fri, 9am – 6pm
            </p>
          </AnimatedSection>

          {/* Right — Form */}
          <AnimatedSection delay={0.15}>
            <div className="border border-[#E2DDD5] p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center">
                  <p className="font-cormorant italic text-[28px] text-ink">
                    Thank you for reaching out.
                  </p>
                  <p className="font-inter text-[15px] text-slate mt-4">
                    A member of our team will be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                  {/* Name */}
                  <div>
                    <label className="font-inter text-[12px] uppercase tracking-[0.1em] text-slate block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      {...register("name", { required: "Name is required" })}
                      className="w-full border border-[#E2DDD5] bg-transparent px-4 py-3 font-inter text-[15px] text-ink placeholder-slate/50 focus:outline-none focus:border-gold transition-colors"
                      placeholder="Jane Smith"
                    />
                    {errors.name && (
                      <p className="font-inter text-[12px] text-red-500 mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="font-inter text-[12px] uppercase tracking-[0.1em] text-slate block mb-1.5">
                      Email *
                    </label>
                    <input
                      {...register("email", {
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
                      })}
                      type="email"
                      className="w-full border border-[#E2DDD5] bg-transparent px-4 py-3 font-inter text-[15px] text-ink placeholder-slate/50 focus:outline-none focus:border-gold transition-colors"
                      placeholder="jane@example.com"
                    />
                    {errors.email && (
                      <p className="font-inter text-[12px] text-red-500 mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="font-inter text-[12px] uppercase tracking-[0.1em] text-slate block mb-1.5">
                      Phone (optional)
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      className="w-full border border-[#E2DDD5] bg-transparent px-4 py-3 font-inter text-[15px] text-ink placeholder-slate/50 focus:outline-none focus:border-gold transition-colors"
                      placeholder="+1 (000) 000 0000"
                    />
                  </div>

                  {/* Interest */}
                  <div>
                    <label className="font-inter text-[12px] uppercase tracking-[0.1em] text-slate block mb-1.5">
                      I&apos;m interested in
                    </label>
                    <select
                      {...register("interest")}
                      className="w-full border border-[#E2DDD5] bg-cream px-4 py-3 font-inter text-[15px] text-ink focus:outline-none focus:border-gold transition-colors"
                    >
                      <option value="buying">Buying</option>
                      <option value="selling">Selling</option>
                      <option value="renting">Renting</option>
                      <option value="investment">Investment</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="font-inter text-[12px] uppercase tracking-[0.1em] text-slate block mb-1.5">
                      Message *
                    </label>
                    <textarea
                      {...register("message", { required: "Message is required" })}
                      rows={4}
                      className="w-full border border-[#E2DDD5] bg-transparent px-4 py-3 font-inter text-[15px] text-ink placeholder-slate/50 focus:outline-none focus:border-gold transition-colors resize-none"
                      placeholder="Tell us a little about what you're looking for..."
                    />
                    {errors.message && (
                      <p className="font-inter text-[12px] text-red-500 mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <Button type="submit" variant="solid" className="w-full mt-2">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
