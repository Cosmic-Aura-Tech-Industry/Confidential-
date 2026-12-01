"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Play,
  Pause,
  RotateCw,
  Crosshair,
  FlaskConical,
  AlertTriangle,
  CheckCircle2,
  ScanLine,
  ExternalLink,
} from "lucide-react";
import { CASE_FILES, CaseFile } from "@/data/agencyData";
import { batAudio } from "@/lib/batSound";
import { useBatcomputer } from "@/context/BatcomputerContext";

const ForensicHoloCanvas = dynamic(
  () => import("@/components/three/ForensicHoloCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-[#060e1a] font-mono text-xs text-cyan-400">
        INITIALIZING HOLOGRAPHIC RECONSTRUCTOR...
      </div>
    ),
  }
);

export default function ForensicLabSection({
  initialCaseId,
}: {
  initialCaseId?: string;
}) {
  const { detectiveMode, toggleDetectiveMode } = useBatcomputer();
  const initialCase =
    CASE_FILES.find((c) => c.id === initialCaseId) ?? CASE_FILES[0];
  const [selectedCase, setSelectedCase] = useState<CaseFile>(initialCase);
  const [timeline, setTimeline] = useState<number>(35);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTimeline((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 55);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeTimelineEvent = useMemo(() => {
    const events = selectedCase.timeline;
    let current = events[0];
    for (const ev of events) {
      if (timeline >= ev.progress) {
        current = ev;
      }
    }
    return current;
  }, [selectedCase, timeline]);

  const handleSelectCase = (c: CaseFile) => {
    batAudio.playClick(860, 0.05);
    setSelectedCase(c);
    setTimeline(35);
    setIsPlaying(false);
  };

  return (
    <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-cyan-500/10 border border-cyan-400/30 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-3">
            <ScanLine className="w-3.5 h-3.5" />
            ARKHAM CRIME SCENE RECONSTRUCTOR
          </div>
          <h1 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-white">
            FORENSIC HOLO-LAB &amp; CASE FILES
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
            Drag to inspect recovered Gotham evidence in real-time 3D with
            custom GLSL Fresnel scan shaders. Scrub the timeline below to rewind
            impact trajectories and toxin dispersion vectors.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleDetectiveMode}
          className={`self-start md:self-auto px-4 py-2.5 font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer hud-chamfer-sm ${
            detectiveMode
              ? "bg-cyan-400/20 border-cyan-300 text-cyan-200 shadow-[0_0_20px_rgba(0,229,255,0.35)]"
              : "bg-[#0a121f] border-cyan-500/35 text-cyan-300 hover:border-cyan-300"
          }`}
        >
          {detectiveMode ? "X-Ray Wireframe: ACTIVE" : "Switch to X-Ray Scan"}
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Select Gotham Case File"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6"
      >
        {CASE_FILES.map((c) => {
          const isActive = c.id === selectedCase.id;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectCase(c)}
              className={`text-left p-4 border transition-all cursor-pointer hud-chamfer-sm ${
                isActive
                  ? "bg-cyan-500/15 border-cyan-400 shadow-[0_0_24px_rgba(0,229,255,0.16)]"
                  : "bg-[#080f19]/90 border-slate-800 hover:border-cyan-500/45"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] tracking-widest text-cyan-300">
                  {c.code}
                </span>
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 rounded-sm ${
                    c.threatLevel === "CRITICAL"
                      ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                      : c.threatLevel === "ELEVATED"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  }`}
                >
                  {c.threatLevel}
                </span>
              </div>
              <p className="font-[family-name:var(--font-orbitron)] text-sm font-semibold text-white line-clamp-1">
                {c.title}
              </p>
              <p className="font-mono text-[11px] text-slate-400 mt-1 line-clamp-1">
                {c.district}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 border border-cyan-500/30 bg-[#060c16]/95 relative overflow-hidden hud-chamfer detective-tint flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-cyan-500/20 bg-[#081220]/90 font-mono text-[11px]">
            <span className="text-cyan-300 flex items-center gap-2">
              <Crosshair className="w-3.5 h-3.5 text-amber-400" />
              ARTIFACT: {selectedCase.artifactName.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => {
                batAudio.playClick();
                setAutoRotate((r) => !r);
              }}
              className={`px-2.5 py-1 border text-[10px] uppercase rounded-sm cursor-pointer transition-colors ${
                autoRotate
                  ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                  : "border-slate-700 text-slate-400"
              }`}
            >
              <RotateCw className="w-3 h-3 inline mr-1" />
              {autoRotate ? "Orbit: Auto" : "Orbit: Manual"}
            </button>
          </div>

          <div className="relative h-[320px] sm:h-[380px] lg:h-[420px] arkham-grid-bg">
            <ForensicHoloCanvas
              artifact={selectedCase.artifact}
              timeline={timeline}
              detectiveMode={detectiveMode}
              autoRotate={autoRotate}
            />

            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-cyan-300/75">
              <span className="bg-[#04070d]/80 px-2.5 py-1 border border-cyan-500/25 rounded-sm">
                DRAG / SWIPE TO ROTATE 3D ARTIFACT
              </span>
              <span className="bg-[#04070d]/80 px-2.5 py-1 border border-amber-500/30 text-amber-300 rounded-sm">
                RECON: {timeline}%
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-5 border-t border-cyan-500/20 bg-[#07101c]/95 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    batAudio.playClick(920, 0.05);
                    setIsPlaying((p) => !p);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 font-mono text-xs uppercase rounded-sm cursor-pointer transition-colors"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause Rewind
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> Play Reconstruction
                    </>
                  )}
                </button>
                <span className="font-mono text-xs text-amber-300">
                  {activeTimelineEvent.timestamp}
                </span>
              </div>
              <span className="font-mono text-[11px] uppercase text-cyan-300">
                {activeTimelineEvent.label}
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={timeline}
              onChange={(e) => {
                setIsPlaying(false);
                setTimeline(Number(e.target.value));
              }}
              aria-label="Crime scene reconstruction timeline scrubber"
              className="w-full arkham-slider"
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {selectedCase.timeline.map((ev) => {
                const reached = timeline >= ev.progress;
                return (
                  <button
                    key={ev.label}
                    type="button"
                    onClick={() => {
                      batAudio.playClick();
                      setIsPlaying(false);
                      setTimeline(ev.progress);
                    }}
                    className={`text-left px-2.5 py-1.5 border rounded-sm font-mono text-[10px] transition-colors cursor-pointer ${
                      reached
                        ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                        : "border-slate-800 bg-[#09121e] text-slate-400 hover:border-slate-600"
                    }`}
                  >
                    <div className="text-amber-300">{ev.progress}%</div>
                    <div className="truncate">{ev.label}</div>
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-xs text-slate-300 bg-[#040912] border border-cyan-500/15 px-3 py-2 rounded-sm">
              <span className="text-cyan-400 mr-2">[EVENT LOG]</span>
              {activeTimelineEvent.detail}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 border border-cyan-500/25 bg-[#08101c]/90 p-5 sm:p-6 hud-chamfer detective-tint flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-cyan-500/15 pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-cyan-400">
                  FILE {"//"} {selectedCase.code}
                </p>
                <h2 className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-white mt-1">
                  {selectedCase.title}
                </h2>
                <p className="font-mono text-xs text-slate-400 mt-1">
                  {selectedCase.district}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-cyan-500/10 border border-cyan-400/30 font-mono text-[10px] text-cyan-300 shrink-0">
                {selectedCase.status === "CASE CLOSED" ? (
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-3 h-3 text-amber-400" />
                )}
                {selectedCase.status}
              </span>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {selectedCase.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-[#050b14] border border-cyan-500/20 rounded-sm">
                <p className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                  Kinetic / Vector Metric
                </p>
                <p className="font-mono text-sm text-cyan-300 font-semibold mt-1">
                  {selectedCase.trajectoryVelocity}
                </p>
              </div>
              <div className="p-3 bg-[#050b14] border border-cyan-500/20 rounded-sm">
                <p className="font-mono text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <FlaskConical className="w-3 h-3 text-amber-400" />
                  Spectrometry Match
                </p>
                <p className="font-mono text-sm text-amber-300 font-semibold mt-1">
                  {selectedCase.chemicalSignature}
                </p>
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-2.5">
                Batcomputer Forensic Deductions
              </p>
              <ul className="space-y-2.5">
                {selectedCase.forensicFindings.map((finding, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-200 bg-[#050b14]/80 border border-slate-800/90 p-3 rounded-sm"
                  >
                    <span className="font-mono text-xs text-cyan-400 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href={`/cases/${selectedCase.id}`}
              onClick={() => batAudio.playClick()}
              className="inline-flex items-center justify-center gap-1.5 py-3 px-4 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/50 text-cyan-200 font-mono text-xs uppercase tracking-wider transition-all hud-chamfer-sm"
            >
              Open Full Dossier <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/signal"
              onClick={() => batAudio.playClick()}
              className="inline-flex items-center justify-center py-3 px-4 bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/60 text-amber-200 font-mono text-xs uppercase tracking-wider transition-all hud-chamfer-sm"
            >
              Submit Case Tip &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
