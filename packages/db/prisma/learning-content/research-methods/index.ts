import { bilingual, note, type EconomicsSession } from "../economics-sessions";
import { foundations, design, measurement, methods } from "./core";
import { analysis, writing } from "./analysis-writing";
import { search, endNote } from "./search-endnote";
import { journals } from "./journals";
import { endNoteVideos, scholarVideo, workshops } from "./workshops";
import { researchQuestionBank, type ResearchKey } from "./bank";
import { researchScope, researchScopeBody } from "./design-scope";

export const researchMethods = {
  id: "research-methods-finance-banking",
  title: "Research Methods in Finance and Banking",
  titleVi: "Phương pháp nghiên cứu khoa học trong tài chính – ngân hàng",
  level: "INTERMEDIATE" as const,
  learnIcon: "research-methods",
  description:
    "A UEL syllabus-based course for undergraduate finance, banking, and FinTech students. Design an answerable study, measure and analyze evidence, and defend a written research brief. Practice academic search, EndNote citations, and journal verification using worked cases and downloadable templates. Basic economics and introductory corporate finance are recommended.",
  descriptionVi:
    "Khóa học theo đề cương UEL cho sinh viên tài chính, ngân hàng và FinTech. Thiết kế nghiên cứu trả lời được, đo lường và phân tích bằng chứng, rồi bảo vệ báo cáo. Thực hành tìm bài học thuật, trích dẫn EndNote và xác minh tạp chí qua tình huống có lời giải và mẫu tải về. Nên có kiến thức kinh tế và tài chính doanh nghiệp cơ bản.",
};

const mix = note(
  "mix-lab",
  [
    "Lab: change group mix, keep within-group rates fixed",
    "Thực hành: đổi cơ cấu, giữ tỷ lệ trong nhóm",
  ],
  [
    "The figures are synthetic, not from real borrowers. In both risk strata, borrowers who received reminders have rates 10 percentage points higher. The comparison group is 20% high-risk. Change the high-risk share in the reminder group and track the pooled rate.\n\n::research-mix\n\nAt 70% high-risk, compare 55% with 70%. Now set the share to 20% and check the difference returns to +10 points. This is a composition effect (Simpson’s paradox), not evidence that reminders causally help or harm. Explain what confounders remain even after risk is grouped.",
    "Số liệu giả định, không phải người vay thật. Trong cả hai nhóm rủi ro, người nhận nhắc có tỷ lệ cao hơn 10 điểm phần trăm. Nhóm so sánh có 20% rủi ro cao. Đổi tỷ lệ rủi ro cao trong nhóm nhận nhắc và theo dõi tỷ lệ gộp.\n\n::research-mix\n\nỞ 70% rủi ro cao, so 55% với 70%. Đặt lại tỷ lệ 20% và kiểm tra chênh lệch trở về +10 điểm. Đây là tác động thành phần (nghịch lý Simpson), không chứng minh nhắc có lợi hay hại theo nhân quả. Giải thích nhiễu nào còn lại sau phân nhóm.",
  ],
  [
    "At equal 20% high-risk shares, which group has the higher pooled rate?",
    "Khi cùng có 20% rủi ro cao, nhóm nào tỷ lệ gộp cao hơn?",
  ],
  [
    ["Reminder group", "Nhóm có nhắc"],
    ["Comparison group", "Nhóm không nhắc"],
    ["Rates are exactly equal", "Hai tỷ lệ đúng bằng nhau"],
  ],
  { workshop: true, minutes: 17 },
);
const mixLab: EconomicsSession = { ...mix, type: "LESSON_INTERACTIVE" };

const sections = [
  foundations,
  design,
  search,
  endNote,
  measurement,
  methods,
  analysis,
  journals,
  writing,
];

export function buildResearchMethods() {
  return sections.map(({ key, title, lessons }, sectionIndex) => {
    const researchKey = key as ResearchKey;
    const instructions = lessons.map(
      ([id, name, explanation, example, check, answers], i) => {
        const choices = [...answers];
        const correct = (i + sectionIndex) % choices.length;
        const scope = key === "design" && id === "scope";
        [choices[0], choices[correct]] = [choices[correct]!, choices[0]!];
        return note(
          id,
          name,
          bilingual((lang) =>
            scope
              ? researchScopeBody(lang)
              : [
                  ...(key === "foundations" && i === 0
                    ? [
                        lang
                          ? "**Về khóa học:** Đây là nội dung học và bài luyện trên Learning Hub, không thay thế lịch học hay cách tính điểm chính khóa của UEL."
                          : "**About this course:** Learning Hub lessons and practice exams do not replace UEL's official course schedule or grading.",
                      ]
                    : []),
                  explanation[lang],
                  lang ? "## Ví dụ áp dụng" : "## Worked example",
                  example[lang],
                ].join("\n\n"),
          ),
          check,
          choices,
          {
            correct,
            minutes: 12,
            explanation: scope ? researchScope.explanation : undefined,
          },
        );
      },
    );
    if (key === "search") instructions.splice(2, 0, scholarVideo);
    if (key === "endnote") {
      const main = endNoteVideos[0]!;
      instructions.splice(1, 0, {
        ...main,
        content:
          main.content +
          "\n\n[Optional macOS walkthrough](https://www.youtube.com/watch?v=sgY3j7Kd5f8).",
        contentVi:
          main.contentVi +
          "\n\n[Video macOS tùy chọn (tiếng Anh)](https://www.youtube.com/watch?v=sgY3j7Kd5f8).",
      });
    }
    if (key === "analysis") instructions.splice(3, 0, mixLab);
    const workshop = workshops[researchKey];
    // Tools workshops follow the complete workflow; core workshops break up the readings.
    instructions.splice(
      ["search", "endnote", "journals", "writing"].includes(key)
        ? instructions.length
        : 2,
      0,
      workshop,
    );
    return {
      key: researchKey,
      title,
      sessions: instructions,
      questions: researchQuestionBank(researchKey, "practice"),
    };
  });
}

export const researchPracticeInstructions = {
  content:
    "Review the evidence in each finance research case. Start by identifying the concept, then compare recommendations and match decisions to situations. Use your own reasoning; verify tool or journal-status claims against the relevant sources when doing coursework.",
  contentVi:
    "Đọc bằng chứng trong từng tình huống nghiên cứu tài chính. Bắt đầu bằng xác định khái niệm, sau đó so đề xuất và ghép quyết định với tình huống. Tự lập luận; khi làm bài học hãy kiểm tra thông tin công cụ hay trạng thái tạp chí qua nguồn phù hợp.",
};
