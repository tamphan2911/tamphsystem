import { isResearchField } from "./researchGallery/fields";

export function isPublicLearnPath(path: string) {
  const research = /^\/use-cases\/([a-z0-9-]+)\/[a-z0-9-]+$/.exec(path);
  return (
    path === "/" ||
    path === "/courses" ||
    path === "/programs/ecommerce" ||
    /^\/use-cases\/fintech\/theses\/[a-z0-9-]+$/.test(path) ||
    /^\/courses\/[^/]+$/.test(path) ||
    /^\/coming-soon\/[a-z0-9-]+$/.test(path) ||
    /^\/(?:docs|use-cases)(?:\/[a-z0-9-]+)?$/.test(path) ||
    (research !== null && isResearchField(research[1]!))
  );
}
