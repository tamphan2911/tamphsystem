import type { Text } from "../coding-companions";
import type { ReadingPractice } from "../reading-structure";

export const ethicsId = "professional-ethics-in-the-enterprise";
export const ethicsCapstoneId = `${ethicsId}-compliance-program`;
export const p = (en: string, vi: string): Text => [en, vi];
export const ethicsTitle = p("Code of Professional Ethics in the Enterprise", "Quy chuẩn đạo đức nghề nghiệp tại doanh nghiệp");
export const ethicsBook = {
  author: "Stephen M. Byars and Kurt Stanberry",
  title: "Business Ethics",
  edition: p("OpenStax, 2018 original edition", "OpenStax, ấn bản gốc năm 2018"),
  url: "https://openstax.org/details/books/business-ethics",
};
const book = "https://openstax.org/books/business-ethics/pages/";
export const refs = {
  vnba: "https://vnba.org.vn/vi/page/bo-chuan-muc-dao-duc-nghe-nghiep.htm",
  cfa: "https://www.cfainstitute.org/standards/professionals/code-ethics-standards",
  bounded: "https://ethicsunwrapped.utexas.edu/glossary/bounded-ethicality",
  privacy: "https://congbao.chinhphu.vn/tai-ve-van-ban-so-91-2025-qh15-45578-57730?format=pdf#page=15",
  privacyRule: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/356-nd.signed.pdf",
  cyber: "https://vanban.chinhphu.vn/?docid=216499&pageid=27160",
  ai: "https://congbao.chinhphu.vn/van-ban/luat-so-134-2025-qh15-468694.htm",
  aiRule: "https://vanban.chinhphu.vn/?docid=218029&pageid=27160",
  nist: "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
  consumer: "https://vanban.chinhphu.vn/?docid=208363&pageid=27160",
  securities: "https://congbao.chinhphu.vn/van-ban/van-ban-hop-nhat-so-102-vbhn-vpqh-469444/64580.htm",
  crypto: "https://vanban.chinhphu.vn/?docid=215249&pageid=27160",
  payment: "https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-52-2024-nd-cp-41938/50259.htm",
  aml: "https://congbao.chinhphu.vn/van-ban/van-ban-hop-nhat-so-159-2026-vbhn-lq-vpqh-470656.htm",
  corruption: "https://congbao.chinhphu.vn/van-ban/van-ban-hop-nhat-so-65-vbhn-vpqh-469195/63740.htm",
  wells: "https://www.consumerfinance.gov/archive/newsroom/consumer-financial-protection-bureau-fines-wells-fargo-100-million-widespread-illegal-practice-secretly-opening-unauthorized-accounts/",
  wb: "https://documents1.worldbank.org/curated/en/515771621921739154/pdf/Consumer-Risks-in-Fintech-New-Manifestations-of-Consumer-Risks-and-Emerging-Regulatory-Approaches-Policy-Research-Paper.pdf",
};
export const ethicsReadingRoot = "/course-materials/further-reading/ethics-";

export function chapter(chapterNumber: number, section: string, label: Text, path: string, first: number, last: number, focus: Text) {
  return { chapterNumber, section, label, source: book + path, first, last, focus };
}
export type Source = readonly [label: Text, url: string];
export type Lesson = { key: string; title: Text; theory: Text; mechanism: Text; boundary: Text; check: ReadingPractice; sources?: readonly Source[]; table?: Text };
export const lesson = (key: string, title: Text, theory: Text, mechanism: Text, boundary: Text, questionAnswer: ReadingPractice, sources?: readonly Source[], table?: Text): Lesson => ({ key, title, theory, mechanism, boundary, check: questionAnswer, sources, table });
export type EthicsSection = {
  key: string; title: Text; objective: Text; reading: ReturnType<typeof chapter>; bookPractice: Text;
  lessons: readonly Lesson[]; workshop: { title: Text; method: Text; case: Text; task: Text; answer: Text };
  transfer: ReadingPractice;
};
export const ethicsModuleId = (key: string) => `${ethicsId}-${key}`;
export const ethicsSessionId = (key: string, part: string) => `${ethicsModuleId(key)}-${part}`;
export const ethicsReadHref = (key: string) => `${ethicsReadingRoot}openstax-${key}.pdf`;
export const ethicsLessonHref = (key: string, part: string) => `/courses/${ethicsId}/sessions/${ethicsSessionId(key, part)}`;
export const sourcesText = (sources: readonly Source[], l: 0 | 1) => sources.map(([name, url]) => `- ${name[l]}. [Source](${url}).`).join("\n");
