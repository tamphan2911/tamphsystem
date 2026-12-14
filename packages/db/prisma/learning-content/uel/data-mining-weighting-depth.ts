import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { irWeightingChapter } from "./ir-companion";

const root = "/courses/data-mining/sessions/data-mining-text-weights-";
const csv = "/course-materials/practice/data-mining/ticket-tokens.csv";

export function miningWeightingConcept(lang: 0 | 1) {
  return [
    p("## How TF–IDF weights a term", "## TF–IDF gán trọng số cho từ như thế nào?")[lang],
    p(
      "TF–IDF gives a term more weight when it occurs often in one document but appears in relatively few documents in a reference corpus. A document is the unit you choose to represent: here one support ticket, using only the first message. A term is the result of tokenization, not necessarily a single space-separated string. For example, retaining “lãi suất” as a phrase distinguishes an interest-rate request from a message about profit that uses “lãi” alone.",
      "TF–IDF cho trọng số lớn hơn khi một từ xuất hiện nhiều lần trong một văn bản nhưng chỉ có mặt ở tương đối ít văn bản tham chiếu. Văn bản là đơn vị cần biểu diễn: ở đây, mỗi phiếu hỗ trợ chỉ lấy tin nhắn đầu tiên. Từ dùng để tính là kết quả của bước tách từ, không nhất thiết bị ngắt ở mọi dấu cách. Ví dụ, giữ cụm “lãi suất” giúp phân biệt yêu cầu về lãi suất với tin nhắn về lợi nhuận chỉ có từ “lãi”.",
    )[lang],
    p(
      "Use raw term frequency (TF), the count of the term in the document being encoded. Document frequency (DF) counts how many distinct training documents contain that term at least once. Here inverse document frequency is `IDF = ln(N / DF)`, where `N` is the number of training documents. The weight is `TF × IDF`. Unlike TF, the vocabulary and IDF come from training data only; later tickets do not change the fitted weights.",
      "TF là số lần từ xuất hiện trong văn bản đang xét. DF là số văn bản huấn luyện khác nhau có chứa từ đó ít nhất một lần. Ở bài này, trọng số nghịch đảo tần số văn bản là `IDF = ln(N / DF)`, trong đó `N` là số văn bản huấn luyện. Trọng số bằng `TF × IDF`. Khác với TF, từ vựng và IDF chỉ được xác định từ tập huấn luyện; phiếu đến sau không làm đổi các giá trị đã lưu.",
    )[lang],
    "::reading-figure mining-revision-weight-boundary",
    p("## Worked example: Vietnamese support tickets", "## Ví dụ có lời giải: Phiếu hỗ trợ tiếng Việt")[lang],
    p(
      "The matrix lists three simulated training tickets. Ticket A contains “lãi suất” twice, but it adds only one document to that phrase's DF. For A, the phrase weighs 2 × ln(3/1) ≈ 2.20. “Phí” occurs in all three documents, so its weight in A is 1 × ln(3/3) = 0. This does not mean fees are unimportant; the word does not distinguish documents in this small corpus.",
      "Bảng dưới đây gồm ba phiếu huấn luyện mô phỏng. Phiếu A có hai lần xuất hiện cụm “lãi suất”, nhưng chỉ đóng góp một văn bản vào DF của cụm đó. Trong A, cụm này có trọng số 2 × ln(3/1) ≈ 2,20. Từ “phí” có mặt trong cả ba văn bản, nên trọng số trong A là 1 × ln(3/3) = 0. Điều đó không có nghĩa phí không quan trọng; từ này chỉ không giúp phân biệt các văn bản trong tập nhỏ đang xét.",
    )[lang],
    "::reading-figure clinic-vietnamese-text-features",
    p("## When formulas differ", "## Khi công thức khác nhau")[lang],
    p(
      "Some software uses a smoothed rule such as `1 + ln((N+1)/(DF+1))`. Under that rule a term in every training document has IDF 1, whereas the unsmoothed rule here gives 0. Do not combine outputs from the two conventions. Neither convention preserves word order or reliably separates negated phrases by itself. A typo can have a large weight; a high weight is not proof of relevance to a class.",
      "Một số phần mềm dùng công thức làm trơn, chẳng hạn `1 + ln((N+1)/(DF+1))`. Với công thức đó, từ có mặt trong tất cả văn bản huấn luyện có IDF bằng 1, trong khi công thức không làm trơn ở đây cho 0. Không trộn kết quả của hai cách tính. Cả hai đều không tự lưu thứ tự từ hay phân biệt tốt các cụm phủ định. Một lỗi chính tả hiếm gặp vẫn có thể có trọng số lớn; trọng số lớn không chứng minh từ có ích cho việc phân loại.",
    )[lang],
    independentPractice([
      p(
        "A new ticket contains “lãi suất” once, “phí” twice, and “tất toán” once. Using the matrix and the unsmoothed rule, calculate the first two weights. What should you do with the unseen term?",
        "Một phiếu mới có một lần “lãi suất”, hai lần “phí” và một lần “tất toán”. Dùng bảng và công thức không làm trơn để tính trọng số của hai từ đầu. Xử lý cụm chưa từng gặp thế nào?",
      ),
      p(
        "Keep N = 3 and the fitted values. “Lãi suất” weighs ln(3/1) ≈ 1.10, and “phí” weighs 2 × ln(3/3) = 0. “Tất toán” has no column in this fitted vocabulary; record it separately as unseen without fitting on the new ticket.",
        "Giữ N = 3 và các giá trị đã học. Trọng số của “lãi suất” là ln(3/1) ≈ 1,10; của “phí” là 2 × ln(3/3) = 0. “Tất toán” chưa có cột trong từ vựng đã chốt; ghi riêng là cụm mới, không dùng phiếu mới để tính lại.",
      ),
    ], lang),
    p("## Read and continue", "## Đọc thêm và làm tiếp")[lang],
    p(
      `[Witten et al., 4e, §13.5: Text mining](https://doi.org/10.1016/B978-0-12-804291-5.00013-1) is the main textbook reference. [Manning et al., §6.2.2: TF–IDF](${irWeightingChapter}) explains the weighting in more depth. [Download the original section notes (English PDF)](/course-materials/further-reading/study-data-mining-text-en.pdf), then try the [spreadsheet worked example](${root}worked). For Vietnamese tokenization, see [VnCoreNLP](https://aclanthology.org/N18-5012/).`,
      `[Witten và cộng sự, ấn bản 4, mục 13.5: Khai phá văn bản](https://doi.org/10.1016/B978-0-12-804291-5.00013-1) là tài liệu chính. [Manning và cộng sự, mục 6.2.2: TF–IDF](${irWeightingChapter}) giải thích kỹ hơn về trọng số. [Tải bài đọc do khóa biên soạn (PDF tiếng Việt)](/course-materials/further-reading/study-data-mining-text-vi.pdf), rồi làm [ví dụ bảng tính](${root}worked). Xem [VnCoreNLP](https://aclanthology.org/N18-5012/) để đọc thêm về tách từ tiếng Việt.`,
    )[lang],
  ].join("\n\n");
}

export function miningWeightingPractice(lang: 0 | 1) {
  return [
    p("## Reuse the fitted weights on a second ticket", "## Dùng lại trọng số đã học cho phiếu thứ hai")[lang],
    p(
      `[Download the tickets and queries (CSV)](${csv}). Use the vocabulary order \`late\`, \`refund\`, \`password\`, \`help\` and the four training rows only. If needed, revisit the [spreadsheet worked example](${root}worked). Do not fit on either query.`,
      `[Tải danh sách phiếu và truy vấn (CSV)](${csv}). Dùng thứ tự từ vựng \`late\`, \`refund\`, \`password\`, \`help\` và chỉ bốn dòng huấn luyện. Có thể xem lại [ví dụ bảng tính](${root}worked). Không dùng truy vấn nào để tính lại IDF.`,
    )[lang],
    independentPractice([
      p(
        "For Q02, make a table with five columns: term, raw TF, training DF, saved IDF and weight. Use IDF = ln(N / DF). Which word appears in the raw frequency list but has zero weight? Record the unseen term separately. Then recompute the two nonzero counts using the smoothed rule from the theory lesson and explain why the ranking or weights may differ.",
        "Với Q02, lập bảng năm cột: từ, TF, DF trên tập huấn luyện, IDF đã lưu và trọng số. Dùng IDF = ln(N / DF). Từ nào xuất hiện trong danh sách đếm nhưng có trọng số 0? Ghi riêng từ chưa gặp. Sau đó tính lại trọng số cho hai từ có TF khác 0 theo công thức làm trơn đã học, và giải thích vì sao thứ hạng hoặc trọng số có thể đổi.",
      ),
      p(
        "| Term | TF | DF | IDF | Weight |\n| --- | ---: | ---: | ---: | ---: |\n| late | 2 | 2 | 0.693 | 1.386 |\n| refund | 0 | 2 | 0.693 | 0 |\n| password | 0 | 1 | 1.386 | 0 |\n| help | 1 | 4 | 0 | 0 |\n\n`chargeback` is unseen; do not add a column at scoring time. With smoothing, `late` weighs 2 × [1 + ln(5/3)] ≈ 3.022, and `help` weighs 1. The highest-weight term is still `late`, but `help` is no longer tied with the zero-weight terms. If unseen words become common, consider refitting on a new training period and evaluating on a fresh holdout.",
        "| Từ | TF | DF | IDF | Trọng số |\n| --- | ---: | ---: | ---: | ---: |\n| late | 2 | 2 | 0,693 | 1,386 |\n| refund | 0 | 2 | 0,693 | 0 |\n| password | 0 | 1 | 1,386 | 0 |\n| help | 1 | 4 | 0 | 0 |\n\n`chargeback` là từ chưa gặp; không thêm cột khi tính điểm. Khi làm trơn, trọng số `late` là 2 × [1 + ln(5/3)] ≈ 3,022, còn `help` bằng 1. `late` vẫn đứng đầu, nhưng `help` không còn đồng hạng với các từ có trọng số 0. Nếu từ mới xuất hiện thường xuyên, cân nhắc huấn luyện lại với dữ liệu kỳ mới rồi kiểm tra trên tập khác chưa dùng.",
      ),
    ], lang),
  ].join("\n\n");
}
