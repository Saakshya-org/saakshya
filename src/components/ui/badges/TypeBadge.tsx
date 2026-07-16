"use client";

interface TypeBadgeProps {
  type: "Community Service" | "General Proficiency";
}

export default function TypeBadge({ type }: TypeBadgeProps) {
  const styles = {
    "Community Service": "bg-blue-50 text-blue-700 border-blue-200",
    "General Proficiency": "bg-violet-50 text-violet-700 border-violet-200",
  };

  return (
    <span
      className={`
        inline-flex
        items-center

        rounded-full
        border

        px-3
        py-1

        text-xs
        font-medium

        ${styles[type]}
      `}
    >
      {type}
    </span>
  );
}
