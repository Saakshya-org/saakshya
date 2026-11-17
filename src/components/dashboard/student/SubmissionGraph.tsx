"use client";

const submissionData = [
  { month: "Jan", submissions: 1 },
  { month: "Feb", submissions: 2 },
  { month: "Mar", submissions: 1 },
  { month: "Apr", submissions: 3 },
  { month: "May", submissions: 2 },
];

export default function SubmissionGraph() {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-[var(--shadow-soft)] h-fit">
      
      {/* Header */}
      <div className="mb-2">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          GP Certificate Submissions
        </h2>

        <p className="text-xs text-[var(--text-secondary)]">
          Submission activity over time
        </p>
      </div>

      {/* Graph */}
      <div className="flex justify-center">
        <svg
          width="300"
          height="185"
          viewBox="0 0 300 185"
          className="overflow-visible"
        >
          {/* Horizontal grid lines */}
          <line
            x1="30"
            y1="130"
            x2="275"
            y2="130"
            stroke="#e5e7eb"
          />

          <line
            x1="30"
            y1="90"
            x2="275"
            y2="90"
            stroke="#e5e7eb"
          />

          <line
            x1="30"
            y1="50"
            x2="275"
            y2="50"
            stroke="#e5e7eb"
          />

          {/* Y-axis labels */}
          <text x="10" y="134" className="fill-slate-400 text-[10px]">
            0
          </text>

          <text x="10" y="94" className="fill-slate-400 text-[10px]">
            2
          </text>

          <text x="10" y="54" className="fill-slate-400 text-[10px]">
            4
          </text>

          {/* Line */}
          <polyline
            points="
              30,110
              91,90
              152,110
              213,70
              274,90
            "
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {submissionData.map((item, index) => {
            const x = 30 + index * 61;
            const y = 130 - item.submissions * 20;

            return (
              <circle
                key={item.month}
                cx={x}
                cy={y}
                r="4"
                fill="white"
                stroke="#2563eb"
                strokeWidth="2"
              />
            );
          })}

          {/* X-axis labels */}
          {submissionData.map((item, index) => {
            const x = 30 + index * 61;

            return (
              <text
                key={item.month}
                x={x}
                y="150"
                textAnchor="middle"
                className="fill-slate-500 text-[10px]"
              >
                {item.month}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Summary */}
      <div className="mt-1 flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2">
        <span className="text-xs text-slate-500">
          Total submissions
        </span>

        <span className="text-sm font-bold text-slate-900">
          9
        </span>
      </div>

    </div>
  );
}