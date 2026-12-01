"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Eye,
  Volume2,
  VolumeX,
  Menu,
  X,
  ShieldAlert,
  Radio,
} from "lucide-react";
import { batAudio } from "@/lib/batSound";
import { useBatcomputer } from "@/context/BatcomputerContext";

const NAV_LINKS = [
  { href: "/", label: "Overwatch" },
  { href: "/divisions", label: "Divisions" },
  { href: "/forensics", label: "Forensic Lab" },
  { href: "/radar", label: "Gotham Radar" },
  { href: "/operatives", label: "Operatives" },
  { href: "/signal", label: "Bat-Signal" },
];

export default function ArkhamHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { detectiveMode, toggleDetectiveMode, audioEnabled, toggleAudio } =
    useBatcomputer();

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/forensics" && pathname.startsWith("/cases")) return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleNavClick = () => {
    batAudio.playClick(760, 0.04);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-cyan-500/20 bg-[#04070d]/90 backdrop-blur-md">
      <div className="hidden sm:flex items-center justify-between px-4 lg:px-8 py-1 text-[10px] font-mono tracking-widest uppercase border-b border-cyan-500/10 text-cyan-300/70 bg-[#060c16]/90">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            WAYNE-TECH BATCOMPUTER v8.03
          </span>
          <span className="hidden md:inline text-slate-400">
            UPLINK: CLOCKTOWER-ORACLE {"//"} 256-BIT ENCRYPTED
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-amber-400/90 flex items-center gap-1">
            <ShieldAlert className="w-3 h-3" />
            GOTHAM THREAT: ELEVATED
          </span>
          <span className="hidden lg:inline text-cyan-400/80">
            PRESS [V] FOR DETECTIVE VISION
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link
          href="/"
          onClick={handleNavClick}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div className="w-10 h-10 rounded-sm bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center group-hover:border-cyan-300 group-hover:bg-cyan-400/20 transition-all">
            <svg
              viewBox="0 0 120 56"
              className="w-7 h-4 fill-cyan-300 group-hover:fill-amber-300 transition-colors"
              aria-hidden="true"
            >
              <path d="M60 12l4-10 4 11c11-2 23-10 48-4-9 8-13 15-10 23-9-4-15 0-17 7-8-6-16-3-29 15C47 36 39 33 31 39c-2-7-8-11-17-7 3-8-1-15-10-23 25-6 37 2 48 4l4-11 4 10z" />
            </svg>
          </div>
          <div className="leading-none">
            <span className="block font-[family-name:var(--font-orbitron)] text-xs sm:text-sm font-bold tracking-[0.18em] text-white">
              DARK KNIGHT
            </span>
            <span className="block font-mono text-[10px] tracking-[0.22em] text-cyan-400/85 mt-0.5">
              DETECTIVE BUREAU
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                aria-current={active ? "page" : undefined}
                className={`px-3 py-2 text-xs font-mono uppercase tracking-wider rounded transition-colors ${
                  active
                    ? "text-cyan-200 bg-cyan-500/15 border border-cyan-400/45"
                    : "text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 border border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleDetectiveMode}
            aria-pressed={detectiveMode}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-[11px] font-mono uppercase tracking-wider border transition-all cursor-pointer hud-chamfer-sm ${
              detectiveMode
                ? "bg-cyan-400/20 border-cyan-300 text-cyan-200 shadow-[0_0_18px_rgba(0,229,255,0.4)]"
                : "bg-[#0a1320] border-cyan-500/35 text-slate-300 hover:border-cyan-400 hover:text-cyan-200"
            }`}
          >
            <Eye
              className={`w-3.5 h-3.5 ${detectiveMode ? "animate-pulse text-cyan-300" : ""}`}
            />
            <span className="hidden xs:inline sm:inline">
              {detectiveMode ? "Vision: ON" : "Detective"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleAudio}
            aria-label={audioEnabled ? "Mute HUD audio" : "Enable HUD audio"}
            title={audioEnabled ? "Mute HUD audio" : "Enable HUD audio"}
            className={`p-2 border rounded-sm transition-colors cursor-pointer ${
              audioEnabled
                ? "border-amber-400/60 bg-amber-400/15 text-amber-300"
                : "border-slate-700 bg-[#0a1320] text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40"
            }`}
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              batAudio.playClick();
              setMobileOpen((prev) => !prev);
            }}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 border border-cyan-500/35 bg-[#0a1320] text-cyan-300 rounded-sm hover:bg-cyan-500/15 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-cyan-500/20 bg-[#040912]/95 backdrop-blur-xl px-4 py-4 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400/80 pb-2 border-b border-cyan-500/15">
            <span className="flex items-center gap-1.5">
              <Radio className="w-3 h-3 animate-pulse" />
              MOBILE BATCOMPUTER LINK
            </span>
            <span>MULTI-PAGE STATIC NODE</span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between px-3 py-3 text-xs font-mono uppercase tracking-wider border rounded-sm ${
                    active
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                      : "bg-[#091220] border-cyan-500/20 text-slate-200 hover:border-cyan-400 hover:text-cyan-300"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-cyan-500/60">&gt;</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
