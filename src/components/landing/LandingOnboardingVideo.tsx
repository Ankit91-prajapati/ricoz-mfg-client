"use client";

import { Play, Pause, Clock, Film, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface Chapter {
  id: string;
  timeLabel: string;
  startSec: number;
  title: string;
  summary: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: "opening",
    timeLabel: "00:00",
    startSec: 0,
    title: "Ricoz Blue Identity & Hero",
    summary: "Deep abyss navy palette, editorial typography, and live workcell telemetry.",
  },
  {
    id: "cockpit",
    timeLabel: "00:04",
    startSec: 3.5,
    title: "Digital Twin Cockpit",
    summary: "Switch between Floor Execution, Plant Equipment, and Metrology & QA.",
  },
  {
    id: "pillars",
    timeLabel: "00:11",
    startSec: 11.09,
    title: "Four Manufacturing Pillars",
    summary: "Production, Equipment Fleet, Quality Compliance, and Supply Chain.",
  },
  {
    id: "pipeline",
    timeLabel: "00:17",
    startSec: 16.65,
    title: "Closed-Loop Operating Cycle",
    summary: "BOM sourcing through capacity planning, floor runs, and QA audit.",
  },
  {
    id: "auth",
    timeLabel: "00:23",
    startSec: 23.14,
    title: "Native Ricoz Authentication",
    summary: "Split-screen architectural login and sign-up flows styled natively.",
  },
  {
    id: "admin",
    timeLabel: "01:00",
    startSec: 59.8,
    title: "Admin Governance & Audit Trail",
    summary: "User directory, role controls, master data counts, and audit logs.",
  },
  {
    id: "closing",
    timeLabel: "02:17",
    startSec: 137.37,
    title: "Launch Your Plant Workspace",
    summary: "End-to-end traceability ready for enterprise deployment.",
  },
];

export default function LandingOnboardingVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [preloadMode, setPreloadMode] = useState<"none" | "metadata">("none");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPreloadMode("metadata");
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePlayToggle = () => {
    const video = videoRef.current;
    if (!video) return;
    setPreloadMode("metadata");
    if (video.paused || video.ended) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const jumpToChapter = (startSec: number) => {
    const video = videoRef.current;
    if (!video) return;
    setPreloadMode("metadata");
    video.currentTime = startSec;
    setCurrentTime(startSec);
    setHasStarted(true);
    void video.play();
  };

  const activeChapter =
    [...CHAPTERS].reverse().find((ch) => currentTime >= ch.startSec - 0.35) ?? CHAPTERS[0];

  return (
    <section
      id="onboarding"
      ref={containerRef}
      className="relative border-t border-[#011F65] bg-[#000521] py-16 sm:py-20 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#011F65] bg-[#020C47] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2078CF]">
              <Film className="h-3.5 w-3.5" />
              <span>Customer Onboarding // Walkthrough</span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F7FF] sm:text-4xl">
              See Ricoz MFG in action.
            </h2>
            <p className="text-sm leading-relaxed text-[#9EB2DB] sm:text-base">
              Take a guided 2-minute tour through shop-floor dispatch, equipment monitoring,
              quality tracking, and administrator governance before you launch your plant workspace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#9EB2DB]">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#011F65] bg-[#020C47] px-3 py-1.5 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#2078CF]" />
              <span>Duration: 02:32</span>
            </span>
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0E4EB2] px-4 py-2 font-sans text-xs font-semibold text-[#F4F7FF] transition-all duration-200 ease-out hover:bg-[#2078CF]"
            >
              <span>Create Account</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-[#011F65] bg-[#020C47] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#011F65] bg-[#000521] px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      isPlaying ? "bg-[#2078CF]" : "bg-[#0E4EB2]"
                    }`}
                  />
                  <span className="truncate font-mono text-[11px] font-bold uppercase tracking-wider text-[#F4F7FF]">
                    Onboarding // {activeChapter.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#011F65] bg-[#020C47] px-3 py-1 font-mono text-[11px] font-semibold text-[#F4F7FF] transition-all duration-200 ease-out hover:border-[#2078CF]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3 text-[#2078CF]" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 text-[#2078CF]" />
                      <span>{hasStarted ? "Resume" : "Play Tour"}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="relative aspect-video w-full bg-[#000521]">
                <video
                  ref={videoRef}
                  controls
                  playsInline
                  preload={preloadMode}
                  poster="/images/onboarding-poster-v2.jpg"
                  width={1280}
                  height={720}
                  // @ts-expect-error -- Native video loading="lazy" supported in Chromium, with IntersectionObserver fallback above
                  loading="lazy"
                  aria-label="Ricoz MFG Customer Onboarding Walkthrough Video"
                  onPlay={() => {
                    setHasStarted(true);
                    setIsPlaying(true);
                  }}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  className="h-full w-full object-contain"
                >
                  <source src="/videos/ricoz-onboarding-v2.mp4" type="video/mp4" />
                  Your browser does not support embedded HTML5 video.
                </video>

                {!hasStarted && (
                  <button
                    type="button"
                    onClick={handlePlayToggle}
                    aria-label="Play Ricoz MFG onboarding walkthrough video"
                    className="group absolute inset-0 flex flex-col items-center justify-center bg-[#000521]/45 px-3 transition-all duration-200 ease-out hover:bg-[#000521]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
                  >
                    <span className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-[#2078CF] bg-[#0E4EB2] text-[#F4F7FF] shadow-xl transition-transform duration-200 ease-out group-hover:scale-105 group-hover:bg-[#2078CF]">
                      <Play className="ml-0.5 h-5 w-5 sm:h-7 sm:w-7 fill-current" />
                    </span>
                    <span className="mt-3 max-w-full truncate rounded-full border border-[#011F65] bg-[#020C47]/95 px-4 py-1 font-mono text-[11px] sm:text-xs font-semibold text-[#F4F7FF]">
                      Watch Onboarding Walkthrough (02:32)
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <div className="rounded-xl border border-[#011F65] bg-[#020C47] p-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#011F65] pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F4F7FF]">
                  Walkthrough Chapters
                </span>
                <span className="font-mono text-[11px] text-[#9EB2DB] tabular-nums">
                  {CHAPTERS.length} Topics
                </span>
              </div>

              <div className="mt-3 space-y-1.5">
                {CHAPTERS.map((chapter) => {
                  const isActive = activeChapter.id === chapter.id && hasStarted;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => jumpToChapter(chapter.startSec)}
                      className={`w-full rounded-lg border p-3 text-left transition-all duration-200 ease-out ${
                        isActive
                          ? "border-[#2078CF] bg-[#0E4EB2]/25"
                          : "border-[#011F65] bg-[#000521] hover:border-[#2078CF]/60 hover:bg-[#011F65]/30"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#F4F7FF]">{chapter.title}</span>
                        <span
                          className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                            isActive
                              ? "bg-[#0E4EB2] text-[#F4F7FF]"
                              : "bg-[#020C47] text-[#9EB2DB] border border-[#011F65]"
                          }`}
                        >
                          {chapter.timeLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#9EB2DB]">
                        {chapter.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
