import type { Prisma } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { comparisonsKey } from "../packages/db/prisma/learning-content/data-visualization/comparisons-data";
import { distributionsKey } from "../packages/db/prisma/learning-content/data-visualization/distributions-data";
import { encodingsKey } from "../packages/db/prisma/learning-content/data-visualization/encodings-data";
import {
  dataVisualizationId as id,
  galleryPrefix,
} from "../packages/db/prisma/learning-content/data-visualization/model";
import {
  galleryEntry,
  galleryIntro,
  galleryUnits,
  recipeBody,
} from "../packages/db/prisma/learning-content/data-visualization/python-gallery/curriculum";
import { p } from "../packages/db/prisma/learning-content/data-visualization/python-gallery/model";
import { readabilityKey } from "../packages/db/prisma/learning-content/data-visualization/readability-data";
import { relationshipsKey } from "../packages/db/prisma/learning-content/data-visualization/relationships-data";
import { timeSeriesKey } from "../packages/db/prisma/learning-content/data-visualization/time-series-data";

const marker = id + ":python-gallery-v1";
const bridges = [
  [encodingsKey, "ranked-bars"],
  [comparisonsKey, "paired-dots"],
  [distributionsKey, "violin"],
  [relationshipsKey, "scatter-groups"],
  [timeSeriesKey, "calendar-gaps"],
  [readabilityKey, "small-multiples"],
] as const;

export async function provisionDatavizPythonGallery(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const course = await tx.course.findUnique({
    where: { id },
    select: { isPublished: true, description: true, descriptionVi: true },
  });
  if (
    !course?.isPublished ||
    (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
  )
    return;
  const sequence = await courseSequence(tx, id);
  if (
    !bridges.every(([key]) => sequence.some(({ id }) => id === key)) ||
    sequence.some(({ id }) => id.startsWith(galleryPrefix))
  )
    throw new Error(
      "Unexpected Data Visualization sequence before Python gallery.",
    );
  const start =
    (
      await tx.module.aggregate({
        where: { courseId: id },
        _max: { order: true },
      })
    )._max.order ?? 0;
  for (const [i, unit] of galleryUnits.entries()) {
    const moduleId = galleryPrefix + unit.key;
    await tx.module.create({
      data: {
        id: moduleId,
        courseId: id,
        order: start + i + 1,
        title: unit.title[0],
        titleVi: unit.title[1],
        sessions: {
          create: [
            {
              id: moduleId + "-index",
              order: 1,
              type: "LESSON_EXPLORATION",
              estimatedMinutes: 8,
              title: "Chart index and approach",
              titleVi: "Danh mục biểu đồ và cách học",
              content: galleryIntro(unit, 0),
              contentVi: galleryIntro(unit, 1),
            },
            ...unit.recipes.map((item, index) => ({
              id: moduleId + "-" + item.key,
              order: index + 2,
              type: "LESSON_EXPLORATION" as const,
              title: item.title[0],
              titleVi: item.title[1],
              estimatedMinutes: 18,
              content: recipeBody(item, 0),
              contentVi: recipeBody(item, 1),
            })),
          ],
        },
      },
    });
  }
  for (const [moduleId, exampleKey] of bridges) {
    const row = await tx.session.findFirst({
      where: { moduleId, type: "LESSON_INTRODUCTION" },
      orderBy: { order: "asc" },
      select: { id: true, content: true, contentVi: true },
    });
    const item = galleryUnits.find((unit) =>
      unit.recipes.some(({ key }) => key === exampleKey),
    );
    const example = item?.recipes.find(({ key }) => key === exampleKey);
    if (!row?.content || !row.contentVi || !item || !example)
      throw new Error("Missing Data Visualization gallery bridge: " + moduleId);
    const href =
      "/courses/" +
      id +
      "/sessions/" +
      galleryPrefix +
      item.key +
      "-" +
      example.key;
    const bridge = (lang: 0 | 1) =>
      p("## Put the theory to work", "## Từ lý thuyết đến thực hành")[lang] +
      "\n\n" +
      p("After this section, try [", "Sau phần này, thử [")[lang] +
      example.title[lang] +
      "](" +
      href +
      ")" +
      p(
        " in the optional Python Plot Gallery. The recipe includes a runnable example, a variation and an explained solution.",
        " trong Thư viện biểu đồ Python tự chọn. Bài có ví dụ chạy được, một biến thể và lời giải thích.",
      )[lang];
    const saved = await tx.session.updateMany({
      where: row,
      data: {
        content: row.content + "\n\n" + bridge(0),
        contentVi: row.contentVi + "\n\n" + bridge(1),
      },
    });
    if (!saved.count)
      throw new Error("Concurrent Data Visualization lesson edit");
  }
  await tx.course.update({
    where: { id },
    data: {
      description:
        (course.description ?? "") +
        "\n\nThe optional Python Plot Gallery adds four Jupyter sections: amounts and scales, distributions (including violins), relationships and uncertainty, and time-series reporting.",
      descriptionVi:
        (course.descriptionVi ?? "") +
        "\n\nThư viện biểu đồ Python tự chọn có bốn phần Jupyter: số lượng và thang đo, phân bố (gồm violin), mối liên hệ và độ bất định, và báo cáo chuỗi thời gian.",
    },
  });
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: marker } });
  return {
    entry: galleryEntry,
    sections: galleryUnits.length,
    recipes: galleryUnits.reduce((n, u) => n + u.recipes.length, 0),
  };
}
