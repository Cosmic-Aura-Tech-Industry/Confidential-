"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Eye,
  ChevronRight,
  Cpu,
  ScanLine,
  Radar,
  UserCheck,
  RadioTower,
  HelpCircle,
} from "lucide-react";
import { batAudio } from "@/lib/batSound";
import { useBatcomputer } from "@/context/BatcomputerContext";
import { HOME_FAQ_ITEMS } from "@/lib/seo";

const GothamHeroCanvas = dynamic(
  () => import("@/components/three/GothamHeroCanvas"),
  { ssr: false }
);

const PORTAL_CARDS = [
  {
    href: "/forensics",
    code: "MOD-01",
    title: "3D Forensic Holo-Lab",
    desc: "Inspect Batarangs, toxin canisters, and militia visors with GLSL X-Ray shaders and timeline rewind.",
    icon: ScanLine,
  },
  {
    href: "/divisions",
    code: "MOD-02",
    title: "Investigative Divisions",
    desc: "Explore four WayneTech protocols covering ballistics, Oracle SIGINT, extraction, and profiling.",
    icon: Cpu,
  },
  {
    href: "/radar",
    code: "MOD-03",
    title: "Gotham 3D Tactical Radar",
    desc: "Monitor all five Gotham islands on a live 3D holographic grid with threat indices and intercept ETAs.",
    icon: Radar,
  },
  {
    href: "/operatives",
    code: "MOD-04",
    title: "Operative Network",
    desc: "Review encrypted dossiers for Batman, Oracle, Penny-One (Alfred), and Lucius Fox.",
    icon: UserCheck,
  },
];

export default function HomeOverwatchView() {
  const { detectiveMode, pulseKey, toggleDetectiveMode } = useBatcomputer();

  return (
    <>
      <section className="relative min-h-[90vh] sm:min-h-[94vh] flex items-center pt-24 pb-16 overflow-hidden border-b border-cyan-500/20">
        <GothamHeroCanvas detectiveMode={detectiveMode} pulseKey={pulseKey} />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04070d]/95 via-[#04070d]/65 to-[#04070d]/30 lg:via-[#04070d]/55 lg:to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#04070d] to-transparent pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-sm bg-[#081322]/90 border border-cyan-400/40 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              GOTHAM CITY {"//"} WAYNE TOWER OVERWATCH
            </div>

            <h1 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
              DARK KNIGHT{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-amber-300">
                DETECTIVE BUREAU
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-xl leading-relaxed max-w-xl">
              When Gotham&apos;s darkest crimes outpace conventional precincts,
              the World&apos;s Greatest Detective steps in. Powered by
              WayneTech 3D forensic reconstruction, Oracle signal intelligence,
              and zero-trace serverless operations.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/forensics"
                onClick={() => batAudio.playClick(920, 0.05)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400 text-white font-mono text-xs uppercase tracking-[0.18em] transition-all hud-chamfer-sm shadow-[0_0_24px_rgba(0,229,255,0.22)]"
              >
                Enter 3D Forensic Lab
                <ChevronRight className="w-4 h-4 text-cyan-300" />
              </Link>

              <button
                type="button"
                onClick={toggleDetectiveMode}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 border font-mono text-xs uppercase tracking-[0.18em] transition-all cursor-pointer hud-chamfer-sm ${
                  detectiveMode
                    ? "bg-amber-400/20 border-amber-300 text-amber-200"
                    : "bg-[#081220]/90 border-cyan-500/40 text-cyan-200 hover:border-cyan-300"
                }`}
              >
                <Eye className="w-4 h-4" />
                {detectiveMode
                  ? "Disable Detective Vision"
                  : "Activate Detective Vision"}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-cyan-500/20 max-w-xl">
              <div className="bg-[#070f1b]/80 border border-cyan-500/20 p-3 rounded-sm">
                <p className="font-[family-name:var(--font-orbitron)] text-lg sm:text-2xl font-bold text-cyan-300">
                  99.4%
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] text-slate-400 uppercase mt-0.5">
                  Case Closure
                </p>
              </div>
              <div className="bg-[#070f1b]/80 border border-cyan-500/20 p-3 rounded-sm">
                <p className="font-[family-name:var(--font-orbitron)] text-lg sm:text-2xl font-bold text-amber-300">
                  &lt; 4m
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] text-slate-400 uppercase mt-0.5">
                  Gotham Dispatch
                </p>
              </div>
              <div className="bg-[#070f1b]/80 border border-cyan-500/20 p-3 rounded-sm">
                <p className="font-[family-name:var(--font-orbitron)] text-lg sm:text-2xl font-bold text-emerald-300">
                  0.0%
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] text-slate-400 uppercase mt-0.5">
                  Lethal Force
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Page Command Modules Grid */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-2">
              BATCOMPUTER MODULES
            </p>
            <h2 className="font-[family-name:var(--font-orbitron)] text-2xl sm:text-3xl font-bold text-white">
              SELECT OPERATIONAL TERMINAL
            </h2>
          </div>
          <Link
            href="/signal"
            onClick={() => batAudio.playClick()}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/60 text-amber-200 font-mono text-xs uppercase tracking-wider hud-chamfer-sm self-start"
          >
            <RadioTower className="w-4 h-4" />
            Activate Bat-Signal Dispatch
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PORTAL_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                onClick={() => batAudio.playClick(840, 0.04)}
                className="group border border-cyan-500/25 hover:border-cyan-400 bg-[#070f1a]/90 p-5 hud-chamfer detective-tint transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-widest text-cyan-400">
                      {card.code}
                    </span>
                    <Icon className="w-5 h-5 text-cyan-300 group-hover:text-amber-300 transition-colors" />
                  </div>
                  <h3 className="font-[family-name:var(--font-orbitron)] text-base font-bold text-white group-hover:text-cyan-200">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300 flex items-center gap-1">
                  Launch Module <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* AEO Direct-Answer FAQ Knowledge Section */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-cyan-500/15">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-cyan-500/10 border border-cyan-400/30 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            BUREAU INTELLIGENCE BRIEFING (FAQ)
          </div>
          <h2 className="font-[family-name:var(--font-orbitron)] text-2xl sm:text-3xl font-bold text-white">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {HOME_FAQ_ITEMS.map((item) => (
            <article
              key={item.question}
              className="border border-cyan-500/20 bg-[#060d18]/90 p-5 hud-chamfer-sm space-y-2"
            >
              <h3 className="font-[family-name:var(--font-orbitron)] text-sm sm:text-base font-semibold text-cyan-200">
                {item.question}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
