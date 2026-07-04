import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HUTO Meditation Sessions & Workshops | Chiang Mai",
  description:
    "Private meditation, tea meditation, mindful counseling, group workshops, herbal tea blending, Dharma state review, kids meditation courses, and AI-assisted course recommendation in Chiang Mai.",
  openGraph: {
    title: "HUTO Meditation Sessions & Workshops | Chiang Mai",
    description:
      "Private meditation, tea meditation, mindful counseling, group workshops, herbal tea blending, Dharma state review, kids meditation courses, and AI-assisted course recommendation in Chiang Mai.",
    siteName: "HUTO Meditation Cafe",
    locale: "th_TH",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090807"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
