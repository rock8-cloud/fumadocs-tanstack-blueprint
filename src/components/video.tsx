export function Video({ src, title, poster }: { src: string; title: string; poster?: string }) {
  return (
    <video
      src={src}
      poster={poster}
      aria-label={title}
      controls
      playsInline
      preload="metadata"
      className="w-full rounded-xl border"
    />
  );
}
