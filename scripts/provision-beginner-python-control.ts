import { Prisma } from "@prisma/client";
import {
  controlAndFunctionReadings,
  controlReadingBody,
  type ControlTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/control-audit";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const prefix = "python-finance-";
const stock: Record<ControlTopic, string> = {
  "control-if-else":
    "87159337bb074622b5cdf8903ea90c1fb59214c07addc659a43b07d47239163b",
  "control-compound-nested-rules":
    "6b702172549a05b4e0c8e17b0700f22c130b35aa407e902ff68a4e932e424c21",
  "control-for-accumulate":
    "a720dbdd2d6026b207e0ca2c12d75fb13d75800e5596472ef0ec3735bf416778",
  "control-while-target":
    "23e636499394e517d2e2a18c45ccb7359f4b701b923733ab879cb12f3856b4be",
  "control-loop-control":
    "d266967077b2102a8bf048776e690bfec5279058a469e4aa39eafbbc85de663f",
  "functions-define-and-call":
    "756057440baebf361f52e85036bd05b6c0261aa1173e2cef9443089c584d3061",
  "functions-trace-function":
    "295b6324c1292df9957881451fbe9d9d8839c44e9d97a75449063cc30b46a7fc",
  "functions-scope-defaults":
    "bd8c4610e2d692e477787e75d62b65b79018702c6490c3957fd7628f9a240cc4",
  "functions-utility-functions":
    "e6c7039af1f6f32a611e3f9a61ba8b97f75f623c6887b8ec4828f38f103a54cf",
  "functions-lambda-and-recursion":
    "015f18931cb9fef174263070211d1fdcdb377a61a877f8874cb8d026c7f6818a",
};

export async function provisionBeginnerPythonControl(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    type: "LESSON_TEXT",
    module: { courseId: beginnerPythonCourseId },
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((key) => prefix + key) },
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  let adjusted = 0;
  for (const row of rows) {
    const key = row.id.slice(prefix.length) as ControlTopic;
    if (lessonContentFingerprint(row) !== stock[key]) continue;
    const { completionCheck, ...before } = row;
    const [title, titleVi] = controlAndFunctionReadings[key].title;
    const changed = await tx.session.updateMany({
      where: {
        ...scope,
        ...before,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        title,
        titleVi,
        content: controlReadingBody(key, 0),
        contentVi: controlReadingBody(key, 1),
      },
    });
    adjusted += changed.count;
  }
  return adjusted;
}
