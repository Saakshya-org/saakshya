"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Loader2, CalendarDays } from "lucide-react";

import EventCard, {
  type EventCardData,
} from "@/components/dashboard/club/EventCard";

import EventFilters, {
  type EventStatusFilter,
} from "@/components/dashboard/club/EventFilters";

import EventStats from "@/components/dashboard/club/EventStats";
import { Button } from "@/components/ui/button";
import SubmissionModal from "@/components/modal/SubmissionModal";
import CreateEventForm from "@/components/dashboard/club/event/CreateEventForm";

type ApiEvent = {
  id: number;
  title: string;
  description: string;
  location: string;
  date: string;
  type: "CS" | "GP";
  posterUrl?: string | null;
  _count?: {
    registrations: number;
  };
};

export default function ClubEventsPage() {
  const router = useRouter();

  const [events, setEvents] = useState<EventCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [createEventOpen, setCreateEventOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<EventStatusFilter>("all");

  // FETCH EVENTS
  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);

        const response = await fetch("/api/events", {
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to fetch events.");
        }

        const apiEvents: ApiEvent[] = Array.isArray(data.events)
          ? data.events
          : [];

        const mappedEvents: EventCardData[] = apiEvents.map((event) => {
          const eventDate = new Date(event.date);
          const today = new Date();

          today.setHours(0, 0, 0, 0);

          const normalizedEventDate = new Date(eventDate);
          normalizedEventDate.setHours(0, 0, 0, 0);

          // The current database stores only one event date.
          // Therefore, ongoing status cannot yet be determined reliably.
          const eventStatus =
            normalizedEventDate >= today ? "upcoming" : "completed";

          return {
            id: event.id,
            title: event.title,
            description: event.description,
            image: event.posterUrl ?? undefined,
            category:
              event.type === "CS" ? "Community Service" : "General Proficiency",
            date: eventDate.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }),
            time: eventDate.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            location: event.location,
            registrations: event._count?.registrations ?? 0,
            status: eventStatus,
          };
        });

        setEvents(mappedEvents);
        setError("");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  // EVENT COUNTS
  const totalEvents = events.length;

  const upcomingEvents = events.filter((event) => event.status === "upcoming");

  const ongoingEvents = events.filter((event) => event.status === "ongoing");

  const completedEvents = events.filter(
    (event) => event.status === "completed",
  );

  // SEARCH + STATUS FILTERING
  const filteredEvents = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(searchTerm) ||
        event.category.toLowerCase().includes(searchTerm) ||
        event.location.toLowerCase().includes(searchTerm);

      const matchesStatus = status === "all" || event.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [events, search, status]);

  // EVENT ACTIONS
  function handleView(event: EventCardData) {
    router.push(`/dashboard/club/event/${event.id}`);
  }

  function handleAttendance(event: EventCardData) {
    router.push(`/dashboard/club/attendance?eventId=${event.id}`);
  }

  function handleUpload(event: EventCardData) {
    router.push(`/dashboard/club/post-event?eventId=${event.id}`);
  }

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-7">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            All Events
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Create, manage and track all your club events in one place.
          </p>
        </div>

        <Button
          onClick={() => setCreateEventOpen(true)}
          className="h-11 rounded-xl bg-blue-600 px-5 text-white shadow-sm hover:bg-blue-700"
        >
          <Plus size={18} />
          Create New Event
        </Button>
      </div>

      {/* STATISTICS */}
      <EventStats
        total={totalEvents}
        upcoming={upcomingEvents.length}
        ongoing={ongoingEvents.length}
        completed={completedEvents.length}
      />

      {/* STATUS TABS + SEARCH */}
      <EventFilters
        activeStatus={status}
        onStatusChange={setStatus}
        onSearchChange={setSearch}
        counts={{
          all: totalEvents,
          upcoming: upcomingEvents.length,
          ongoing: ongoingEvents.length,
          completed: completedEvents.length,
        }}
      />

      {/* EVENT GRID */}
      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <Loader2 className="animate-spin text-blue-600" size={22} />
            Loading your events...
          </div>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="font-medium text-red-700">{error}</p>
          <p className="mt-2 text-sm text-red-500">
            Please refresh the page and try again.
          </p>
        </div>
      ) : filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 2xl:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onView={handleView}
              onAttendance={handleAttendance}
              onUpload={handleUpload}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <CalendarDays size={27} />
          </div>

          <h3 className="mt-4 text-lg font-semibold text-slate-900">
            No events found
          </h3>

          <p className="mt-2 max-w-sm text-sm text-slate-500">
            {search
              ? "No events match your search. Try another keyword."
              : status !== "all"
                ? `There are no ${status} events at the moment.`
                : "You haven't created any events yet. Create your first event to get started."}
          </p>

          {status === "all" && !search && (
            <Button
              onClick={() => setCreateEventOpen(true)}
              className="mt-5 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
            >
              <Plus size={17} />
              Create Event
            </Button>
          )}
        </div>
      )}

      {/* CREATE EVENT MODAL */}
      <SubmissionModal
        open={createEventOpen}
        onClose={() => setCreateEventOpen(false)}
        title="Create New Event"
        subtitle="Plan, organize and publish your club event."
      >
        <CreateEventForm />
      </SubmissionModal>
    </div>
  );
}
