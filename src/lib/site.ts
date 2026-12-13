import type { SiteData } from "./types";
import { isOn } from "./data";

export const siteUrl = () =>
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://yusufatolagbe.vercel.app");

/** Which sections appear in the top bar: switched on and with something to show. */
export function navLinks(d: SiteData) {
  const s = d.settings;
  const has = (c: string) => (d.items[c] || []).length > 0;
  const list = [
    { href: "/#about", label: "About", on: isOn(s, "about") && !!(s.about_text || (s.highlights || []).length) },
    { href: "/#skills", label: "Skills", on: isOn(s, "skills") && has("skills") },
    { href: "/#projects", label: "Projects", on: isOn(s, "projects") && has("projects") },
    { href: "/#experience", label: "Experience", on: isOn(s, "experience") && has("experience") },
    { href: "/#leadership", label: "Leadership", on: isOn(s, "leadership") && has("initiatives") },
    { href: "/#certifications", label: "Certificates", on: isOn(s, "certifications") && has("certifications") },
    { href: "/#education", label: "Education", on: isOn(s, "education") && has("education") },
    { href: "/#contact", label: "Contact", on: true },
  ];
  return list.filter((l) => l.on).map(({ href, label }) => ({ href, label }));
}
