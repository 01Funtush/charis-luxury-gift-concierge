import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "CHARIS – Luxury AI Gift Concierge",
  description: "Bespoke AI-powered luxury gift concierge experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-wine-950 text-champagne-50 min-h-screen antialiased selection:bg-gold-500 selection:text-wine-950">
        {children}
      </body>
    </html>
  );
}
