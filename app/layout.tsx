import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Palette Studio — generate a palette & apply it to any website",
  description:
    "Generate harmonious color palettes from a seed color, preview them on a live mockup, and apply them to any real website with a one-click bookmarklet — then export CSS variables, semantica tokens, Tailwind, SCSS, JSON or SVG.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
