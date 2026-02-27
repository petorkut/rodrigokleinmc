import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PetOrkut",
  description: "PetOrkut 0.1 — neon, nostalgia e comunidade.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
