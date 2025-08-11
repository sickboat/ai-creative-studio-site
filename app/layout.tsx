import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "AI Creative Studio — Design, Content & Automation",
  description: "We blend strategy, design and generative AI to ship launch-ready creative at speed—safely and at scale.",
  openGraph: {
    title: "AI Creative Studio — Design, Content & Automation",
    description: "We blend strategy, design and generative AI to ship launch-ready creative at speed—safely and at scale.",
    images: ["/og-image.png"]
  },
  icons: [{ rel: "icon", url: "/favicon.ico" }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
