import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Family Party in Italy Finder",
  description:
    "Discover the YouTube video 'A family party in Italy' and related results using an instant search interface.",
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
