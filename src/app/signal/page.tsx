import type { Metadata } from "next";
import BatSignalIntakeSection from "@/components/BatSignalIntakeSection";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Activate Bat-Signal & Encrypted Case Intake",
  description:
    "Submit a zero-knowledge, serverless detective case brief stored exclusively in your local browser Batcomputer Vault with instant JSON dossier export.",
  path: "/signal",
  keywords: [
    "Activate Bat-Signal",
    "Serverless Case Intake",
    "Encrypted Detective Brief",
  ],
});

export default function SignalPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-12">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Overwatch", path: "/" },
          { name: "Bat-Signal", path: "/signal" },
        ])}
      />
      <BatSignalIntakeSection />
    </div>
  );
}
