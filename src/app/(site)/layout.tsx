import { getSiteData } from "@/lib/data";
import { navLinks } from "@/lib/site";
import Navbar from "@/components/public/Navbar";
import RevealInit from "@/components/public/RevealInit";
import { Footer } from "@/components/public/Sections";

export const revalidate = 3600;

// Frame for every public page: top bar, content, footer.
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const data = await getSiteData();
  const s = data.settings;
  const cvHref = s.cv_url ? "/cv" : undefined;
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-fg focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
      <Navbar name={s.name} links={navLinks(data)} cvHref={cvHref} />
      <main id="main">{children}</main>
      <Footer s={s} cvHref={cvHref} />
      <RevealInit />
    </>
  );
}
