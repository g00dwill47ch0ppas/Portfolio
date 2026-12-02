"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "rise" | "fade" | "wipe";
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
  const content =
    variant === "wipe" ? (
      <motion.div
        initial={false}
        animate={{
          clipPath: hidden ? "inset(0 100% 0 0)" : "inset(0 0 0 0)",
        }}
        transition={{ duration: 0.65, delay, ease: easeOut }}
      >
        {children}
      </motion.div>
    ) : (
      children
    );

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={{
        opacity: hidden && variant !== "wipe" ? 0 : 1,
        transform: hidden && variant === "rise" ? "translateY(16px)" : "translateY(0px)",
      }}
      transition={{ duration: variant === "wipe" ? 0.65 : 0.55, delay, ease: easeOut }}
    >
      {content}
    </motion.div>
  );
}
