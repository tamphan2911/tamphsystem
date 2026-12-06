export function isPublicLearnPath(path: string) {
  return (
    path === "/" ||
    path === "/courses" ||
    /^\/courses\/[^/]+$/.test(path) ||
    /^\/coming-soon\/[a-z0-9-]+$/.test(path) ||
    /^\/(?:docs|use-cases)(?:\/[a-z0-9-]+)?$/.test(path)
  );
}
