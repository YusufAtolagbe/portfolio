"use client";
import { useState } from "react";
import type { Field } from "@/lib/admin-config";
import type { Img } from "@/lib/types";
import { uploadAny, uploadImage } from "./upload";

type Common = { onBusy: (d: number) => void };

function Err({ text }: { text: string }) {
  return text ? <p role="alert" className="mt-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">{text}</p> : null;
}

/** A text box for lists. Kept as plain text while typing so commas and new lines feel natural. */
function TextList({ value, onChange, sep, rows, id }: { value: string[]; onChange: (v: string[]) => void; sep: "," | "\n"; rows?: number; id: string }) {
  const [text, setText] = useState((value || []).join(sep === "," ? ", " : "\n"));
  const set = (t: string) => { setText(t); onChange(t.split(sep).map((x) => x.trim()).filter(Boolean)); };
  return sep === "," ? (
    <input id={id} className="input" value={text} onChange={(e) => set(e.target.value)} placeholder="One, two, three" />
  ) : (
    <textarea id={id} className="input" rows={rows || 4} value={text} onChange={(e) => set(e.target.value)} />
  );
}

function ImageField({ value, onChange, folder, onBusy }: { value: Img | null; onChange: (v: Img | null) => void; folder: string } & Common) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setErr(""); setBusy(true); onBusy(1);
    try { onChange({ url: await uploadImage(f, folder), alt: value?.alt || "" }); }
    catch (x: any) { setErr(x.message); }
    finally { setBusy(false); onBusy(-1); }
  }
  return (
    <div className="space-y-3">
      {value?.url && <img src={value.url} alt={value.alt || "Current image"} className="h-32 w-auto max-w-full rounded-xl border border-line object-cover" />}
      <div className="flex flex-wrap gap-2">
        <label className="btn btn-ghost btn-sm cursor-pointer">
          {busy ? "Uploading…" : value?.url ? "Replace image" : "Choose image"}
          <input type="file" accept="image/*" className="sr-only" onChange={pick} disabled={busy} />
        </label>
        {value?.url && <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange(null)}>Remove image</button>}
      </div>
      {value?.url && (
        <div>
          <label className="label">Image description</label>
          <input className="input" value={value.alt} onChange={(e) => onChange({ ...value, alt: e.target.value })} placeholder="What does this picture show?" />
          <span className="help">Read aloud by screen readers and shown if the image cannot load.</span>
        </div>
      )}
      <Err text={err} />
    </div>
  );
}

function GalleryField({ value, onChange, folder, onBusy }: { value: Img[]; onChange: (v: Img[]) => void; folder: string } & Common) {
  const list = value || [];
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function add(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    setErr(""); setBusy(true); onBusy(1);
    let next = [...list];
    for (const f of files) {
      try { next = [...next, { url: await uploadImage(f, folder), alt: "", caption: "" }]; onChange(next); }
      catch (x: any) { setErr(`${f.name}: ${x.message}`); }
    }
    setBusy(false); onBusy(-1);
  }
  const patch = (i: number, p: Partial<Img>) => onChange(list.map((x, k) => (k === i ? { ...x, ...p } : x)));
  const move = (i: number, d: number) => { const n = [...list]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; onChange(n); };
  return (
    <div className="space-y-3">
      {list.map((im, i) => (
        <div key={im.url + i} className="flex gap-3 rounded-xl border border-line p-3">
          <img src={im.url} alt={im.alt || "Uploaded image"} className="h-20 w-20 shrink-0 rounded-lg object-cover" />
          <div className="min-w-0 flex-1 space-y-2">
            <input className="input !py-2 !text-sm" value={im.alt} onChange={(e) => patch(i, { alt: e.target.value })} placeholder="Image description (alt text)" aria-label="Image description" />
            <input className="input !py-2 !text-sm" value={im.caption || ""} onChange={(e) => patch(i, { caption: e.target.value })} placeholder="Short caption (optional)" aria-label="Caption" />
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move image earlier">↑ Earlier</button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => move(i, 1)} disabled={i === list.length - 1} aria-label="Move image later">↓ Later</button>
              <button type="button" className="btn btn-danger btn-sm" onClick={() => { if (confirm("Remove this image? You still need to press Save.")) onChange(list.filter((_, k) => k !== i)); }}>Remove</button>
            </div>
          </div>
        </div>
      ))}
      <label className="btn btn-ghost btn-sm cursor-pointer">
        {busy ? "Uploading…" : list.length ? "Add more images" : "Add images"}
        <input type="file" accept="image/*" multiple className="sr-only" onChange={add} disabled={busy} />
      </label>
      <Err text={err} />
    </div>
  );
}

function FileField({ value, onChange, folder, kind, onBusy }: { value: string; onChange: (v: string) => void; folder: string; kind: "pdf" | "video" } & Common) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setErr(""); setBusy(true); onBusy(1);
    try { onChange(await uploadAny(f, folder, kind)); }
    catch (x: any) { setErr(x.message); }
    finally { setBusy(false); onBusy(-1); }
  }
  return (
    <div className="space-y-3">
      {value && (
        <p className="break-all text-sm">
          Current file: <a href={value} target="_blank" rel="noopener" className="text-accent underline">open it to check</a>
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <label className="btn btn-ghost btn-sm cursor-pointer">
          {busy ? "Uploading… please wait" : value ? `Replace ${kind === "pdf" ? "PDF" : "video"}` : `Upload ${kind === "pdf" ? "PDF" : "video file"}`}
          <input type="file" accept={kind === "pdf" ? "application/pdf" : "video/*"} className="sr-only" onChange={pick} disabled={busy} />
        </label>
        {value && <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange("")}>Remove</button>}
      </div>
      {kind === "video" && (
        <div>
          <label className="label">Or paste a video link</label>
          <input className="input" value={value} onChange={(e) => onChange(e.target.value.trim())} placeholder="https://www.youtube.com/watch?v=…" />
          <span className="help">YouTube and Google Drive links both work. For Drive, set sharing to "Anyone with the link".</span>
        </div>
      )}
      <Err text={err} />
    </div>
  );
}

export default function FieldInput({ f, value, onChange, onBusy }: { f: Field; value: any; onChange: (v: any) => void } & Common) {
  const id = `f-${f.key}`;
  const folder = f.folder || "misc";
  let input: React.ReactNode;
  switch (f.type) {
    case "textarea": input = <textarea id={id} className="input" rows={5} value={value || ""} onChange={(e) => onChange(e.target.value)} />; break;
    case "url": input = <input id={id} type="url" inputMode="url" className="input" value={value || ""} onChange={(e) => onChange(e.target.value.trim())} placeholder="https://" />; break;
    case "lines": input = <TextList id={id} value={value || []} onChange={onChange} sep={"\n"} />; break;
    case "tags": input = <TextList id={id} value={value || []} onChange={onChange} sep="," />; break;
    case "bool":
      input = (
        <label className="flex cursor-pointer items-center gap-3">
          <input id={id} type="checkbox" className="h-5 w-5 accent-[rgb(var(--accent))]" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          <span className="text-sm">{value ? "Yes" : "No"}</span>
        </label>
      );
      break;
    case "image": input = <ImageField value={value || null} onChange={onChange} folder={folder} onBusy={onBusy} />; break;
    case "gallery": input = <GalleryField value={value || []} onChange={onChange} folder={folder} onBusy={onBusy} />; break;
    case "file": input = <FileField value={value || ""} onChange={onChange} folder={folder} kind="pdf" onBusy={onBusy} />; break;
    case "video": input = <FileField value={value || ""} onChange={onChange} folder={folder} kind="video" onBusy={onBusy} />; break;
    default: input = <input id={id} className="input" value={value || ""} onChange={(e) => onChange(e.target.value)} />;
  }
  return (
    <div>
      <label htmlFor={id} className="label">{f.label}{f.required && <span className="text-red-500"> *</span>}</label>
      <span className="help mb-2">{f.help}</span>
      {input}
    </div>
  );
}
