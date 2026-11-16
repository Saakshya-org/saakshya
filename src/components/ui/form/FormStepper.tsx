"use client";

import { cn } from "@/lib/utils";

type Step = {
  id: string;
  title: string;
};

type FormStepperProps = {
  steps: Step[];
  activeStep: string;
};

export default function FormStepper({ steps, activeStep }: FormStepperProps) {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);

    if (!section) return;

    const container = document.querySelector<HTMLElement>(
      '[data-modal-scroll-container="true"]',
    );

    if (container) {
      const top =
        section.getBoundingClientRect().top -
        container.getBoundingClientRect().top +
        container.scrollTop -
        24;

      container.scrollTo({
        top,
        behavior: "smooth",
      });
    } else {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-start">
        {steps.map((step, index) => {
          const active = step.id === activeStep;
          const completed = index < steps.findIndex((s) => s.id === activeStep);

          return (
            <div
              key={step.id}
              className={cn(
                "flex flex-1 items-start",
                index === steps.length - 1 && "flex-none",
              )}
            >
              <div className="flex flex-col items-center">
                {/* Circle */}

                <button
                  type="button"
                  onClick={() => scrollToSection(step.id)}
                  className={cn(
                    `
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center

                  rounded-full

                  border-2

                  text-sm
                  font-semibold

                  transition-all
                  duration-300
                `,
                    active &&
                      "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-200",

                    completed && "border-blue-600 bg-blue-100 text-blue-700",

                    !active &&
                      !completed &&
                      "border-slate-300 bg-white text-slate-500 hover:border-blue-400 hover:text-blue-600",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </button>

                <div className="mt-3 text-center">
                  <p
                    className={cn(
                      "text-sm font-semibold transition-colors",
                      active ? "text-blue-700" : "text-slate-600",
                    )}
                  >
                    {step.title}
                  </p>
                </div>
              </div>

              {/* Connector */}

              {index !== steps.length - 1 && (
                <div className="mt-5 h-[2px] flex-1 bg-slate-200">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      completed ? "w-full bg-blue-600" : "w-0 bg-blue-600",
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
