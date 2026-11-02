"use client";

import { Crown, Medal, Trophy } from "lucide-react";

type Leader = {
  id: number;
  name: string;
  initials: string;
  csHours: number;
};

const leaders: Leader[] = [
  {
    id: 1,
    name: "Isha Aggarwal",
    initials: "IA",
    csHours: 48,
  },
  {
    id: 2,
    name: "Ishita Tanwar",
    initials: "IT",
    csHours: 43,
  },
  {
    id: 3,
    name: "Disha Uppal",
    initials: "DU",
    csHours: 37,
  },
  {
    id: 4,
    name: "Rohan Singh",
    initials: "RS",
    csHours: 32,
  },
  {
    id: 5,
    name: "Sanya Sharma",
    initials: "SS",
    csHours: 28,
  },
];

function getRankStyle(rank: number) {
  if (rank === 1) {
    return {
      container: "bg-amber-50 border border-amber-200",
      avatar: "bg-amber-100 text-amber-700",
      rank: "bg-amber-400 text-white",
    };
  }

  if (rank === 2) {
    return {
      container: "bg-slate-50 border border-slate-200",
      avatar: "bg-slate-200 text-slate-700",
      rank: "bg-slate-400 text-white",
    };
  }

  if (rank === 3) {
    return {
      container: "bg-orange-50 border border-orange-200",
      avatar: "bg-orange-100 text-orange-700",
      rank: "bg-orange-400 text-white",
    };
  }

  return {
    container: "bg-white border border-slate-100",
    avatar: "bg-blue-50 text-blue-700",
    rank: "bg-slate-100 text-slate-600",
  };
}

function getMedal(rank: number) {
  if (rank === 1) {
    return <Crown className="h-4 w-4" />;
  }

  if (rank === 2 || rank === 3) {
    return <Medal className="h-4 w-4" />;
  }

  return null;
}

export default function StudentLeaderboard() {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-[var(--shadow-soft)] h-[189px]">
      {/* Header */}
      <div className="mb-2.5 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Student Leaderboard
          </h2>

          <p className="text-xs text-[var(--text-secondary)]">
            Top students by community service hours
          </p>
        </div>

        <Trophy className="h-5 w-5 shrink-0 text-amber-500" />
      </div>

      {/* Leader List */}
      <div
        className="h-[115px] space-y-1.5 overflow-y-auto pr-1"
        style={{ scrollbarGutter: "stable" }}
      >
        {leaders.map((leader) => {
          const style = getRankStyle(leader.id);
          const medal = getMedal(leader.id);

          return (
            <div
              key={leader.id}
              className={`flex min-h-[42px] items-center justify-between rounded-2xl px-3 py-2 ${style.container}`}
            >
              {/* Student Info */}
              <div className="flex min-w-0 items-center gap-2.5">
                {/* Rank */}
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${style.rank}`}
                >
                  {medal || leader.id}
                </div>

                {/* Avatar */}
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${style.avatar}`}
                >
                  {leader.initials}
                </div>

                {/* Name */}
                <p className="truncate text-sm font-semibold text-slate-900">
                  {leader.name}
                </p>
              </div>

              {/* CS Hours */}
              <div className="ml-2 shrink-0 text-right leading-tight">
                <p className="text-sm font-bold text-slate-900">
                  {leader.csHours}
                </p>

                <p className="text-[9px] text-slate-500">
                  CS hrs
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}