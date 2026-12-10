import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import {
  courseIntroductions,
  formatCourseIntroduction,
} from "../packages/db/prisma/learning-content/course-introductions";
import { pythonFinance } from "../packages/db/prisma/learning-content/python-finance";
import {
  pythonNotebookWorkflow,
  pythonSetupBody,
  pythonSetupTitles,
} from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-setup";

const guidance = [
  pythonNotebookWorkflow[0] +
    " See the [Anaconda installation guide](https://www.anaconda.com/docs/getting-started/installation) if this is your first local setup.",
  pythonNotebookWorkflow[1] +
    " Nếu đây là lần đầu cài trên máy, xem [hướng dẫn cài Anaconda](https://www.anaconda.com/docs/getting-started/installation).",
] as const;

const stockGuides = [
  [
    "financial-software-python",
    "financial-software-python-python-environment-concept",
    "fefd35661da10e2085fd93583733269a02b3b9d8645ea22d38c9d71e7ee431e1",
  ],
  [
    "machine-learning",
    "machine-learning-learning-learning-brief",
    "af2856db7de280fa941df5711735d8355de898c528b9b2e6036fb6a1b04659f7",
  ],
  [
    "large-scale-data-analytics",
    "large-scale-data-analytics-sql-and-exploration-notebook-check-scan-coverage",
    "b09c597a5136e0fcb4f9682a23159f697ed8d213eaa2a007c1d7c6eb73bdd0f3",
  ],
] as const;

const oldSetup =
  "Install Python 3 and confirm the installation with python --version (or python3 --version). In PyCharm, create a project, select its Python interpreter, and add a file named balance.py. Keep each lab in a separate file so it can be run and checked independently. The Learning Hub editor is ready for the browser labs.";
const newSetup =
  "Use Jupyter Notebook through Anaconda Navigator for local Python practice. The setup lesson shows how to launch a kernel, open the starter notebook and rerun it cleanly. Use the Learning Hub editor for browser-graded labs.";
const oldDesktop =
  "Tkinter is a desktop GUI toolkit. Run the interface example with desktop Python in PyCharm. Use Learning Hub to test the pure Python calculation behind the interface.";
const newDesktop =
  "Tkinter is a desktop GUI toolkit. Test pure calculations in Jupyter Notebook or Learning Hub. Run the interface as a local .py script from a terminal, VS Code or PyCharm.";

const fingerprint = (en: string, vi: string) =>
  createHash("sha256")
    .update(JSON.stringify([en, vi]))
    .digest("hex");

export async function provisionPythonWorkspace(tx: Prisma.TransactionClient) {
  const intro = await tx.course.findUnique({
    where: { id: pythonFinance.id },
    select: { id: true, title: true, titleVi: true, updatedAt: true },
  });
  if (intro) {
    const data: Prisma.CourseUpdateManyMutationInput = {};
    if (intro.title === "Introduction to Python in Finance")
      data.title = pythonFinance.title;
    if (!intro.titleVi || intro.titleVi === "Nhập môn Python trong tài chính")
      data.titleVi = "Nhập môn Python";
    if (Object.keys(data).length)
      await tx.course.updateMany({
        where: intro,
        data: { ...data, updatedAt: intro.updatedAt },
      });
  }

  for (const key of [
    "introduction-to-python-in-finance",
    "financial-software-python",
    "machine-learning",
    "python-data-science",
  ] as const) {
    const course = await tx.course.findFirst({
      where:
        key === "python-data-science"
          ? { title: "Python for Data Science Masterclass" }
          : { id: key },
      select: {
        id: true,
        description: true,
        descriptionVi: true,
        updatedAt: true,
      },
    });
    if (!course) continue;
    const guide = courseIntroductions[key];
    const data: Prisma.CourseUpdateManyMutationInput = {};
    for (const [field, lang] of [
      ["description", 0],
      ["descriptionVi", 1],
    ] as const) {
      if (course[field] !== formatCourseIntroduction(guide, lang)) continue;
      const original = guide.preparation[lang]
        .replace("Introduction to Python in Finance", "Introduction to Python")
        .replace("Nhập môn Python trong tài chính", "Nhập môn Python");
      const preparation = [...guide.preparation];
      preparation[lang] = original + "\n\n" + guidance[lang];
      data[field] = formatCourseIntroduction(
        { ...guide, preparation: [preparation[0]!, preparation[1]!] },
        lang,
      );
    }
    if (Object.keys(data).length)
      await tx.course.updateMany({
        where: course,
        data: { ...data, updatedAt: course.updatedAt },
      });
  }

  const setup = await tx.session.findFirst({
    where: {
      id: "python-finance-setup-desktop-setup",
      type: "LESSON_DOCUMENT",
      module: { courseId: pythonFinance.id },
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
    },
  });
  if (
    setup?.title === "Set up Python and PyCharm" &&
    setup.titleVi === "Thiết lập Python và PyCharm" &&
    setup.content &&
    setup.contentVi &&
    fingerprint(setup.content, setup.contentVi) ===
      "484c413ec8f03f82cd84a923ad58d69bfb50ec353e2bee18e089d0238c7cbe71"
  ) {
    await tx.session.updateMany({
      where: setup,
      data: {
        title: pythonSetupTitles[0],
        titleVi: pythonSetupTitles[1],
        content: pythonSetupBody[0],
        contentVi: pythonSetupBody[1],
        ...(setup.estimatedMinutes === 20 && { estimatedMinutes: 30 }),
      },
    });
  }

  const desktopReferences = await tx.session.findMany({
    where: {
      type: "LESSON_TEXT",
      module: { courseId: pythonFinance.id },
      content: { contains: "PyCharm" },
    },
    select: { id: true, content: true, title: true },
  });
  for (const row of desktopReferences) {
    const content =
      row.id === "python-finance-tkinter-desktop-and-events"
        ? row.content?.replace(
            "The browser supports the calculation labs but cannot open a Tk desktop window. Try the interface examples in your local PyCharm project.",
            "Test the calculation in Jupyter Notebook or Learning Hub, then run the interface as a local .py script from a terminal, VS Code or PyCharm.",
          )
        : row.title === "Getting started with Python"
          ? row.content?.replace(oldSetup, newSetup)
          : row.title === "Designing a Tkinter interface"
            ? row.content?.replace(oldDesktop, newDesktop)
            : undefined;
    if (content && content !== row.content)
      await tx.session.updateMany({ where: row, data: { content } });
  }

  for (const [courseId, id, stock] of stockGuides) {
    const row = await tx.session.findFirst({
      where: { id, module: { courseId } },
      select: { id: true, content: true, contentVi: true },
    });
    if (
      !row?.content ||
      !row.contentVi ||
      fingerprint(row.content, row.contentVi) !== stock
    )
      continue;
    const note = [
      "## Local Python workspace\n\n",
      "## Môi trường chạy Python trên máy\n\n",
    ] as const;
    const analytics = courseId === "large-scale-data-analytics";
    const revise = (body: string, lang: 0 | 1) =>
      analytics
        ? body
            .replace("jupyterlab==4.4.10", "notebook ipykernel")
            .replace("python -m jupyterlab", "jupyter notebook")
            .replace(
              lang === 0
                ? "## How it works\n\n"
                : "## Cơ chế và cách áp dụng\n\n",
              (heading) => heading + guidance[lang] + "\n\n",
            )
        : body + "\n\n" + note[lang] + guidance[lang];
    await tx.session.updateMany({
      where: row,
      data: {
        content: revise(row.content, 0),
        contentVi: revise(row.contentVi, 1),
      },
    });
  }
}
