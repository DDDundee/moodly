import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "moodly — find your next feeling",
  description: "A gentle space to discover something that fits the moment you're in."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
