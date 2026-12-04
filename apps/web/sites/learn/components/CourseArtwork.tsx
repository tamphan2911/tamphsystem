import Image from "next/image";
import { BookOpen } from "lucide-react";

function imageSource(thumbnail?: string | null) {
  if (!thumbnail) return undefined;
  if (thumbnail.startsWith("/") && !thumbnail.startsWith("//"))
    return thumbnail;
  try {
    const url = new URL(thumbnail);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return undefined;
  }
}

export function CourseArtwork({
  thumbnail,
  className = "",
}: {
  thumbnail?: string | null;
  className?: string;
}) {
  const src = imageSource(thumbnail);

  return (
    <div
      aria-hidden="true"
      className={`relative isolate grid place-items-center overflow-hidden bg-learn-raised ${className}`}
    >
      <div className="learn-blueprint absolute inset-0" />
      <div className="relative grid size-16 place-items-center rounded-lg border border-learn-accent/40 bg-learn-hover text-learn-accent">
        <BookOpen className="size-8" strokeWidth={1.35} />
      </div>
      {src && (
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, 400px"
          className="object-cover"
        />
      )}
    </div>
  );
}
