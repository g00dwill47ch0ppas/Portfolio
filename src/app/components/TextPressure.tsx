"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import "./TextPressure.css";

type TextPressureProps = {
  text: string;
  alpha?: boolean;
  stroke?: boolean;
  strokeColor?: string;
  strokeWidth?: number;
  minFontSize?: number;
  width?: boolean;
  weight?: boolean;
  italic?: boolean;
  radius?: number;
  smoothing?: number;
  idle?: "wave" | "none";
  idleSpeed?: number;
  clickRipple?: boolean;
  className?: string;
};

export default function TextPressure({
  text,
  alpha = false,
  stroke = false,
  strokeColor = "#ff5a1f",
  strokeWidth = 3,
  minFontSize = 36,
  width = true,
  weight = true,
  italic = true,
  radius = 0.5,
  smoothing = 0.5,
  idle = "wave",
  idleSpeed = 1,
  clickRipple = false,
  className = "",
}: TextPressureProps) {
  const [pointerX, setPointerX] = useState(0.5);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  const onPointerMove = (event: PointerEvent<HTMLHeadingElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointerX(Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)));
  };
  const resetPointer = () => setPointerX(0.5);
  const onClick = (event: PointerEvent<HTMLHeadingElement>) => {
    if (!clickRipple) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setRipple({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      key: Date.now(),
    });
  };

  return (
    <h1
      className={`text-pressure ${idle === "wave" ? "text-pressure-wave" : ""} ${className}`}
      aria-label={text}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
      onClick={onClick}
      style={{ "--idle-speed": `${Math.max(0.1, idleSpeed)}s` } as CSSProperties}
    >
      <span className="text-pressure-visual" aria-hidden="true">
        {Array.from(text).map((character, index) => {
          const position = text.length > 1 ? index / (text.length - 1) : 0.5;
          const distance = Math.abs(position - pointerX);
          const influence = Math.max(0, 1 - distance / Math.max(radius, 0.05));
          const pressure = influence * (1 - smoothing * 0.35);
          const style = {
            "--letter-pressure": pressure,
            "--letter-index": index,
            fontSize: `clamp(${minFontSize}px, 9.5vw, 104px)`,
            fontVariationSettings: weight ? `"wght" ${500 + pressure * 400}` : undefined,
            fontWeight: weight ? 500 + Math.round(pressure * 400) : 700,
            fontStyle: italic && pressure > 0.45 ? "italic" : "normal",
            transform: width ? `scaleX(${1 + pressure * 0.24})` : undefined,
            opacity: alpha ? 0.58 + pressure * 0.42 : 1,
            WebkitTextStroke: stroke ? `${strokeWidth}px ${strokeColor}` : undefined,
            color: stroke ? "transparent" : undefined,
          } as CSSProperties;

          return (
            <span className="text-pressure-letter" style={style} key={`${character}-${index}`}>
              {character === " " ? "\u00a0" : character}
            </span>
          );
        })}
      </span>
      {ripple && (
        <span
          key={ripple.key}
          className="text-pressure-ripple"
          style={{ left: ripple.x, top: ripple.y }}
          aria-hidden="true"
        />
      )}
    </h1>
  );
}
