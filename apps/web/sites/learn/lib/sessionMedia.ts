import type { SessionType } from "@repo/db";
import { safeResourceUrl, videoEmbedUrl } from "./resources";

export function sessionMedia(session: {
  type: SessionType;
  videoUrl: string | null;
  resourceUrl: string | null;
}) {
  if (session.type === "LESSON_AUDIO") {
    const source = safeResourceUrl(session.resourceUrl);
    return source ? { source, player: "audio" as const } : null;
  }
  if (session.type !== "LESSON_VIDEO") return null;
  const video = safeResourceUrl(session.videoUrl);
  if (!video) return null;
  const embed = videoEmbedUrl(video);
  if (!embed) return { source: video, player: "video" as const };
  return {
    source: embed,
    player: embed.startsWith("https://player.vimeo.com/")
      ? ("vimeo" as const)
      : ("youtube" as const),
  };
}
