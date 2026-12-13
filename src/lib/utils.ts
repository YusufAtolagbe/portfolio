// Small helpers used across the site.

export function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item"
  );
}

/** Turns "09119269843" or "+234 911 926 9843" into digits with the country code (Nigeria, 234, assumed for a leading 0). */
export function intlDigits(num: string) {
  const raw = (num || "").trim();
  let d = raw.replace(/\D/g, "");
  if (!d) return "";
  if (raw.startsWith("+")) return d;
  if (d.startsWith("00")) return d.slice(2);
  if (d.startsWith("0")) return "234" + d.slice(1);
  return d;
}

export const whatsappLink = (num: string) => {
  const d = intlDigits(num);
  return d ? `https://wa.me/${d}` : "";
};
export const telLink = (num: string) => {
  const d = intlDigits(num);
  return d ? `tel:+${d}` : "";
};

export type VideoInfo =
  | { kind: "youtube"; src: string }
  | { kind: "drive"; src: string }
  | { kind: "file"; src: string };

/** Works out how to show a demo video from whatever link the owner pasted or uploaded. */
export function videoInfo(url?: string): VideoInfo | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.replace("www.", "");
    if (host === "youtu.be") return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}` };
    if (host.endsWith("youtube.com")) {
      const id = u.searchParams.get("v") || u.pathname.split("/").filter(Boolean).pop();
      if (id) return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${id}` };
    }
    if (host === "drive.google.com") {
      const m = u.pathname.match(/\/d\/([^/]+)/);
      const id = m?.[1] || u.searchParams.get("id");
      if (id) return { kind: "drive", src: `https://drive.google.com/file/d/${id}/preview` };
    }
  } catch {
    return null;
  }
  return { kind: "file", src: url };
}

/** The first non-empty string in a list. */
export const first = (...v: (string | undefined | null)[]) => v.find((x) => x && x.trim()) || "";
