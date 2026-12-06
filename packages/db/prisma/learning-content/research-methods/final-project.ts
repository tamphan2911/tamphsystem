import type { ResearchKey } from "./bank";
import { bilingual, note } from "../economics-sessions";
import { researchMethods } from "./index";
import { extensionFoundations } from "./extension-foundations";
import { extensionMethods } from "./extension-methods";
import { extensionWriting } from "./extension-writing";

const lessons = {
  ...extensionFoundations,
  ...extensionMethods,
  ...extensionWriting,
};

export const researchEnrichment = (key: ResearchKey, index: number) =>
  lessons[key].map(([id, title, prompt, model, check, answers], i) => {
    const choices = [...answers];
    const correct = (index + i) % choices.length;
    [choices[0], choices[correct]] = [choices[correct]!, choices[0]!];
    return note(
      id,
      title,
      bilingual((lang) =>
        [
          `## ${lang ? "Tình huống" : "Case"}`,
          prompt[lang],
          `## ${lang ? "Phân tích mẫu" : "Worked reasoning"}`,
          model[lang],
        ].join("\n\n"),
      ),
      check,
      choices,
      { workshop: i !== 1, minutes: i === 1 ? 13 : 18, correct },
    );
  });

export const researchFinalProject = {
  id: `${researchMethods.id}-final-project-v1`,
  type: "PROJECT" as const,
  title: "Final project: Finance or banking research proposal",
  titleVi: "Dự án cuối khóa: Đề cương nghiên cứu tài chính hoặc ngân hàng",
  estimatedMinutes: 240,
  content: [
    "Develop a feasible proposal on a finance, banking, or FinTech question, such as digital onboarding, credit access, repayment, or customer trust. This is a proposal: explain what you would investigate and how; do not invent results or attach identifiable customer data.",
    "## Submit four files",
    "1. **Research proposal (PDF, about 1,200–1,800 words):** Give a focused question, contribution, study population and period, primary outcome, design and comparison, data access plan, analysis plan, ethics, limitations, and a realistic timeline.",
    "2. **Literature review (PDF, about 600–900 words):** Synthesize at least six relevant academic sources. Compare their measures, designs, and findings; state a consequential gap and connect it to your proposal. Include a bibliography and verify that each citation supports its claim.",
    "3. **Search log (UTF-8 CSV):** Document searches on at least two appropriate sources. Keep exact queries, fields, dates, filters, exported counts, deduplication, and reasons for exclusions. Use values rather than spreadsheet formulas. [Download the search-log template](/course-materials/research-methods/search-log.csv).",
    "4. **EndNote references (RIS):** Export the verified, deduplicated records cited in your proposal or review. Reimport into a practice library to check types, authors, publication details, and DOI where available. Do not send your whole library, attachments, or passwords.",
    "The project is graded separately from the timed final. Use the rubric below before submitting.",
  ].join("\n\n"),
  contentVi: [
    "Lập đề cương khả thi cho câu hỏi về tài chính, ngân hàng hoặc FinTech, chẳng hạn nhập môn số, tiếp cận tín dụng, trả nợ hay tin cậy khách hàng. Đây là đề cương: giải thích sẽ nghiên cứu gì và bằng cách nào; không dựng kết quả hay đính kèm dữ liệu định danh khách hàng.",
    "## Nộp bốn tệp",
    "1. **Đề cương nghiên cứu (PDF, khoảng 1.200–1.800 từ):** Nêu câu hỏi cụ thể, đóng góp, tổng thể và thời gian, kết quả chính, thiết kế và so sánh, kế hoạch tiếp cận dữ liệu, phân tích, đạo đức, giới hạn và lịch khả thi.",
    "2. **Tổng quan tài liệu (PDF, khoảng 600–900 từ):** Tổng hợp ít nhất sáu nguồn học thuật phù hợp. So thước đo, thiết kế và phát hiện; nêu khoảng trống có ý nghĩa rồi nối với đề cương. Có danh mục và xác minh mỗi dẫn hỗ trợ luận điểm tương ứng.",
    "3. **Nhật ký tìm kiếm (CSV mã UTF-8):** Ghi tìm ở ít nhất hai nguồn phù hợp. Giữ truy vấn chính xác, trường, ngày, lọc, số xuất, bỏ trùng và lý do loại. Dùng giá trị, không dùng công thức bảng tính. [Tải mẫu nhật ký tìm kiếm](/course-materials/research-methods/search-log.csv).",
    "4. **Tài liệu tham khảo EndNote (RIS):** Xuất bản ghi đã xác minh, không trùng, được dẫn trong đề cương hay tổng quan. Nhập lại vào thư viện thực hành để kiểm loại, tác giả, thông tin xuất bản và DOI nếu có. Không gửi cả thư viện, tệp đính kèm hay mật khẩu.",
    "Dự án được chấm riêng với bài thi có giới hạn thời gian. Dùng tiêu chí bên dưới để tự kiểm trước khi nộp.",
  ].join("\n\n"),
};
