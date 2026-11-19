"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  QrCode,
  Play,
  Square,
  Users,
  UserCheck,
  UserX,
  RefreshCw,
  Loader2,
  ShieldCheck,
  CalendarDays,
  Mail,
  Clock,
  AlertCircle,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";

type Event = {
  id: number;
  title: string;
  date?: string;
};

type Registration = {
  registrationId: number;
  studentId: number;
  name: string;
  email: string;
  rollNumber: string | null;
  markedAt: string | null;
  status: "PRESENT" | "ABSENT";
};

type AttendanceStatus = {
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
  registrations: Registration[];
};

export default function AttendancePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEventId, setSelectedEventId] = useState("");

  const [token, setToken] = useState("");
  const [sessionActive, setSessionActive] = useState(false);

  const [attendance, setAttendance] = useState<AttendanceStatus | null>(null);

  const [loadingEvents, setLoadingEvents] = useState(true);
  const [starting, setStarting] = useState(false);
  const [ending, setEnding] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const rotationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pollingTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Build the QR URL using the current application's origin.
  const qrValue =
    token && selectedEventId
      ? `${typeof window !== "undefined" ? window.location.origin : ""}/dashboard/student/attendance/scan?eventId=${selectedEventId}&token=${token}`
      : "";

  // Stop all background timers when the session ends or page unmounts.
  const clearTimers = useCallback(() => {
    if (rotationTimer.current) {
      clearTimeout(rotationTimer.current);
      rotationTimer.current = null;
    }

    if (pollingTimer.current) {
      clearInterval(pollingTimer.current);
      pollingTimer.current = null;
    }
  }, []);

  // Fetch events available for attendance.
  const fetchEvents = useCallback(async () => {
    try {
      setLoadingEvents(true);
      setError("");

      const response = await fetch("/api/events/registrations", {
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load events.");
      }

      setEvents(data.events || []);

      // Preselect an event if the user arrived from the All Events page.
      const params = new URLSearchParams(window.location.search);
      const requestedId = params.get("eventId");

      if (
        requestedId &&
        (data.events || []).some(
          (event: Event) => String(event.id) === requestedId,
        )
      ) {
        setSelectedEventId(requestedId);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load events.");
    } finally {
      setLoadingEvents(false);
    }
  }, []);

  // Fetch live attendance information from the backend.
  const fetchAttendanceStatus = useCallback(async () => {
    if (!selectedEventId) return;

    try {
      const response = await fetch(
        `/api/attendance/status?eventId=${selectedEventId}`,
        {
          credentials: "include",
          cache: "no-store",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to refresh attendance.");
      }

      setAttendance(data);
      setSessionActive(data.session.active);
    } catch (err) {
      console.error("Attendance refresh failed:", err);
    }
  }, [selectedEventId]);

  // Request a fresh QR token from the backend.
  const rotateQr = useCallback(async () => {
    if (!selectedEventId) return;

    try {
      const response = await fetch("/api/attendance/rotate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        cache: "no-store",
        body: JSON.stringify({
          eventId: Number(selectedEventId),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to refresh QR code.");
      }

      setToken(data.token);
    } catch (err) {
      console.error("QR rotation failed:", err);

      // Do not keep displaying a token that may no longer be valid.
      setToken("");
      setError("QR refresh failed. Please restart attendance.");
    }
  }, [selectedEventId]);

  // Schedule the next QR rotation at a random 10–15 second interval.
  const scheduleRotation = useCallback(() => {
    if (rotationTimer.current) {
      clearTimeout(rotationTimer.current);
    }

    const delay = Math.floor(Math.random() * 5000) + 10000;

    rotationTimer.current = setTimeout(async () => {
      await rotateQr();

      if (sessionActive) {
        scheduleRotation();
      }
    }, delay);
  }, [rotateQr, sessionActive]);

  // Start attendance for the selected event.
  async function startAttendance() {
    if (!selectedEventId) {
      setError("Please select an event first.");
      return;
    }

    try {
      setStarting(true);
      setError("");
      setSuccess("");

      const response = await fetch("/api/attendance/start", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        cache: "no-store",
        body: JSON.stringify({
          eventId: Number(selectedEventId),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to start attendance.");
      }

      setToken(data.token);
      setSessionActive(true);
      setSuccess("Attendance has started successfully.");

      await fetchAttendanceStatus();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to start attendance.",
      );
    } finally {
      setStarting(false);
    }
  }

  // End attendance and invalidate the current QR session.
  async function stopAttendance() {
    if (!selectedEventId) return;

    const confirmed = window.confirm(
      "Are you sure you want to end attendance? Students will no longer be able to check in.",
    );

    if (!confirmed) return;

    try {
      setEnding(true);
      setError("");

      const response = await fetch("/api/attendance/end", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        cache: "no-store",
        body: JSON.stringify({
          eventId: Number(selectedEventId),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to end attendance.");
      }

      clearTimers();
      setToken("");
      setSessionActive(false);
      setSuccess("Attendance session has ended.");

      await fetchAttendanceStatus();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to end attendance.",
      );
    } finally {
      setEnding(false);
    }
  }

  // Load events when the dashboard opens.
  useEffect(() => {
    fetchEvents();

    return () => clearTimers();
  }, [fetchEvents, clearTimers]);

  // Refresh attendance records while the dashboard is open.
  useEffect(() => {
    if (!sessionActive || !selectedEventId) return;

    pollingTimer.current = setInterval(() => {
      fetchAttendanceStatus();
    }, 4000);

    return () => {
      if (pollingTimer.current) {
        clearInterval(pollingTimer.current);
        pollingTimer.current = null;
      }
    };
  }, [sessionActive, selectedEventId, fetchAttendanceStatus]);

  // Start silent QR rotation after the session becomes active.
  useEffect(() => {
    if (!sessionActive || !token) return;

    scheduleRotation();

    return () => {
      if (rotationTimer.current) {
        clearTimeout(rotationTimer.current);
        rotationTimer.current = null;
      }
    };
  }, [sessionActive, token, scheduleRotation]);

  const stats = attendance?.statistics;

  const attendancePercentage =
    stats && stats.totalRegistered > 0
      ? Math.round((stats.totalPresent / stats.totalRegistered) * 100)
      : 0;

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-7 pb-10">
      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600">
            <QrCode size={17} />
            Attendance Management
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            QR Attendance
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage event attendance with secure, dynamic QR verification.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700">
          <ShieldCheck size={18} />
          Secure Check-in
        </div>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          <CheckCircle2 size={19} />
          {success}
        </div>
      )}

      {/* EVENT SELECTION */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <CalendarDays size={21} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">Select Event</h2>
            <p className="text-sm text-slate-500">
              Choose the event for which attendance is being recorded.
            </p>
          </div>
        </div>

        {loadingEvents ? (
          <div className="flex items-center gap-2 py-4 text-sm text-slate-500">
            <Loader2 size={18} className="animate-spin" />
            Loading events...
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
            <CalendarDays className="mx-auto text-slate-400" size={28} />
            <p className="mt-3 font-medium text-slate-700">
              No events available
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Events will appear here when they are available for attendance.
            </p>

            <button
              onClick={fetchEvents}
              className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Refresh events
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={selectedEventId}
              disabled={sessionActive}
              onChange={(e) => {
                setSelectedEventId(e.target.value);
                setAttendance(null);
                setError("");
                setSuccess("");
              }}
              className="h-12 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="">Choose an event</option>

              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.title}
                </option>
              ))}
            </select>

            <button
              onClick={() => fetchAttendanceStatus()}
              disabled={!selectedEventId || refreshing}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>
        )}
      </section>

      {/* MAIN ATTENDANCE AREA */}
      {selectedEventId && (
        <>
          <div className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            {/* QR PANEL */}
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold text-slate-900">
                      Attendance QR Code
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Students can scan this code to check in.
                    </p>
                  </div>

                  <div
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      sessionActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {sessionActive ? "LIVE" : "LOCKED"}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center px-6 py-8">
                {/* QR remains hidden until attendance starts. */}
                <div className="relative flex h-[280px] w-[280px] items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-white p-4">
                  {sessionActive && token ? (
                    <QRCodeSVG
                      value={qrValue}
                      size={240}
                      level="H"
                      includeMargin
                      className="h-full w-full"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 flex items-center justify-center blur-[5px] opacity-30">
                        <QRCodeSVG
                          value="LOCKED-ATTENDANCE"
                          size={240}
                          level="H"
                        />
                      </div>

                      <div className="relative z-10 flex flex-col items-center rounded-2xl bg-white/90 px-7 py-6 text-center shadow-lg backdrop-blur">
                        <LockKeyhole size={35} className="text-slate-500" />
                        <p className="mt-3 font-semibold text-slate-800">
                          QR Locked
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Start attendance to unlock.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-6 text-center">
                  <p className="font-semibold text-slate-900">
                    {sessionActive
                      ? "QR Code Active"
                      : "Attendance Not Started"}
                  </p>

                  <p className="mt-1 max-w-xs text-sm text-slate-500">
                    {sessionActive
                      ? "Students must scan this QR code while logged into Saakshya."
                      : "The QR code will become available once you start attendance."}
                  </p>
                </div>

                {/* Start and end controls. */}
                <div className="mt-7 w-full max-w-sm">
                  {!sessionActive ? (
                    <button
                      onClick={startAttendance}
                      disabled={starting}
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {starting ? (
                        <Loader2 size={19} className="animate-spin" />
                      ) : (
                        <Play size={18} />
                      )}

                      {starting ? "Starting Attendance..." : "Start Attendance"}
                    </button>
                  ) : (
                    <button
                      onClick={stopAttendance}
                      disabled={ending}
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-60"
                    >
                      {ending ? (
                        <Loader2 size={19} className="animate-spin" />
                      ) : (
                        <Square size={17} />
                      )}

                      {ending ? "Ending Attendance..." : "End Attendance"}
                    </button>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck size={15} />
                  Secure server-side QR verification
                </div>
              </div>
            </section>

            {/* ATTENDANCE SUMMARY */}
            <section className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Users size={20} />
                  </div>

                  <p className="mt-4 text-sm text-slate-500">Registered</p>

                  <p className="mt-1 text-3xl font-bold text-slate-900">
                    {stats?.totalRegistered ?? 0}
                  </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <UserCheck size={20} />
                  </div>

                  <p className="mt-4 text-sm text-slate-500">Present</p>

                  <p className="mt-1 text-3xl font-bold text-slate-900">
                    {stats?.totalPresent ?? 0}
                  </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <UserX size={20} />
                  </div>

                  <p className="mt-4 text-sm text-slate-500">Absent</p>

                  <p className="mt-1 text-3xl font-bold text-slate-900">
                    {stats?.totalAbsent ?? 0}
                  </p>
                </div>
              </div>

              {/* ATTENDANCE PROGRESS */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Attendance Overview
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Overall event attendance
                    </p>
                  </div>

                  <span className="text-2xl font-bold text-blue-600">
                    {attendancePercentage}%
                  </span>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-500"
                    style={{
                      width: `${attendancePercentage}%`,
                    }}
                  />
                </div>

                <div className="mt-3 flex justify-between text-xs text-slate-500">
                  <span>{stats?.totalPresent ?? 0} students present</span>
                  <span>{stats?.totalRegistered ?? 0} registered</span>
                </div>
              </div>

              {/* SESSION INFORMATION */}
              <div className="rounded-3xl border border-blue-100 bg-blue-50/60 p-6">
                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <ShieldCheck size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Secure Attendance Session
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Only registered students with authenticated Saakshya
                      accounts can mark attendance. QR tokens are refreshed
                      automatically, and duplicate check-ins are prevented.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* STUDENT ATTENDANCE TABLE */}
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Student Attendance
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Monitor registered students and their attendance status.
                </p>
              </div>

              <button
                onClick={fetchAttendanceStatus}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <RefreshCw size={16} />
                Refresh List
              </button>
            </div>

            {!attendance || attendance.registrations.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <Users size={35} className="text-slate-300" />

                <p className="mt-3 font-semibold text-slate-700">
                  No registered students found
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Registered students will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">
                  <thead>
                    <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-4">Student</th>
                      <th className="px-6 py-4">Roll Number</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Marked At</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {attendance.registrations.map((student) => (
                      <tr
                        key={student.registrationId}
                        className="transition hover:bg-slate-50/70"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                              {student.name
                                .split(" ")
                                .map((part) => part[0])
                                .join("")
                                .slice(0, 2)
                                .toUpperCase()}
                            </div>

                            <span className="font-medium text-slate-800">
                              {student.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          {student.rollNumber || "—"}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          <div className="flex items-center gap-2">
                            <Mail size={15} />
                            {student.email}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          <div className="flex items-center gap-2">
                            <Clock size={15} />
                            {student.markedAt || "—"}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                              student.status === "PRESENT"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                student.status === "PRESENT"
                                  ? "bg-emerald-500"
                                  : "bg-slate-400"
                              }`}
                            />

                            {student.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-400">
              Attendance information is retrieved from the server.
            </div>
          </section>
        </>
      )}
    </div>
  );
}
