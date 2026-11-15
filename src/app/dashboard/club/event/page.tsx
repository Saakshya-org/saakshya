"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import EventCard, {
  type EventCardData,
} from "@/components/dashboard/club/EventCard";
import EventFilters from "@/components/dashboard/club/EventFilters";
import EventStats from "@/components/dashboard/club/EventStats";
import { Button } from "@/components/ui/button";
import SubmissionModal from "@/components/modal/SubmissionModal";

import CreateEventForm from "@/components/dashboard/club/event/CreateEventForm";

const mockEvents: EventCardData[] = [
  {
    id: 1,
    title: "AI Workshop 2026",
    category: "Technical",
    date: "25 Jul 2026",
    time: "10:00 AM",
    location: "Seminar Hall, Block A",
    registrations: 120,
    status: "upcoming",
  },
  {
    id: 2,
    title: "Community Outreach Drive",
    category: "Community Service",
    date: "02 Aug 2026",
    time: "09:00 AM",
    location: "Rampur Village, Gurgaon",
    registrations: 45,
    status: "upcoming",
  },
  {
    id: 3,
    title: "Independence Day Celebration",
    category: "Cultural",
    date: "15 Aug 2026",
    time: "04:00 PM",
    location: "University Amphitheatre",
    registrations: 300,
    status: "upcoming",
  },
  {
    id: 4,
    title: "Cleanliness Drive",
    category: "Community Service",
    date: "",
    time: "",
    location: "",
    registrations: 0,
    status: "draft",
    lastEdited: "Last edited 2 hours ago",
  },
  {
    id: 5,
    title: "Web Development Bootcamp",
    category: "Technical",
    date: "",
    time: "",
    location: "",
    registrations: 0,
    status: "draft",
    lastEdited: "Last edited yesterday",
  },
  {
    id: 6,
    title: "Data Science Seminar",
    category: "Technical",
    date: "10 Jun 2026",
    time: "11:00 AM",
    location: "Seminar Hall, Block B",
    registrations: 200,
    status: "completed",
  },
];

export default function ClubEventsPage() {
  const [createEventOpen, setCreateEventOpen] = useState(false); 
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");

  const filteredEvents = useMemo(() => {
    return mockEvents.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.category.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = status === "all" || event.status === status;

      const matchesCategory =
        category === "all" ||
        event.category.toLowerCase().replaceAll(" ", "-") === category;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [search, status, category]);

  const upcomingEvents = filteredEvents.filter(
    (event) => event.status === "upcoming",
  );

  const draftEvents = filteredEvents.filter(
    (event) => event.status === "draft",
  );

  const completedEvents = filteredEvents.filter(
    (event) => event.status === "completed",
  );

  function handleCreateEvent() {
    setCreateEventOpen(true);
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Events
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Create, manage and track all your club events from one place.
          </p>
        </div>

        <Button
          onClick={handleCreateEvent}
          size="lg"
          className="
            h-11
            rounded-xl
            bg-[var(--gradient-primary)]
            px-5
            text-black
            shadow-sm
            hover:opacity-95
          "
        >
          <Plus size={18} />
          Create Event
        </Button>
      </div>

      {/* Statistics */}
      <EventStats total={18} upcoming={5} drafts={2} completed={11} />

      {/* Filters */}
      <EventFilters
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onCategoryChange={setCategory}
      />

      {/* Upcoming */}
      <EventSection
        title="Upcoming Events"
        count={upcomingEvents.length}
        events={upcomingEvents}
      />

      {/* Drafts */}
      <EventSection
        title="Draft Events"
        count={draftEvents.length}
        events={draftEvents}
      />

      {/* Completed */}
      <EventSection
        title="Past Events"
        count={completedEvents.length}
        events={completedEvents}
      />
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

interface EventSectionProps {
  title: string;
  count: number;
  events: EventCardData[];
}

function EventSection({ title, count, events }: EventSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          {title} <span className="font-normal text-slate-400">({count})</span>
        </h2>

        {count > 0 && (
          <button
            type="button"
            className="
              text-sm
              font-medium
              text-blue-600
              transition-colors
              hover:text-blue-700
            "
          >
            View all →
          </button>
        )}
      </div>

      {events.length > 0 ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {events.map((event) => (
            <EventCard key={event.id} event={event} variant={event.status} />
          ))}
        </div>
      ) : (
        <div
          className="
            rounded-2xl
            border
            border-dashed
            border-slate-200
            bg-white
            px-6
            py-10
            text-center
          "
        >
          <p className="text-sm text-slate-400">
            No {title.toLowerCase()} found.
          </p>
        </div>
      )}
    </section>
  );
}
