import { readFile } from "node:fs/promises";
import path from "node:path";
import { auth } from "../../../../../auth";
import { isLearnAdmin } from "@/sites/learn/lib/adminAccess";

// Keep practice media out of /public and the public Next image optimizer.
export async function GET(_request: Request, { params }: { params: Promise<{ asset: string }> }) {
  const { asset } = await params;
  const userId = ((await auth())?.user as { id?: string } | undefined)?.id;
  if (
    !userId ||
    !(await isLearnAdmin(userId)) ||
    !/^(?:speaking\.webp|check\.mp3|(?:facts|attitude|discussion|stories|mock)-\d{1,2}\.mp3)$/.test(asset)
  )
    return new Response(null, { status: 404 });

  const file = await readFile(path.join(process.cwd(), "sites/learn/aptis-media", asset)).catch(() => null);
  if (!file) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": asset.endsWith(".mp3") ? "audio/mpeg" : "image/webp",
      "Cache-Control": "private, no-store",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  });
}
