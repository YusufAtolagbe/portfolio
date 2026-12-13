// Shapes of the content stored in Supabase. Everything lives in two tables: settings and items.
export type Img = { url: string; alt: string; caption?: string };
export type D = Record<string, any>;

export type Item = {
  id: string;
  collection: string;
  sort_order: number;
  visible: boolean;
  data: D;
};

export type SiteData = {
  settings: D;
  items: Record<string, Item[]>; // visible items only, already sorted
  fromStarter: boolean; // true when the database has no content yet
};

export const COLLECTIONS = [
  "skills",
  "projects",
  "experience",
  "initiatives",
  "certifications",
  "education",
] as const;
export type Collection = (typeof COLLECTIONS)[number];
