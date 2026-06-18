"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export function InquiryForm({ propertyTitle }: { propertyTitle: string }) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      message: `I'm interested in ${propertyTitle} and would like to arrange a viewing.`,
    },
  });

  const onSubmit = (_data: FormData) => setSubmitted(true);

  if (submitted) {
    return (
      <div className="text-center py-6">
        <p className="font-cormorant italic text-[20px] text-ink">Thank you.</p>
        <p className="font-inter text-[13px] text-slate mt-2">
          We&apos;ll be in touch shortly to confirm your viewing.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <div>
        <input
          {...register("name", { required: "Required" })}
          placeholder="Your name"
          className="w-full border border-[#E2DDD5] bg-transparent px-4 py-3 font-inter text-[14px] text-ink placeholder-slate/50 focus:outline-none focus:border-gold transition-colors"
        />
        {errors.name && (
          <p className="font-inter text-[11px] text-red-500 mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("email", {
            required: "Required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
          })}
          type="email"
          placeholder="Email address"
          className="w-full border border-[#E2DDD5] bg-transparent px-4 py-3 font-inter text-[14px] text-ink placeholder-slate/50 focus:outline-none focus:border-gold transition-colors"
        />
        {errors.email && (
          <p className="font-inter text-[11px] text-red-500 mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <textarea
          {...register("message")}
          rows={3}
          className="w-full border border-[#E2DDD5] bg-transparent px-4 py-3 font-inter text-[14px] text-ink placeholder-slate/50 focus:outline-none focus:border-gold transition-colors resize-none"
        />
      </div>

      <Button type="submit" variant="solid" className="w-full">
        Send Inquiry
      </Button>
    </form>
  );
}
