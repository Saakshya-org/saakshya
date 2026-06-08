import Link from "next/link";

export default function Hero() {
  return (
      <section className="relative isolate overflow-hidden bg-[var(--hero-background)]">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/70 to-transparent" />
        {/* GLOW */}

        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[38%] -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-300/25 blur-[140px]"
        >
          <div
            className="relative left-[calc(50%-12rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 rotate-[25deg] bg-gradient-to-tr from-sky-300 to-blue-600 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%,100% 61.6%,97.5% 26.9%,85.5% 0.1%,80.7% 2%,72.5% 32.5%,60.2% 62.4%,52.4% 68.1%,47.5% 58.3%,45.2% 34.5%,27.5% 76.7%,0.1% 64.9%,17.9% 100%,27.6% 76.8%,76.1% 97.7%,74.1% 44.1%)",
            }}
          />
        </div>

        <div className="container-custom">
          <div className="mx-auto max-w-5xl py-22 text-center sm:py-24 lg:py-26">
            {/* Badge */}

            <div className="mb-10 mt-4 flex justify-center">
              <div className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-[var(--primary)] shadow-sm">
                Track Every Activity • Verify Every Achievement
              </div>
            </div>

            {/* Heading */}

            <h1 className="text-5xl font-bold tracking-[-0.05em]  text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
              <span className="text-[var(--primary)]"> AI-Powered </span>
              Infrastructure
              <br />
              for
              <span className="text-[var(--primary)]"> Verified</span>
              <br />
              Student Activities
            </h1>

            {/* Description */}

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[var(--text-secondary)] sm:text-xl">
              Track participation, verify achievements, manage records, and
              generate meaningful insights through one trusted platform.
            </p>

            {/* Buttons */}

            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/login"
                className="rounded-2xl bg-[var(--primary)] px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-[var(--primary-hover)]"
              >
                Explore Platform
              </Link>

              <a
                href="#features"
                className="rounded-2xl border border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-900 transition-all duration-300 hover:bg-slate-50"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>
  );
}
