"use client";

import { Loader2 } from "lucide-react";
import { useFormContext } from "react-hook-form";

type FormFooterProps = {
  submitText?: string;
  description?: string;
};

export default function FormFooter({
  submitText = "Submit",
  description = "Review all details before submitting your activity for verification.",
}: FormFooterProps) {
  const {
    formState: { isSubmitting },
  } = useFormContext();

  return (
    <div
      className="
       
        

        flex
        items-center
        justify-between

        border-t
        border-slate-200

        bg-white/95

        px-8
        py-2

    
      "
    >
      <p className="hidden text-sm text-slate-500 md:block">{description}</p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="
          flex
          min-w-[220px]
          items-center
          justify-center
          gap-2

          rounded-2xl

          bg-gradient-to-r
          from-blue-600
          to-blue-500

          px-7
          py-3

          font-semibold
          text-white

          shadow-lg
          shadow-blue-200

          transition-all
          duration-300

          hover:-translate-y-0.5
          hover:shadow-xl

          disabled:translate-y-0
          disabled:cursor-not-allowed
          disabled:opacity-70
          disabled:shadow-none
        "
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          submitText
        )}
      </button>
    </div>
  );
}
