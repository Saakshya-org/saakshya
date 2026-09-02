import { CalendarDays, CheckCircle2, FileText, Clock3 } from "lucide-react";

interface EventStatsProps {
  total: number;
  upcoming: number;
  drafts: number;
  completed: number;
}

const stats = [
  {
    key: "total",
    label: "Total Events",
    description: "All time events",
    icon: CalendarDays,
    iconClass: "bg-blue-50 text-blue-600",
  },
  {
    key: "upcoming",
    label: "Upcoming",
    description: "Scheduled events",
    icon: Clock3,
    iconClass: "bg-emerald-50 text-emerald-600",
  },
  {
    key: "drafts",
    label: "Drafts",
    description: "Not published",
    icon: FileText,
    iconClass: "bg-amber-50 text-amber-600",
  },
  {
    key: "completed",
    label: "Completed",
    description: "Past events",
    icon: CheckCircle2,
    iconClass: "bg-violet-50 text-violet-600",
  },
] as const;

export default function EventStats({
  total,
  upcoming,
  drafts,
  completed,
}: EventStatsProps) {
  const values = {
    total,
    upcoming,
    drafts,
    completed,
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.key}
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-5
              shadow-[var(--shadow-soft)]
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:shadow-[var(--shadow-elevated)]
            "
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                  {values[stat.key]}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>

              <div
                className={`
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  ${stat.iconClass}
                `}
              >
                <Icon size={20} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
