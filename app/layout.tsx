import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ITPEC IP Reviewer",
  description: "Interactive reviewer website for ITPEC IT Passport preparation and exam recovery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
