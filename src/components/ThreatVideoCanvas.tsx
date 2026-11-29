"use client";

import { useEffect, useRef, useState } from "react";
import {
  attachVideoLoopController,
  drawThreatVideoFrame,
  type ThreatVideoSpec,
} from "@/lib/threat-videos";
import { useReducedMotion } from "@/lib/use-reduced-motion";

interface ThreatVideoCanvasProps {
  spec: ThreatVideoSpec;
  active?: boolean;
  onAspectRatio?: (ratio: number) => void;
  className?: string;
}

/**
 * Live viewport shared by Hero fly-card and Page 2 #shield Mac screen.
 * Streams real recorded MP4s at their exact uncropped dimensions (object-contain),
 * pausing hardware decoders automatically when hidden/offscreen to eliminate stutter.
 */
export function ThreatVideoCanvas({
  spec,
  active = true,
  onAspectRatio,
  className = "",
}: ThreatVideoCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const specRef = useRef<ThreatVideoSpec>(spec);
  const onAspectRatioRef = useRef(onAspectRatio);
  const reducedMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    specRef.current = spec;
  }, [spec]);

  useEffect(() => {
    onAspectRatioRef.current = onAspectRatio;
  }, [onAspectRatio]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !spec.videoSrc) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "140px 0px" },
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, [spec.videoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !spec.videoSrc) return;

    const shouldPause = reducedMotion || !active || !isInView;
    const detachController = attachVideoLoopController(video, spec, shouldPause);

    const reportAspectRatio = () => {
      if (video.videoWidth > 0 && video.videoHeight > 0) {
        onAspectRatioRef.current?.(video.videoWidth / video.videoHeight);
      }
    };
    reportAspectRatio();
    video.addEventListener("loadedmetadata", reportAspectRatio);

    const tryPlay = () => {
      if (!shouldPause && video.paused) {
        void video.play().catch(() => {});
      }
    };

    window.addEventListener("pointerdown", tryPlay, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", tryPlay);
      video.removeEventListener("loadedmetadata", reportAspectRatio);
      detachController();
    };
  }, [active, isInView, reducedMotion, spec]);

  useEffect(() => {
    if (spec.videoSrc) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 640;
    const H = 360;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    drawThreatVideoFrame(ctx, W, H, specRef.current, 0.5, 0, false);

    if (reducedMotion) {
      return;
    }

    let rafId = 0;
    let isVisible = true;
    const startMs = performance.now();
    let lastDrawMs = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(canvas);

    const tick = (now: number) => {
      if (isVisible && now - lastDrawMs >= 32) {
        lastDrawMs = now;
        const timeSec = (now - startMs) / 1000;
        drawThreatVideoFrame(ctx, W, H, specRef.current, timeSec, 0, false);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [reducedMotion, spec.id, spec.videoSrc]);

  if (spec.videoSrc) {
    return (
      <video
        key={spec.videoSrc}
        ref={videoRef}
        src={spec.videoSrc}
        autoPlay={!reducedMotion && active}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className={`block h-full w-full transform-gpu bg-[#0b0d13] object-contain backface-hidden ${className}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}
