import { isResearchField } from "./researchGallery/fields";

export function isPublicResearchGalleryFile(path: string) {
  return path === "/course-materials/research-gallery/vietnam-findex-payments.py";
}

export function isPublicLearnPath(path: string) {
  const research = /^\/use-cases\/([a-z0-9-]+)\/[a-z0-9-]+$/.exec(path);
  return (
    path === "/" ||
    path === "/courses" ||
    /^\/courses\/[^/]+$/.test(path) ||
    /^\/coming-soon\/[a-z0-9-]+$/.test(path) ||
    /^\/(?:docs|use-cases)(?:\/[a-z0-9-]+)?$/.test(path) ||
    (research !== null && isResearchField(research[1]!))
  );
}
