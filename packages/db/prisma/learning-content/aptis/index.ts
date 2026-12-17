import { aptisIds } from "./access";
import { coreMock } from "./core";
import { listeningMock, listeningPractice } from "./listening";
import { readingMock, readingPractice } from "./reading";
import { speakingMock, speakingPractice } from "./speaking";
import { writingMock, writingPractice } from "./writing";
import type { Paper, Skill } from "./types";

type Section = {
  id: string;
  title: string;
  titleVi: string;
  skill: Skill;
  papers: Paper[];
};

function section(skill: Skill, id: string, title: string, titleVi: string, papers: Paper[]): Section {
  return { skill, id, title, titleVi, papers };
}

const source = "https://www.britishcouncil.org/exam/english/aptis/prepare-advanced";

function course(
  key: keyof typeof aptisIds,
  name: string,
  nameVi: string,
  summary: string,
  summaryVi: string,
  overview: string,
  overviewVi: string,
  sections: Section[],
) {
  const id = aptisIds[key];
  return {
    id,
    title: `Aptis ESOL Advanced · ${name}`,
    titleVi: `Aptis ESOL Advanced · ${nameVi}`,
    description: `${summary}\n\n${overview}\n\nOriginal C1–C2 practice. [British Council test format](${source})`,
    descriptionVi: `${summaryVi}\n\n${overviewVi}\n\nBài luyện C1–C2 tự biên soạn bằng tiếng Anh. [Cấu trúc đề của Hội đồng Anh](${source})`,
    sections: sections.map((s) => ({
      id: `${id}-${s.id}`,
      title: s.title,
      titleVi: s.titleVi,
      sessions: s.papers.map((paper) => ({
        id: `${id}-${paper.id}`,
        paper,
        skill: s.skill,
        mock: key === "mock",
      })),
    })),
  };
}

export const aptisCourses = [
  course(
    "speaking",
    "Speaking",
    "Nói",
    "Compare photographs, defend an opinion and respond to an unexpected follow-up. Record and replay your answers.",
    "So sánh ảnh, bảo vệ quan điểm và ứng đáp câu hỏi bất ngờ. Ghi âm và nghe lại câu trả lời.",
    "Try each task twice with different prompts. On the first run, listen for hesitations and unsupported claims. On the second, aim to qualify a claim and give a precise example before time runs out. Compare your delivery with the model response.",
    "Luyện hai đề cho mỗi dạng. Ở lượt đầu, nghe lại những chỗ ngập ngừng và lập luận thiếu dẫn chứng. Ở lượt sau, nêu giới hạn của nhận định và đưa ví dụ cụ thể trước khi hết giờ. Đối chiếu với bài mẫu.",
    [
      section("speaking", "compare", "Photo comparisons", "So sánh hình ảnh", speakingPractice.slice(0, 2)),
      section(
        "speaking",
        "abstract",
        "Experience and abstract ideas",
        "Trải nghiệm và ý tưởng trừu tượng",
        speakingPractice.slice(2, 4),
      ),
      section(
        "speaking",
        "talk",
        "Presentation and follow-up",
        "Thuyết trình và trả lời câu hỏi",
        speakingPractice.slice(4),
      ),
    ],
  ),
  course(
    "listening",
    "Listening",
    "Nghe",
    "Work through 11 recordings with exam replay limits. Catch corrections, implied attitudes and shifts in agreement.",
    "Luyện 11 bản ghi với số lượt nghe theo đề thi. Nhận ra thông tin đính chính, thái độ hàm ẩn và sự thay đổi quan điểm.",
    "Use headphones. For each missed answer, find the exact words in the transcript that rule out your choice. In the discussion, separate polite acknowledgement from genuine agreement. The original scripts use synthetic voices.",
    "Dùng tai nghe. Với mỗi câu sai, tìm chi tiết trong lời thoại loại trừ đáp án đã chọn. Khi nghe thảo luận, phân biệt lời ghi nhận xã giao với sự đồng tình. Bài nghe tự biên soạn dùng giọng nói tổng hợp.",
    [
      section("listening", "short", "Short recordings", "Đoạn nghe ngắn", listeningPractice.slice(0, 2)),
      section(
        "listening",
        "extended",
        "Single-play recordings",
        "Bài chỉ nghe một lần",
        listeningPractice.slice(2),
      ),
    ],
  ),
  course(
    "reading",
    "Reading",
    "Đọc",
    "Match opinions and headings, recover missing arguments and reconcile two accounts under time pressure.",
    "Ghép quan điểm và tiêu đề, khôi phục lập luận còn thiếu và đối chiếu hai văn bản trong thời gian giới hạn.",
    "Give yourself one hour for all four drills. When two answers seem plausible, identify the sentence that distinguishes their scope, timing or degree of certainty. Check the evidence after each timed set.",
    "Dành một giờ cho bốn bài. Khi hai đáp án đều có vẻ hợp lý, tìm câu cho thấy sự khác biệt về phạm vi, thời điểm hoặc mức độ chắc chắn. Đối chiếu dẫn chứng sau mỗi bài.",
    [
      section(
        "reading",
        "matching",
        "Opinions and paragraph structure",
        "Quan điểm và cấu trúc đoạn văn",
        readingPractice.slice(0, 2),
      ),
      section(
        "reading",
        "inference",
        "Inference across texts",
        "Suy luận qua văn bản",
        readingPractice.slice(2),
      ),
    ],
  ),
  course(
    "writing",
    "Writing",
    "Viết",
    "Write concise group replies, formal emails and publishable articles with a live word count and timed practice.",
    "Luyện viết phản hồi ngắn, thư trang trọng và bài đăng trực tuyến với đồng hồ và bộ đếm từ.",
    "Complete one prompt from each section in 45 minutes, then switch topics. Check whether you used every required note, adjusted your register to the reader and stayed within the word range. Review the sample answers after submission.",
    "Chọn một đề ở mỗi phần và hoàn thành trong 45 phút, sau đó đổi chủ đề. Kiểm tra việc sử dụng đầy đủ gợi ý, điều chỉnh văn phong theo người đọc và tuân thủ số từ. Xem bài mẫu sau khi nộp.",
    [
      section("writing", "replies", "Discussion replies", "Phản hồi thảo luận", writingPractice.slice(0, 2)),
      section("writing", "email", "Formal correspondence", "Thư từ trang trọng", writingPractice.slice(2, 4)),
      section(
        "writing",
        "article",
        "Articles for publication",
        "Bài viết để đăng tải",
        writingPractice.slice(4),
      ),
    ],
  ),
  course(
    "mock",
    "Mock Exam",
    "Thi thử",
    "Sit a fresh five-component paper with separate timers. Allow 2 hours 52 minutes plus transitions.",
    "Làm một đề mới gồm năm hợp phần có đồng hồ riêng. Dành 2 giờ 52 phút và thời gian chuyển phần.",
    "Take the five sessions in order. Allow 25 minutes for core, 30 for listening, 60 for reading, 45 for writing and 12 for speaking. Use the next component link after each submission. You can return to a completed component for another attempt. The three objective papers show raw marks. Review your speaking and writing against exemplars. These practice results cannot predict an official CEFR level.",
    "Làm lần lượt năm phần. Dành 25 phút cho ngữ pháp và từ vựng, 30 phút nghe, 60 phút đọc, 45 phút viết và 12 phút nói. Sau khi nộp bài, mở liên kết đến phần tiếp theo. Bạn có thể làm lại từng phần. Ba phần trắc nghiệm hiện số câu đúng. Tự đánh giá bài nói và viết qua bài mẫu. Kết quả luyện tập không quy đổi sang bậc CEFR chính thức.",
    [
      section("core", "language", "Grammar and vocabulary", "Ngữ pháp và từ vựng", [coreMock]),
      section("listening", "listen", "Listening", "Nghe", [listeningMock]),
      section("reading", "read", "Reading", "Đọc", [readingMock]),
      section("writing", "write", "Writing", "Viết", [writingMock]),
      section("speaking", "speak", "Speaking", "Nói", [speakingMock]),
    ],
  ),
];

export function aptisSession(courseId: string, sessionId: string) {
  return aptisCourses
    .find((course) => course.id === courseId)
    ?.sections.flatMap((s) => s.sessions)
    .find((s) => s.id === sessionId);
}
