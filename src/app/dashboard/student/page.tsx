export default function StudentDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome */}

      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-950">
          Welcome Back
        </h1>

        <p className="mt-2 text-slate-600">
          Track your participation, achievements, community service hours,
          certificates, and overall student progress.
        </p>
      </div>

      {/* Overview Cards */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-500">CS Hours</p>

          <h2 className="mt-3 text-3xl font-bold text-slate-950">--</h2>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-500">GP Points</p>

          <h2 className="mt-3 text-3xl font-bold text-slate-950">--</h2>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-500">Verified Certificates</p>

          <h2 className="mt-3 text-3xl font-bold text-slate-950">--</h2>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-sm text-slate-500">Activities Completed</p>

          <h2 className="mt-3 text-3xl font-bold text-slate-950">--</h2>
        </div>
      </div>

      {/* Main Grid */}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Activities */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <h3 className="text-xl font-semibold text-slate-950">
            Upcoming Activities
          </h3>

          <div className="mt-6 flex h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-500">
              Upcoming activities will appear here
            </p>
          </div>
        </div>

        {/* Status */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-semibold text-slate-950">
            Status Overview
          </h3>

          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-green-50 p-4">
              <p className="text-sm font-medium text-green-700">
                Academic Standing
              </p>

              <p className="mt-1 text-lg font-bold text-green-800">Green</p>
            </div>

            <div className="rounded-2xl bg-yellow-50 p-4">
              <p className="text-sm font-medium text-yellow-700">
                Pending Reviews
              </p>

              <p className="mt-1 text-lg font-bold text-yellow-800">--</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}

      <div className="rounded-3xl border border-slate-200 bg-white p-6">
        <h3 className="text-xl font-semibold text-slate-950">
          Recent Activity
        </h3>

        <div className="mt-6 flex h-48 items-center justify-center rounded-2xl border border-dashed border-slate-300">
          <p className="text-slate-500">
            Recent activity timeline will appear here
          </p>
        </div>
      </div>
    </div>
  );
}
