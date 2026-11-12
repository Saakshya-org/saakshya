"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Download,
  FileText,
  HeartHandshake,
  Image as ImageIcon,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
  Search,
  User,
  X,
} from "lucide-react";

type SubmissionStatus =
  | "Pending"
  | "Under Review"
  | "Revision Required"
  | "Approved"
  | "Rejected";

type Submission = {
  id: number;
  studentName: string;
  enrollment: string;
  program: string;
  semester: string;
  title: string;
  organization: string;
  type: "Community Service" | "General Proficiency";
  submitted: string;
  status: SubmissionStatus;
  icon: typeof HeartHandshake;
  category: string;
  location: string;
  startDate: string;
  endDate: string;
  hours?: string;
  role?: string;
  description: string;
  supervisorName?: string;
  supervisorDesignation?: string;
  supervisorEmail?: string;
  supervisorPhone?: string;
  beneficiaries?: string;
};

const submissions: Submission[] = [
  {
    id: 1,
    studentName: "Aarav Mehta",
    enrollment: "23BCS001",
    program: "B.Tech CSE",
    semester: "Semester 3",
    title: "Weekend Teaching Program",
    organization: "Smile Foundation",
    type: "Community Service",
    submitted: "12 Jun 2026",
    status: "Pending",
    icon: HeartHandshake,
    category: "Teaching Activity",
    location: "Noida, Uttar Pradesh",
    startDate: "01 Jun 2026",
    endDate: "08 Jun 2026",
    hours: "12 hours",
    role: "Teaching Volunteer",
    description:
      "Conducted weekend teaching sessions for underprivileged children at Smile Foundation. Taught basic Mathematics and English to students of classes 6–8 and helped organize interactive learning activities.",
    supervisorName: "Ms. Neha Kapoor",
    supervisorDesignation: "Program Coordinator",
    supervisorEmail: "neha.kapoor@smilefoundation.org",
    supervisorPhone: "+91 98765 43210",
    beneficiaries: "25 students",
  },
  {
    id: 2,
    studentName: "Ishita Verma",
    enrollment: "23BAI004",
    program: "B.Tech AI",
    semester: "Semester 3",
    title: "Tree Plantation Drive",
    organization: "Green Earth NGO",
    type: "Community Service",
    submitted: "10 Jun 2026",
    status: "Pending",
    icon: HeartHandshake,
    category: "Plantation Drive",
    location: "Gurugram, Haryana",
    startDate: "07 Jun 2026",
    endDate: "07 Jun 2026",
    hours: "6 hours",
    role: "Volunteer",
    description:
      "Participated in a community plantation drive and assisted with plantation, awareness activities and coordination of volunteers.",
    supervisorName: "Rahul Sharma",
    supervisorDesignation: "Volunteer Coordinator",
    supervisorEmail: "rahul@greenearth.org",
    supervisorPhone: "+91 98765 12345",
    beneficiaries: "60 participants",
  },
  {
    id: 3,
    studentName: "Rohan Kumar",
    enrollment: "23BME021",
    program: "B.Tech ME",
    semester: "Semester 5",
    title: "Robotics Workshop",
    organization: "NCU Technical Club",
    type: "General Proficiency",
    submitted: "08 Jun 2026",
    status: "Under Review",
    icon: Award,
    category: "Workshop",
    location: "The NorthCap University",
    startDate: "03 Jun 2026",
    endDate: "04 Jun 2026",
    role: "Participant",
    description:
      "Participated in a hands-on robotics workshop covering sensor integration, microcontrollers and basic robotic automation.",
  },
  {
    id: 4,
    studentName: "Priya Singh",
    enrollment: "23BDS012",
    program: "B.Tech DS",
    semester: "Semester 4",
    title: "Cleanliness Drive",
    organization: "Yukti Club",
    type: "Community Service",
    submitted: "05 Jun 2026",
    status: "Revision Required",
    icon: HeartHandshake,
    category: "Cleanliness Drive",
    location: "Gurugram, Haryana",
    startDate: "02 Jun 2026",
    endDate: "02 Jun 2026",
    hours: "5 hours",
    role: "Volunteer",
    description:
      "Participated in a cleanliness and awareness drive focused on responsible waste disposal and community participation.",
    supervisorName: "Ananya Sharma",
    supervisorDesignation: "Club Coordinator",
    supervisorEmail: "ananya@ncu.edu.in",
    supervisorPhone: "+91 98765 67890",
    beneficiaries: "40 participants",
  },
  {
    id: 5,
    studentName: "Karan Malhotra",
    enrollment: "23BEC008",
    program: "B.Tech ECE",
    semester: "Semester 6",
    title: "Technical Paper Presentation",
    organization: "IEEE Student Branch",
    type: "General Proficiency",
    submitted: "03 Jun 2026",
    status: "Approved",
    icon: Award,
    category: "Technical Event",
    location: "The NorthCap University",
    startDate: "01 Jun 2026",
    endDate: "01 Jun 2026",
    role: "Presenter",
    description:
      "Presented a technical paper on emerging communication technologies and participated in the technical discussion.",
  },
];

const statusStyles: Record<SubmissionStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  "Under Review": "bg-blue-50 text-blue-700 border-blue-200",
  "Revision Required": "bg-orange-50 text-orange-700 border-orange-200",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
};

export default function MentorSubmissionsPage() {
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | SubmissionStatus>(
    "all",
  );
  const [reviewComment, setReviewComment] = useState("");

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((submission) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        submission.studentName.toLowerCase().includes(searchValue) ||
        submission.enrollment.toLowerCase().includes(searchValue) ||
        submission.title.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "all" || submission.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const selectedSubmission =
    submissions.find((submission) => submission.id === selectedId) ??
    submissions[0];

  const SelectedIcon = selectedSubmission.icon;

  const updateStatus = (status: SubmissionStatus) => {
    console.log("Review action:", {
      submissionId: selectedSubmission.id,
      status,
      reviewComment,
    });

    setReviewComment("");
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-6">
      <div className="mx-auto max-w-[1500px]">
        {/* Header */}
        <div className="mb-6">
          <button
            className="
              mb-4
              flex
              items-center
              gap-2
              text-sm
              font-medium
              text-slate-500
              transition
              hover:text-blue-600
            "
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </button>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
                Student Submissions
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Review and evaluate CS and GP submissions from your students.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="relative w-72">
                <Search
                  size={17}
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search student or submission..."
                  className="
                    h-11
                    w-full
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    pl-11
                    pr-4
                    text-sm
                    outline-none
                    transition
                    focus:border-blue-400
                    focus:ring-4
                    focus:ring-blue-100
                  "
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as "all" | SubmissionStatus)
                }
                className="
                  h-11
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  text-sm
                  text-slate-700
                  outline-none
                  focus:border-blue-400
                "
              >
                <option value="all">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
                <option value="Revision Required">Revision Required</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
          {/* Submission List */}
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-slate-900">Submissions</h2>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                  {filteredSubmissions.length}
                </span>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredSubmissions.map((submission) => {
                const Icon = submission.icon;
                const isSelected = selectedSubmission.id === submission.id;

                return (
                  <button
                    key={submission.id}
                    onClick={() => setSelectedId(submission.id)}
                    className={`
                      group
                      w-full
                      p-5
                      text-left
                      transition-all
                      duration-200
                      ${isSelected ? "bg-blue-50/70" : "hover:bg-slate-50"}
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`
                          flex
                          h-11
                          w-11
                          shrink-0
                          items-center
                          justify-center
                          rounded-2xl
                          ${
                            isSelected
                              ? "bg-blue-100 text-blue-600"
                              : "bg-slate-100 text-slate-600"
                          }
                        `}
                      >
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-900">
                              {submission.studentName}
                            </p>

                            <p className="mt-0.5 text-xs text-slate-500">
                              {submission.enrollment} · {submission.program}
                            </p>
                          </div>

                          <ChevronRight
                            size={17}
                            className={`
                              shrink-0
                              transition
                              ${
                                isSelected
                                  ? "text-blue-600"
                                  : "text-slate-300 group-hover:text-slate-500"
                              }
                            `}
                          />
                        </div>

                        <p className="mt-3 line-clamp-1 text-sm font-medium text-slate-800">
                          {submission.title}
                        </p>

                        <div className="mt-2 flex items-center justify-between gap-3">
                          <p className="text-xs text-slate-500">
                            {submission.type}
                          </p>

                          <span
                            className={`
                              rounded-full
                              border
                              px-2.5
                              py-1
                              text-[11px]
                              font-medium
                              ${statusStyles[submission.status]}
                            `}
                          >
                            {submission.status}
                          </span>
                        </div>

                        <p className="mt-2 text-xs text-slate-400">
                          {submission.submitted}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Review Panel */}
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
            {/* Student Header */}
            <div className="border-b border-slate-100 px-7 py-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="
                      flex
                      h-14
                      w-14
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-blue-100
                      to-indigo-100
                      text-lg
                      font-bold
                      text-blue-700
                    "
                  >
                    {selectedSubmission.studentName
                      .split(" ")
                      .map((name) => name[0])
                      .join("")}
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold text-slate-950">
                      {selectedSubmission.studentName}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      {selectedSubmission.enrollment} ·{" "}
                      {selectedSubmission.program} ·{" "}
                      {selectedSubmission.semester}
                    </p>
                  </div>
                </div>

                <div
                  className={`
                    w-fit
                    rounded-full
                    border
                    px-3
                    py-1.5
                    text-xs
                    font-semibold
                    ${statusStyles[selectedSubmission.status]}
                  `}
                >
                  {selectedSubmission.status}
                </div>
              </div>
            </div>

            {/* Submission Info */}
            <div className="grid gap-6 p-7 lg:grid-cols-2">
              {/* Activity Details */}
              <div>
                <h3 className="mb-5 text-base font-semibold text-slate-950">
                  Activity Details
                </h3>

                <div className="space-y-4">
                  <DetailItem
                    icon={<FileText size={17} />}
                    label="Activity Name"
                    value={selectedSubmission.title}
                  />

                  <DetailItem
                    icon={<User size={17} />}
                    label="Organization / Institution"
                    value={selectedSubmission.organization}
                  />

                  <DetailItem
                    icon={<Award size={17} />}
                    label="Category"
                    value={selectedSubmission.category}
                  />

                  <DetailItem
                    icon={<MapPin size={17} />}
                    label="Location"
                    value={selectedSubmission.location}
                  />

                  <DetailItem
                    icon={<Clock3 size={17} />}
                    label="Duration"
                    value={`${selectedSubmission.startDate} – ${selectedSubmission.endDate}`}
                  />

                  {selectedSubmission.hours && (
                    <DetailItem
                      icon={<Clock3 size={17} />}
                      label="Hours Claimed"
                      value={selectedSubmission.hours}
                    />
                  )}

                  {selectedSubmission.role && (
                    <DetailItem
                      icon={<User size={17} />}
                      label="Role"
                      value={selectedSubmission.role}
                    />
                  )}
                </div>
              </div>

              {/* Description + Verification */}
              <div className="space-y-7">
                <div>
                  <h3 className="mb-3 text-base font-semibold text-slate-950">
                    Description
                  </h3>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 text-sm leading-6 text-slate-600">
                    {selectedSubmission.description}
                  </div>
                </div>

                {selectedSubmission.supervisorName && (
                  <div>
                    <h3 className="mb-4 text-base font-semibold text-slate-950">
                      Verification Details
                    </h3>

                    <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
                      <DetailItem
                        icon={<User size={16} />}
                        label="Supervisor"
                        value={selectedSubmission.supervisorName}
                      />

                      {selectedSubmission.supervisorDesignation && (
                        <DetailItem
                          icon={<User size={16} />}
                          label="Designation"
                          value={selectedSubmission.supervisorDesignation}
                        />
                      )}

                      {selectedSubmission.supervisorEmail && (
                        <DetailItem
                          icon={<Mail size={16} />}
                          label="Email"
                          value={selectedSubmission.supervisorEmail}
                        />
                      )}

                      {selectedSubmission.supervisorPhone && (
                        <DetailItem
                          icon={<Phone size={16} />}
                          label="Phone"
                          value={selectedSubmission.supervisorPhone}
                        />
                      )}

                      {selectedSubmission.beneficiaries && (
                        <DetailItem
                          icon={<User size={16} />}
                          label="Beneficiaries"
                          value={selectedSubmission.beneficiaries}
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Documents */}
            <div className="border-t border-slate-100 px-7 py-6">
              <div className="mb-4">
                <h3 className="text-base font-semibold text-slate-950">
                  Submitted Documents
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Review the evidence provided by the student.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <DocumentCard
                  icon={<FileText size={21} />}
                  title="Certificate / Proof"
                  subtitle="1 file"
                  type="pdf"
                />

                <DocumentCard
                  icon={<ImageIcon size={21} />}
                  title="Geo-tagged Photos"
                  subtitle="2 files"
                  type="image"
                />

                <DocumentCard
                  icon={<ImageIcon size={21} />}
                  title="Activity Photos"
                  subtitle="2 files"
                  type="image"
                />
              </div>
            </div>

            {/* Mentor Review */}
            <div className="border-t border-slate-100 bg-slate-50/40 px-7 py-6">
              <div className="mb-4 flex items-center gap-2">
                <MessageSquare size={19} className="text-blue-600" />

                <div>
                  <h3 className="font-semibold text-slate-950">
                    Mentor Review
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Add feedback before updating the submission status.
                  </p>
                </div>
              </div>

              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                rows={4}
                placeholder="Add your review comments or feedback for the student..."
                className="
                  w-full
                  resize-none
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  p-4
                  text-sm
                  text-slate-800
                  outline-none
                  transition
                  placeholder:text-slate-400
                  focus:border-blue-400
                  focus:ring-4
                  focus:ring-blue-100
                "
              />

              <div className="mt-4 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => updateStatus("Revision Required")}
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-orange-200
                    bg-white
                    px-4
                    py-2.5
                    text-sm
                    font-medium
                    text-orange-700
                    transition
                    hover:bg-orange-50
                  "
                >
                  <RotateCcw size={17} />
                  Request Revision
                </button>

                <button
                  type="button"
                  onClick={() => updateStatus("Rejected")}
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-red-200
                    bg-white
                    px-4
                    py-2.5
                    text-sm
                    font-medium
                    text-red-600
                    transition
                    hover:bg-red-50
                  "
                >
                  <X size={17} />
                  Reject
                </button>

                <button
                  type="button"
                  onClick={() => updateStatus("Approved")}
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-blue-600
                    px-5
                    py-2.5
                    text-sm
                    font-medium
                    text-white
                    shadow-sm
                    transition-all
                    hover:bg-blue-700
                    hover:shadow-md
                  "
                >
                  <Check size={17} />
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 text-slate-400">{icon}</div>

      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-0.5 break-words text-sm font-medium text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}

function DocumentCard({
  icon,
  title,
  subtitle,
  type,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  type: "pdf" | "image";
}) {
  return (
    <button
      type="button"
      className="
        flex
        items-center
        gap-3
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-4
        text-left
        transition-all
        duration-200
        hover:border-blue-200
        hover:bg-blue-50/30
      "
    >
      <div
        className="
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-xl
          bg-slate-100
          text-slate-600
        "
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-800">{title}</p>

        <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
      </div>

      <Download size={17} className="shrink-0 text-slate-400" />
    </button>
  );
}
