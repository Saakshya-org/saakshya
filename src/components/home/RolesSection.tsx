import { GraduationCap, Users, ShieldCheck, CheckCircle } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const roles = [
  {
    icon: GraduationCap,
    title: "Student",
    description:
      "Track participation, manage achievements, access certificates, and build a verified portfolio of activities.",

    points: [
      "Verified achievements",
      "Digital certificates",
      "Personal portfolio",
    ],
  },

  {
    icon: Users,
    title: "Club / Organizer",
    description:
      "Create events, manage registrations, track attendance, and streamline activity management.",

    points: [
      "Event management",
      "Attendance tracking",
      "Certificate generation",
    ],
  },

  {
    icon: ShieldCheck,
    title: "Mentor / Faculty",
    description:
      "Review submissions, verify participation, monitor engagement, and generate institutional reports.",

    points: [
      "Participation verification",
      "Student analytics",
      "Institutional insights",
    ],
  },
];

export default function RolesSection() {
  return (
    <ScrollReveal>
      <section id="roles" className="bg-slate-50 py-20 sm:py-20">
        <div className="container-custom">
          {/* Header */}

          <div className="max-w-3xl">
            <p className="mb-4 text-xl font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
              Platform Roles
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
              One <span className="text-[var(--primary)]"> ecosystem.</span>{" "}
              <br />
              Three connected roles.
            </h2>
          </div>

          {/* Cards */}

          <div className="mt-8 grid gap-7 lg:grid-cols-3 lg:items-stretch">
            {roles.map((role) => {
              const Icon = role.icon;

              return (
                <div
                  key={role.title}
                  className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_60px_rgba(20,136,227,0.12)]"
                >
                  {/* Glow Effect */}

                  <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
                  </div>

                  {/* Content */}

                  <div className="relative z-10">
                    {/* Icon */}

                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 transition-all duration-500 group-hover:scale-110 group-hover:bg-blue-200">
                      <Icon size={28} className="text-[var(--primary)]" />
                    </div>

                    {/* Title */}

                    <h3 className="text-2xl font-semibold text-slate-950 transition-colors duration-300 group-hover:text-[var(--primary)]">
                      {role.title}
                    </h3>

                    {/* Description */}

                    <p className="mt-2 leading-8 text-slate-600">
                      {role.description}
                    </p>

                    {/* Features */}

                    <div className="mt-4 space-y-3">
                      {role.points.map((point) => (
                        <div key={point} className="flex items-center gap-3">
                          <CheckCircle
                            size={18}
                            className="text-[var(--primary)]"
                          />

                          <span className="text-slate-700">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Accent Line */}

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--primary)] transition-all duration-500 group-hover:w-full" />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
