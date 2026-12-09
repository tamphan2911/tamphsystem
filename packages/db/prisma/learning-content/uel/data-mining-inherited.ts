import { independentPractice } from "../reading-structure";
import { dataMiningModules } from "./data-mining";
import { miningAnalysis } from "./data-mining-inherited-analysis";
import { miningEvaluation } from "./data-mining-inherited-evaluation";
import { miningFoundations } from "./data-mining-inherited-foundations";
import { miningSources } from "./data-mining-inherited-sources";
import type { MiningMiniLab } from "./data-mining-inherited-types";
import {
  miningReadings,
  naturalMiningVietnamese,
} from "./data-mining-readings";

const cases: Readonly<Record<string, MiningMiniLab>> = {
  ...miningFoundations,
  ...miningAnalysis,
  ...miningEvaluation,
  ...miningSources,
};
const tracks = ["concept", "worked", "practice"] as const;

export function miningInheritedUpdates() {
  return dataMiningModules.flatMap(({ key, topics }) =>
    topics.flatMap((topic) => {
      const stem = key + "-" + topic.key;
      const lab = cases[stem];
      if (!lab) return [];
      const reading = miningReadings[stem + "-concept"];
      const title = (lang: 0 | 1, track: (typeof tracks)[number]) =>
        (track === "worked"
          ? lang
            ? "Ví dụ có lời giải: "
            : "Worked example: "
          : track === "practice"
            ? lang
              ? "Bài thực hành: "
              : "Apply: "
            : "") + topic.title[lang];
      const body = (lang: 0 | 1, track: (typeof tracks)[number]) => {
        const boundary = lang
          ? naturalMiningVietnamese(topic.boundary[1])
          : topic.boundary[0];
        if (track === "worked")
          return [
            lang ? "## Dữ liệu tình huống" : "## Case inputs",
            lab.inputs[lang],
            lang ? "## Từ dữ liệu đến kết quả" : "## From inputs to result",
            lab.walkthrough[lang],
          ].join("\n\n");
        if (track === "practice")
          return independentPractice([lab.task, lab.solution], lang);
        return [
          lang ? "## Khái niệm" : "## Concept",
          lang
            ? naturalMiningVietnamese(topic.definition[1])
            : topic.definition[0],
          lang ? "## Cách áp dụng" : "## Apply the method",
          lab.method[lang],
          lang ? "## Giới hạn" : "## Limits",
          boundary,
          ...(reading
            ? [
                lang ? "## Đọc thêm (tiếng Anh)" : "## Related reading",
                `[${reading[0]}](${reading[1]}). ${reading[2][lang]}`,
              ]
            : []),
        ].join("\n\n");
      };
      return tracks.map((track) => ({
        id: "data-mining-" + stem + "-" + track,
        title: title(0, track),
        titleVi: title(1, track),
        content: body(0, track),
        contentVi: body(1, track),
        estimatedMinutes:
          track === "concept" ? 8 : track === "worked" ? 10 : 12,
      }));
    }),
  );
}
