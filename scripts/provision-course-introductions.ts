import type { Prisma } from "@prisma/client";
import {
  courseIntroductions,
  formatCourseIntroduction,
} from "../packages/db/prisma/learning-content/course-introductions";
import {
  macroCaseFirstDescription,
  macroeconomics,
} from "../packages/db/prisma/learning-content/macroeconomics";
import { microeconomics } from "../packages/db/prisma/learning-content/microeconomics";
import { pythonFinance } from "../packages/db/prisma/learning-content/python-finance";
import pythonFinanceVi from "../packages/db/prisma/learning-content/python-finance.vi.json";
import { researchMethods } from "../packages/db/prisma/learning-content/research-methods";
import { outlineFor } from "../packages/db/prisma/learning-content/uel/outlines";

type LegacyDescription = { description: string; descriptionVi: string };

const previous: Record<
  keyof typeof courseIntroductions,
  readonly LegacyDescription[]
> = {
  "introduction-to-python-in-finance": [
    {
      description: pythonFinance.description,
      descriptionVi: pythonFinanceVi.course.description,
    },
    {
      description:
        "Learn Python by working through finance problems one step at a time, from a first balance calculation to a desktop savings calculator. The eight-module course follows UEL's MIS1052 syllabus and includes worked examples, diagrams, browser labs, and timed exercises.",
      descriptionVi: pythonFinanceVi.course.description,
    },
  ],
  microeconomics: [
    microeconomics,
    {
      description:
        "A first-year course based on UEL’s ECO1001 syllabus. Learn scarcity, markets, consumer choice, production and costs, market power, and factor markets through worked calculations, guided practice, and interactive diagrams. Basic algebra is enough; no programming is required.",
      descriptionVi:
        "Khóa học năm nhất theo đề cương ECO1001 của Trường Đại học Kinh tế - Luật. Học khan hiếm, thị trường, lựa chọn tiêu dùng, sản xuất và chi phí, quyền lực thị trường và thị trường yếu tố qua bài tính có lời giải, thực hành có hướng dẫn và đồ thị tương tác. Chỉ cần đại số cơ bản, không cần lập trình.",
    },
  ],
  "macroeconomics-1": [macroeconomics, macroCaseFirstDescription],
  "research-methods-finance-banking": [researchMethods],
  "python-data-science": [
    {
      description:
        "Use your existing knowledge of Python variables, lists, and loops to profile data, filter arrays with NumPy, group rows with pandas, and audit a report. Compare worked examples with runnable practice and section quizzes. NumPy and pandas examples can be run in a local notebook.",
      descriptionVi:
        "Vận dụng kiến thức về biến, danh sách và vòng lặp Python để khảo sát dữ liệu, lọc mảng bằng NumPy, phân nhóm hàng với pandas và kiểm tra báo cáo. Khóa học có ví dụ có lời giải, bài thực hành chạy được và bài tập tính giờ. Có thể chạy ví dụ NumPy và pandas trong notebook cục bộ.",
    },
    {
      description:
        "Learn Python from scratch and master data science libraries like Pandas and NumPy.",
      descriptionVi:
        "Học Python từ đầu và làm quen với các thư viện khoa học dữ liệu như Pandas và NumPy.",
    },
  ],
  "data-mining": [outlineDescription("data-mining")],
  "financial-software-r": [outlineDescription("financial-software-r")],
  "financial-software-python": [
    outlineDescription("financial-software-python"),
  ],
  "machine-learning": [outlineDescription("machine-learning")],
  "basic-data-analysis": [outlineDescription("basic-data-analysis")],
};

function outlineDescription(id: string): LegacyDescription {
  const [description, descriptionVi] = outlineFor(id).description;
  return { description, descriptionVi };
}

export async function provisionFinanceCourseTitles(
  tx: Prisma.TransactionClient,
) {
  for (const [id, previous, previousVi] of [
    [
      "financial-software-python",
      "Financial Software II: Python for Finance",
      "Gói phần mềm ứng dụng trong tài chính 2: Python",
    ],
    [
      "financial-software-r",
      "Financial Software I: R for Finance",
      "Gói phần mềm ứng dụng trong tài chính 1: R",
    ],
  ] as const) {
    const course = await tx.course.findUnique({
      where: { id },
      select: { title: true, titleVi: true, updatedAt: true },
    });
    if (!course) continue;
    const [title, titleVi] = outlineFor(id).title;
    const data: Prisma.CourseUpdateManyMutationInput = {};
    if (course.title === previous) data.title = title;
    if (course.titleVi === previousVi || !course.titleVi)
      data.titleVi = titleVi;
    if (Object.keys(data).length)
      await tx.course.updateMany({
        where: { id, ...course },
        data: { ...data, updatedAt: course.updatedAt },
      });
  }
}

export async function provisionCourseIntroductions(
  tx: Prisma.TransactionClient,
) {
  for (const id of Object.keys(
    courseIntroductions,
  ) as (keyof typeof courseIntroductions)[]) {
    const course = await tx.course.findFirst({
      where:
        id === "python-data-science"
          ? { title: "Python for Data Science Masterclass" }
          : { id },
      select: {
        id: true,
        description: true,
        descriptionVi: true,
        updatedAt: true,
      },
    });
    if (!course) continue;
    const key = `course-introduction-v1:${course.id}`;
    if (await tx.learnProvisioning.findUnique({ where: { key } })) continue;

    // Only replace generated copy. Course descriptions remain editable in the admin console.
    const data: Prisma.CourseUpdateManyMutationInput = {};
    for (const [field, locale] of [
      ["description", 0],
      ["descriptionVi", 1],
    ] as const) {
      if (
        !course[field] ||
        previous[id].some((entry) => entry[field] === course[field])
      ) {
        data[field] = formatCourseIntroduction(courseIntroductions[id], locale);
      }
    }
    if (Object.keys(data).length) {
      const result = await tx.course.updateMany({
        where: {
          id: course.id,
          description: course.description,
          descriptionVi: course.descriptionVi,
        },
        data: { ...data, updatedAt: course.updatedAt },
      });
      if (!result.count) continue;
    }
    await tx.learnProvisioning.create({ data: { key } });
  }

  const guide = await tx.session.findUnique({
    where: { id: "microeconomics-review-source-guide" },
    select: { id: true, content: true, contentVi: true },
  });
  if (!guide) return;
  const content =
    guide.content
      ?.replace(
        "## Course map\n\nThis Learning Hub course follows the topics of UEL’s ECO1001 outline. Its original examples, figures, and quiz questions are for practice; they do not reproduce university exams or official grading.\n\n",
        "",
      )
      .replace(
        "For the Vietnamese textbooks listed in the syllabus, see",
        "For Vietnamese-language textbooks, see",
      ) ?? null;
  const contentVi =
    guide.contentVi
      ?.replace(
        "## Bản đồ khóa học\n\nKhóa học trên Learning Hub bám theo các chủ đề của đề cương ECO1001, Trường Đại học Kinh tế - Luật. Ví dụ, hình và câu hỏi được soạn riêng để thực hành, không sao chép đề thi hay quy chế chấm điểm của trường.\n\n",
        "",
      )
      .replace(
        "Giáo trình tiếng Việt nêu trong đề cương gồm",
        "Giáo trình tiếng Việt gồm",
      ) ?? null;
  if (content !== guide.content || contentVi !== guide.contentVi) {
    await tx.session.updateMany({
      where: {
        id: guide.id,
        content: guide.content,
        contentVi: guide.contentVi,
      },
      data: { content, contentVi },
    });
  }
}
