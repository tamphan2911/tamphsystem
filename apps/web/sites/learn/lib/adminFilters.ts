export type AdminSearchParams = Record<string, string | string[] | undefined>;

export function adminValue(raw: unknown, max = 120) {
  return typeof raw === "string" ? raw.trim().slice(0, max) : "";
}

export function adminHref(
  path: string,
  values: Record<string, string | number | undefined>,
) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(values)) {
    if (value !== undefined && value !== "") params.set(name, String(value));
  }
  return params.size ? `${path}?${params}` : path;
}

export const adminSearchKey = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .replace(/đ/g, "d");
