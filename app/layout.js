// Next.js wraps every page in this component, so anything that applies
// to the whole site lives here — the html/body tags, fonts, and page metadata
// like the browser tab title.
import { Geist, Lora } from "next/font/google";
import "./globals.css";
import MusicWidget from "@/components/MusicWidget";

// Geist is used for body text, Lora (a serif) for the big headings.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Divine Obienu's Portfolio",
  description: "Divine Obienu's portfolio: design projects, CAD work and music.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${lora.variable} antialiased`}>
        {children}
        <MusicWidget />
      </body>
    </html>
  );
}
