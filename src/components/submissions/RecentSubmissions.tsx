"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Award, HeartHandshake, RefreshCw } from "lucide-react";

import StatusBadge from "@/components/ui/badges/StatusBadge";
import FilterSelect from "@/components/ui/select/FilterSelect";
import TypeBadge from "@/components/ui/badges/TypeBadge";

type SubmissionStatus =
  | "Pending"
  | "Under Review"
  | "Approved"
  | "Needs Revision"
  | "Rejected";

type SubmissionType = "Community Service" | "General Proficiency";

interface SubmissionFile {
  id: number;
  fileType: string;
  originalName: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
}

interface Submission {
  id: number;
  category: "CS" | "GP";
  gpSubCategory: string | null;
  title: string;
  description: string;
  details: Record<string, unknown>;
  status: string;
  mentorFeedback: string | null;
  submittedAt: string;
  reviewedAt: string | null;
  files: SubmissionFile[];
}

function getOrganization(details: Record<string, unknown>) {
  const organization = details.organization;
  return typeof organization === "string" && organization.trim()
    ? organization
    : "Organization not specified";
}

function getDisplayStatus(status: string): SubmissionStatus {
  switch (status) {
    case "APPROVED":
      return "Approved";
    case "NEEDS_REVISION":
      return "Needs Revision";
    case "REJECTED":
      return "Rejected";
    case "UNDER_REVIEW":
      return "Under Review";
    case "PENDING":
    default:
      return "Pending";
  }
}

function getStatusFilterValue(status: string) {
  switch (status) {
    case "APPROVED":
      return "approved";
    case "NEEDS_REVISION":
      return "revision";
    case "REJECTED":
      return "rejected";
    case "UNDER_REVIEW":
      return "review";
    case "PENDING":
    default:
      return "pending";
  }
}

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function RecentSubmissions() {
  const router = useRouter();

  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [showHistory, setShowHistory] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasMoreSubmissions, setHasMoreSubmissions] = useState(false);

  const fetchSubmissions = useCallback(async (all: boolean) => {
    setLoading(true);
    setError("");

    try {
      const endpoint = all ? "/api/submissions" : "/api/submissions?limit=6";

      const response = await fetch(endpoint, {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to load your submissions.");
      }

      if (!Array.isArray(result.submissions)) {
        throw new Error("Unexpected response received from the server.");
      }

      const fetchedSubmissions = result.submissions as Submission[];

      if (all) {
        setSubmissions(fetchedSubmissions);
        setHasMoreSubmissions(false);
      } else {
        setSubmissions(fetchedSubmissions.slice(0, 5));
        setHasMoreSubmissions(fetchedSubmissions.length > 5);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading submissions.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSubmissions(showHistory);

    const handleSubmissionUpdate = () => {
      void fetchSubmissions(showHistory);
    };

    window.addEventListener("submissions-updated", handleSubmissionUpdate);

    return () => {
      window.removeEventListener("submissions-updated", handleSubmissionUpdate);
    };
  }, [fetchSubmissions, showHistory]);

  const filteredSubmissions = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return submissions.filter((submission) => {
      const organization = getOrganization(submission.details);
      const displayStatus = getStatusFilterValue(submission.status);

      const matchesSearch =
        submission.title.toLowerCase().includes(searchTerm) ||
        organization.toLowerCase().includes(searchTerm);

      const matchesCategory =
        category === "all" ||
        (category === "cs" && submission.category === "CS") ||
        (category === "gp" && submission.category === "GP");

      const matchesStatus = status === "all" || displayStatus === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [submissions, search, category, status]);

  return (
    <div
      className="
        w-full min-w-0
        rounded-2xl sm:rounded-[24px] lg:rounded-[32px]
        border border-slate-200
        bg-white p-4 sm:p-6 lg:p-8
        shadow-sm
        transition-all duration-300
        hover:border-blue-200 hover:shadow-lg
      "
    >
      {/* Header and toolbar */}
      <div className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(220px,0.8fr)]">
        <div className="shrink-0">
          <h2 className="text-lg font-bold text-slate-950 sm:text-xl">
            {showHistory ? "Submission History" : "Recent Submissions"}
            <span
              className="
                ml-2 inline-flex items-center
                rounded-xl bg-blue-100
                px-2 py-0.5
                text-xs font-semibold text-blue-700
              "
            >
              ({filteredSubmissions.length})
            </span>
          </h2>

          <p className="mt-1 text-slate-500">
            Track the status of your activity submissions.
          </p>
        </div>

        <div className="relative w-full min-w-0">
          <Search
            size={18}
            className="
              absolute left-4 top-1/2
              -translate-y-1/2 text-slate-400
            "
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by activity or organization..."
            className="
              h-11 w-full rounded-2xl
              border border-slate-200
              bg-slate-50 pl-11 pr-4
              text-sm
              transition-all duration-300
              placeholder:text-slate-400
              hover:border-blue-300 hover:bg-white
              focus:border-blue-500 focus:bg-white
              focus:outline-none focus:ring-4 focus:ring-blue-100
            "
          />
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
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

        {(showHistory || hasMoreSubmissions) && (
          <button
            type="button"
            onClick={() => setShowHistory((previous) => !previous)}
            className="
              w-fit justify-self-start
              rounded-xl px-4 py-2
              text-sm font-medium text-blue-600
              transition-all duration-300
              hover:bg-blue-50 hover:text-blue-700
            "
          >
            {showHistory ? "Show Less ↑" : "View All →"}
          </button>
        )}
      </div>

      <div className="my-6 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      {/* Table */}
      <div className="w-full min-w-0 overflow-x-auto rounded-2xl border border-slate-200 sm:rounded-3xl">
        <table className="w-full min-w-[700px] table-fixed border-collapse">
          <thead
            className="
              bg-gradient-to-r
              from-slate-50 via-white to-blue-50/40
            "
          >
            <tr>
              <th className="w-[30%] py-3 pl-8 text-center text-sm font-semibold text-slate-600">
                Activity
              </th>
              <th className="w-[18%] py-3 text-center text-sm font-semibold text-slate-600">
                Type
              </th>
              <th className="w-[17%] py-3 text-center text-sm font-semibold text-slate-600">
                Submitted
              </th>
              <th className="w-[20%] py-3 text-center text-sm font-semibold text-slate-600">
                Status
              </th>
              <th className="w-[15%] py-3 pr-8 text-right text-sm font-semibold text-slate-600">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center">
                  <div className="flex flex-col items-center gap-3 text-slate-500">
                    <RefreshCw
                      size={24}
                      className="animate-spin text-blue-600"
                    />
                    <p className="text-sm">Loading your submissions...</p>
                  </div>
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={5} className="px-8 py-16 text-center">
                  <p className="font-semibold text-slate-900">
                    Could not load submissions
                  </p>
                  <p className="mt-2 text-sm text-slate-500">{error}</p>
                  <button
                    type="button"
                    onClick={() => void fetchSubmissions(showHistory)}
                    className="
                      mt-4 rounded-xl bg-blue-600
                      px-4 py-2 text-sm font-medium text-white
                      hover:bg-blue-700
                    "
                  >
                    Try Again
                  </button>
                </td>
              </tr>
            ) : filteredSubmissions.length > 0 ? (
              filteredSubmissions.map((submission) => {
                const isCommunityService = submission.category === "CS";
                const Icon = isCommunityService ? HeartHandshake : Award;

                const type: SubmissionType = isCommunityService
                  ? "Community Service"
                  : "General Proficiency";

                return (
                  <tr
                    key={submission.id}
                    className="
                      group border-t border-slate-100/80
                      transition-all duration-300
                      hover:bg-blue-50
                    "
                  >
                    <td className="py-5 pl-8">
                      <div className="flex items-center gap-4">
                        <div
                          className="
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-2xl bg-slate-50
                            transition-all duration-300
                            group-hover:scale-105 group-hover:bg-blue-100
                          "
                        >
                          <Icon size={22} className="text-slate-700" />
                        </div>

                        <div className="min-w-0">
                          <p
                            className="
                              break-words font-semibold text-slate-900
                              transition-colors duration-300
                              group-hover:text-blue-700
                            "
                          >
                            {submission.title}
                          </p>
                          <p className="mt-1 break-words text-sm text-slate-500">
                            {getOrganization(submission.details)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-5">
                      <div className="flex justify-center">
                        <TypeBadge type={type} />
                      </div>
                    </td>

                    <td className="px-4 py-5 text-center text-sm text-slate-500">
                      {formatDate(submission.submittedAt)}
                    </td>

                    <td className="py-5">
                      <div className="flex justify-center">
                        <StatusBadge
                          status={getDisplayStatus(submission.status)}
                        />
                      </div>
                    </td>

                    <td className="py-5 pr-8 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          router.push(
                            `/dashboard/student/submissions/${submission.id}`,
                          )
                        }
                        className="
                          inline-flex items-center gap-2
                          rounded-xl border border-transparent
                          px-3 py-2 text-sm font-medium
                          text-slate-600
                          transition-all duration-300
                          hover:border-blue-200 hover:bg-blue-50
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
                        mx-auto flex h-16 w-16
                        items-center justify-center
                        rounded-2xl bg-slate-100 text-2xl
                      "
                    >
                      📄
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-slate-900">
                      {submissions.length === 0
                        ? "No submissions yet"
                        : "No submissions found"}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {submissions.length === 0
                        ? "Your submitted activities will appear here."
                        : "Try changing your search keywords or selected filters."}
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
