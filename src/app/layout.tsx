import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Suspense } from "react";
import { Header, HeaderView } from "@/components/Header";
import { Footer } from "@/components/ui";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const serif = Source_Serif_4({ variable: "--font-serif-display", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.short} — ${SITE.name}`, template: `%s | ${SITE.short}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", images: ["/logo-full.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={<HeaderView path="" />}>
          <Header />
        </Suspense>
        <main className="flex-1">
          {/* pages that read the database stream in here; static pages render instantly */}
          <Suspense fallback={<div className="container-x py-24 text-center text-slate-400">Loading…</div>}>
            {children}
          </Suspense>
        </main>
        <Footer />
      </body>
    </html>
  );
}
