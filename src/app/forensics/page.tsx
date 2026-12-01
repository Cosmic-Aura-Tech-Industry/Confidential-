import type { Metadata } from "next";
import ForensicLabSection from "@/components/ForensicLabSection";
import JsonLd from "@/components/JsonLd";
import { CASE_FILES } from "@/data/agencyData";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "3D Forensic Holo-Lab & Crime Scene Reconstructor",
  description:
    "Interactive Three.js forensic evidence lab with Arkham Knight Detective Vision X-Ray shaders, ballistic trajectory arcs, and timeline scrubbing.",
  path: "/forensics",
  keywords: [
    "3D Forensic Lab",
    "Arkham Crime Scene Reconstruction",
    "Batarang Ballistics",
  ],
});

const CASE_DATASET_LD = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Gotham City Forensic Evidence & Reconstruction Archive",
  description:
    "Interactive 3D crime scene trajectories, chemical spectrometry profiles, and timeline logs maintained by the Dark Knight Detective Bureau.",
  url: `${SITE_URL}/forensics`,
  hasPart: CASE_FILES.map((c) => ({
    "@type": "CreativeWork",
    name: `${c.code}: ${c.title}`,
    description: c.summary,
    url: `${SITE_URL}/cases/${c.id}`,
  })),
};

export default function ForensicsPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-12">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Overwatch", path: "/" },
            { name: "Forensic Lab", path: "/forensics" },
          ]),
          CASE_DATASET_LD,
        ]}
      />
      <ForensicLabSection />
    </div>
  );
}
