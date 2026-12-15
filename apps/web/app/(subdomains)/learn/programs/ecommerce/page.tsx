import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { prisma } from "@repo/db";
import { curriculumReferences, ecommercePreparation, ecommerceRoadmap } from "@repo/db/prisma/learning-content/ecommerce/roadmap";
import { catalogHref, programs } from "@/sites/learn/lib/courseCatalog";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { localized } from "@/sites/learn/lib/language";

export const dynamic = "force-dynamic";

export default async function EcommerceRoadmapPage() {
  const language = await getLearnLanguage();
  const vi = language === "vi";
  const coreIds = ecommerceRoadmap.flatMap((stage) => stage.courses.map(({ id }) => id));
  const preparation = Object.entries(ecommercePreparation);
  const published = await prisma.course.findMany({
    where: { isPublished: true, programs: { has: "ECOMMERCE" }, id: { in: [...coreIds, ...preparation.map(([id]) => id)] } },
    select: { id: true, title: true, titleVi: true },
  });
  const courses = new Map(published.map((course) => [course.id, course]));
  const coreCount = coreIds.filter((id) => courses.has(id)).length;
  const availablePreparation = preparation.flatMap(([id, description]) => {
    const course = courses.get(id);
    return course ? [{ course, description }] : [];
  });
  return (
    <div className="mx-auto max-w-[72rem] pb-14 pt-6 sm:pt-10">
      <Link href={catalogHref("all", "", undefined, "grid", { program: "ECOMMERCE" })} className="learn-action inline-flex items-center gap-2 rounded-md py-1 text-[14px] text-learn-accent"><ArrowLeft aria-hidden="true" size={16} />{vi ? "Khóa học theo chương trình" : "Program courses"}</Link>
      <header className="max-w-3xl pb-6 pt-5">
        <p className="mb-2 text-[14px] font-semibold text-learn-accent">{vi ? "Chương trình đào tạo" : "Training program"}</p>
        <h1 className="text-[34px] font-light leading-tight sm:text-[46px]">{programs.ECOMMERCE[language]}</h1>
        <p className="mt-3 leading-7 text-learn-muted">{vi ? "Lộ trình trên Learn dành cho người học muốn thiết kế, vận hành và đo lường hoạt động bán hàng số tại Việt Nam. Đây không phải chương trình cấp bằng đại học." : "A Learn pathway for designing, operating and measuring digital commerce in Vietnam. It is not an accredited university degree."}</p>
        <p className="mt-3 text-[14px] font-medium text-learn-accent">{vi ? `${coreCount} khóa học chuyên ngành đã mở` : `${coreCount} specialist ${coreCount === 1 ? "course" : "courses"} available`}</p>
      </header>
      <ol className="divide-y divide-learn-border border-y border-learn-border">
        {ecommerceRoadmap.map((stage, i) => (
          <li key={stage.en} className="grid gap-4 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] md:gap-8">
            <div className="min-w-0">
              <h2 className="text-[21px] font-semibold">{i + 1}. {stage[language]}</h2>
              <p className="mt-2 text-[14px] leading-6 text-learn-muted">{stage.goal[language]}</p>
            </div>
            <ul className="divide-y divide-learn-border rounded-lg border border-learn-border bg-learn-panel">
              {stage.courses.map((item) => {
                const course = courses.get(item.id);
                return <li key={item.id}>{course ? (
                  <Link href={`/courses/${course.id}`} className="learn-action flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-[14px] font-medium hover:bg-learn-hover hover:text-learn-accent"><span>{localized(language, course.title, course.titleVi)}</span><ArrowRight aria-hidden="true" size={16} className="shrink-0 text-learn-accent" /></Link>
                ) : (
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-3 py-2.5 text-[14px]"><span>{item[language]}</span><span className="text-[12px] text-learn-muted">{vi ? "Chưa mở" : "Not yet open"}</span></div>
                )}</li>;
              })}
            </ul>
          </li>
        ))}
      </ol>
      {availablePreparation.length > 0 && (
        <section className="max-w-3xl pt-7" aria-labelledby="ecommerce-preparation">
          <h2 id="ecommerce-preparation" className="text-[21px] font-semibold">{vi ? "Kiến thức bổ trợ (tự chọn)" : "Optional preparation"}</h2>
          <ul className="mt-2 divide-y divide-learn-border">
            {availablePreparation.map(({ course, description }) => (
              <li key={course.id} className="py-2.5 text-[14px] leading-6">
                <Link href={`/courses/${course.id}`} className="learn-action inline-flex items-center gap-2 rounded-md font-medium text-learn-accent hover:underline">{localized(language, course.title, course.titleVi)}<ArrowRight aria-hidden="true" size={14} className="shrink-0" /></Link>
                <p className="text-learn-muted">{description[language]}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="max-w-3xl pt-7" aria-labelledby="curriculum-references">
        <h2 id="curriculum-references" className="text-[21px] font-semibold">{vi ? "Chương trình tham khảo" : "Curriculum references"}</h2>
        <ul className="mt-2 divide-y divide-learn-border">
          {curriculumReferences.map((source) => (
            <li key={source.url} className="py-2.5 text-[14px] leading-6"><a href={source.url} className="learn-action inline-flex items-center gap-2 rounded-md font-medium text-learn-accent hover:underline">{source[language]} <ExternalLink aria-hidden="true" size={13} className="shrink-0" /></a><p className="text-learn-muted">{source.use[language]}</p></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
