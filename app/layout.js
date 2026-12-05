// The root layout wraps every page with shared fonts, metadata and global components.
// MusicProvider creates one music state for the section player and floating widget.
import { Geist, Lora } from "next/font/google";
import "./globals.css";
import MusicWidget from "@/components/MusicWidget";
import { MusicProvider } from "@/components/music/MusicProvider";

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
  title: "Divine Obienu | Design Engineering Portfolio",
  description: "A portfolio exploring design engineering, CAD, prototyping, creative work and music.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geistSans.variable + " " + lora.variable + " antialiased"}>
        <MusicProvider>
          {children}
          <MusicWidget />
        </MusicProvider>
      </body>
    </html>
  );
}
