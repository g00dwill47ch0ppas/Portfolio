"use client";

import { useEffect, useRef } from "react";
import "./GridScan.css";

type GridScanProps = {
  linesColor?: string;
  scanColor?: string;
  cells?: number;
  scanDuration?: number;
  scanDelay?: number;
  autoScan?: boolean;
  interactive?: boolean;
  clickEffect?: "ping" | "scan" | "none";
  className?: string;
};

type Ping = { x: number; y: number; age: number };

export default function GridScan({
  linesColor = "#4d4757",
  scanColor = "#7dd3fc",
  cells = 8,
  scanDuration = 2.4,
  scanDelay = 1.6,
  autoScan = true,
  interactive = true,
  clickEffect = "ping",
  className = "",
}: GridScanProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !container || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pings: Ping[] = [];
    const pointer = { x: 0.5, y: 0.5, inside: false };
    let width = 1;
    let height = 1;
    let frame = 0;
    let time = 0;
    let previousTime = 0;
    let scanStart = 0;
    let scanActive = !reducedMotion;
    let scanPosition = 0;
    let disposed = false;

    const resize = () => {
      const bounds = container.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(bounds.width, 1);
      height = Math.max(bounds.height, 1);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const centerX = width / 2 + (interactive && pointer.inside ? (pointer.x - 0.5) * 18 : 0);
      const horizon = height * 0.39 + (interactive && pointer.inside ? (pointer.y - 0.5) * 8 : 0);
      const floorBottom = height * 1.16;
      const halfWidth = width * 0.78;
      const lineCount = Math.max(2, Math.min(40, Math.round(cells)));

      context.save();
      context.beginPath();
      context.rect(0, 0, width, height);
      context.clip();
      context.lineWidth = 1;

      const gridFade = context.createLinearGradient(0, horizon, 0, height);
      gridFade.addColorStop(0, "rgba(125, 211, 252, 0.02)");
      gridFade.addColorStop(0.52, linesColor);
      gridFade.addColorStop(1, linesColor);
      context.strokeStyle = gridFade;

      for (let index = 0; index <= lineCount; index++) {
        const progress = index / lineCount;
        const bottomX = centerX - halfWidth + progress * halfWidth * 2;
        context.beginPath();
        context.moveTo(centerX, horizon);
        context.lineTo(bottomX, floorBottom);
        context.stroke();
      }

      for (let index = 0; index <= lineCount; index++) {
        const progress = index / lineCount;
        const y = horizon + Math.pow(progress, 1.65) * (floorBottom - horizon);
        const spread = Math.max((y - horizon) / (floorBottom - horizon), 0);
        context.beginPath();
        context.moveTo(centerX - halfWidth * spread, y);
        context.lineTo(centerX + halfWidth * spread, y);
        context.stroke();
      }

      const wallFade = context.createLinearGradient(0, 0, 0, horizon + 16);
      wallFade.addColorStop(0, "rgba(125, 211, 252, 0)");
      wallFade.addColorStop(1, linesColor);
      context.strokeStyle = wallFade;
      for (let index = 0; index <= lineCount; index++) {
        const progress = index / lineCount;
        const x = centerX - halfWidth + progress * halfWidth * 2;
        context.beginPath();
        context.moveTo(centerX, 0);
        context.lineTo(x, horizon);
        context.stroke();
      }
      for (let index = 1; index <= 3; index++) {
        const y = (horizon * index) / 4;
        context.beginPath();
        context.moveTo(centerX - halfWidth * (y / horizon), y);
        context.lineTo(centerX + halfWidth * (y / horizon), y);
        context.stroke();
      }

      if (scanActive) {
        const position = Math.max(0, Math.min(1, scanPosition));
        const scanY = horizon + Math.pow(position, 1.65) * (floorBottom - horizon);
        const scanSpan = Math.max((scanY - horizon) / (floorBottom - horizon), 0);
        const glow = context.createLinearGradient(0, scanY - 24, 0, scanY + 24);
        glow.addColorStop(0, "rgba(125, 211, 252, 0)");
        glow.addColorStop(0.5, scanColor);
        glow.addColorStop(1, "rgba(125, 211, 252, 0)");
        context.strokeStyle = glow;
        context.lineWidth = 2;
        context.shadowBlur = 18;
        context.shadowColor = scanColor;
        context.beginPath();
        context.moveTo(centerX - halfWidth * scanSpan, scanY);
        context.lineTo(centerX + halfWidth * scanSpan, scanY);
        context.stroke();
        context.shadowBlur = 0;
      }

      for (let index = pings.length - 1; index >= 0; index--) {
        const ping = pings[index];
        const progress = ping.age / 1.5;
        if (progress >= 1) {
          pings.splice(index, 1);
          continue;
        }
        context.beginPath();
        context.arc(ping.x * width, ping.y * height, progress * Math.max(width, height) * 0.55, 0, Math.PI * 2);
        context.strokeStyle = `rgba(125, 211, 252, ${1 - progress})`;
        context.lineWidth = 2 * (1 - progress) + 0.5;
        context.shadowBlur = 12;
        context.shadowColor = scanColor;
        context.stroke();
        context.shadowBlur = 0;
      }

      context.restore();
    };

    const animate = (now: number) => {
      if (disposed) return;
      const delta = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
      previousTime = now;
      time += delta;

      if (scanActive) {
        scanPosition = Math.min((time - scanStart) / Math.max(scanDuration, 0.3), 1);
        if (scanPosition >= 1) {
          scanActive = false;
          scanStart = time + Math.max(scanDelay, 0);
        }
      } else if (autoScan && !reducedMotion && time >= scanStart) {
        scanActive = true;
        scanPosition = 0;
        scanStart = time;
      }

      for (const ping of pings) ping.age += delta;
      draw();
      if (!reducedMotion || pings.length > 0) frame = requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      pointer.x = (event.clientX - bounds.left) / Math.max(bounds.width, 1);
      pointer.y = (event.clientY - bounds.top) / Math.max(bounds.height, 1);
      pointer.inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;
      if (interactive && pointer.inside && !frame) frame = requestAnimationFrame(animate);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (clickEffect === "none" || reducedMotion) return;
      const bounds = container.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) return;
      const x = (event.clientX - bounds.left) / Math.max(bounds.width, 1);
      const y = (event.clientY - bounds.top) / Math.max(bounds.height, 1);
      if (clickEffect === "scan") {
        scanActive = true;
        scanPosition = 0;
        scanStart = time;
      } else {
        pings.push({ x, y, age: 0 });
      }
      if (!frame) frame = requestAnimationFrame(animate);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    resize();
    frame = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [autoScan, cells, clickEffect, interactive, linesColor, scanColor, scanDelay, scanDuration]);

  return (
    <div className={`grid-scan ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="grid-scan-canvas" />
    </div>
  );
}
