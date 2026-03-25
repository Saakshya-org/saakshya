"use client";

import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed z-0"
      style={{
        left: pos.x - 70,
        top: pos.y - 70,
        width: 140,
        height: 140,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(168,85,247,0.28) 0%, rgba(168,85,247,0.15) 40%, transparent 70%)",
        filter: "blur(22px)",
        transition: "all 0.01s linear",
      }}
    />
  );
}