"use client";

import { CheckCircle2, Clock3, RefreshCw, XCircle } from "lucide-react";

interface StatusBadgeProps {
  status:
    | "Pending"
    | "Under Review"
    | "Approved"
    | "Needs Revision"
    | "Rejected";
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    Pending: {
      icon: Clock3,
      className: "bg-amber-50 text-amber-700 border-amber-200",
    },
    "Under Review": {
      icon: RefreshCw,
      className: "bg-blue-50 text-blue-700 border-blue-200",
    },
    Approved: {
      icon: CheckCircle2,
      className: "bg-green-50 text-green-700 border-green-200",
    },
    "Needs Revision": {
      icon: RefreshCw,
      className: "bg-orange-50 text-orange-700 border-orange-200",
    },
    Rejected: {
      icon: XCircle,
      className: "bg-red-50 text-red-700 border-red-200",
    },
  };

  const { icon: Icon, className } = styles[status];

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-2

        rounded-full
        border

        px-3
        py-1.5

        text-xs
        font-medium

        ${className}
      `}
    >
      <Icon size={14} />
      {status}
    </span>
  );
}
