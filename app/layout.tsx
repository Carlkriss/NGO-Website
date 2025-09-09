import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FissieE J Helping Hands Foundation",
  description: "Empowering underprivileged communities through hygiene and sanitation awareness, supporting women, widows, mothers, and children in Nigeria.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
