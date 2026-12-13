// Describes every admin screen: its title, help text and fields.
// To add a field to the site later, add a line here (and show it in the public components).

export type FieldType = "text" | "textarea" | "url" | "lines" | "tags" | "bool" | "image" | "gallery" | "file" | "video";

export type Field = {
  key: string;
  label: string;
  help: string;
  type: FieldType;
  required?: boolean;
  folder?: string; // storage folder for uploads
};

export type SectionCfg = {
  slug: string; // the web address: /admin/<slug>
  title: string;
  blurb: string;
  kind: "single" | "list";
  collection?: string; // for lists
  itemName?: string; // "project", "job"...
  titleKey?: string;
  subtitleKey?: string;
  thumbKey?: string; // an image field to show as a thumbnail
  fields: Field[];
};

export const SECTIONS: SectionCfg[] = [
  {
    slug: "hero", title: "Portrait and hero", blurb: "Your name, title, one-line pitch and portrait photo.", kind: "single",
    fields: [
      { key: "name", label: "Your name", help: "Shown in the top bar, the main heading and the footer.", type: "text", required: true },
      { key: "title", label: "Job title", help: "The small line above your name, for example Embedded Systems Engineer.", type: "text", required: true },
      { key: "tagline", label: "One confident line", help: "A single sentence about what you build. Keep it short.", type: "textarea" },
      { key: "portrait", label: "Portrait photo", help: "Upload a new photo. It is resized automatically. Add a short description for screen readers.", type: "image", folder: "portrait" },
    ],
  },
  {
    slug: "about", title: "Who am I", blurb: "Your summary and the short highlights under it.", kind: "single",
    fields: [
      { key: "about_text", label: "Summary", help: "Write in first person, about 80 to 120 words.", type: "textarea" },
      { key: "highlights", label: "Career highlights", help: "One highlight per line. Four short lines work best.", type: "lines" },
    ],
  },
  {
    slug: "skills", title: "Skills", blurb: "Groups of skills shown as tags.", kind: "list", collection: "skills", itemName: "skill group", titleKey: "name",
    fields: [
      { key: "name", label: "Group name", help: "For example Programming or Hardware.", type: "text", required: true },
      { key: "skills", label: "Skills in this group", help: "Separate each skill with a comma.", type: "tags" },
    ],
  },
  {
    slug: "projects", title: "Projects", blurb: "Your projects, each with its own page.", kind: "list", collection: "projects", itemName: "project", titleKey: "name", subtitleKey: "label", thumbKey: "images",
    fields: [
      { key: "name", label: "Project name", help: "Shown on the card and as the page heading.", type: "text", required: true },
      { key: "label", label: "Badge (optional)", help: "A short label such as Winner, Nexus 3.0 Hackathon. Leave empty for none.", type: "text" },
      { key: "short_description", label: "One-line description", help: "Shown on the project card.", type: "textarea", required: true },
      { key: "how_it_works", label: "How it works", help: "A few sentences explaining the project in plain language.", type: "textarea" },
      { key: "tools", label: "Tools used", help: "Separate each tool with a comma. They appear as tags.", type: "tags" },
      { key: "images", label: "Images", help: "Add photos. The first one is the card picture. Use the arrows to reorder and describe each image.", type: "gallery", folder: "projects" },
      { key: "video", label: "Demo video (optional)", help: "Upload a video under 50 MB, or paste a YouTube or Google Drive link.", type: "video", folder: "videos" },
      { key: "github", label: "GitHub link", help: "The full address of the repository.", type: "url" },
    ],
  },
  {
    slug: "experience", title: "Experience", blurb: "Jobs, roles and internships, newest first.", kind: "list", collection: "experience", itemName: "role", titleKey: "role", subtitleKey: "organization",
    fields: [
      { key: "role", label: "Role", help: "Your job title, for example Vice President.", type: "text", required: true },
      { key: "organization", label: "Organization", help: "Where you did it.", type: "text", required: true },
      { key: "dates", label: "Dates", help: "For example 08/2026 to present.", type: "text" },
      { key: "bullets", label: "What you did", help: "One point per line.", type: "lines" },
      { key: "logo", label: "Logo (optional)", help: "A small logo of the organization.", type: "image", folder: "experience" },
      { key: "photos", label: "Photos (optional)", help: "Photos from this role.", type: "gallery", folder: "experience" },
    ],
  },
  {
    slug: "leadership", title: "Leadership and initiatives", blurb: "Events, outreaches and visits, shown as cards with photos.", kind: "list", collection: "initiatives", itemName: "initiative", titleKey: "title", subtitleKey: "date", thumbKey: "photos",
    fields: [
      { key: "title", label: "Title", help: "The name of the event or initiative.", type: "text", required: true },
      { key: "role", label: "Your role", help: "For example Chairman, Facilitator or Volunteer.", type: "text" },
      { key: "date", label: "Date", help: "Any format, for example 16 November 2026.", type: "text" },
      { key: "description", label: "Description", help: "A short paragraph.", type: "textarea" },
      { key: "tags", label: "Tags (optional)", help: "Separate each tag with a comma.", type: "tags" },
      { key: "featured", label: "Make this a large featured card", help: "Featured cards take the full width and show a bigger photo gallery.", type: "bool" },
      { key: "photos", label: "Photos", help: "Add photos and write a short caption for each.", type: "gallery", folder: "leadership" },
    ],
  },
  {
    slug: "certifications", title: "Certifications and achievements", blurb: "Certificates, awards and recognitions.", kind: "list", collection: "certifications", itemName: "certificate", titleKey: "title", subtitleKey: "issuer", thumbKey: "image",
    fields: [
      { key: "title", label: "Title", help: "The name of the certificate or award.", type: "text", required: true },
      { key: "issuer", label: "Issued by", help: "For example Udemy.", type: "text" },
      { key: "year", label: "Year", help: "For example 2026.", type: "text" },
      { key: "description", label: "Note (optional)", help: "One short line.", type: "text" },
      { key: "image", label: "Certificate image", help: "Upload a picture or scan of the certificate.", type: "image", folder: "certificates" },
    ],
  },
  {
    slug: "education", title: "Education", blurb: "Schools and degrees.", kind: "list", collection: "education", itemName: "school", titleKey: "degree", subtitleKey: "school",
    fields: [
      { key: "school", label: "School", help: "For example Lagos State University (LASU).", type: "text", required: true },
      { key: "degree", label: "Degree", help: "For example BSc Electronic and Computer Engineering.", type: "text", required: true },
      { key: "dates", label: "Dates", help: "For example 2023 to 2028 (expected).", type: "text" },
      { key: "status", label: "Status", help: "Shown as a badge, for example In progress or Completed.", type: "text" },
      { key: "courses", label: "Courses (optional)", help: "One course per line.", type: "lines" },
      { key: "images", label: "Images (optional)", help: "Photos or documents from this school.", type: "gallery", folder: "education" },
    ],
  },
  {
    slug: "contact", title: "Contact and links", blurb: "Shown in the Contact section and the footer.", kind: "single",
    fields: [
      { key: "email", label: "Email", help: "Your email address.", type: "text" },
      { key: "phone", label: "Phone number", help: "Used for the Call me button. Write it as you normally do, for example 09119269843.", type: "text" },
      { key: "whatsapp", label: "WhatsApp number", help: "Used for the Chat on WhatsApp button. A leading 0 is treated as Nigeria (+234).", type: "text" },
      { key: "linkedin", label: "LinkedIn link", help: "The full address of your LinkedIn profile.", type: "url" },
      { key: "github", label: "GitHub link", help: "The full address of your GitHub profile.", type: "url" },
    ],
  },
  {
    slug: "cv", title: "CV file", blurb: "The See my CV button always opens the latest file.", kind: "single",
    fields: [
      { key: "cv_url", label: "CV (PDF)", help: "Upload a PDF under 50 MB. Uploading a new one replaces the old one on the site.", type: "file", folder: "cv" },
    ],
  },
  {
    slug: "visibility", title: "Show or hide sections", blurb: "Switch whole sections on or off. Hidden sections disappear from the site and the top bar.", kind: "single",
    fields: [
      { key: "show_about", label: "Show Who am I", help: "On means visitors can see it.", type: "bool" },
      { key: "show_skills", label: "Show Skills", help: "On means visitors can see it.", type: "bool" },
      { key: "show_projects", label: "Show Projects", help: "On means visitors can see it.", type: "bool" },
      { key: "show_experience", label: "Show Experience", help: "On means visitors can see it.", type: "bool" },
      { key: "show_leadership", label: "Show Leadership and initiatives", help: "On means visitors can see it.", type: "bool" },
      { key: "show_certifications", label: "Show Certifications and achievements", help: "On means visitors can see it.", type: "bool" },
      { key: "show_education", label: "Show Education", help: "On means visitors can see it.", type: "bool" },
    ],
  },
];

export const getSection = (slug: string) => SECTIONS.find((s) => s.slug === slug);
export const LIST_COLLECTIONS = SECTIONS.filter((s) => s.kind === "list").map((s) => s.collection as string);
