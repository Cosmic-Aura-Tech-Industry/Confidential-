import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://darkknight-detective.vercel.app";

export const SITE_NAME = "Dark Knight Detective Bureau";

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    keywords: [
      "Batman Detective Agency",
      "Dark Knight Detective Bureau",
      "Batman Arkham Knight",
      "Gotham Forensics",
      "Batcomputer",
      "3D Crime Scene Reconstruction",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

export const BUREAU_ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  alternateName: "Wayne Tower Investigative Bureau",
  url: SITE_URL,
  description:
    "Covert high-tech detective agency operating in Gotham City, specializing in 3D forensic ballistic reconstruction, Oracle cyber-infiltration, missing persons recovery, and neuro-toxin threat profiling.",
  areaServed: [
    "Bleake Island, Gotham City",
    "Miagani Island, Gotham City",
    "Founders' Island, Gotham City",
    "Gotham Narrows",
    "Ace Chemicals Zone",
  ],
  founder: {
    "@type": "Person",
    name: "Batman",
    jobTitle: "Lead Detective & Tactical Commander",
  },
  knowsAbout: [
    "Crime Scene Reconstruction",
    "Ballistic Trajectory Analysis",
    "Cryptographic Decryption",
    "Chemical Spectrometry",
    "Zero-Lethal Extraction",
  ],
};

export const HOME_FAQ_ITEMS = [
  {
    question:
      "How does the Dark Knight Detective Bureau reconstruct crime scenes?",
    answer:
      "Using WayneTech Detective Vision optics and our 3D Forensic Holo-Lab, investigators map ballistic trajectories, fracture vectors, and chemical aerosol residues along a millisecond-accurate interactive timeline without disturbing physical evidence.",
  },
  {
    question:
      "Is my case brief stored on external servers when I activate the Bat-Signal?",
    answer:
      "No. The platform runs as a 100% serverless static application. Submitted case briefs are encrypted locally in your browser's Batcomputer Vault via localStorage and can be exported directly as JSON dossiers with zero server-side tracking.",
  },
  {
    question: "Which Gotham City sectors are actively monitored?",
    answer:
      "Our orbital grid covers all five operational sectors continuously: Bleake Island, Miagani Island, Founders' Island, Gotham Narrows, and the Ace Chemicals Perimeter, with average dispatch times under four minutes.",
  },
  {
    question: "What investigative divisions operate under the Bureau?",
    answer:
      "Four specialized protocols operate 24/7: PRT-01 Forensic Reconstruction & Ballistics, PRT-02 Oracle Net Cyber-Infiltration, PRT-03 Shadow Track Missing Persons Extraction, and PRT-04 Arkham Psyche Behavioral & Toxin Profiling.",
  },
];

export function buildFaqJsonLd(
  items: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  crumbs: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
    })),
  };
}
