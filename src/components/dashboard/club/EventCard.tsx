import {
  CalendarDays,
  Clock3,
  MapPin,
  MoreVertical,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export interface EventCardData {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  registrations: number;
  image?: string;
  status: "upcoming" | "draft" | "completed";
  lastEdited?: string;
}

interface EventCardProps {
  event: EventCardData;
  variant?: "upcoming" | "draft" | "completed";
  onView?: (event: EventCardData) => void;
  onManage?: (event: EventCardData) => void;
  onEdit?: (event: EventCardData) => void;
}

export default function EventCard({
  event,
  variant = event.status,
  onView,
  onManage,
  onEdit,
}: EventCardProps) {
  if (variant === "draft") {
    return (
      <div
        className="
          flex
          items-center
          justify-between
          gap-5
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-4
          shadow-[var(--shadow-soft)]
        "
      >
        <div className="flex min-w-0 items-center gap-4">
          <div
            className="
              flex
              h-14
              w-14
              shrink-0
              items-center
              justify-center
              rounded-xl
              bg-blue-50
              text-blue-500
            "
          >
            <CalendarDays size={24} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-slate-900">
              {event.title}
            </h3>

            <p className="mt-1 text-xs text-slate-500">{event.category}</p>

            <p className="mt-1 text-xs text-slate-400">{event.lastEdited}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit?.(event)}
            className="rounded-xl border-blue-200 text-blue-600 hover:bg-blue-50"
          >
            Continue Editing
          </Button>

          <button
            type="button"
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              text-slate-400
              hover:bg-slate-100
              hover:text-slate-600
            "
          >
            <MoreVertical size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-[var(--shadow-soft)]
        transition-all
        duration-200
        hover:-translate-y-0.5
        hover:shadow-[var(--shadow-elevated)]
      "
    >
      <div className="flex gap-4 p-4">
        {/* Image / placeholder */}
        <div
          className="
            hidden
            h-[150px]
            w-[105px]
            shrink-0
            overflow-hidden
            rounded-xl
            bg-gradient-to-br
            from-blue-50
            to-blue-100
            sm:block
          "
        >
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <CalendarDays className="text-blue-400" size={32} />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span
                className="
                  inline-flex
                  rounded-full
                  bg-blue-50
                  px-2.5
                  py-1
                  text-[11px]
                  font-medium
                  text-blue-600
                "
              >
                {event.category}
              </span>

              <h3 className="mt-2 line-clamp-2 text-base font-semibold text-slate-900">
                {event.title}
              </h3>
            </div>

            {variant === "completed" && (
              <span
                className="
                  shrink-0
                  rounded-full
                  bg-emerald-50
                  px-2.5
                  py-1
                  text-[11px]
                  font-medium
                  text-emerald-600
                "
              >
                Completed
              </span>
            )}
          </div>

          <div className="mt-3 grid gap-2 text-xs text-slate-500 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <CalendarDays size={14} />
              {event.date}
            </div>

            <div className="flex items-center gap-2">
              <Clock3 size={14} />
              {event.time}
            </div>

            <div className="flex items-center gap-2 sm:col-span-2">
              <MapPin size={14} />
              <span className="truncate">{event.location}</span>
            </div>

            <div className="flex items-center gap-2">
              <Users size={14} />
              {event.registrations} Registered
            </div>
          </div>

          {variant !== "completed" && (
            <div className="mt-auto flex gap-2 pt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onView?.(event)}
                className="rounded-xl border-blue-200 text-blue-600 hover:bg-blue-50"
              >
                View Details
              </Button>

              <Button
                size="sm"
                onClick={() => onManage?.(event)}
                className="rounded-xl bg-blue-500 text-white hover:bg-blue-600"
              >
                Manage
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
