"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type FolderFloatProps = {
  items: string[];
  label: string;
  sublabel?: string;
  trigger?: "hover" | "click";
  closeOnSelect?: boolean;
  physics?: boolean;
  drift?: number;
  folderColor?: string;
  frontColor?: string;
  paperColor?: string;
  itemColor?: string;
  itemTextColor?: string;
  labelColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  spread?: number;
  lift?: number;
  tilt?: number;
  flapAngle?: number;
  restAngle?: number;
  openDuration?: number;
  stagger?: number;
  bounce?: number;
  onSelect?: (value: string, index: number) => void;
};

export default function FolderFloat({
  items,
  label,
  sublabel,
  trigger = "hover",
  closeOnSelect = false,
  physics = false,
  drift = 0,
  folderColor = "#3f3f46",
  frontColor = "#52525b",
  paperColor = "#f5f5f5",
  itemColor = "#f5f5f5",
  itemTextColor = "#18181b",
  labelColor = "#f5f5f5",
  width = 200,
  height = 148,
  radius = 14,
  spread = 180,
  lift = 26,
  tilt = 8,
  flapAngle = 34,
  restAngle = 16,
  openDuration = 520,
  stagger = 45,
  bounce = 0.3,
  onSelect,
}: FolderFloatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const folderButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : physics
      ? { type: "spring" as const, stiffness: 190, damping: 18, bounce }
      : { duration: openDuration / 1000, ease: "easeOut" as const };

  return (
    <div
      className="relative mx-auto w-full max-w-[560px] outline-none"
      style={{ height: Math.max(height + 215, 350) }}
      onPointerEnter={(event) => trigger === "hover" && event.pointerType === "mouse" && setIsOpen(true)}
      onPointerLeave={(event) => trigger === "hover" && event.pointerType === "mouse" && setIsOpen(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsOpen(false);
          folderButtonRef.current?.focus();
        }
      }}
    >
      {items.map((item, index) => {
        const middle = (items.length - 1) / 2;
        const offset = items.length > 1 ? ((index - middle) / (items.length - 1)) * spread : 0;
        const angle = (index - middle) * tilt;

        return (
          <motion.button
            key={`${item}-${index}`}
            type="button"
            aria-label={`Open ${item} on GitHub`}
            aria-hidden={!isOpen}
            tabIndex={isOpen ? 0 : -1}
            className="absolute left-1/2 top-8 z-10 flex min-h-24 w-[clamp(128px,34vw,174px)] flex-col items-start justify-between rounded-xl border p-4 text-left shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
            style={{
              backgroundColor: paperColor,
              borderColor: itemColor,
              color: itemTextColor,
              pointerEvents: isOpen ? "auto" : "none",
            }}
            initial={false}
            animate={{
              x: isOpen ? offset : 0,
              y: isOpen ? -lift - Math.abs(index - middle) * drift * 10 : 42,
              rotate: isOpen ? angle : 0,
              opacity: isOpen ? 1 : 0,
              scale: isOpen ? 1 : 0.92,
            }}
            transition={{ ...transition, delay: isOpen && !prefersReducedMotion ? index * (stagger / 1000) : 0 }}
            whileHover={isOpen && !prefersReducedMotion ? { y: -lift - 8, scale: 1.04 } : undefined}
            onClick={() => {
              onSelect?.(item, index);
              if (closeOnSelect) {
                setIsOpen(false);
                folderButtonRef.current?.focus();
              }
            }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Project {String(index + 1).padStart(2, "0")}
            </span>
            <span className="mt-3 text-sm font-bold leading-snug">{item}</span>
            <span className="mt-3 text-[11px] font-medium text-purple-700">Open on GitHub ↗</span>
          </motion.button>
        );
      })}

      <button
        ref={folderButtonRef}
        type="button"
        aria-label={`${isOpen ? "Close" : "Open"} ${label} folder`}
        aria-expanded={isOpen}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
        style={{ width, height }}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[76%] w-full shadow-xl"
          style={{ backgroundColor: folderColor, borderRadius: `${radius}px` }}
        />
        <span
          aria-hidden="true"
          className="absolute left-1 top-0 h-[28%] w-[48%] rounded-t-xl"
          style={{ backgroundColor: folderColor }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[46%] w-full origin-top shadow-md"
          style={{ backgroundColor: frontColor, borderRadius: `0 0 ${radius}px ${radius}px` }}
          animate={{ rotateX: isOpen ? flapAngle : restAngle }}
          transition={transition}
        />
        <span className="absolute inset-x-0 bottom-3 z-10 text-center text-xs font-semibold tracking-wide text-white">
          {isOpen ? "CLICK A PROJECT" : "CLICK TO EXPLORE"}
        </span>
      </button>

      <div
        className="absolute inset-x-0 bottom-0 text-center"
        style={{ color: labelColor }}
      >
        <p className="font-semibold">{label}</p>
        {sublabel && <p className="mt-1 text-sm text-muted">{sublabel}</p>}
      </div>
    </div>
  );
}
