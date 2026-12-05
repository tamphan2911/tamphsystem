export function safeResourceUrl(value?: string | null) {
  const input = value?.trim();
  if (!input) return undefined;
  if (input.startsWith("/")) {
    const base = "https://learning-hub.invalid";
    if (!URL.canParse(input, base)) return undefined;
    const url = new URL(input, base);
    return url.origin === base
      ? url.pathname + url.search + url.hash
      : undefined;
  }
  if (!URL.canParse(input)) return undefined;
  const url = new URL(input);
  return url.protocol === "https:" && !url.username && !url.password
    ? url.href
    : undefined;
}

export function videoEmbedUrl(value?: string) {
  if (!value || !URL.canParse(value)) return undefined;
  const url = new URL(value);
  if (
    [
      "youtube.com",
      "www.youtube.com",
      "www.youtube-nocookie.com",
      "youtu.be",
    ].includes(url.hostname)
  ) {
    const id =
      url.hostname === "youtu.be" ||
      url.pathname.startsWith("/embed/") ||
      url.pathname.startsWith("/shorts/")
        ? url.pathname.split("/").at(-1)
        : url.searchParams.get("v");
    return id && /^[\w-]{11}$/.test(id)
      ? `https://www.youtube-nocookie.com/embed/${id}`
      : undefined;
  }
  if (["vimeo.com", "player.vimeo.com"].includes(url.hostname)) {
    const id = url.pathname.split("/").filter(Boolean).at(-1);
    return id && /^\d+$/.test(id)
      ? `https://player.vimeo.com/video/${id}`
      : undefined;
  }
}
