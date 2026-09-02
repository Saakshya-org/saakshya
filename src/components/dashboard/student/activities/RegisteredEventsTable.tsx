"use client";

import { CalendarDays, Search, Users } from "lucide-react";
import { useMemo, useState } from "react";
import FilterSelect from "@/components/ui/select/FilterSelect";

type RegisteredEvent = {
  eventId: number;
  title: string;
  club: string;
  date: string;
  type: string;
  csHours?: number | null;
};

export default function RegisteredEventsTable({
  events,
}: {
  events: RegisteredEvent[];
}) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        event.title.toLowerCase().includes(searchValue) ||
        event.club.toLowerCase().includes(searchValue);

      const matchesType =
        type === "all" ||
        (type === "cs" && event.type === "CS") ||
        (type === "gp" && event.type === "GP");

      return matchesSearch && matchesType;
    });
  }, [events, search, type]);

  return (
    <div
      id="registered-events"
      className="
        rounded-[32px]
        border
        border-slate-200
        bg-white
        p-8
        shadow-sm
        transition-all
        duration-300
        hover:border-blue-200
        hover:shadow-lg
      "
    >
      {/* HEADER + TOOLBAR */}

      <div className="flex items-center justify-between gap-6">
        {/* LEFT */}

        <div className="shrink-0">
          <h2 className="text-2xl font-bold text-slate-950">
            Registered Events

            <span
              className="
                ml-3
                rounded-2xl
                bg-blue-100
                px-2.5
                py-1
                text-sm
                font-semibold
                text-blue-700
              "
            >
              ({filteredEvents.length})
            </span>
          </h2>

          <p className="mt-1 text-slate-500">
            Events you are currently registered for.
          </p>
        </div>

        {/* SEARCH */}

        <div className="relative w-full max-w-sm">
          <Search
            size={18}
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-slate-400
            "
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events or clubs..."
            className="
              h-11
              w-full
              rounded-2xl
              border
              border-slate-200
              bg-slate-50
              pl-11
              pr-4
              text-sm
              transition-all
              duration-300
              placeholder:text-slate-400
              hover:border-blue-300
              hover:bg-white
              focus:border-blue-500
              focus:bg-white
              focus:outline-none
              focus:ring-4
              focus:ring-blue-100
            "
          />
        </div>

        {/* FILTER */}

        <div className="flex items-center gap-3">
          <FilterSelect
            placeholder="Event Type"
            value={type}
            onValueChange={setType}
            options={[
              {
                label: "All Types",
                value: "all",
              },
              {
                label: "Community Service",
                value: "cs",
              },
              {
                label: "General Proficiency",
                value: "gp",
              },
            ]}
          />
        </div>
      </div>

      {/* DIVIDER */}

      <div
        className="
          my-6
          h-px
          bg-gradient-to-r
          from-transparent
          via-slate-200
          to-transparent
        "
      />

      {/* TABLE */}

      <div className="overflow-hidden rounded-3xl border border-slate-200">
        <table className="w-full table-fixed border-collapse">
          <thead
            className="
              bg-gradient-to-r
              from-slate-50
              via-white
              to-blue-50/40
            "
          >
            <tr>
              <th
                className="
                  w-[32%]
                  py-4
                  pl-8
                  text-left
                  text-sm
                  font-semibold
                  text-slate-600
                "
              >
                Event
              </th>

              <th
                className="
                  w-[20%]
                  py-4
                  text-left
                  text-sm
                  font-semibold
                  text-slate-600
                "
              >
                Club
              </th>

              <th
                className="
                  w-[17%]
                  py-4
                  text-center
                  text-sm
                  font-semibold
                  text-slate-600
                "
              >
                Date
              </th>

              <th
                className="
                  w-[15%]
                  py-4
                  text-center
                  text-sm
                  font-semibold
                  text-slate-600
                "
              >
                Type
              </th>

              <th
                className="
                  w-[16%]
                  py-4
                  pr-8
                  text-center
                  text-sm
                  font-semibold
                  text-slate-600
                "
              >
                CS Hours
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => {
                const isCS = event.type === "CS";

                return (
                  <tr
                    key={event.eventId}
                    className="
                      group
                      border-t
                      border-slate-100/80
                      transition-all
                      duration-300
                      hover:bg-blue-50
                    "
                  >
                    {/* EVENT */}

                    <td className="py-5 pl-8">
                      <div className="flex items-center gap-4">
                        <div
                          className="
                            flex
                            h-10
                            w-10
                            shrink-0
                            items-center
                            justify-center
                            rounded-2xl
                            bg-slate-50
                            transition-all
                            duration-300
                            group-hover:scale-105
                            group-hover:bg-blue-100
                          "
                        >
                          <CalendarDays
                            size={21}
                            className="
                              text-slate-600
                              transition-colors
                              group-hover:text-blue-600
                            "
                          />
                        </div>

                        <div className="min-w-0">
                          <p
                            className="
                              truncate
                              font-semibold
                              text-slate-900
                              transition-colors
                              duration-300
                              group-hover:text-blue-700
                            "
                          >
                            {event.title}
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            Registered event
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* CLUB */}

                    <td className="py-5">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Users
                          size={16}
                          className="text-slate-400"
                        />

                        <span>{event.club}</span>
                      </div>
                    </td>

                    {/* DATE */}

                    <td className="px-4 py-5 text-center text-sm text-slate-500">
                      {new Date(event.date).toLocaleDateString()}
                    </td>

                    {/* TYPE */}

                    <td className="py-5">
                      <div className="flex justify-center">
                        <span
                          className={`
                            rounded-full
                            px-3
                            py-1
                            text-xs
                            font-semibold
                            ${
                              isCS
                                ? "bg-blue-100 text-blue-700"
                                : "bg-purple-100 text-purple-700"
                            }
                          `}
                        >
                          {isCS
                            ? "Community Service"
                            : "General Proficiency"}
                        </span>
                      </div>
                    </td>

                    {/* CS HOURS */}

                    <td className="py-5 pr-8 text-center">
                      {isCS ? (
                        <span className="font-semibold text-slate-800">
                          {event.csHours ?? "—"}
                        </span>
                      ) : (
                        <span className="text-slate-400">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              /* EMPTY STATE */

              <tr>
                <td
                  colSpan={5}
                  className="px-8 py-20 text-center"
                >
                  <div className="mx-auto max-w-[340px]">
                    <div
                      className="
                        mx-auto
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-2xl
                        bg-slate-100
                      "
                    >
                      <CalendarDays
                        size={28}
                        className="text-slate-400"
                      />
                    </div>

                    <h3
                      className="
                        mt-5
                        text-lg
                        font-semibold
                        text-slate-900
                      "
                    >
                      No registered events found
                    </h3>

                    <p
                      className="
                        mt-2
                        text-sm
                        leading-6
                        text-slate-500
                      "
                    >
                      Try changing your search or selected
                      event type filter.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}