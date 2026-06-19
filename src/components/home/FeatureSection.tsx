import {
  CalendarDays,
  BadgeCheck,
  QrCode,
  Shield,
  Lock,
  FileText,
} from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const features = [
  {
    icon: CalendarDays,
    title: "Unified Event Management",
    description:
      "Create, organize, schedule, and manage student activities through one centralized platform.",
  },

  {
    icon: BadgeCheck,
    title: "Certificate Verification",
    description:
      "Verify certificates, achievements, and participation records through structured review workflows.",
  },

  {
    icon: QrCode,
    title: "Attendance & QR Check-In",
    description:
      "Enable secure attendance tracking and streamlined participation verification.",
  },

  {
    icon: Shield,
    title: "Role-Based Access Control",
    description:
      "Provide dedicated permissions for students, organizers, mentors, and administrators.",
  },

  {
    icon: Lock,
    title: "Secure & Verified Records",
    description:
      "Maintain trusted institution-approved records with accountability and transparency.",
  },

  {
    icon: FileText,
    title: "Progress Tracking & Reporting",
    description:
      "Track engagement, achievements, and generate institutional reports automatically.",
  },
];

export default function FeaturesSection() {
  return (
    <ScrollReveal>
      <section id="features" className="bg-white py-10 sm:py-12">
        <div className="container-custom">
          {/* Header */}

          <div className="max-w-4xl">
            <p className="mb-3 text-s font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
              Platform Features
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl ">
              Everything needed to manage, verify, and track student
              achievement.
            </h2>
          </div>

          {/* Features Grid */}

          <div className="mt-7 grid gap-x-7 gap-y-4 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="
                  group
                  min-h-[160px]
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-4
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:bg-slate-50/50
                  hover:shadow-xl
                "
                >
                  {/* Icon */}

                  <div
                    className="
                    mb-2
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-2xl
                    bg-blue-50
                    transition-all
                    duration-300
                    group-hover:bg-blue-100
                  "
                  >
                    <Icon size={26} className="text-[var(--primary)]" />
                  </div>

                  {/* Title */}

                  <h3 className="text-2xl font-semibold text-slate-950">
                    {feature.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-2 leading-7 text-slate-600">
                    {feature.description}
                  </p>
                  <div className="mt-auto pt-6">
                    <div
                      className="
                      h-1
                      w-0
                      rounded-full
                      bg-[var(--primary)]
                      transition-all
                      duration-500
                      group-hover:w-16
                    "
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
