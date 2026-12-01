import type { Metadata } from "next";
import Link from "next/link";
import { UserCheck, ArrowRight } from "lucide-react";
import { OPERATIVES } from "@/data/agencyData";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Operative Network & Command Roster",
  description:
    "Meet the covert command chain behind the Dark Knight Detective Bureau: Batman, Oracle (Barbara Gordon), Penny-One (Alfred Pennyworth), and Lucius Fox.",
  path: "/operatives",
  keywords: ["Batman", "Oracle", "Alfred Pennyworth", "Lucius Fox"],
});

export default function OperativesPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Overwatch", path: "/" },
          { name: "Operatives", path: "/operatives" },
        ])}
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-cyan-500/10 border border-cyan-400/30 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-3">
            <UserCheck className="w-3.5 h-3.5" />
            ENCRYPTED ROSTER
          </div>
          <h1 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-white">
            CORE OPERATIVE NETWORK
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
            Decentralized command chain uniting Gotham&apos;s premier field
            tactician with Clocktower intelligence and Wayne Applied Sciences.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OPERATIVES.map((op) => (
            <article
              key={op.id}
              className="border border-cyan-500/25 bg-[#070f1a]/90 p-5 hud-chamfer detective-tint flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-widest text-amber-300">
                    {op.clearance}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {op.status}
                  </span>
                </div>

                <div>
                  <h2 className="font-[family-name:var(--font-orbitron)] text-base font-bold text-white">
                    {op.codename}
                  </h2>
                  <p className="font-mono text-[11px] text-cyan-300 mt-0.5">
                    {op.role}
                  </p>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {op.bio}
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-cyan-500/15">
                <p className="font-mono text-[10px] text-slate-400 uppercase">
                  {op.specialty}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {op.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="bg-[#040810] border border-slate-800 p-2 rounded-sm text-center"
                    >
                      <p className="font-mono text-xs font-bold text-cyan-300">
                        {m.value}
                      </p>
                      <p className="font-mono text-[8px] text-slate-400 uppercase mt-0.5 truncate">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-cyan-500/20 bg-[#060d18]/90 p-6 hud-chamfer-sm">
          <p className="text-slate-300 text-sm sm:text-base">
            Inspect active evidence reconstructed by the Batcave &amp; Oracle
            Forensics pipeline.
          </p>
          <Link
            href="/forensics"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400 text-cyan-100 font-mono text-xs uppercase tracking-wider hud-chamfer-sm"
          >
            Enter 3D Forensic Lab <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
