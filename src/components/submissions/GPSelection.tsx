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
    <div className="grid items-start gap-4 lg:grid-cols-3">
      {categories.map((category) => {
        const Icon = category.icon;

        return (
          <button
            key={category.title}
            onClick={() =>
              onSelect(category.value as "upskilling" | "technical" | "sports")
            }
            className="
              group
              relative
              overflow-hidden
              h-[210px]
              rounded-[28px]

              border
              border-slate-200

              bg-white

              p-4

              text-left

              transition-all
              duration-300

              hover:-translate-y-1
              hover:shadow-xl
              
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
                mt-3

                flex
                items-center
                gap-2

                text-blue-600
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
