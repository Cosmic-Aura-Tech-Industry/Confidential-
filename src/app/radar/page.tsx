import type { Metadata } from "next";
import GothamRadarSection from "@/components/GothamRadarSection";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Gotham City 3D Tactical Radar",
  description:
    "Live 3D holographic surveillance across Bleake Island, Miagani Island, Founders' Island, Gotham Narrows, and Ace Chemicals with real-time threat telemetry.",
  path: "/radar",
  keywords: [
    "Gotham City Map",
    "Miagani Island",
    "Bleake Island",
    "Founders Island",
    "3D Tactical Radar",
  ],
});

export default function RadarPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-12">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Overwatch", path: "/" },
          { name: "Gotham Radar", path: "/radar" },
        ])}
      />
      <GothamRadarSection />
    </div>
  );
}
