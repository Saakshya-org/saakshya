"use client";

import {
  CalendarDays,
  MapPin,
  CalendarCheck,
  Clock3,
  Sparkles,
} from "lucide-react";

export type EventPreviewData = {
  id: number;
  title: string;
  posterUrl?: string | null;
  description?: string | null;
  location?: string | null;
  date: string;
  endDate?: string | null;
  csHours?: number | null;
  type: "CS" | "GP";
};

type EventPreviewCardProps = {
  event: EventPreviewData | null;
  registeringId?: number | null;
  onRegister?: (eventId: number) => void;
};

function parseDate(value: string) {
  const dateOnly = value.slice(0, 10);

  if (/^\d{4}-\d{2}-\d{2}$/.test(dateOnly)) {
    const [year, month, day] = dateOnly.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  return new Date(value);
}

function formatDate(value: string) {
  return parseDate(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function EventPreviewCard({
  event,
  registeringId,
  onRegister,
}: EventPreviewCardProps) {
  if (!event) {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-5 text-center shadow-sm">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
          <CalendarDays className="h-5 w-5 text-blue-500" />
        </div>

        <h3 className="text-sm font-bold text-slate-800">Explore an Event</h3>

        <p className="mt-1 max-w-[210px] text-xs leading-relaxed text-slate-400">
          Select an event from the calendar to discover its details and
          registration options.
        </p>

        <div className="mt-4 flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5">
          <Sparkles className="h-3 w-3 text-blue-500" />
          <span className="text-[10px] font-medium text-slate-500">
            Your next opportunity awaits
          </span>
        </div>
      </div>
    );
  }

  const isCS = event.type === "CS";
  const isRegistering = registeringId === event.id;

  const theme = isCS
    ? {
        border: "border-blue-200",
        header: "bg-gradient-to-br from-blue-50 via-blue-50 to-indigo-50",
        badge: "bg-blue-100 text-blue-700 border-blue-200",
        icon: "bg-white text-blue-600",
        accent: "text-blue-700",
        soft: "bg-blue-50",
        button: "bg-blue-600 hover:bg-blue-700",
        dot: "bg-blue-500",
      }
    : {
        border: "border-violet-200",
        header: "bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50",
        badge: "bg-violet-100 text-violet-700 border-violet-200",
        icon: "bg-white text-violet-600",
        accent: "text-violet-700",
        soft: "bg-violet-50",
        button: "bg-violet-600 hover:bg-violet-700",
        dot: "bg-violet-500",
      };

  return (
    <div
      className={`flex h-full max-h-full min-h-0 flex-col overflow-hidden rounded-2xl border ${theme.border} bg-white shadow-[0_4px_18px_rgba(15,23,42,0.06)]`}
    >
      {/* Event Header */}

      <div className={`relative shrink-0 px-4 py-4 ${theme.header}`}>
        {/* Event Poster */}
        {event.posterUrl && (
          <div className="mb-3 overflow-hidden rounded-xl border border-white/70 bg-white shadow-sm">
            <img
              src={event.posterUrl}
              alt={`${event.title} poster`}
              className="max-h-36 w-full object-contain"
            />
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold tracking-wide ${theme.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
            {isCS ? "COMMUNITY SERVICE" : "GENERAL PROFICIENCY"}
          </span>

          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl shadow-sm ${theme.icon}`}
          >
            {isCS ? (
              <CalendarCheck className="h-4 w-4" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
          </div>
        </div>

        <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
          {event.title}
        </h3>

        <p className="mt-1 text-[10px] font-medium text-slate-500">
          Event details and registration
        </p>
      </div>

      {/* Event Information */}
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3.5">
        {event.description && (
          <div>
            <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
              About this event
            </p>

            <p className="line-clamp-3 text-xs leading-relaxed text-slate-600">
              {event.description}
            </p>
          </div>
        )}

        {/* Date and Location */}
        <div className="grid grid-cols-2 gap-2">
          <div className="min-w-0 rounded-xl bg-slate-50 p-2.5">
            <div className="flex items-center gap-1.5 text-slate-400">
              <CalendarDays className="h-3.5 w-3.5 shrink-0" />
              <span className="text-[9px] font-bold uppercase tracking-wide">
                Date
              </span>
            </div>

            <p className="mt-2 text-[11px] font-semibold leading-snug text-slate-700">
              {formatDate(event.date)}
            </p>

            {event.endDate &&
              event.endDate.slice(0, 10) !== event.date.slice(0, 10) && (
                <p className="mt-0.5 text-[10px] text-slate-500">
                  to {formatDate(event.endDate)}
                </p>
              )}
          </div>

          <div className="min-w-0 rounded-xl bg-slate-50 p-2.5">
            <div className="flex items-center gap-1.5 text-slate-400">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="text-[9px] font-bold uppercase tracking-wide">
                Location
              </span>
            </div>

            <p className="mt-2 line-clamp-2 break-words text-[11px] font-semibold leading-snug text-slate-700">
              {event.location || "Not specified"}
            </p>
          </div>
        </div>

        {/* Hours */}
        {event.csHours != null && (
          <div
            className={`flex items-center justify-between rounded-xl px-3 py-2.5 ${theme.soft}`}
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/80">
                <Clock3 className={`h-4 w-4 ${theme.accent}`} />
              </div>

              <div>
                <p className="text-[10px] font-bold text-slate-700">
                  {isCS ? "Community Service Hours" : "Activity Hours"}
                </p>
                <p className="text-[9px] text-slate-500">
                  Earn through participation
                </p>
              </div>
            </div>

            <span className={`text-lg font-extrabold ${theme.accent}`}>
              +{event.csHours}
            </span>
          </div>
        )}
      </div>

      {/* Registration */}
      {onRegister && (
        <div className="shrink-0 border-t border-slate-100 bg-white p-3.5">
          <button
            type="button"
            onClick={() => onRegister(event.id)}
            disabled={isRegistering}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 ${theme.button}`}
          >
            <CalendarCheck className="h-4 w-4" />
            {isRegistering ? "Registering..." : "Register for Event"}
          </button>
        </div>
      )}
    </div>
  );
}
