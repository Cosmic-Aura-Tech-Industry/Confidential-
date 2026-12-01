import type { Metadata } from "next";
import Link from "next/link";
import { Cpu, ShieldCheck, ArrowRight } from "lucide-react";
import { AGENCY_DIVISIONS } from "@/data/agencyData";
import JsonLd from "@/components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Investigative Divisions & WayneTech Protocols",
  description:
    "Four specialized Batman detective agency protocols: 3D ballistic forensics, Oracle cyber-infiltration, zero-lethal missing persons extraction, and Arkham threat profiling.",
  path: "/divisions",
  keywords: [
    "Forensic Ballistics",
    "Oracle Cyber Intelligence",
    "Missing Persons Extraction",
    "Threat Profiling",
  ],
});

const SERVICE_CATALOG_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Private Investigation & Forensic Reconstruction",
  provider: {
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE_URL,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Wayne-Tactical Investigative Protocols",
    itemListElement: AGENCY_DIVISIONS.map((d) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: d.title,
        description: d.description,
      },
    })),
  },
};

export default function DivisionsPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-16">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Overwatch", path: "/" },
            { name: "Divisions", path: "/divisions" },
          ]),
          SERVICE_CATALOG_LD,
        ]}
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-cyan-500/10 border border-cyan-400/30 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            INVESTIGATIVE PROTOCOLS
          </div>
          <h1 className="font-[family-name:var(--font-orbitron)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-white">
            SPECIALIZED DETECTIVE DIVISIONS
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
            Every investigation pairs Gotham street deduction with Batsuit v8.03
            telemetry, biometric tracking, and Oracle cryptanalysis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AGENCY_DIVISIONS.map((div) => (
            <article
              key={div.id}
              className="group border border-cyan-500/25 hover:border-cyan-400/70 bg-[#070f1a]/90 p-6 sm:p-7 hud-chamfer detective-tint transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-widest text-cyan-400">
                    {div.protocolCode}
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 bg-amber-400/10 border border-amber-400/35 text-amber-300 rounded-sm">
                    {div.responseTime}
                  </span>
                </div>

                <h2 className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {div.title}
                </h2>
                <p className="font-mono text-xs text-cyan-300/80">
                  {div.subtitle}
                </p>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {div.description}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-cyan-500/15">
                <div className="flex flex-wrap gap-2">
                  {div.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="px-2.5 py-1 bg-[#040810] border border-cyan-500/25 rounded-sm font-mono text-[11px] text-slate-200"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span>CLEARANCE: {div.clearance}</span>
                  <span className="text-cyan-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> ACTIVE
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border border-cyan-500/25 bg-[#060d18]/90 p-6 sm:p-8 hud-chamfer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-amber-300 uppercase tracking-widest">
              READY TO INITIATE AN INVESTIGATION?
            </p>
            <h2 className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-white mt-1">
              Transmit an Encrypted Case Brief via the Bat-Signal
            </h2>
          </div>
          <Link
            href="/signal"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400 text-white font-mono text-xs uppercase tracking-wider hud-chamfer-sm shrink-0"
          >
            Open Bat-Signal Intake <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
