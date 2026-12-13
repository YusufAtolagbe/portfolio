"use client";
import { browserClient } from "@/lib/supabase/browser";

export const MAX_MB = 50;

/** Shrinks a photo in the browser (max 1600 px wide, WebP or JPEG) before it is uploaded. */
export async function resizeImage(file: File, maxW = 1600): Promise<{ blob: Blob; ext: string }> {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" } as any);
  const scale = Math.min(1, maxW / bmp.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  const toBlob = (type: string, q: number) => new Promise<Blob | null>((res) => canvas.toBlob(res, type, q));
  let blob = await toBlob("image/webp", 0.82);
  if (blob && blob.type === "image/webp") return { blob, ext: "webp" };
  blob = await toBlob("image/jpeg", 0.85);
  if (!blob) throw new Error("This image could not be processed. Try a JPG or PNG photo.");
  return { blob, ext: "jpg" };
}

async function put(folder: string, ext: string, body: Blob, contentType: string) {
  const db = browserClient();
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await db.storage.from("media").upload(path, body, { contentType, cacheControl: "31536000" });
  if (error) throw new Error(error.message.includes("exceeded") ? tooBig(body.size) : `Upload failed: ${error.message}`);
  return db.storage.from("media").getPublicUrl(path).data.publicUrl;
}

const tooBig = (bytes: number) =>
  `This file is ${(bytes / 1048576).toFixed(1)} MB, but the limit is ${MAX_MB} MB. Please use a smaller file or, for videos, paste a YouTube or Google Drive link instead.`;

export async function uploadImage(file: File, folder: string) {
  if (!file.type.startsWith("image/")) throw new Error("Please choose a picture (JPG, PNG or WebP).");
  const { blob, ext } = await resizeImage(file);
  return put(folder, ext, blob, blob.type);
}

export async function uploadAny(file: File, folder: string, kind: "video" | "pdf") {
  if (file.size > MAX_MB * 1048576) throw new Error(tooBig(file.size));
  if (kind === "video" && !file.type.startsWith("video/")) throw new Error("Please choose a video file (MP4 works best).");
  if (kind === "pdf" && file.type !== "application/pdf") throw new Error("Please choose a PDF file.");
  const ext = (file.name.split(".").pop() || (kind === "pdf" ? "pdf" : "mp4")).toLowerCase().replace(/[^a-z0-9]/g, "");
  return put(folder, ext, file, file.type);
}
