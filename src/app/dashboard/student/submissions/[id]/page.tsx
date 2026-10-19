"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Award,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  ExternalLink,
  FileText,
  HeartHandshake,
  MessageSquareText,
  RefreshCw,
} from "lucide-react";

import FormSection from "@/components/ui/form/FormSection";
import FormStepper from "@/components/ui/form/FormStepper";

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

const LABELS: Record<string, string> = {
  activityName: "Activity Name",
  activityTitle: "Activity Title",
  organization: "Organization / Institution",
  category: "Category",
  otherCategory: "Specified Category",
  hours: "Hours Claimed",
  location: "Activity Location",
  beneficiaries: "Approx. Beneficiaries",
  startDate: "Start Date",
  endDate: "End Date",
  supervisorName: "Coordinator / Supervisor",
  supervisorEmail: "Official Email",
  supervisorPhone: "Contact Number",
  supervisorDesignation: "Designation",
  activityType: "Activity Type",
  role: "Role / Participation",
  credentialUrl: "Credential URL",
  currentStage: "Current Stage",
  internshipMode: "Internship Mode",
  stipend: "Stipend",
  researchDomain: "Research Domain",
  researchStatus: "Research Status",
  projectName: "Project Name",
  sportName: "Sports Name",
  sportsLevel: "Sports Level",
  eventCategory: "Event Category",
  semester: "Semester",
  cgpa: "CGPA",
  otherActivityType: "Specified Activity Type",
  achievement: "Achievement",
};

const CS_ACTIVITY_FIELDS = [
  "activityName",
  "organization",
  "category",
  "otherCategory",
  "hours",
  "location",
  "beneficiaries",
  "startDate",
  "endDate",
];

const CS_VERIFICATION_FIELDS = [
  "supervisorName",
  "supervisorEmail",
  "supervisorPhone",
  "supervisorDesignation",
];

const GP_ACTIVITY_FIELDS = [
  "activityTitle",
  "organization",
  "activityType",
  "credentialUrl",
  "currentStage",
  "internshipMode",
  "stipend",
  "researchDomain",
  "researchStatus",
  "projectName",
  "sportName",
  "sportsLevel",
  "eventCategory",
  "semester",
  "cgpa",
  "otherActivityType",
  "achievement",
  "location",
  "role",
  "startDate",
  "endDate",
];

function formatLabel(key: string) {
  return (
    LABELS[key] ??
    key.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase())
  );
}

function formatDate(value: string | null | undefined) {
  if (!value) return "Not available";

  // Date-only values should not shift to the previous day
  // because of UTC/time-zone conversion.
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  const date = dateOnly
    ? new Date(
        Number(dateOnly[1]),
        Number(dateOnly[2]) - 1,
        Number(dateOnly[3]),
      )
    : new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatValue(key: string, value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }

  if (key === "startDate" || key === "endDate") {
    return formatDate(String(value));
  }

  if (key === "credentialUrl") {
    return String(value);
  }

  if (key === "cgpa" || key === "hours" || key === "stipend") {
    return String(value);
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value).replace(/_/g, " ");
}

function getStatus(status: string) {
  const config: Record<string, { label: string; className: string }> = {
    PENDING: {
      label: "Pending",
      className: "bg-amber-50 text-amber-700 ring-amber-200",
    },
    UNDER_REVIEW: {
      label: "Under Review",
      className: "bg-blue-50 text-blue-700 ring-blue-200",
    },
    APPROVED: {
      label: "Approved",
      className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    },
    NEEDS_REVISION: {
      label: "Needs Revision",
      className: "bg-orange-50 text-orange-700 ring-orange-200",
    },
    REJECTED: {
      label: "Rejected",
      className: "bg-red-50 text-red-700 ring-red-200",
    },
  };

  return (
    config[status] ?? {
      label: status.replace(/_/g, " "),
      className: "bg-slate-100 text-slate-700 ring-slate-200",
    }
  );
}

function ReadOnlyField({
  label,
  value,
  link,
}: {
  label: string;
  value: string;
  link?: boolean;
}) {
  const isLink = link && /^https?:\/\//i.test(value);

  return (
    <div className="min-w-0">
      <label className="mb-2 block text-sm font-medium text-slate-600">
        {label}
      </label>

      <div
        className="
          flex min-h-[50px] items-center
          rounded-xl border border-slate-200
          bg-slate-50 px-4 py-3
          text-[15px] leading-6 text-slate-900
          transition-colors
          hover:border-blue-200
        "
      >
        {isLink ? (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-blue-600 underline underline-offset-4 hover:text-blue-800"
          >
            {value}
          </a>
        ) : (
          <span className="break-words">{value}</span>
        )}
      </div>
    </div>
  );
}

function ReadOnlyFields({
  details,
  fields,
}: {
  details: Record<string, unknown>;
  fields: string[];
}) {
  const visibleFields = fields.filter(
    (key) =>
      details[key] !== null &&
      details[key] !== undefined &&
      details[key] !== "",
  );

  if (visibleFields.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        No additional information was provided.
      </p>
    );
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 sm:gap-y-5">
      {visibleFields.map((key) => (
        <ReadOnlyField
          key={key}
          label={formatLabel(key)}
          value={formatValue(key, details[key])}
          link={key === "credentialUrl"}
        />
      ))}
    </div>
  );
}

function SectionHeading({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 flex items-start gap-4">
      <div
        className="
          flex h-10 w-10 shrink-0 items-center
          justify-center rounded-xl
          bg-blue-50 font-semibold text-blue-700
        "
      >
        {String(number).padStart(2, "0")}
      </div>

      <div>
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

export default function SubmissionDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [submission, setSubmission] = useState<Submission | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeStep, setActiveStep] = useState("activity-details");
  const [fileActionError, setFileActionError] = useState("");

  const isCS = submission?.category === "CS";

  const steps = useMemo(
    () =>
      isCS
        ? [
            { id: "activity-details", title: "Activity Details" },
            { id: "verification-details", title: "Verification" },
            { id: "activity-description", title: "Description" },
            { id: "supporting-documents", title: "Documents" },
          ]
        : [
            { id: "activity-details", title: "Activity Details" },
            { id: "activity-description", title: "Description" },
            { id: "supporting-documents", title: "Documents" },
          ],
    [isCS],
  );

  useEffect(() => {
    let cancelled = false;

    async function loadSubmission() {
      try {
        const id = Number(params.id);

        if (!Number.isInteger(id) || id < 1) {
          throw new Error("Invalid submission ID.");
        }

        const response = await fetch("/api/submissions", {
          cache: "no-store",
          credentials: "same-origin",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Could not load submission.");
        }

        const records: Submission[] = result.submissions ?? [];
        const selected = records.find((item) => item.id === id);

        if (!selected) {
          throw new Error(
            "Submission not found or it does not belong to your account.",
          );
        }

        if (!cancelled) {
          setSubmission(selected);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading the submission.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadSubmission();

    return () => {
      cancelled = true;
    };
  }, [params.id]);

  useEffect(() => {
    if (!submission) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveStep(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0.1,
      },
    );

    steps.forEach((step) => {
      const section = document.getElementById(step.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [submission, steps]);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center gap-3 text-slate-500">
        <RefreshCw size={22} className="animate-spin text-blue-600" />
        Loading submission details...
      </div>
    );
  }

  if (error || !submission) {
    return (
      <div className="space-y-5">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Submissions
        </button>

        <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">
            Unable to open submission
          </h1>
          <p className="mt-2 text-slate-500">
            {error || "Submission details could not be found."}
          </p>
        </div>
      </div>
    );
  }

  const details = submission.details ?? {};
  const status = getStatus(submission.status);


  async function openDocument(fileId: number, download = false) {
    // Open a tab immediately so the browser does not block the popup.
    const newTab = download ? null : window.open("about:blank", "_blank");

    if (newTab) {
      newTab.opener = null;
    }

    setFileActionError("");

    try {
      const response = await fetch(
        `/api/submissions/${submission?.id}/files/${fileId}${download ? "?download=1" : ""}`,
        {
          cache: "no-store",
          credentials: "same-origin",
        },
      );

      const result = await response.json();

      if (!response.ok || !result.url) {
        throw new Error(result.error || "Could not open this document.");
      }

      if (download) {
        window.location.assign(result.url);
      } else if (newTab) {
        newTab.location.href = result.url;
      } else {
        // Fallback if the browser blocked the new tab.
        window.location.assign(result.url);
      }
    } catch (error) {
      newTab?.close();

      setFileActionError(
        error instanceof Error
          ? error.message
          : "Could not access this document.",
      );
    }
  }

  return (
    <div className="space-y-6 pb-8">
      <button
        onClick={() => router.back()}
        className="
          inline-flex items-center gap-2 rounded-xl
          px-3 py-2 text-sm font-medium text-slate-600
          transition hover:bg-blue-50 hover:text-blue-700
        "
      >
        <ArrowLeft size={18} />
        Back to Submissions
      </button>

      {/* Submission overview */}
      <section
        className="
          w-full min-w-0 rounded-2xl border border-slate-200
          bg-white p-4 shadow-sm sm:rounded-[28px] sm:p-6 lg:p-8
        "
      >
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100">
              {isCS ? (
                <HeartHandshake size={25} className="text-blue-700" />
              ) : (
                <Award size={25} className="text-blue-700" />
              )}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium text-blue-600">
                {isCS ? "Community Service" : "General Proficiency"}
                {submission.gpSubCategory
                  ? ` · ${submission.gpSubCategory.replace(/_/g, " ")}`
                  : ""}
              </p>

              <h1 className="mt-1 break-words text-2xl font-bold text-slate-950 sm:text-3xl">
                {submission.title}
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Submission ID: #{submission.id}
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 ${status.className}`}
          >
            {submission.status === "APPROVED" ? (
              <CheckCircle2 size={16} />
            ) : (
              <Clock3 size={16} />
            )}
            {status.label}
          </span>
        </div>

        <div className="mt-7 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <CalendarDays size={20} className="mt-0.5 text-slate-400" />
            <div>
              <p className="text-sm text-slate-500">Submitted On</p>
              <p className="mt-1 font-medium text-slate-900">
                {formatDate(submission.submittedAt)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays size={20} className="mt-0.5 text-slate-400" />
            <div>
              <p className="text-sm text-slate-500">Reviewed On</p>
              <p className="mt-1 font-medium text-slate-900">
                {formatDate(submission.reviewedAt)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Matching form stepper */}
      <div className="min-w-0 overflow-x-auto rounded-2xl border border-slate-200 bg-white px-3 py-5 shadow-sm sm:rounded-[28px] sm:px-6 sm:py-7 lg:px-8">
        <FormStepper steps={steps} activeStep={activeStep} />
      </div>

      {/* Activity details */}
      <FormSection id="activity-details">
        <SectionHeading
          number={1}
          title="Activity Details"
          description={
            isCS
              ? "Information you provided about your community service activity."
              : "Information you provided about your activity or achievement."
          }
        />

        <ReadOnlyFields
          details={details}
          fields={isCS ? CS_ACTIVITY_FIELDS : GP_ACTIVITY_FIELDS}
        />
      </FormSection>

      {/* CS verification details */}
      {isCS && (
        <FormSection id="verification-details">
          <SectionHeading
            number={2}
            title="Verification Details"
            description="Coordinator or supervisor information submitted for verification."
          />

          <ReadOnlyFields details={details} fields={CS_VERIFICATION_FIELDS} />
        </FormSection>
      )}

      {/* Description */}
      <FormSection id="activity-description">
        <SectionHeading
          number={isCS ? 3 : 2}
          title="Activity Description"
          description="The description submitted with your activity."
        />

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Description
          </label>
          <div className="min-h-[140px] whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-[15px] leading-7 text-slate-800">
            {submission.description || "No description provided."}
          </div>
        </div>
      </FormSection>

      {/* Uploaded documents */}

      {/* Uploaded documents */}
      <FormSection id="supporting-documents">
        <SectionHeading
          number={isCS ? 4 : 3}
          title="Supporting Documents"
          description="Open or download the files attached to this submission."
        />

        {fileActionError && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {fileActionError}
          </div>
        )}

        {submission.files.length > 0 ? (
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            {submission.files.map((file) => (
              <div
                key={file.id}
                className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <FileText size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="break-words font-semibold text-slate-900">
                      {file.originalName}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {formatLabel(file.fileType)} ·{" "}
                      {(file.size / 1024).toFixed(1)} KB
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Uploaded {formatDate(file.uploadedAt)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => openDocument(file.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  >
                    <ExternalLink size={16} />
                    Open
                  </button>

                  <button
                    type="button"
                    onClick={() => openDocument(file.id, true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  >
                    <Download size={16} />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            No documents were found for this submission.
          </p>
        )}
      </FormSection>

      {/* Mentor feedback */}
      <FormSection id="mentor-feedback">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <MessageSquareText size={20} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Mentor Feedback
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Feedback shared during the review process.
            </p>
          </div>
        </div>

        <div className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-[15px] leading-7 text-slate-700">
          {submission.mentorFeedback?.trim() ||
            "No mentor feedback has been added yet."}
        </div>
      </FormSection>
    </div>
  );
}
