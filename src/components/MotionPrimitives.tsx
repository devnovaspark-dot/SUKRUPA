"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useSpring,
} from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  distance?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  distance = 28,
}: RevealProps) {
  const initial =
    direction === "up"
      ? { opacity: 0, y: distance }
      : direction === "down"
      ? { opacity: 0, y: -distance }
      : direction === "left"
      ? { opacity: 0, x: distance }
      : direction === "right"
      ? { opacity: 0, x: -distance }
      : { opacity: 0, scale: 0.96, y: 18 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.68, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className = "",
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.58, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  offset = 32,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.1]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

export function CountUpNumber({
  target,
  suffix = "",
  duration = 1400,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let rafId = 0;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-brand-blue via-sky-mist to-sun-yellow pointer-events-none"
    />
  );
}

export function MarqueeStrip({
  items,
  variant = "navy",
  slow = false,
}: {
  items: string[];
  variant?: "navy" | "light" | "yellow";
  slow?: boolean;
}) {
  const repeated = [...items, ...items, ...items, ...items];
  const bg =
    variant === "yellow"
      ? "bg-sun-yellow text-navy"
      : variant === "light"
      ? "bg-white border-y border-line text-navy"
      : "bg-navy text-white";
  const dot =
    variant === "yellow"
      ? "bg-navy"
      : variant === "light"
      ? "bg-brand-blue"
      : "bg-sun-yellow";

  return (
    <div className={`marquee-wrap overflow-hidden py-3.5 ${bg}`}>
      <div className={slow ? "animate-marquee-slow" : "animate-marquee"}>
        {repeated.map((label, i) => (
          <div
            key={`${label}-${i}`}
            className="flex items-center gap-6 pr-6 whitespace-nowrap"
          >
            <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight">
              {label}
            </span>
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
