import type { Metadata } from "next";
import { profile } from "./portfolio";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.role}`,
  description: profile.description,
  metadataBase: new URL("https://www.josephcano.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description: profile.description,
    type: "website",
    url: "/",
    images: [{ url: "/joseph-cano.webp", alt: "Portrait of Joseph Cano" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
