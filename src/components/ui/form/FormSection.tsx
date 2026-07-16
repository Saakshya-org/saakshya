import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type FormSectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export default function FormSection({
  id,
  className,
  children,
}: FormSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        `
        scroll-mt-32

        rounded-[28px]

        border
        border-slate-200

        bg-white

        p-8

        shadow-sm

        transition-all
        duration-300

        hover:-translate-y-0.5
        hover:border-blue-100
        hover:shadow-md
      `,
        className,
      )}
    >
      {children}
    </section>
  );
}
