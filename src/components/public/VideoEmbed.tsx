import { videoInfo } from "@/lib/utils";

// Shows a demo video from a YouTube link, a Google Drive link or an uploaded file.
export default function VideoEmbed({ url, title }: { url?: string; title: string }) {
  const v = videoInfo(url);
  if (!v) return null;
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-line bg-black">
      {v.kind === "file" ? (
        <video src={v.src} controls preload="metadata" playsInline className="h-full w-full" />
      ) : (
        <iframe src={v.src} title={`${title} demo video`} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen className="h-full w-full" />
      )}
    </div>
  );
}
