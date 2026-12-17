import { isResearchField } from "./researchGallery/fields";

export function isPublicLearnPath(path: string) {
  const research = /^\/use-cases\/([a-z0-9-]+)\/[a-z0-9-]+$/.exec(path);
  const thesis = /^\/use-cases\/([a-z0-9-]+)\/(?:theses|directions)\/[a-z0-9-]+$/.exec(path);
  return (
    path === "/" ||
    path === "/courses" ||
    path === "/programs/ecommerce" ||
    (thesis !== null && isResearchField(thesis[1]!)) ||
    /^\/use-cases\/business\/theses\/vn-(?:b2c-growth|mobile-storefront|checkout-infrastructure|audience-forecast|factory-share|visitor-demand|investment-rebound|network-investment)\/lab$/.test(path) ||
    /^\/use-cases\/economics\/theses\/vn-(?:income-catchup|trade-growth|industry-jobs|digital-growth)\/lab$/.test(path) ||
    /^\/use-cases\/(?:fintech|finance-banking)\/theses\/[a-z0-9-]+\/lab$/.test(path) ||
    /^\/courses\/[^/]+$/.test(path) ||
    /^\/coming-soon\/[a-z0-9-]+$/.test(path) ||
    /^\/(?:docs|use-cases)(?:\/[a-z0-9-]+)?$/.test(path) ||
    (research !== null && isResearchField(research[1]!))
  );
}
