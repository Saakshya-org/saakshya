"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import StatusBadge from "@/components/ui/badges/StatusBadge";
import FilterSelect from "@/components/ui/select/FilterSelect";
import { Award, HeartHandshake } from "lucide-react";
import TypeBadge from "@/components/ui/badges/TypeBadge";

const submissions = [
  {
    id: 1,
    title: "Weekend Teaching Program",
    organization: "Smile Foundation",
    type: "Community Service",
    submitted: "12 Jun 2026",
    status: "Pending" as const,
    icon: HeartHandshake,
  },
  {
    id: 2,
    title: "Machine Learning Specialization",
    organization: "Coursera",
    type: "General Proficiency",
    submitted: "08 Jun 2026",
    status: "Approved" as const,
    icon: Award,
  },
  {
    id: 3,
    title: "Smart India Hackathon",
    organization: "AICTE",
    type: "General Proficiency",
    submitted: "05 Jun 2026",
    status: "Needs Revision" as const,
    icon: Award,
  },
];

export default function RecentSubmissions() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const filteredSubmissions = useMemo(() => {
    return submissions.filter((submission) => {
      const matchesSearch =
        submission.title.toLowerCase().includes(search.toLowerCase()) ||
        submission.organization.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        (category === "cs" && submission.type === "Community Service") ||
        (category === "gp" && submission.type === "General Proficiency");

      const matchesStatus =
        status === "all" ||
        submission.status.toLowerCase().replace(/\s+/g, "-") === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [search, category, status]);
  return (
    <div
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
      {/* Header + Toolbar */}

      <div className="flex items-center justify-between gap-6">
        {/* Left */}

        <div className="shrink-0">
          <h2 className="text-2xl font-bold text-slate-950">
            Recent Submissions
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
              ({filteredSubmissions.length})
            </span>
          </h2>

          <p className="mt-1 text-slate-500">
            Track the status of your recent activity submissions.
          </p>
        </div>

        {/* Search */}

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
            placeholder="Search submissions by title..."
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

        {/* Filters */}

        <div className="flex items-center gap-3">
          <FilterSelect
            placeholder="Category"
            value={category}
            onValueChange={setCategory}
            options={[
              { label: "All Categories", value: "all" },
              { label: "Community Service", value: "cs" },
              { label: "General Proficiency", value: "gp" },
            ]}
          />

          <FilterSelect
            placeholder="Status"
            value={status}
            onValueChange={setStatus}
            options={[
              { label: "All Status", value: "all" },
              { label: "Pending", value: "pending" },
              { label: "Under Review", value: "review" },
              { label: "Approved", value: "approved" },
              { label: "Needs Revision", value: "revision" },
              { label: "Rejected", value: "rejected" },
            ]}
          />
        </div>

        {/* View All */}

        <button
          className="
          shrink-0

          rounded-xl

          px-4
          py-2

          font-medium
          text-blue-600

          transition-all
          duration-300

          hover:bg-blue-50
          hover:text-blue-700
        "
        >
          View History →
        </button>
      </div>

      {/* Divider */}

      <div className="my-6 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      {/* Table */}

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
              <th className="w-[30%] py-3 pl-8 text-center text-sm font-semibold text-slate-600">
                Activity
              </th>

              <th className="w-[18%] py-3 text-center text-sm font-semibold text-slate-600">
                Type
              </th>

              <th className="w-[15%] py-3 text-center text-sm font-semibold text-slate-600">
                Submitted
              </th>

              <th className="w-[17%] py-3 text-center text-sm font-semibold text-slate-600">
                Status
              </th>

              <th className="w-[8%] py-3 pr-8 text-right text-sm font-semibold text-slate-600">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredSubmissions.length > 0 ? (
              filteredSubmissions.map((submission) => {
                const Icon = submission.icon;

                return (
                  <tr
                    key={submission.id}
                    className="
            group
            cursor-pointer

            border-t
            border-slate-100/80

            transition-all
            duration-300

            hover:bg-blue-50
          "
                  >
                    <td className="py-5 pl-8">
                      <div className="flex items-center gap-4">
                        <div
                          className="
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center

                            rounded-2xl

                            bg-slate-50
                            group-hover:bg-blue-50

                            transition-all
                            duration-300

                            group-hover:scale-105
                            group-hover:bg-blue-100
                        "
                        >
                          <Icon size={22} className="text-slate-700" />
                        </div>

                        <div>
                          <p
                            className="
          font-semibold
          text-slate-900

          transition-colors
          duration-300

          group-hover:text-blue-700
        "
                          >
                            {submission.title}
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            {submission.organization}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-5">
                      <div className="flex justify-center">
                        <TypeBadge type={submission.type as never} />
                      </div>
                    </td>

                    <td className="px-6 py-5 text-center text-sm text-slate-500">
                      {submission.submitted}
                    </td>

                    <td className="py-5">
                      <div className="flex justify-center">
                        <StatusBadge status={submission.status} />
                      </div>
                    </td>

                    <td className="py-5 pr-8 text-right">
                      <button
                        className="
                        inline-flex
                        items-center
                        gap-2

                        rounded-xl

                        border
                        border-transparent

                        px-3
                        py-2

                        text-sm
                        font-medium

                        text-slate-600

                        transition-all
                        duration-300

                        hover:border-blue-200
                        hover:bg-blue-50
                        hover:text-blue-700
                        "
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center">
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
                      📄
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-slate-900">
                      No submissions found
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Try changing your search keywords or selected filters.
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
