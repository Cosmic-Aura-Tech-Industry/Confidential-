import type { Metadata, Viewport } from "next";
import { Rajdhani, Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import BatcomputerShell from "@/components/BatcomputerShell";
import JsonLd from "@/components/JsonLd";
import { BUREAU_ORGANIZATION_LD, SITE_NAME, SITE_URL } from "@/lib/seo";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Gotham Overwatch & 3D Forensics`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Serverless multi-page detective agency & 3D forensic reconstruction interface operated from Wayne Tower Batcomputer — inspired by Batman: Arkham Knight.",
  applicationName: SITE_NAME,
  authors: [{ name: "Wayne Tower Investigative Bureau" }],
  creator: "Dark Knight Detective Bureau",
  publisher: "WayneTech Applied Sciences",
  keywords: [
    "Batman Detective Agency",
    "Dark Knight Detective Bureau",
    "Arkham Knight Batcomputer",
    "3D Crime Scene Reconstruction",
    "Gotham Tactical Radar",
    "Three.js Next.js Serverless",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Gotham Overwatch & 3D Forensics`,
    description:
      "Serverless multi-page detective agency & 3D forensic reconstruction interface inspired by Batman: Arkham Knight.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Gotham Overwatch`,
    description:
      "3D Gotham Skyline, Detective Vision X-Ray, Forensic Holo-Lab, and Encrypted Bat-Signal Intake.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#04070d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${rajdhani.variable} ${orbitron.variable} ${jetbrainsMono.variable} h-full antialiased dark scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#04070d] text-[#e2ecf5] selection:bg-cyan-400/30 selection:text-cyan-200 overflow-x-hidden">
        <JsonLd data={BUREAU_ORGANIZATION_LD} />
        <BatcomputerShell>{children}</BatcomputerShell>
      </body>
    </html>
  );
}
