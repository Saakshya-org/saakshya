"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import PageLoader from "./PageLoader";


export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const from = previousPath.current;
    const to = pathname;

    const shouldShow =
  (from === "/" && to === "/login") ||

  (from === "/login" &&
    (to === "/dashboard/student" ||
      to === "/dashboard/mentor" ||
      to === "/dashboard/club"));

    previousPath.current = pathname;

    if (!shouldShow) {
      setLoading(false);
      return;
    }

    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {loading && <PageLoader />}
      {children}
    </>
  );
}