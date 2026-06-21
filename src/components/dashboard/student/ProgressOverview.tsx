type ProgressOverviewProps = {
  csHours: number;
};

export default function ProgressOverview({
  csHours,
}: ProgressOverviewProps) {
  const MAX_HOURS = 140;

  const progress = Math.min((csHours / MAX_HOURS) * 100, 100);

  const radius = 90;
  const circumference = Math.PI * radius;

  const progressOffset =
    circumference - (progress / 100) * circumference;
let zoneColor = "green";
let title = "";
let subtitle = "";

if (csHours < 40) {
  zoneColor = "red";
  title = "You're in the red zone.";

  subtitle = `${40 - csHours} more hours to reach the yellow zone.`;
}

else if (csHours < 70) {
  zoneColor = "yellow";
  title = "You're making good progress.";

  subtitle = `${70 - csHours} more hours to reach the green zone.`;
}

else {
  zoneColor = "green";

  title = "Great job! You're in the green zone.";

  subtitle = `${140 - csHours} more hours to reach your goal.`;
}
let boxClass = "";
let textClass = "";

if (csHours < 40) {
  boxClass = "bg-red-50";
  textClass = "text-red-700";
}
else if (csHours < 70) {
  boxClass = "bg-yellow-50";
  textClass = "text-yellow-700";
}
else {
  boxClass = "bg-green-50";
  textClass = "text-green-700";
}
  return (
    <div
  className="
rounded-3xl
bg-white
p-6
shadow-[var(--shadow-soft)]
h-fit
"
>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[var(--text-primary)]">
          CS Hours Progress
        </h2>

        <p className="text-sm text-[var(--text-secondary)]">
          Community Service Completion
        </p>
      </div>

      <div className="flex justify-center">
        <svg
  width="320"
  height="170"
  viewBox="0 0 320 170"
  className="overflow-visible"
>
          {/* RED ZONE */}
          <path
            d="M40 130 A90 90 0 0 1 90 52"
            fill="none"
            stroke="#ef4444"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* YELLOW ZONE */}
          <path
            d="M90 52 A90 90 0 0 1 170 52"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* GREEN ZONE */}
          <path
            d="M170 52 A90 90 0 0 1 220 130"
            fill="none"
            stroke="#22c55e"
            strokeWidth="16"
            strokeLinecap="round"
          />
          

          {/* HOURS */}
          <text
            x="130"
            y="100"
            textAnchor="middle"
            className="fill-slate-900 text-3xl font-bold"
          >
            {csHours}
          </text>

          <text
            x="130"
            y="125"
            textAnchor="middle"
            className="fill-slate-500 text-sm"
          >
            Hours
          </text>
        </svg>
      </div>
      <div className={`mt-4 rounded-2xl p-4 ${boxClass}`}>
 <p className={`font-medium ${textClass}`}>
  {title}
</p>

  <p className={`text-sm ${textClass}`}>
  {subtitle}
</p>
</div>
      <div className="mt-5 flex justify-center gap-8 text-sm">
  <div className="flex items-center gap-2">
    <div className="h-3 w-3 rounded-full bg-red-500" />
    <span>&lt; 40 hrs</span>
  </div>

  <div className="flex items-center gap-2">
    <div className="h-3 w-3 rounded-full bg-yellow-500" />
    <span>40 - 70 hrs</span>
  </div>

  <div className="flex items-center gap-2">
    <div className="h-3 w-3 rounded-full bg-green-500" />
    <span>&gt; 70 hrs</span>
  </div>
      </div>
    </div>
  );
}