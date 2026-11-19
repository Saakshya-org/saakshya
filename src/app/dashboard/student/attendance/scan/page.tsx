"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Grid2X2,
  CalendarDays,
  QrCode,
  ShieldCheck,
  XCircle,
  Loader2,
  RotateCcw,
  Info,
  Bell,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";

type ResultState =
  | { type: "success"; message: string; event?: string }
  | { type: "already"; message: string; event?: string }
  | { type: "error"; message: string };

export default function StudentAttendanceScanner() {
  const router = useRouter();

  const [scanning, setScanning] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<ResultState | null>(null);
  const [cameraError, setCameraError] = useState("");

  const scannerRef = useRef<Html5Qrcode | null>(null);
  const handledRef = useRef(false);

  // Stop camera
  const stopScanner = useCallback(async () => {
    const scanner = scannerRef.current;

    if (!scanner) return;

    try {
      if (scanner.isScanning) {
        await scanner.stop();
      }

      scanner.clear();
    } catch (error) {
      console.error("Scanner cleanup error:", error);
    } finally {
      scannerRef.current = null;
      setScanning(false);
    }
  }, []);

  // Submit attendance using existing API
  const submitAttendance = useCallback(
    async (eventId: string, token: string) => {
      if (handledRef.current) return;

      handledRef.current = true;
      setProcessing(true);
      setResult(null);

      await stopScanner();

      try {
        const response = await fetch("/api/attendance/check-in", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          cache: "no-store",
          body: JSON.stringify({
            eventId: Number(eventId),
            token,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error || data.message || "Unable to mark attendance."
          );
        }

        setResult({
          type: data.alreadyMarked ? "already" : "success",
          message: data.message || "Your attendance has been recorded.",
          event:
            typeof data.event === "string"
              ? data.event
              : data.event?.title,
        });
      } catch (error) {
        handledRef.current = false;

        setResult({
          type: "error",
          message:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
        });
      } finally {
        setProcessing(false);
      }
    },
    [stopScanner]
  );

  // Handle scanned QR
  const handleScan = useCallback(
    async (decodedText: string) => {
      if (handledRef.current) return;

      try {
        const url = new URL(decodedText);

        const eventId = url.searchParams.get("eventId");
        const token = url.searchParams.get("token");

        if (!eventId || !/^\d+$/.test(eventId) || !token) {
          setCameraError(
            "Invalid QR code. Please scan the attendance QR displayed by your club."
          );
          return;
        }

        await submitAttendance(eventId, token);
      } catch {
        setCameraError(
          "Unable to read this QR code. Please scan the latest event QR."
        );
      }
    },
    [submitAttendance]
  );

  // Start camera
  const startScanner = useCallback(async () => {
    setCameraError("");
    setResult(null);
    handledRef.current = false;

    try {
      const scanner = new Html5Qrcode("attendance-qr-reader");
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 220, height: 220 },
          aspectRatio: 1,
        },
        handleScan,
        () => {}
      );

      setScanning(true);
    } catch (error) {
      console.error("Camera start error:", error);

      scannerRef.current = null;
      setScanning(false);

      setCameraError(
        "Unable to access your camera. Please allow camera permission and try again."
      );
    }
  }, [handleScan]);

  // Handle direct QR URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const eventId = params.get("eventId");
    const token = params.get("token");

    if (eventId && token && /^\d+$/.test(eventId)) {
      void submitAttendance(eventId, token);
    }

    return () => {
      void stopScanner();
    };
  }, [submitAttendance, stopScanner]);

  const resetScanner = () => {
    setResult(null);
    setCameraError("");
    handledRef.current = false;
  };

  return (
    <div className="min-h-screen bg-[#f8faff] text-[#172554]">


      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-[1500px] px-5 py-5 sm:px-9 lg:px-12">

        {/* PAGE TITLE */}
        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-blue-100 text-blue-700">
            <CalendarDays size={30} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#14264d] sm:text-[32px]">
              Scan Attendance
            </h1>

            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              Scan the live QR code displayed by your club coordinator to
              mark your attendance.
            </p>
          </div>
        </div>

        {/* CONTENT GRID */}
        <div className="grid items-start gap-5 xl:grid-cols-[1.35fr_0.95fr]">

          {/* SCANNER CARD */}
          <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_5px_25px_rgba(30,64,175,0.06)] sm:p-6">

            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#172554]">
                  Attendance Scanner
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Position the QR code inside the frame.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <QrCode size={21} />
              </div>
            </div>

            {!result && !processing && (
              <>
                {/* CAMERA AREA */}
                <div className="relative mx-auto max-w-[650px] overflow-hidden rounded-[18px] bg-[#202522] p-2">

                  <div
                    id="attendance-qr-reader"
                    className="min-h-[270px] w-full overflow-hidden rounded-xl"
                  />

                  {!scanning && (
                    <div className="absolute inset-2 flex flex-col items-center justify-center rounded-xl bg-[#252a28] text-center">
                      <div className="relative flex h-[170px] w-[170px] items-center justify-center">

                        {/* SCANNING FRAME */}
                        <span className="absolute left-0 top-0 h-9 w-9 rounded-tl-xl border-l-[4px] border-t-[4px] border-white" />
                        <span className="absolute right-0 top-0 h-9 w-9 rounded-tr-xl border-r-[4px] border-t-[4px] border-white" />
                        <span className="absolute bottom-0 left-0 h-9 w-9 rounded-bl-xl border-b-[4px] border-l-[4px] border-white" />
                        <span className="absolute bottom-0 right-0 h-9 w-9 rounded-br-xl border-b-[4px] border-r-[4px] border-white" />

                        <QrCode size={58} className="text-white/60" />
                      </div>

                      <p className="mt-3 text-sm text-white/80">
                        Position the QR code within the frame
                      </p>
                    </div>
                  )}
                </div>

                {/* CAMERA ERROR */}
                {cameraError && (
                  <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                    {cameraError}
                  </div>
                )}

                {/* START BUTTON */}
                <button
                  onClick={scanning ? stopScanner : startScanner}
                  className={`mt-4 flex h-12 w-full items-center justify-center gap-3 rounded-xl text-sm font-semibold transition ${
                    scanning
                      ? "border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                      : "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-100 hover:from-blue-700 hover:to-blue-800"
                  }`}
                >
                  {scanning ? (
                    <>
                      <Camera size={18} />
                      Stop Scanner
                    </>
                  ) : (
                    <>
                      <Camera size={18} />
                      Start Scanner
                    </>
                  )}
                </button>

                <p className="mt-2 text-center text-[11px] text-slate-400">
                  Allow camera access when prompted.
                </p>
              </>
            )}

            {/* VERIFYING */}
            {processing && (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                  <Loader2
                    size={34}
                    className="animate-spin text-blue-600"
                  />
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900">
                  Verifying Attendance
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  Please wait while we verify your registration and QR code.
                </p>
              </div>
            )}

            {/* RESULT */}
            {result && (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center">

                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-full ${
                    result.type === "success"
                      ? "bg-emerald-50 text-emerald-500"
                      : result.type === "already"
                        ? "bg-blue-50 text-blue-500"
                        : "bg-red-50 text-red-500"
                  }`}
                >
                  {result.type === "success" ? (
                    <CheckCircle2 size={42} />
                  ) : result.type === "already" ? (
                    <ShieldCheck size={42} />
                  ) : (
                    <XCircle size={42} />
                  )}
                </div>

                <h2 className="mt-5 text-2xl font-bold text-slate-900">
                  {result.type === "success"
                    ? "Attendance Marked!"
                    : result.type === "already"
                      ? "Already Recorded"
                      : "Verification Failed"}
                </h2>

                {"event" in result && result.event && (
                  <p className="mt-3 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
                    {result.event}
                  </p>
                )}

                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                  {result.message}
                </p>

                <div className="mt-6 flex w-full max-w-sm flex-col gap-3">
                  {result.type === "error" && (
                    <button
                      onClick={resetScanner}
                      className="flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                      <RotateCcw size={16} />
                      Try Again
                    </button>
                  )}

                  <button
                    onClick={() => router.push("/dashboard/student")}
                    className="h-11 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* RIGHT PANEL */}
          <div className="space-y-4">

            {/* HOW IT WORKS */}
            <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_5px_25px_rgba(30,64,175,0.05)]">

              <h2 className="text-lg font-bold text-[#172554]">
                How it Works
              </h2>

              <div className="mt-5 space-y-4">
                {[
                  {
                    number: "1",
                    title: "Open Scanner",
                    description:
                      "Allow camera access and start scanning.",
                  },
                  {
                    number: "2",
                    title: "Scan QR Code",
                    description:
                      "Point your camera towards the attendance QR.",
                  },
                  {
                    number: "3",
                    title: "Get Verified",
                    description:
                      "Your attendance will be recorded after verification.",
                  },
                ].map((step, index) => (
                  <div key={step.number} className="relative flex gap-4">
                    {index !== 2 && (
                      <div className="absolute left-[19px] top-10 h-8 w-[2px] bg-blue-100" />
                    )}

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                      {step.number}
                    </div>

                    <div className="pt-1">
                      <h3 className="text-sm font-bold text-[#172554]">
                        {step.title}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* IMPORTANT NOTE */}
            <section className="flex gap-4 rounded-[22px] border border-blue-100 bg-[#eaf4ff] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600">
                <ShieldCheck size={25} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#172554]">
                  Important Note
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Only registered students can mark attendance. The QR code
                  is dynamic and expires shortly.
                </p>
              </div>
            </section>

            {/* HELP CARD */}
            <section className="rounded-[20px] border border-slate-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
                  <Info size={18} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Need Help?
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    If your QR code is not scanning, ask your club coordinator
                    to display the latest QR code.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}