"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  ShieldCheck,
  LayoutDashboard,
  TrendingUp,
  Clock3,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Event Management",
    description:
      "Create, schedule, and manage university activities with streamlined attendance and participation tracking.",
  },

  {
    icon: BadgeCheck,
    title: "Achievement Verification",
    description:
      "Validate certificates, participation records, and student accomplishments through structured review workflows.",
  },

  {
    icon: LayoutDashboard,
    title: "Role-Based Dashboards",
    description:
      "Dedicated interfaces for students, organizers, mentors, and administrators with relevant actions and insights.",
  },

  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description:
      "Monitor engagement, achievements, participation history, and overall student development over time.",
  },

  {
    icon: ShieldCheck,
    title: "Secure & Verified",
    description:
      "Institution-controlled verification ensures authenticity, accountability, and trusted academic records.",
  },

  {
    icon: Clock3,
    title: "Real-Time Updates",
    description:
      "Instant notifications for approvals, attendance updates, achievement verification, and platform activities.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-28">
      <div className="container-custom">
        {/* Header */}

        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
            Platform Features
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Everything needed to manage, verify, and recognize student
            achievement.
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            A unified platform for participation tracking, achievement
            verification, reporting, and institutional visibility.
          </p>
        </div>

        {/* Grid */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className="
                  group
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-200
                  hover:shadow-[var(--shadow-elevated)]
                "
              >
                {/* Icon */}

                <div
                  className="
                    mb-6
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-blue-50
                    transition-colors
                    duration-300
                    group-hover:bg-blue-100
                  "
                >
                  <Icon size={28} className="text-[var(--primary)]" />
                </div>

                <h3 className="text-2xl font-semibold text-slate-950">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
