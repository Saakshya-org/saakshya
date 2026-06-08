"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "../ScrollReveal";

const workflowSteps = [
  {
    number: "01",
    title: "Create & Publish Activities",
    description:
      "Departments and clubs create activities and publish them according to the provided SOP.",
  },
  {
    number: "02",
    title: "Participate & Build Records",
    description:
      "Students register, attend activities, contribute to events, and build a verified record of engagement and achievement.",
  },
  {
    number: "03",
    title: "Verify & Approve",
    description:
      "Faculty mentors and coordinators review participation, validate achievements, and approve supporting evidence.",
  },
  {
    number: "04",
    title: "Track & Analyze Growth",
    description:
      "Verified records become portfolios, institutional reports, accreditation data, and actionable insights.",
  },
];

export default function WorkflowSection() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  return (
    <ScrollReveal>
      <section
        id="workflow"
        className="bg-[var(--hero-background)] py-20 lg:py-18"
      >
        <div className="container-custom">
          {/* Header */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl"
          >
            <p className="mb-3 text-s font-semibold uppercase tracking-[0.3em] text-[var(--primary)]">
              HOW IT WORKS
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-950 md:text-3xl lg:text-[42px]">
              One Verified{" "}
              <span className="text-[var(--primary)]">Workflow</span>
              .
              <br />
              From Activity to{" "}
              <span className="text-[var(--primary)]">Achievement</span>.
            </h2>
          </motion.div>

          {/* Timeline */}

          <div className="relative mt-6 mb-8 hidden xl:block">
            {/* Base Line */}

            <div className="absolute left-8 right-8 top-8 h-[2px] bg-slate-200" />

            {/* Animated Line */}

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "calc(100% - 64px)" }}
              viewport={{ once: true }}
              transition={{
                duration: 1.5,
                ease: "easeOut",
              }}
              className="absolute left-8 top-8 h-[2px] bg-[var(--primary)]"
            />

            {/* Number Circles */}

            <div className="relative flex justify-between">
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{
                    opacity: 0,
                    scale: 0.8,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.15,
                    duration: 0.4,
                  }}
                  className={`z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white text-xl font-bold shadow-md transition-all duration-300
                ${
                  activeStep === index
                    ? "bg-[var(--primary)] text-white scale-110"
                    : "bg-white text-[var(--primary)]"
                }
                `}
                >
                  {step.number}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Cards */}

          <div className="grid items-stretch gap-8 lg:grid-cols-2 xl:grid-cols-4">
            {workflowSteps.map((step, index) => (
              <motion.div
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
                key={step.number}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="group h-full"
              >
                <div
                  className={`
                  flex
                  h-full
                  min-h-[260px]
                  flex-col
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:shadow-[0_25px_60px_rgba(20,136,227,0.12)]
                  ${
                    activeStep === index
                      ? "border-blue-300"
                      : "border-slate-200"
                  }`}
                >
                  {/* Title */}

                  <h3
                    className={`
                    text-xl
                    font-bold
                    leading-tight
                    tracking-tight
                    transition-colors
                    duration-300

                    ${activeStep === index ? "text-[var(--primary)]" : "text-slate-950"}
                `}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-3 text-m leading-7 text-slate-600">
                    {step.description}
                  </p>

                  {/* Accent Line */}

                  <div className="mt-auto pt-8">
                    <div
                      className="
                      h-1
                      w-0
                      rounded-full
                      bg-[var(--primary)]
                      transition-all
                      duration-500
                      group-hover:w-20
                    "
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
