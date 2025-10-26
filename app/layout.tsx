import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Protan 3D Labs",
  description: "Launching Soon — Innovation in every layer.",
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
