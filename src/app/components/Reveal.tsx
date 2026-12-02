"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "rise" | "fade";
};

const easeOut = [0.23, 1, 0.32, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "rise",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || reduceMotion) return;

    if (element.getBoundingClientRect().top <= window.innerHeight * 0.9) return;

    setArmed(true);
    setVisible(false);

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const hidden = armed && !visible && !reduceMotion;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={{
        opacity: hidden ? 0 : 1,
        transform: hidden && variant === "rise" ? "translateY(16px)" : "translateY(0px)",
      }}
      transition={{ duration: 0.55, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}
