import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[var(--hero-background)]">
      <div className="container-custom">
        <div className="grid min-h-[calc(100vh-80px)] items-center gap-16 py-20 lg:grid-cols-2">
          {/* LEFT */}

          <div>
            <div className="mb-8 inline-flex items-center rounded-full border border-blue-200 bg-white px-4 py-2">
              <span className="text-sm font-medium text-[var(--primary)]">
                Student Achievement & Engagement Platform
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-[-0.04em] text-[var(--text-primary)] md:text-6xl lg:text-7xl">
              AI-Powered Student Development Ecosystem
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--text-secondary)]">
              Track achievements, verify participation, manage events and build
              a transparent student engagement ecosystem through one unified
              platform.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/login"
                className="rounded-2xl bg-[var(--primary)] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
              >
                Access Portal
              </Link>

              <button className="rounded-2xl border border-slate-200 bg-white px-8 py-4 text-sm font-semibold text-slate-900">
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT */}

          <div className="relative">
            <div className="rounded-[32px] border border-white bg-white p-6 shadow-[var(--shadow-elevated)]">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">
                  Student Analytics
                </h3>

                <div className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                  Live
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Total Students</p>

                  <h4 className="mt-2 text-3xl font-bold">5,248</h4>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Events Conducted</p>

                  <h4 className="mt-2 text-3xl font-bold">286</h4>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Verified Hours</p>

                  <h4 className="mt-2 text-3xl font-bold">15,620</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
