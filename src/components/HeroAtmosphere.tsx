"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import type { Locale } from "@/data/types";
import { localizePath } from "@/lib/i18n";

interface HeroSectionProps {
  locale: Locale;
}

const PERSPECTIVE_RAILS: {
  id: string;
  d: string;
  dur: string;
  begin: string;
}[] = [
  // Left architectural rails
  {
    id: "left-outer",
    d: "M 285 82 L 228 408 Q 222 444 186 454 L -24 504",
    dur: "6.4s",
    begin: "0s",
  },
  {
    id: "left-middle",
    d: "M 360 82 L 304 440 Q 298 478 260 490 L -24 574",
    dur: "7.6s",
    begin: "1.9s",
  },
  {
    id: "left-inner",
    d: "M 435 82 L 380 474 Q 374 514 334 528 L -24 648",
    dur: "8.8s",
    begin: "3.4s",
  },
  // Right horizontal mirrors (x -> 1440 - x)
  {
    id: "right-outer",
    d: "M 1155 82 L 1212 408 Q 1218 444 1254 454 L 1464 504",
    dur: "6.8s",
    begin: "0.8s",
  },
  {
    id: "right-middle",
    d: "M 1080 82 L 1136 440 Q 1142 478 1180 490 L 1464 574",
    dur: "8.0s",
    begin: "2.6s",
  },
  {
    id: "right-inner",
    d: "M 1005 82 L 1060 474 Q 1066 514 1106 528 L 1464 648",
    dur: "9.2s",
    begin: "4.1s",
  },
];

export function HeroSection({ locale }: HeroSectionProps) {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railsSvgRef = useRef<SVGSVGElement | null>(null);

  const heroCopy = SITE_CONFIG.copy[locale].hero;
  const role = SITE_CONFIG.role[locale];
  const eyebrow = SITE_CONFIG.eyebrow[locale];
  const location = SITE_CONFIG.location[locale];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const shouldPause = paused || reducedMotion;
    const svg = railsSvgRef.current;
    if (!svg) return;
    if (
      typeof svg.pauseAnimations === "function" &&
      typeof svg.unpauseAnimations === "function"
    ) {
      if (shouldPause) svg.pauseAnimations();
      else svg.unpauseAnimations();
    }
  }, [paused, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const horizonY = height * 0.51;
      const pulse = 0.9 + Math.sin(t * 0.72) * 0.1;
      const shimmerX = cx + Math.sin(t * 0.34) * (width * 0.26);

      // 1. Subtle top radial emerald dome
      const dome = ctx.createRadialGradient(
        cx,
        height * -0.05,
        16,
        cx,
        height * 0.24,
        Math.max(width * 0.42, 420)
      );
      dome.addColorStop(0, `rgba(28, 72, 58, ${0.24 * pulse})`);
      dome.addColorStop(0.55, `rgba(18, 46, 38, ${0.1 * pulse})`);
      dome.addColorStop(1, "rgba(9, 13, 12, 0)");
      ctx.fillStyle = dome;
      ctx.fillRect(0, 0, width, height);

      // 2. Wide horizontal atmospheric bloom (centered smoothly in the gap below role)
      const wideHalfH = 115;
      const wideBand = ctx.createLinearGradient(
        0,
        horizonY - wideHalfH,
        0,
        horizonY + wideHalfH
      );
      wideBand.addColorStop(0, "rgba(9, 13, 12, 0)");
      wideBand.addColorStop(0.3, `rgba(38, 108, 86, ${0.18 * pulse})`);
      wideBand.addColorStop(0.5, `rgba(126, 196, 167, ${0.28 * pulse})`);
      wideBand.addColorStop(0.7, `rgba(38, 108, 86, ${0.14 * pulse})`);
      wideBand.addColorStop(1, "rgba(9, 13, 12, 0)");
      ctx.fillStyle = wideBand;
      ctx.fillRect(0, horizonY - wideHalfH, width, wideHalfH * 2);

      // 3. Focused mid glow (~48px tall)
      const midHalfH = 24;
      const midGlow = ctx.createLinearGradient(
        0,
        horizonY - midHalfH,
        0,
        horizonY + midHalfH
      );
      midGlow.addColorStop(0, "rgba(126, 196, 167, 0)");
      midGlow.addColorStop(0.35, `rgba(126, 196, 167, ${0.34 * pulse})`);
      midGlow.addColorStop(0.5, `rgba(218, 244, 232, ${0.42 * pulse})`);
      midGlow.addColorStop(0.65, `rgba(126, 196, 167, ${0.26 * pulse})`);
      midGlow.addColorStop(1, "rgba(126, 196, 167, 0)");
      ctx.fillStyle = midGlow;
      ctx.fillRect(0, horizonY - midHalfH, width, midHalfH * 2);

      // 4. Crisp luminous optical core (~2.5px tall)
      const coreGrad = ctx.createLinearGradient(0, horizonY, width, horizonY);
      coreGrad.addColorStop(0, "rgba(126, 196, 167, 0)");
      coreGrad.addColorStop(0.18, `rgba(218, 244, 232, ${0.38 * pulse})`);
      coreGrad.addColorStop(0.5, `rgba(236, 251, 244, ${0.72 * pulse})`);
      coreGrad.addColorStop(0.82, `rgba(218, 244, 232, ${0.38 * pulse})`);
      coreGrad.addColorStop(1, "rgba(126, 196, 167, 0)");
      ctx.fillStyle = coreGrad;
      ctx.fillRect(0, horizonY - 1.25, width, 2.5);

      // 5. Smooth elliptical travelling shimmer (no clipped bounding box)
      const shimmerR = Math.min(300, Math.max(160, width * 0.24));
      ctx.save();
      ctx.translate(shimmerX, horizonY);
      ctx.scale(1, 0.24);
      const shimmer = ctx.createRadialGradient(0, 0, 2, 0, 0, shimmerR);
      shimmer.addColorStop(0, `rgba(240, 253, 247, ${0.34 * pulse})`);
      shimmer.addColorStop(0.4, `rgba(126, 196, 167, ${0.18 * pulse})`);
      shimmer.addColorStop(1, "rgba(126, 196, 167, 0)");
      ctx.fillStyle = shimmer;
      ctx.beginPath();
      ctx.arc(0, 0, shimmerR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 6. Soft horizontal edge vignette so the glow dissolves cleanly left & right
      ctx.save();
      ctx.globalCompositeOperation = "destination-in";
      const hMask = ctx.createLinearGradient(0, 0, width, 0);
      hMask.addColorStop(0, "rgba(0, 0, 0, 0.08)");
      hMask.addColorStop(0.14, "rgba(0, 0, 0, 1)");
      hMask.addColorStop(0.86, "rgba(0, 0, 0, 1)");
      hMask.addColorStop(1, "rgba(0, 0, 0, 0.08)");
      ctx.fillStyle = hMask;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    };

    resize();
    drawFrame(time);
    window.addEventListener("resize", resize);

    const tick = () => {
      if (!paused && !reducedMotion) {
        time += 0.016;
        drawFrame(time);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    if (!paused && !reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [paused, reducedMotion]);

  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="hero-atmosphere" aria-hidden="true">
        <canvas ref={canvasRef} className="hero-beam-canvas" />
        <div className="hero-shade" />
        <svg
          ref={railsSvgRef}
          className="hero-rails"
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          {PERSPECTIVE_RAILS.map((rail) => (
            <g key={rail.id}>
              <path
                d={rail.d}
                stroke="#9fd3be"
                strokeOpacity="0.18"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={rail.d}
                pathLength={1000}
                stroke="#e8f8f1"
                strokeOpacity="0.72"
                strokeWidth="1.4"
                strokeDasharray="115 885"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="1000"
                  to="0"
                  dur={rail.dur}
                  begin={rail.begin}
                  repeatCount="indefinite"
                />
              </path>
            </g>
          ))}
        </svg>
      </div>

      <div className="wrap home-hero__body">
        <p className="hero-eyebrow">{eyebrow}</p>
        <h1 id="home-title">
          {SITE_CONFIG.fullName}
          <span className="brand-dot">.</span>
        </h1>
        <p className="hero-role">{role}</p>
        <p className="hero-summary">{heroCopy.summary}</p>

        <div className="hero-actions">
          <a href="#travaux" className="btn-primary-pill">
            <span>{heroCopy.primaryCta}</span>
            <ArrowDown size={15} strokeWidth={1.7} aria-hidden="true" />
          </a>
          <Link href={localizePath("/contact", locale)} className="btn-text-link">
            <span>{heroCopy.contactCta}</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <Link href={localizePath(SITE_CONFIG.cvUrl, locale)} className="btn-text-link">
            <span>{heroCopy.cvCta}</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="wrap home-hero__bottom">
        <span>{location}</span>
        <div className="hero-bottom-links">
          <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noreferrer">
            GitHub
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="motion-toggle"
            aria-pressed={paused}
            aria-label={paused ? heroCopy.resumeLabel : heroCopy.pauseLabel}
            onClick={() => setPaused((prev) => !prev)}
          >
            {paused ? (
              <>
                <Play size={12} strokeWidth={1.8} aria-hidden="true" />
                <span>{heroCopy.resumeText}</span>
              </>
            ) : (
              <>
                <Pause size={12} strokeWidth={1.8} aria-hidden="true" />
                <span>{heroCopy.pauseText}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
