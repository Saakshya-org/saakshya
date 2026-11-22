
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Filter,
  Clock3,
  CheckCircle2,
  XCircle,
  FileText,
  Eye,
  Download,
  HeartHandshake,
  Award,
  CalendarDays,
  UserRound,
  MessageSquare,
  RefreshCw,
  ChevronRight,
  ClipboardList,
  X,
} from "lucide-react";

type Category = "CS" | "GP";
type Status =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "NEEDS_REVISION";

interface ApiFile {
  id: number;
  fileType: string;
  originalName: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
}

interface ApiSubmission {
  id: number;
  category: Category;
  gpSubCategory?: string | null;
  title: string;
  description: string;
  details: Record<string, unknown>;
  status: Status;
  mentorFeedback?: string | null;
  submittedAt: string;
  reviewedAt?: string | null;
  student: {
    id: number;
    name: string;
    rollNumber?: string | null;
    email: string;
  };
  files: ApiFile[];
}

interface Submission {
  id: number;
  student: string;
  rollNo: string;
  email: string;
  title: string;
  organization: string;
  category: Category;
  subCategory?: string;
  submittedAt: string;
  activityDate: string;
  claimedHours: number | null;
  description: string;
  status: Status;
  feedback?: string;
  documents: ApiFile[];
}

const statusConfig: Record<
  Status,
  { label: string; className: string; dot: string }
> = {
  PENDING: {
    label: "Pending",
    className: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
  },
  APPROVED: {
    label: "Approved",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
  },
  REJECTED: {
    label: "Rejected",
    className: "bg-red-50 text-red-700 border-red-200",
    dot: "bg-red-500",
  },
  NEEDS_REVISION: {
    label: "Needs Revision",
    className: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-500",
  },
};

function formatDate(value: unknown): string {
  if (!value) return "Not provided";

  const date = new Date(String(value));

  if (Number.isNaN(date.getTime())) return String(value);

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getString(
  details: Record<string, unknown>,
  ...keys: string[]
): string {
  for (const key of keys) {
    const value = details[key];

    if (
      value !== undefined &&
      value !== null &&
      String(value).trim() !== ""
    ) {
      return String(value);
    }
  }

  return "";
}

function mapSubmission(item: ApiSubmission): Submission {
  const details = item.details ?? {};

  const organization = getString(details, "organization");

  const activityDate =
    getString(details, "startDate", "activityDate") ||
    getString(details, "endDate");

  const rawHours = details.hours;
  const parsedHours =
    rawHours !== undefined && rawHours !== null
      ? Number(rawHours)
      : null;

  const claimedHours =
    item.category === "CS" &&
    parsedHours !== null &&
    Number.isFinite(parsedHours)
      ? parsedHours
      : null;

  const subCategory =
    item.category === "GP"
      ? (
          item.gpSubCategory ||
          getString(details, "activityType", "otherActivityType")
        )
          .replaceAll("_", " ")
          .toLowerCase()
          .replace(/\b\w/g, (letter) => letter.toUpperCase())
      : getString(details, "category", "otherCategory");

  return {
    id: item.id,
    student: item.student.name,
    rollNo: item.student.rollNumber || "Roll number not available",
    email: item.student.email,
    title:
      item.title ||
      getString(details, "activityName", "activityTitle") ||
      "Untitled submission",
    organization: organization || "Not provided",
    category: item.category,
    subCategory: subCategory || undefined,
    submittedAt: formatDate(item.submittedAt),
    activityDate: activityDate
      ? formatDate(activityDate)
      : "Not provided",
    claimedHours,
    description: item.description || "No description provided.",
    status: item.status,
    feedback: item.mentorFeedback || "",
    documents: item.files || [],
  };
}

function StatusBadge({ status }: { status: Status }) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold ${config.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: number;
  subtitle: string;
  icon: React.ElementType;
  iconClass: string;
}) {
  return (
    <div className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
            {value}
          </h3>
          <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconClass}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function MentorReviewPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [selectedSubmission, setSelectedSubmission] =
    useState<Submission | null>(null);

  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [feedback, setFeedback] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [saving, setSaving] = useState(false);
  const [openingFileId, setOpeningFileId] = useState<number | null>(null);

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    setLoadError("");

    try {
      const response = await fetch("/api/mentor/submissions", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Unable to load submissions.",
        );
      }

      const apiSubmissions: ApiSubmission[] = data.submissions || [];

      const mapped = apiSubmissions.map(mapSubmission);

      setSubmissions(mapped);

      setSelectedSubmission((current) => {
        if (!current) return null;

        return mapped.find((item) => item.id === current.id) || null;
      });
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Something went wrong while loading submissions.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  const counts = useMemo(
    () => ({
      total: submissions.length,
      pending: submissions.filter((s) => s.status === "PENDING").length,
      approved: submissions.filter((s) => s.status === "APPROVED").length,
      attention: submissions.filter(
        (s) =>
          s.status === "REJECTED" || s.status === "NEEDS_REVISION",
      ).length,
    }),
    [submissions],
  );

  const filteredSubmissions = useMemo(() => {
    const term = search.toLowerCase().trim();

    return submissions.filter((submission) => {
      const matchesSearch =
        submission.student.toLowerCase().includes(term) ||
        submission.rollNo.toLowerCase().includes(term) ||
        submission.title.toLowerCase().includes(term) ||
        submission.organization.toLowerCase().includes(term);

      const matchesTab =
        activeTab === "ALL" || submission.status === activeTab;

      const matchesCategory =
        category === "ALL" || submission.category === category;

      return matchesSearch && matchesTab && matchesCategory;
    });
  }, [submissions, search, activeTab, category]);

  const handleReview = async (status: Status) => {
    if (!selectedSubmission || saving) return;

    if (status !== "APPROVED" && !feedback.trim()) {
      setActionError(
        "Please provide feedback before submitting this decision.",
      );
      return;
    }

    setSaving(true);
    setActionError("");

    try {
      const response = await fetch(
        `/api/mentor/submissions/${selectedSubmission.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status,
            mentorFeedback: feedback.trim(),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Unable to save your decision.",
        );
      }

      setSelectedSubmission(null);
      setFeedback("");

      await fetchSubmissions();
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving your decision.",
      );
    } finally {
      setSaving(false);
    }
  };

  const openReview = (submission: Submission) => {
    setSelectedSubmission(submission);
    setFeedback(submission.feedback || "");
    setActionError("");
  };

  const openDocument = async (
    submissionId: number,
    file: ApiFile,
  ) => {
    if (openingFileId !== null) return;

    setOpeningFileId(file.id);
    setActionError("");

    try {
      const response = await fetch(
        `/api/submissions/${submissionId}/files/${file.id}`,
        {
          method: "GET",
          cache: "no-store",
        },
      );

      const data = await response.json();

      if (!response.ok || !data.url) {
        throw new Error(
          data.error || data.message || "Unable to open this document.",
        );
      }

      window.open(data.url, "_blank", "noopener,noreferrer");
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Unable to open this document.",
      );
    } finally {
      setOpeningFileId(null);
    }
  };

  const closeReview = () => {
    if (saving) return;

    setSelectedSubmission(null);
    setFeedback("");
    setActionError("");
  };

  return (
    <div className="w-full min-w-0 space-y-7">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
            <ClipboardList size={16} />
            Mentor Portal
            <ChevronRight size={14} />
            <span className="text-slate-500">External Reviews</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            External Submission Reviews
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Review and verify student-submitted Community Service and General
            Proficiency activities.
          </p>
        </div>

        <div className="flex gap-2 self-start sm:self-center">
          <button
            type="button"
            onClick={fetchSubmissions}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("ALL");
              setActiveTab("ALL");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Reset filters
          </button>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Submissions"
          value={counts.total}
          subtitle="All received submissions"
          icon={FileText}
          iconClass="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Pending Reviews"
          value={counts.pending}
          subtitle="Awaiting your decision"
          icon={Clock3}
          iconClass="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Approved"
          value={counts.approved}
          subtitle="Successfully verified"
          icon={CheckCircle2}
          iconClass="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="Needs Attention"
          value={counts.attention}
          subtitle="Rejected or revision requested"
          icon={RefreshCw}
          iconClass="bg-violet-50 text-violet-600"
        />
      </section>

      {/* Review queue */}
      <section className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-950">
                Review Queue
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage and verify student activity submissions.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:flex-row xl:w-auto">
              <div className="relative min-w-0 flex-1 sm:w-72">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search student or activity..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                />
              </div>

              <div className="relative">
                <Filter
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-9 pr-9 text-sm font-medium text-slate-600 outline-none focus:border-blue-400 sm:w-44"
                >
                  <option value="ALL">All Categories</option>
                  <option value="CS">Community Service</option>
                  <option value="GP">General Proficiency</option>
                </select>
              </div>
            </div>
          </div>

          {/* Status tabs */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
            {[
              { label: "All", value: "ALL" },
              { label: "Pending", value: "PENDING" },
              { label: "Approved", value: "APPROVED" },
              { label: "Needs Revision", value: "NEEDS_REVISION" },
              { label: "Rejected", value: "REJECTED" },
            ].map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeTab === tab.value
                    ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                }`}
              >
                {tab.label}
                <span className="ml-2 opacity-70">
                  {tab.value === "ALL"
                    ? submissions.length
                    : submissions.filter((s) => s.status === tab.value).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Loading and error states */}
        {loading && (
          <div className="px-5 py-16 text-center text-sm text-slate-500">
            <RefreshCw size={22} className="mx-auto mb-3 animate-spin" />
            Loading submissions...
          </div>
        )}

        {!loading && loadError && (
          <div className="px-5 py-12 text-center">
            <p className="font-semibold text-red-600">
              Unable to load submissions
            </p>
            <p className="mt-2 text-sm text-slate-500">{loadError}</p>
            <button
              type="button"
              onClick={fetchSubmissions}
              className="mt-4 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Try again
            </button>
          </div>
        )}

        {/* Table */}
        {!loading && !loadError && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse text-left">
                <thead className="bg-slate-50/80">
                  <tr>
                    {[
                      "Student",
                      "Activity Details",
                      "Category",
                      "Submitted On",
                      "Status",
                      "Action",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredSubmissions.map((submission) => (
                    <tr
                      key={submission.id}
                      className="transition hover:bg-blue-50/30"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                            {submission.student
                              .split(" ")
                              .map((word) => word[0])
                              .join("")
                              .slice(0, 2)}
                          </div>

                          <div>
                            <p className="whitespace-nowrap text-sm font-semibold text-slate-800">
                              {submission.student}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {submission.rollNo}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="max-w-[230px] truncate text-sm font-semibold text-slate-800">
                          {submission.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {submission.organization}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                            submission.category === "CS"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-violet-50 text-violet-700"
                          }`}
                        >
                          {submission.category === "CS" ? (
                            <HeartHandshake size={14} />
                          ) : (
                            <Award size={14} />
                          )}
                          {submission.category}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                        {submission.submittedAt}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={submission.status} />
                      </td>

                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => openReview(submission)}
                          className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                        >
                          <Eye size={15} />
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredSubmissions.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-16 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                          <Search size={22} />
                        </div>
                        <p className="mt-4 font-semibold text-slate-700">
                          {submissions.length === 0
                            ? "No submissions received yet"
                            : "No submissions found"}
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          {submissions.length === 0
                            ? "Submissions from your assigned students will appear here."
                            : "Try changing your search or filters."}
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
              <p>
                Showing {filteredSubmissions.length} of {submissions.length}{" "}
                submissions
              </p>
              <p>Mentor Review Queue</p>
            </div>
          </>
        )}
      </section>

      {/* Review drawer */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <button
            type="button"
            aria-label="Close review panel"
            onClick={closeReview}
            disabled={saving}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />

          <aside className="relative flex h-full w-full max-w-[650px] flex-col overflow-hidden bg-white shadow-2xl">
            {/* Drawer header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Submission #{selectedSubmission.id}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-950">
                  Review Submission
                </h2>
              </div>

              <button
                type="button"
                onClick={closeReview}
                disabled={saving}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
              >
                <X size={21} />
              </button>
            </div>

            {/* Drawer content */}
            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {/* Student information */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                    {selectedSubmission.student
                      .split(" ")
                      .map((word) => word[0])
                      .join("")
                      .slice(0, 2)}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900">
                      {selectedSubmission.student}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {selectedSubmission.rollNo}
                    </p>
                  </div>

                  <div className="ml-auto">
                    <StatusBadge status={selectedSubmission.status} />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <UserRound size={15} />
                    <span className="break-all">
                      {selectedSubmission.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <CalendarDays size={15} />
                    Submitted {selectedSubmission.submittedAt}
                  </div>
                </div>
              </div>

              {/* Activity details */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">
                    Activity Information
                  </h3>
                  <span
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      selectedSubmission.category === "CS"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-violet-50 text-violet-700"
                    }`}
                  >
                    {selectedSubmission.category === "CS"
                      ? "Community Service"
                      : "General Proficiency"}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-slate-900">
                  {selectedSubmission.title}
                </h4>

                <p className="mt-1 text-sm text-slate-500">
                  {selectedSubmission.organization}
                </p>

                {selectedSubmission.subCategory && (
                  <p className="mt-2 text-xs font-medium text-violet-600">
                    {selectedSubmission.subCategory}
                  </p>
                )}

                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                  {selectedSubmission.description}
                </p>

                <div
                  className={`mt-5 grid gap-3 ${
                    selectedSubmission.category === "CS"
                      ? "grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs text-slate-400">Activity Date</p>
                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      {selectedSubmission.activityDate}
                    </p>
                  </div>

                  {selectedSubmission.category === "CS" && (
                    <div className="rounded-xl border border-slate-200 p-4">
                      <p className="text-xs text-slate-400">Claimed Hours</p>
                      <p className="mt-2 text-sm font-semibold text-slate-800">
                        {selectedSubmission.claimedHours !== null
                          ? `${selectedSubmission.claimedHours} Hours`
                          : "Not provided"}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Documents */}
              <div>
                <h3 className="mb-3 font-bold text-slate-900">
                  Supporting Documents
                </h3>

                {selectedSubmission.documents.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-sm text-slate-400">
                    No supporting documents were uploaded.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {selectedSubmission.documents.map((document) => (
                      <div
                        key={document.id}
                        className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
                          <FileText size={19} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-700">
                            {document.originalName}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {document.size
                              ? `${(document.size / 1024).toFixed(1)} KB`
                              : "Uploaded document"}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            openDocument(selectedSubmission.id, document)
                          }
                          disabled={openingFileId !== null}
                          title="Open document"
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600 disabled:opacity-50"
                        >
                          {openingFileId === document.id ? (
                            <RefreshCw size={17} className="animate-spin" />
                          ) : (
                            <Download size={17} />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Feedback */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <MessageSquare size={17} />
                  Mentor Feedback
                </label>

                <textarea
                  rows={4}
                  value={feedback}
                  onChange={(e) => {
                    setFeedback(e.target.value);
                    setActionError("");
                  }}
                  disabled={saving}
                  placeholder="Write feedback for the student..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                />

                {actionError && (
                  <p className="mt-2 text-xs font-medium text-red-600">
                    {actionError}
                  </p>
                )}
              </div>
            </div>

            {/* Drawer footer */}
            <div className="border-t border-slate-100 bg-white p-5">
              {selectedSubmission.status === "PENDING" ||
              selectedSubmission.status === "NEEDS_REVISION" ? (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => handleReview("APPROVED")}
                    disabled={saving}
                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <CheckCircle2 size={17} />
                    {saving ? "Saving..." : "Approve"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleReview("NEEDS_REVISION")}
                    disabled={saving}
                    className="flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <RefreshCw size={16} />
                    Request Revision
                  </button>

                  <button
                    type="button"
                    onClick={() => handleReview("REJECTED")}
                    disabled={saving}
                    className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <XCircle size={17} />
                    Reject
                  </button>
                </div>
              ) : (
                <div className="rounded-xl bg-slate-50 px-4 py-3 text-center text-sm text-slate-500">
                  This submission has already been reviewed.
                </div>
              )}

              <p className="mt-3 text-center text-xs text-slate-400">
                Decisions are saved to the database.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
