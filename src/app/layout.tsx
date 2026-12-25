import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/site";
import "./globals.css";

const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "ProKuts | YouTube Video Editing and Design Studio in India",
  description:
    "You shoot. We Kut. We edit YouTube videos for ₹2,500 each and design logos, banners, posters, ad posts, wedding cards and websites.",
};

export const viewport: Viewport = { themeColor: "#f6f4f3" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={anek.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
