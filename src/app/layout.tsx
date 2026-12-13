import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getSiteData } from "@/lib/data";
import { siteUrl } from "@/lib/site";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { settings: s } = await getSiteData();
  const title = `${s.name} | ${s.title}`;
  const description = s.tagline || `${s.name}, ${s.title}.`;
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: title, template: `%s | ${s.name}` },
    description,
    openGraph: { title, description, type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${s.name}, ${s.title}` }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" }],
};

// Runs before the page paints so there is no light/dark flash.
const themeScript = `try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}document.documentElement.classList.add('js');`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
