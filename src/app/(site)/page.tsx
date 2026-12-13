import { getSiteData, isOn } from "@/lib/data";
import { About, Certifications, Contact, Education, Experience, Hero, Initiatives, Projects, Skills } from "@/components/public/Sections";

export const revalidate = 3600;

export default async function Home() {
  const { settings: s, items } = await getSiteData();
  const cvHref = s.cv_url ? "/cv" : undefined;
  return (
    <>
      <Hero s={s} cvHref={cvHref} />
      {isOn(s, "about") && <About s={s} />}
      {isOn(s, "skills") && <Skills items={items.skills || []} />}
      {isOn(s, "projects") && <Projects items={items.projects || []} />}
      {isOn(s, "experience") && <Experience items={items.experience || []} />}
      {isOn(s, "leadership") && <Initiatives items={items.initiatives || []} />}
      {isOn(s, "certifications") && <Certifications items={items.certifications || []} />}
      {isOn(s, "education") && <Education items={items.education || []} />}
      <Contact s={s} cvHref={cvHref} />
    </>
  );
}
