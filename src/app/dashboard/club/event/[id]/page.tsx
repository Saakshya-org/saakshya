"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  CheckCircle2,
  XCircle,
  Layers3,
  FileText,
  ClipboardList,
  QrCode,
  Download,
  Loader2,
  RefreshCw,
  Info,
  ChartNoAxesColumn,
  AlertCircle,
} from "lucide-react";

type EventData = {
  id: number;
  title: string;
  description: string;
  location: string;
  date: string;
  type: "CS" | "GP";
  csHours: number | null;
};

type Registration = {
  id: number;
  student: {
    id: number;
    name: string;
    email: string;
  };
};

type AttendanceStudent = {
  registrationId: number;
  studentId: number;
  name: string;
  email: string;
  rollNumber: string | null;
  markedAt: string | null;
  status: "PRESENT" | "ABSENT";
};

type AttendanceData = {
  event: {
    id: number;
    title: string;
    date: string;
  };
  session: {
    active: boolean;
  };
  statistics: {
    totalRegistered: number;
    totalPresent: number;
    totalAbsent: number;
  };
  registrations: AttendanceStudent[];
};

type Tab = "overview" | "registrations" | "attendance" | "credits" | "reports";

const tabs: { id: Tab; label: string; icon: typeof Info }[] = [
  { id: "overview", label: "Overview", icon: Info },
  { id: "registrations", label: "Registrations", icon: Users },
  { id: "attendance", label: "Attendance", icon: ClipboardList },
  { id: "credits", label: "CS Credits", icon: Layers3 },
  { id: "reports", label: "Reports", icon: FileText },
];

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function getEventStatus(date: string) {
  return new Date(date).getTime() >= Date.now() ? "Upcoming" : "Completed";
}

export default function ClubEventDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const eventId = String(params.id);

  const [event, setEvent] = useState<EventData | null>(null);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [attendance, setAttendance] = useState<AttendanceData | null>(null);

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchEventDetails = useCallback(async () => {
    try {
      setError("");

      const response = await fetch("/api/events", {
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load event.");
      }

      const selectedEvent = (data.events || []).find(
        (item: EventData) => String(item.id) === eventId,
      );

      if (!selectedEvent) {
        throw new Error("Event not found or you do not have access.");
      }

      setEvent(selectedEvent);

      // Load registrations and attendance using existing APIs.
      const [registrationResponse, attendanceResponse] = await Promise.all([
        fetch(`/api/events/registrations?eventId=${eventId}`, {
          credentials: "include",
          cache: "no-store",
        }),
        fetch(`/api/attendance/status?eventId=${eventId}`, {
          credentials: "include",
          cache: "no-store",
        }),
      ]);

      const registrationData = await registrationResponse.json();
      const attendanceData = await attendanceResponse.json();

      if (registrationResponse.ok) {
        setRegistrations(registrationData.registrations || []);
      }

      if (attendanceResponse.ok) {
        setAttendance(attendanceData);
      } else {
        setAttendance(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }, [eventId]);

  useEffect(() => {
    async function load() {
      setLoading(true);
      await fetchEventDetails();
      setLoading(false);
    }

    load();
  }, [fetchEventDetails]);

  async function handleRefresh() {
    setRefreshing(true);
    await fetchEventDetails();
    setRefreshing(false);
  }

  const filteredRegistrations = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return registrations;

    return registrations.filter(
      (item) =>
        item.student.name.toLowerCase().includes(query) ||
        item.student.email.toLowerCase().includes(query),
    );
  }, [registrations, search]);

  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <Loader2 size={22} className="animate-spin text-blue-600" />
          Loading event details...
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <AlertCircle size={28} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-slate-900">
          Unable to load event
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {error || "The requested event could not be found."}
        </p>

        <button
          onClick={() => router.push("/dashboard/club/event")}
          className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <ArrowLeft size={17} />
          Back to All Events
        </button>
      </div>
    );
  }

  const status = getEventStatus(event.date);
  const totalRegistered =
    attendance?.statistics.totalRegistered ?? registrations.length;
  const totalPresent = attendance?.statistics.totalPresent ?? 0;
  const totalAbsent = attendance?.statistics.totalAbsent ?? 0;

  const attendancePercentage =
    totalRegistered > 0
      ? Math.round((totalPresent / totalRegistered) * 100)
      : 0;

  const isCS = event.type === "CS";

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-7 pb-10">
      {/* BREADCRUMB */}
      <div className="flex items-center gap-2 text-sm">
        <button
          onClick={() => router.push("/dashboard/club/event")}
          className="text-slate-500 transition hover:text-blue-600"
        >
          All Events
        </button>
        <span className="text-slate-300">/</span>
        <span className="font-semibold text-slate-900">{event.title}</span>
      </div>

      {/* EVENT HEADER */}
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center">
          <div className="flex h-44 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-100 via-slate-100 to-blue-200 sm:w-48">
            <div className="text-center">
              <CalendarDays size={45} className="mx-auto text-blue-600" />
              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-blue-700">
                Saakshya Events
              </p>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-slate-950">
                {event.title}
              </h1>

              <span
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  status === "Upcoming"
                    ? "bg-blue-50 text-blue-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {status}
              </span>
            </div>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">
              {event.description}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <CalendarDays className="shrink-0 text-blue-600" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Event Date</p>
                  <p className="text-sm font-semibold text-slate-800">
                    {formatDate(event.date)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <Clock3 className="shrink-0 text-blue-600" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Event Time</p>
                  <p className="text-sm font-semibold text-slate-800">
                    {formatTime(event.date)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <MapPin className="shrink-0 text-blue-600" size={20} />
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Venue</p>
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {event.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <Users className="shrink-0 text-blue-600" size={20} />
                <div>
                  <p className="text-xs text-slate-400">Event Category</p>
                  <p className="text-sm font-semibold text-slate-800">
                    {isCS ? "Community Service" : "General Proficiency"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </section>

      {/* TABS */}
      <div className="overflow-x-auto border-b border-slate-200">
        <div className="flex min-w-max items-center gap-7">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 border-b-2 px-2 pb-4 text-sm font-semibold transition ${
                  active
                    ? "border-blue-600 text-blue-700"
                    : "border-transparent text-slate-500 hover:text-slate-900"
                }`}
              >
                <Icon size={17} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* STAT CARDS */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Registered Students"
              value={totalRegistered}
              icon={Users}
              color="blue"
            />

            <StatCard
              title="Attended"
              value={totalPresent}
              icon={CheckCircle2}
              color="green"
            />

            <StatCard
              title="Absent"
              value={totalAbsent}
              icon={XCircle}
              color="red"
            />

            <StatCard
              title={isCS ? "CS Hours per Student" : "Event Category"}
              value={isCS ? `${event.csHours ?? "—"} Hours` : "GP"}
              icon={Layers3}
              color="purple"
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            {/* EVENT INFORMATION */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <Info size={21} className="text-blue-600" />
                <h2 className="text-lg font-bold text-slate-900">
                  Event Information
                </h2>
              </div>

              <div className="divide-y divide-slate-100">
                <InfoRow label="Event Name" value={event.title} />

                <InfoRow
                  label="Event Type"
                  value={
                    isCS ? "Community Service (CS)" : "General Proficiency (GP)"
                  }
                />

                <InfoRow label="Status" value={status} />

                <InfoRow label="Event Date" value={formatDate(event.date)} />

                <InfoRow label="Event Time" value={formatTime(event.date)} />

                <InfoRow label="Venue" value={event.location} />

                <InfoRow
                  label="CS Hours"
                  value={
                    isCS
                      ? `${event.csHours ?? "Not specified"} Hours`
                      : "Not applicable"
                  }
                />

                <div className="grid grid-cols-[125px_1fr] gap-3 py-4">
                  <span className="text-sm font-medium text-slate-500">
                    Description
                  </span>
                  <span className="text-sm leading-6 text-slate-800">
                    {event.description}
                  </span>
                </div>
              </div>
            </section>

            {/* ATTENDANCE STATISTICS */}
            <div className="space-y-6">
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <ChartNoAxesColumn size={21} className="text-blue-600" />
                  <h2 className="text-lg font-bold text-slate-900">
                    Attendance Statistics
                  </h2>
                </div>

                <div className="flex flex-col items-center gap-7 sm:flex-row">
                  <div
                    className="relative flex h-48 w-48 shrink-0 items-center justify-center rounded-full"
                    style={{
                      background: `conic-gradient(#2563eb ${attendancePercentage}%, #dbeafe ${attendancePercentage}% 100%)`,
                    }}
                  >
                    <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
                      <p className="text-2xl font-bold text-slate-900">
                        {totalPresent}/{totalRegistered}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">Attended</p>
                      <p className="text-xs font-semibold text-blue-600">
                        {attendancePercentage}%
                      </p>
                    </div>
                  </div>

                  <div className="w-full flex-1 space-y-4">
                    <LegendRow
                      color="bg-blue-600"
                      label="Attended"
                      value={`${totalPresent}`}
                    />

                    <LegendRow
                      color="bg-blue-200"
                      label="Absent"
                      value={`${totalAbsent}`}
                    />

                    <LegendRow
                      color="bg-slate-300"
                      label="Total Registered"
                      value={`${totalRegistered}`}
                    />
                  </div>
                </div>
              </section>

              {/* QUICK ACTIONS */}
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                  <Layers3 size={21} className="text-blue-600" />
                  <h2 className="text-lg font-bold text-slate-900">
                    Quick Actions
                  </h2>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <ActionButton
                    icon={Users}
                    label="View Registrations"
                    onClick={() => setActiveTab("registrations")}
                  />

                  <ActionButton
                    icon={QrCode}
                    label="View Attendance"
                    onClick={() =>
                      router.push(
                        `/dashboard/club/attendance?eventId=${event.id}`,
                      )
                    }
                  />

                  <ActionButton
                    icon={FileText}
                    label="View Reports"
                    onClick={() => setActiveTab("reports")}
                  />

                  <ActionButton
                    icon={RefreshCw}
                    label="Refresh Data"
                    onClick={handleRefresh}
                  />
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* REGISTRATIONS */}
      {activeTab === "registrations" && (
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Registered Students
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Students registered for this event.
              </p>
            </div>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..."
              className="h-11 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none focus:border-blue-500 sm:w-64"
            />
          </div>

          {filteredRegistrations.length === 0 ? (
            <EmptyState
              title="No registrations found"
              description="Registered students will appear here."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Registration ID</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredRegistrations.map((registration) => (
                    <tr
                      key={registration.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                            {registration.student.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()}
                          </div>

                          <span className="font-semibold text-slate-800">
                            {registration.student.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {registration.student.email}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        #{registration.id}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* ATTENDANCE */}
      {activeTab === "attendance" && (
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Attendance Records
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Live attendance information from the existing attendance API.
              </p>
            </div>

            <button
              onClick={handleRefresh}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {!attendance ? (
            <EmptyState
              title="Attendance information unavailable"
              description="The attendance status could not be retrieved at the moment."
            />
          ) : attendance.registrations.length === 0 ? (
            <EmptyState
              title="No attendance records"
              description="Students will appear here after registering for the event."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {attendance.registrations.map((student) => (
                    <tr key={student.registrationId}>
                      <td className="px-6 py-4 font-semibold text-slate-800">
                        {student.name}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {student.email}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            student.status === "PRESENT"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* CS CREDITS */}
      {activeTab === "credits" && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Layers3 size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                CS Credit Information
              </h2>
              <p className="text-sm text-slate-500">
                Credit hours configured for this event.
              </p>
            </div>
          </div>

          {isCS ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-blue-50 p-6">
                <p className="text-sm font-medium text-blue-700">
                  Event CS Hours
                </p>
                <p className="mt-2 text-4xl font-bold text-blue-900">
                  {event.csHours ?? "—"}
                </p>
                <p className="mt-1 text-sm text-blue-600">
                  Hours configured per student
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <p className="text-sm font-medium text-slate-500">
                  Registered Students
                </p>
                <p className="mt-2 text-4xl font-bold text-slate-900">
                  {totalRegistered}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Students registered for this event
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl bg-slate-50 p-6 text-sm text-slate-600">
              This is a General Proficiency event. CS credit hours are not
              configured for this event.
            </div>
          )}

          <p className="mt-5 text-xs leading-5 text-slate-400">
            This section displays the CS hours stored for the event. It does not
            calculate or award individual student credits.
          </p>
        </section>
      )}

      {/* REPORTS */}
      {activeTab === "reports" && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FileText size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Event Reports
              </h2>
              <p className="text-sm text-slate-500">
                Post-event documentation and reporting.
              </p>
            </div>
          </div>

          <EmptyState
            title="No Event Reports Yet"
            description="Event reports and post-event documentation will appear here once they have been submitted. You can access and track your event documentation from this section."
          />
        </section>
      )}

      {/* BACK BUTTON */}
      <button
        onClick={() => router.push("/dashboard/club/event")}
        className="flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700"
      >
        <ArrowLeft size={17} />
        Back to All Events
      </button>
    </div>
  );
}

/* REUSABLE COMPONENTS */

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string | number;
  icon: typeof Users;
  color: "blue" | "green" | "red" | "purple";
}) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-red-50 text-red-600",
    purple: "bg-violet-50 text-violet-600",
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${styles[color]}`}
      >
        <Icon size={23} />
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">{title}</p>

      <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[125px_1fr] gap-3 py-4">
      <span className="text-sm font-medium text-slate-500">{label}</span>
      <span className="text-sm font-semibold text-slate-800">{value}</span>
    </div>
  );
}

function LegendRow({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0">
      <div className="flex items-center gap-3">
        <span className={`h-3 w-3 rounded-full ${color}`} />
        <span className="text-sm text-slate-600">{label}</span>
      </div>

      <span className="text-sm font-bold text-slate-900">{value}</span>
    </div>
  );
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: typeof Users;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
    >
      <Icon size={17} />
      {label}
    </button>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50/70 via-white to-slate-50 p-8 sm:p-12">
      <div className="mx-auto flex max-w-lg flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm ring-1 ring-blue-100">
          <FileText size={30} />
        </div>

        <h3 className="mt-5 text-lg font-bold text-slate-900">
          No Event Reports Yet
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Event reports and post-event documentation will appear here once they
          have been submitted. You can access and track your event documentation
          from this section.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-medium text-blue-700">
            Event Summary
          </span>
          <span className="rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-medium text-blue-700">
            Attendance Records
          </span>
          <span className="rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-medium text-blue-700">
            Supporting Documents
          </span>
        </div>
      </div>
    </div>
  );
}
