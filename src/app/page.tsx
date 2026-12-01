import type { Metadata } from "next";
import HomeOverwatchView from "@/components/HomeOverwatchView";
import JsonLd from "@/components/JsonLd";
import {
  HOME_FAQ_ITEMS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Gotham Overwatch & Bat-Signal Command",
  description:
    "Explore Gotham City in real-time 3D WebGL with Bat-Signal volumetric shaders, Detective Vision X-Ray mode, 3D Forensic Holo-Lab, and encrypted serverless case dispatch.",
  path: "/",
  keywords: ["Gotham Overwatch", "Bat-Signal 3D", "Detective Vision"],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([{ name: "Gotham Overwatch", path: "/" }]),
          buildFaqJsonLd(HOME_FAQ_ITEMS),
        ]}
      />
      <HomeOverwatchView />
    </>
  );
}
