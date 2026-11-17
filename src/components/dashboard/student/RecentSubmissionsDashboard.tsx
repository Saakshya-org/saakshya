"use client";

import Link from "next/link";

import {
  CheckCircle2,
  Clock3,
  RefreshCw,
  Search,
} from "lucide-react";

type Submission = {
  id: number;
  title: string;
  category: string;
  date: string;
  status: "Pending" | "Approved" | "Needs Revision";
};

const submissions: Submission[] = [
  {
    id: 1,
    title: "Weekend Teaching Program",
    category: "Community Service",
    date: "12 Jun 2026",
    status: "Pending",
  },
  {
    id: 2,
    title: "Machine Learning Specialization",
    category: "General Proficiency",
    date: "08 Jun 2026",
    status: "Approved",
  },
  {
    id: 3,
    title: "Smart India Hackathon",
    category: "General Proficiency",
    date: "05 Jun 2026",
    status: "Needs Revision",
  },
];

function StatusIcon({
  status,
}: {
  status: Submission["status"];
}) {
  if (status === "Approved") {
    return (
      <CheckCircle2 className="h-4 w-4 text-green-600" />
    );
  }

  if (status === "Needs Revision") {
    return (
      <RefreshCw className="h-4 w-4 text-orange-600" />
    );
  }

  return (
    <Clock3 className="h-4 w-4 text-yellow-600" />
  );
}

function statusClass(status: Submission["status"]) {
  if (status === "Approved") {
    return "bg-green-50 text-green-700";
  }

  if (status === "Needs Revision") {
    return "bg-orange-50 text-orange-700";
  }

  return "bg-yellow-50 text-yellow-700";
}

export default function RecentSubmissionsDashboard() {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-[var(--shadow-soft)] h-[250px]">

      {/* Header */}
      <div className="mb-3 flex items-start justify-between">

        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Recent Submissions
          </h2>

          <p className="text-xs text-[var(--text-secondary)]">
            Track the status of your recent submissions
          </p>
        </div>

        {/* View All Submissions */}
        <Link
          href="/dashboard/student/submissions"
          aria-label="View all submissions"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
        >
          <Search className="h-4 w-4" />
        </Link>

      </div>

      {/* Submission List */}
      <div
        className="h-[165px] space-y-1.5 overflow-y-auto pr-1"
        style={{ scrollbarGutter: "stable" }}
      >
        {submissions.map((submission) => (
          <div
            key={submission.id}
            className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2"
          >

            {/* Submission Info */}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {submission.title}
              </p>

              <p className="mt-0.5 text-xs text-slate-500">
                {submission.category} • {submission.date}
              </p>
            </div>

            {/* Status */}
            <div
              className={`ml-3 flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusClass(
                submission.status
              )}`}
            >
              <StatusIcon status={submission.status} />

              <span>{submission.status}</span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}