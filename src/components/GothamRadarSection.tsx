"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Radar, MapPin, Shield, Clock, Activity } from "lucide-react";
import { GOTHAM_DISTRICTS, GothamDistrict } from "@/data/agencyData";
import { batAudio } from "@/lib/batSound";
import { useBatcomputer } from "@/context/BatcomputerContext";

const GothamRadar3DCanvas = dynamic(
  () => import("@/components/three/GothamRadar3DCanvas"),
  { ssr: false }
);

export default function GothamRadarSection() {
  const { detectiveMode } = useBatcomputer();
  const [selected, setSelected] = useState<GothamDistrict>(GOTHAM_DISTRICTS[2]);

  const handleSelect = (d: GothamDistrict) => {
    batAudio.playClick(980, 0.04);
    setSelected(d);
  };

  return (
    <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-amber-500/10 border border-amber-400/35 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300 mb-3">
          <Radar className="w-3.5 h-3.5 animate-spin [animation-duration:7s]" />
          WAYNE-TECH ORBITAL GRID
        </div>
        <h1 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-white">
          GOTHAM CITY TACTICAL RADAR
        </h1>
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
          Live island-by-island 3D holographic surveillance across Gotham&apos;s
          five operational sectors. Select any beacon to inspect threat
          telemetry and Batmobile / Batwing dispatch readiness.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 border border-cyan-500/30 bg-[#050b14]/95 p-4 sm:p-6 hud-chamfer detective-tint relative overflow-hidden flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-cyan-300/80">
            <span>SAT-LINK: GOTHAM BAY {"//"} 40.71°N 74.00°W</span>
            <span className="text-emerald-400">3D HOLO-GRID ONLINE</span>
          </div>

          {/* Real-time 3D Holographic Gotham City Map */}
          <GothamRadar3DCanvas
            selectedDistrictId={selected.id}
            detectiveMode={detectiveMode}
          />

          {/* Interactive 2D Sector Beacons */}
          <div className="relative rounded-sm border border-cyan-500/20 bg-[#03070e] overflow-hidden arkham-grid-bg min-h-[220px]">
            <svg
              viewBox="0 0 800 450"
              className="w-full h-full object-cover opacity-80"
              aria-hidden="true"
            >
              <path
                d="M0 240 Q 220 190 420 250 T 800 220"
                fill="none"
                stroke="rgba(0,229,255,0.18)"
                strokeWidth="36"
              />
              <path
                d="M90 140 L 290 110 L 330 220 L 260 280 L 110 260 Z"
                fill="rgba(12, 34, 58, 0.55)"
                stroke="rgba(0, 229, 255, 0.35)"
                strokeWidth="2"
              />
              <path
                d="M360 70 L 560 85 L 590 210 L 420 225 L 350 155 Z"
                fill="rgba(12, 34, 58, 0.55)"
                stroke="rgba(0, 229, 255, 0.35)"
                strokeWidth="2"
              />
              <path
                d="M470 255 L 710 230 L 735 370 L 520 390 L 460 325 Z"
                fill="rgba(28, 22, 36, 0.55)"
                stroke="rgba(255, 170, 0, 0.4)"
                strokeWidth="2"
              />
              <path
                d="M230 300 L 410 290 L 430 395 L 250 405 Z"
                fill="rgba(12, 34, 58, 0.5)"
                stroke="rgba(0, 229, 255, 0.3)"
                strokeWidth="2"
              />
              <line
                x1="310"
                y1="175"
                x2="375"
                y2="160"
                stroke="#00e5ff"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <line
                x1="490"
                y1="215"
                x2="515"
                y2="260"
                stroke="#ffaa00"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            </svg>

            {GOTHAM_DISTRICTS.map((d) => {
              const isSelected = d.id === selected.id;
              const isHigh = d.threatIndex >= 75;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelect(d)}
                  style={{ left: `${d.coords.x}%`, top: `${d.coords.y}%` }}
                  aria-label={`Select ${d.name} sector`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none p-2"
                >
                  <span
                    className={`absolute inset-1 rounded-full animate-ping opacity-50 ${
                      isHigh ? "bg-rose-500" : "bg-cyan-400"
                    }`}
                  />
                  <span
                    className={`relative flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 transition-transform ${
                      isSelected
                        ? "scale-125 bg-amber-400/30 border-amber-300 shadow-[0_0_20px_rgba(245,197,66,0.9)]"
                        : isHigh
                          ? "bg-rose-500/25 border-rose-400 group-hover:scale-110"
                          : "bg-cyan-500/25 border-cyan-300 group-hover:scale-110"
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-white" />
                  </span>
                  <span className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-full mt-1 whitespace-nowrap px-2 py-0.5 rounded-sm bg-[#04070d]/90 border border-cyan-500/30 font-mono text-[10px] text-slate-200">
                    {d.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            {GOTHAM_DISTRICTS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelect(d)}
                className={`px-2.5 py-1.5 font-mono text-[11px] rounded-sm border transition-colors cursor-pointer ${
                  d.id === selected.id
                    ? "border-amber-400 bg-amber-400/15 text-amber-200"
                    : "border-slate-800 bg-[#08101c] text-slate-400 hover:border-cyan-500/40"
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 border border-cyan-500/25 bg-[#08101c]/95 p-5 sm:p-6 hud-chamfer detective-tint flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="border-b border-cyan-500/15 pb-4">
              <p className="font-mono text-[11px] tracking-widest text-cyan-400">
                {selected.sector}
              </p>
              <div className="flex items-center justify-between gap-3 mt-1">
                <h2 className="font-[family-name:var(--font-orbitron)] text-2xl font-bold text-white">
                  {selected.name}
                </h2>
                <span
                  className={`font-mono text-[10px] px-2.5 py-1 rounded-sm border ${
                    selected.threatIndex >= 75
                      ? "bg-rose-500/15 border-rose-500/40 text-rose-300"
                      : selected.threatIndex >= 50
                        ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                        : "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                  }`}
                >
                  {selected.status}
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between font-mono text-xs mb-2">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  SECTOR THREAT INDEX
                </span>
                <span
                  className={`font-bold ${
                    selected.threatIndex >= 75
                      ? "text-rose-400"
                      : selected.threatIndex >= 50
                        ? "text-amber-300"
                        : "text-emerald-400"
                  }`}
                >
                  {selected.threatIndex} / 100
                </span>
              </div>
              <div className="h-2.5 w-full bg-[#040810] border border-cyan-500/20 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    selected.threatIndex >= 75
                      ? "bg-gradient-to-r from-amber-400 to-rose-500"
                      : selected.threatIndex >= 50
                        ? "bg-gradient-to-r from-cyan-400 to-amber-400"
                        : "bg-gradient-to-r from-emerald-400 to-cyan-400"
                  }`}
                  style={{ width: `${selected.threatIndex}%` }}
                />
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed bg-[#050b14] border border-cyan-500/15 p-4 rounded-sm">
              {selected.brief}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 bg-[#050b14] border border-slate-800 rounded-sm">
                <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-cyan-400" />
                  DEPLOYED ASSET
                </p>
                <p className="font-mono text-xs text-white mt-1.5">
                  {selected.assetAssigned}
                </p>
              </div>
              <div className="p-3.5 bg-[#050b14] border border-slate-800 rounded-sm">
                <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  INTERCEPT ETA
                </p>
                <p className="font-mono text-sm text-amber-300 font-semibold mt-1">
                  {selected.eta}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-cyan-500/15">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>24H FLAGGED INCIDENTS: {selected.incidents24h}</span>
              <span className="text-cyan-400">ORACLE SYNCED</span>
            </div>
            <Link
              href="/signal"
              onClick={() => batAudio.playClick()}
              className="block w-full text-center py-3 px-4 bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/60 text-amber-200 font-mono text-xs uppercase tracking-[0.16em] transition-all hud-chamfer-sm"
            >
              Report Incident in {selected.name} &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
