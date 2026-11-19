import { CalendarDays, CheckCircle2, Clock3, PlayCircle } from "lucide-react";

interface EventStatsProps {
  total: number;
  upcoming: number;
  ongoing: number;
  completed: number;
}

const stats = [
  {
    key: "total",
    label: "Total Events",
    description: "All club events",
    icon: CalendarDays,
    iconClass: "bg-blue-50 text-blue-600",
  },
  {
    key: "upcoming",
    label: "Upcoming",
    description: "Scheduled events",
    icon: Clock3,
    iconClass: "bg-sky-50 text-sky-600",
  },
  {
    key: "ongoing",
    label: "Ongoing",
    description: "Currently happening",
    icon: PlayCircle,
    iconClass: "bg-emerald-50 text-emerald-600",
  },
  {
    key: "completed",
    label: "Completed",
    description: "Conducted events",
    icon: CheckCircle2,
    iconClass: "bg-violet-50 text-violet-600",
  },
] as const;

export default function EventStats({
  total,
  upcoming,
  ongoing,
  completed,
}: EventStatsProps) {
  const values = { total, upcoming, ongoing, completed };

  return (
    <section
      aria-label="Event statistics"
      className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.key}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)] sm:p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  {stat.label}
                </p>

                <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  {values[stat.key]}
                </p>

                <p className="mt-1 hidden text-xs text-slate-400 sm:block">
                  {stat.description}
                </p>
              </div>

              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${stat.iconClass}`}
              >
                <Icon size={19} />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
