"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Logo from "@/components/common/Logo/Logo";
import "./RouteTransition.css";

/**
 * Cinematic page-change curtain: on navigation a deep-navy panel
 * sweeps up with the wordmark, then exits upward to reveal the new
 * page. Skipped on first load and under prefers-reduced-motion.
 */
export default function RouteTransition() {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const [phase, setPhase] = useState("idle"); // idle | cover | reveal

  useEffect(() => {
    if (prevPathRef.current === pathname) return undefined;
    prevPathRef.current = pathname;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    setPhase("cover");
    const t1 = setTimeout(() => setPhase("reveal"), 430);
    const t2 = setTimeout(() => setPhase("idle"), 1000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pathname]);

  if (phase === "idle") return null;
  return (
    <motion.div
      className="route-curtain"
      initial={{ y: "100%" }}
      animate={{ y: phase === "cover" ? "0%" : "-100%" }}
      transition={{ duration: 0.52, ease: [0.65, 0, 0.35, 1] }}
      aria-hidden="true"
    >
      <span className="route-curtain-ghost">DETOX AUTO</span>
      <Logo />
      <span className="route-curtain-line" />
    </motion.div>
  );
}
