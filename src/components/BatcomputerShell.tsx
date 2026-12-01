"use client";

import React from "react";
import Link from "next/link";
import { Terminal, Sparkles } from "lucide-react";
import {
  BatcomputerProvider,
  useBatcomputer,
} from "@/context/BatcomputerContext";
import ArkhamHeader from "@/components/ArkhamHeader";

function ShellFrame({ children }: { children: React.ReactNode }) {
  const { detectiveMode } = useBatcomputer();

  return (
    <div
      data-detective-mode={detectiveMode ? "true" : "false"}
      className="relative min-h-screen flex flex-col bg-[#04070d] text-[#e2ecf5]"
    >
      <ArkhamHeader />

      {detectiveMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 arkham-scanlines"
        >
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent shadow-[0_0_24px_rgba(0,229,255,0.9)] detective-sweep" />
          <div className="absolute inset-3 sm:inset-5 border border-cyan-400/25 rounded-sm" />
          <div className="hidden sm:flex absolute bottom-4 left-6 items-center gap-2 px-3 py-1 bg-[#03101d]/85 border border-cyan-400/40 font-mono text-[10px] tracking-[0.22em] text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            DETECTIVE VISION ACTIVE {"//"} SPECTROMETRY &amp; WIREFRAME OVERLAY
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      <footer className="border-t border-cyan-500/20 bg-[#03060c] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-[family-name:var(--font-orbitron)] text-sm font-bold tracking-[0.2em] text-white">
                <Terminal className="w-4 h-4 text-cyan-400" />
                DARK KNIGHT DETECTIVE BUREAU
              </div>
              <p className="font-mono text-xs text-slate-400">
                Multi-Page Serverless Next.js Static Export + Three.js WebGL{" "}
                {"//"} Inspired by Batman: Arkham Knight.
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-300"
            >
              <Link href="/" className="hover:text-cyan-300 transition-colors">
                Overwatch
              </Link>
              <Link
                href="/divisions"
                className="hover:text-cyan-300 transition-colors"
              >
                Divisions
              </Link>
              <Link
                href="/forensics"
                className="hover:text-cyan-300 transition-colors"
              >
                Forensic Lab
              </Link>
              <Link
                href="/radar"
                className="hover:text-cyan-300 transition-colors"
              >
                Gotham Radar
              </Link>
              <Link
                href="/operatives"
                className="hover:text-cyan-300 transition-colors"
              >
                Operatives
              </Link>
              <Link
                href="/signal"
                className="hover:text-cyan-300 transition-colors"
              >
                Bat-Signal
              </Link>
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-cyan-500/10 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-400/35 text-emerald-300 rounded-sm">
                <Sparkles className="w-3.5 h-3.5" />
                100% SERVERLESS STATIC BUILD
              </span>
              <span className="px-3 py-1.5 bg-[#08101c] border border-cyan-500/25 text-cyan-300 rounded-sm">
                SEO / AEO / GEO READY
              </span>
            </div>
            <span className="text-slate-500">
              AI CRAWLER MANIFEST: /llms.txt &amp; /sitemap.xml
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function BatcomputerShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BatcomputerProvider>
      <ShellFrame>{children}</ShellFrame>
    </BatcomputerProvider>
  );
}
