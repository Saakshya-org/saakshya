"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  Eye,
  QrCode,
  UploadCloud,
  RotateCw,
  ArrowLeft,
  Award,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export type EventStatus = "upcoming" | "ongoing" | "completed" | "draft";

export interface EventCardData {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  registrations: number;
  image?: string;
  status: EventStatus;
  description?: string;
  eventType: "CS" | "GP";
  csHours: number | null;
  requestedCSHours: number | null;
  csHoursRequestStatus: "NOT_REQUIRED" | "PENDING" | "APPROVED" | "REJECTED";
}

interface EventCardProps {
  event: EventCardData;
  onView: (event: EventCardData) => void;
  onAttendance: (event: EventCardData) => void;
  onUpload: (event: EventCardData) => void;
}

const statusStyles: Record<EventStatus, string> = {
  upcoming: "bg-blue-50 text-blue-700",
  ongoing: "bg-emerald-50 text-emerald-700",
  completed: "bg-violet-50 text-violet-700",
  draft: "bg-amber-50 text-amber-700",
};

const statusLabels: Record<EventStatus, string> = {
  upcoming: "Upcoming",
  ongoing: "Ongoing",
  completed: "Completed",
  draft: "Draft",
};

export default function EventCard({
  event,
  onView,
  onAttendance,
  onUpload,
}: EventCardProps) {
  const [flipped, setFlipped] = useState(false);

  const canTakeAttendance = event.status === "ongoing";
  const canUploadDocuments = event.status === "completed";

  return (
    <article
      className="group relative h-[420px] w-full [perspective:1200px] sm:h-[430px]"
      onMouseEnter={(e) => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          setFlipped(true);
        }
      }}
      onMouseLeave={(e) => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          setFlipped(false);
        }
      }}
    >
      <div
        className={`
          relative h-full w-full rounded-[22px]
          transition-transform duration-700 ease-in-out
          motion-reduce:transition-none
          [transform-style:preserve-3d]
          ${flipped ? "[transform:rotateY(180deg)]" : ""}
        `}
      >
        {/* FRONT */}
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[var(--shadow-soft)] [backface-visibility:hidden]">
          {/* Poster */}
          <div className="relative h-[255px] shrink-0 overflow-hidden bg-gradient-to-br from-blue-100 via-slate-100 to-blue-200 sm:h-[270px]">
            {event.image ? (
              <img
                src={event.image}
                alt={`${event.title} poster`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                <CalendarDays size={42} className="text-blue-500" />

                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-600">
                  Saakshya Events
                </p>

                <h3 className="mt-3 line-clamp-2 text-xl font-bold text-slate-900 sm:text-2xl">
                  {event.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600">{event.category}</p>
              </div>
            )}

            <span
              className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm ${statusStyles[event.status]}`}
            >
              {statusLabels[event.status]}
            </span>
          </div>

          {/* Front details */}
          <div className="flex flex-1 flex-col justify-between space-y-3 p-4 sm:p-5">
            <div>
              <p className="text-xs font-medium text-blue-600">
                {event.category}
              </p>

              <h3 className="mt-1 line-clamp-1 text-lg font-bold text-slate-900">
                {event.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays size={16} className="shrink-0 text-blue-500" />
              <span>{event.date || "Date not scheduled"}</span>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm text-slate-500">
              <div className="flex min-w-0 items-center gap-2">
                <MapPin size={16} className="shrink-0 text-blue-500" />
                <span className="truncate">
                  {event.location || "Venue not specified"}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <Users size={16} className="text-blue-500" />
                {event.registrations}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="flex w-full items-center justify-center gap-2 border-t border-slate-100 pt-3 text-xs font-semibold text-blue-600 transition hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={`Show actions for ${event.title}`}
            >
              <RotateCw size={14} />
              View event actions
            </button>
          </div>
        </div>

        {/* BACK */}
        <div
          aria-hidden={!flipped}
          className="absolute inset-0 flex flex-col rounded-[22px] border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 shadow-[var(--shadow-elevated)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-6"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              {event.category}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[event.status]}`}
            >
              {statusLabels[event.status]}
            </span>
          </div>

          <h3 className="mt-5 line-clamp-2 text-xl font-bold leading-snug text-slate-900">
            {event.title}
          </h3>

          {event.description && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
              {event.description}
            </p>
          )}

          <div className="mt-5 space-y-3 text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <CalendarDays size={17} className="shrink-0 text-blue-600" />
              <span>{event.date || "Date not scheduled"}</span>
            </div>

            <div className="flex items-center gap-3">
              <Clock3 size={17} className="shrink-0 text-blue-600" />
              <span>{event.time || "Time not specified"}</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={17} className="shrink-0 text-blue-600" />
              <span className="truncate">
                {event.location || "Venue not specified"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Users size={17} className="shrink-0 text-blue-600" />
              <span>{event.registrations} Registered Participants</span>
            </div>
            {event.eventType === "CS" && (
              <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-white/80 p-3">
                <Award size={19} className="shrink-0 text-blue-600" />

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Community Service Hours
                  </p>

                  <p className="mt-0.5 font-bold text-slate-900">
                    {event.csHours !== null
                      ? `${event.csHours} CS Hours`
                      : event.requestedCSHours !== null
                        ? `${event.requestedCSHours} Hours (Pending Approval)`
                        : event.csHoursRequestStatus === "PENDING"
                          ? "Awaiting Approval"
                          : "To Be Confirmed"}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-auto space-y-2.5 pt-5">
            <Button
              type="button"
              onClick={() => onView(event)}
              className="h-10 w-full rounded-xl bg-blue-700 text-white hover:bg-blue-800"
            >
              <Eye size={16} />
              View Details
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={!canTakeAttendance}
              onClick={() => onAttendance(event)}
              className="h-10 w-full rounded-xl border-blue-200 bg-white text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
              title={
                canTakeAttendance
                  ? "Open QR attendance"
                  : "Attendance becomes available when the event is ongoing"
              }
            >
              <QrCode size={16} />
              Take Attendance
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={!canUploadDocuments}
              onClick={() => onUpload(event)}
              className="h-10 w-full rounded-xl border-blue-200 bg-white text-blue-700 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
              title={
                canUploadDocuments
                  ? "Upload post-event documents"
                  : "Available after the event is completed"
              }
            >
              <UploadCloud size={16} />
              Upload Documents
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setFlipped(false)}
            className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <ArrowLeft size={13} />
            Back to poster
          </button>
        </div>
      </div>
    </article>
  );
}
