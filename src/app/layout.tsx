import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// The faces of the teaser video: Montserrat for display (the logo's wordmark face), JetBrains Mono for
// code. Latin subsets (OFL) are committed in ./fonts so the build needs no network.
const display = localFont({
  src: [
    { path: "./fonts/montserrat-600.woff2", weight: "600" },
    { path: "./fonts/montserrat-700.woff2", weight: "700" },
    { path: "./fonts/montserrat-800.woff2", weight: "800" },
  ],
  variable: "--font-display",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-400.woff2", weight: "400" },
    { path: "./fonts/jetbrains-mono-700.woff2", weight: "700" },
  ],
  variable: "--font-code",
  display: "swap",
});

const description =
  "Open source infrastructure as code automation and collaboration for Terraform and OpenTofu. Self-hosted anywhere.";

export const metadata: Metadata = {
  metadataBase: new URL("https://terrakube.io"),
  title: "Terrakube · Infrastructure as code automation for Terraform and OpenTofu",
  description,
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Terrakube",
    description,
    url: "https://terrakube.io",
    siteName: "Terrakube",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Terrakube workspace list" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terrakube",
    description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1117",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
