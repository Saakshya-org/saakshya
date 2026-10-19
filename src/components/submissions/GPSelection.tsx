"use client";

import { Brain, Laptop, Trophy, ArrowRight } from "lucide-react";

interface GPSelectionProps {
  onSelect: (category: "upskilling" | "technical" | "sports") => void;
}

export default function GPSelection({ onSelect }: GPSelectionProps) {
  const categories = [
    {
      title: "Self Upskilling & Innovation",
      icon: Brain,
      value: "upskilling",
      color: "blue",
      description:
        "Courses, certifications, incubation activities,internship, startup programs and self-learning achievements.",
    },

    {
      title: "Technical & Professional",
      icon: Laptop,
      value: "technical",
      color: "violet",
      description:
        "Hackathons, workshops, conferences, technical competitions and other activities.",
    },

    {
      title: "Sports & Cultural",
      icon: Trophy,
      value: "sports",
      color: "amber",
      description:
        "Sports, cultural activities, awards, competitions and extracurricular achievements.",
    },
  ];

  return (
    <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {categories.map((category) => {
        const Icon = category.icon;

        return (
          <button
            key={category.title}
            onClick={() =>
              onSelect(category.value as "upskilling" | "technical" | "sports")
            }
            className="
              group relative flex h-full min-h-[210px] min-w-0 flex-col
              overflow-hidden rounded-2xl sm:rounded-[28px]
              border border-slate-200
              bg-white p-4 sm:p-5
              text-left
              shadow-sm
              transition-all duration-300
              hover:-translate-y-1 hover:shadow-xl
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-blue-500
              focus-visible:ring-offset-2
            "
          >
            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center

                rounded-2xl

                bg-slate-100
                transition-all
    duration-300

                group-hover:scale-110
                group-hover:bg-blue-50
                group-hover:text-blue-600
              "
            >
              <Icon size={26} />
            </div>

            <h3 className="mt-3 text-lg font-bold">{category.title}</h3>

            <p className="mt-2 text-sm leading-6 text-slate-600 line-clamp-3">
              {category.description}
            </p>

            <div
              className="
                mt-auto flex items-center gap-2
                pt-4 font-medium text-blue-600
              "
            >
              Continue
              <ArrowRight
                size={16}
                className="
                  transition-all
                  duration-300

                  group-hover:translate-x-2
                "
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
