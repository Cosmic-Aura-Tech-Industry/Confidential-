import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { CASE_FILES } from "@/data/agencyData";
import ForensicLabSection from "@/components/ForensicLabSection";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_FILES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const caseItem = CASE_FILES.find((c) => c.id === id);
  if (!caseItem) {
    return buildPageMetadata({
      title: "Case File Not Found",
      description: "Requested Batcomputer dossier is restricted or archived.",
      path: `/cases/${id}`,
    });
  }
  return buildPageMetadata({
    title: `${caseItem.code} — ${caseItem.title}`,
    description: caseItem.summary,
    path: `/cases/${caseItem.id}`,
    keywords: [caseItem.code, caseItem.district, caseItem.artifactName],
  });
}

export default async function CaseDossierPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const caseItem = CASE_FILES.find((c) => c.id === id);
  if (!caseItem) notFound();

  const caseLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${caseItem.code} — ${caseItem.title}`,
    headline: caseItem.title,
    description: caseItem.summary,
    url: `${SITE_URL}/cases/${caseItem.id}`,
    spatialCoverage: caseItem.district,
  };

  return (
    <div className="pt-20 sm:pt-24 pb-12">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Overwatch", path: "/" },
            { name: "Forensic Lab", path: "/forensics" },
            { name: caseItem.code, path: `/cases/${caseItem.id}` },
          ]),
          caseLd,
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/forensics"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300 hover:text-amber-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Forensic Cases
        </Link>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300">
          <ShieldAlert className="w-3.5 h-3.5" />
          DEDICATED DOSSIER VIEW {"//"} {caseItem.code}
        </span>
      </div>

      <ForensicLabSection initialCaseId={caseItem.id} />
    </div>
  );
}
