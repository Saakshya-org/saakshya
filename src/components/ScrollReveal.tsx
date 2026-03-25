"use client";
import { useEffect, useRef, useState } from "react";

export default function ScrollReveal({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
  ref={ref}
  className={`transition-all duration-700 ease-out ${
    visible
      ? "opacity-100 translate-y-0 scale-100 blur-0"
      : "opacity-0 translate-y-10 scale-95 blur-sm"
  }`}
>
      {children}
    </div>
  );
}
