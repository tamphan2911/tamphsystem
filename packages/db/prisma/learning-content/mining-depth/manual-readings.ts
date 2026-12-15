import { p } from "../textbook-path/model";

const source = "https://docs.rapidminer.com/2026.0/resources/pdf/DataMiningForTheMasses.pdf";
const passages = {
  workflow: [5, 10, p("CRISP-DM: decisions, data and evaluation", "CRISP-DM: quyết định, dữ liệu và đánh giá"), p("Follow how a business objective becomes a mining task and a separate evaluation question. Then use our order-review case to define the row, cutoff, outcome window and baseline.", "Theo dõi cách chuyển mục tiêu nghiệp vụ thành bài toán khai phá và câu hỏi đánh giá riêng. Sau đó dùng tình huống rà soát đơn hàng trong bài để xác định đơn vị quan sát, giờ chốt, thời hạn theo dõi kết quả và quy tắc gốc.")],
  preparation: [26, 28, p("Collation and data cleaning", "Tập hợp và làm sạch dữ liệu"), p("Read the distinction between combining sources and correcting inconsistent fields. Use the course case, not the software clicks in the book, to keep measured zero, missing and invalid values separate.", "Phân biệt việc tập hợp các nguồn với việc xử lý trường không nhất quán. Dùng tình huống của khóa học để giữ riêng giá trị 0 đã đo, giá trị thiếu và giá trị không hợp lệ; không làm theo thao tác phần mềm cũ trong sách.")],
  visualization: [63, 65, p("Visual interpretation of correlations", "Đọc hình minh họa tương quan"), p("Observe the direction of co-movement and note why a correlation cannot establish causation. Then compare the textbook sketches with the grouped scatterplots in Learn; the passage is not the histogram assignment.", "Quan sát chiều biến động đồng thời và giải thích vì sao tương quan không chứng minh nhân quả. So sánh hình trong sách với biểu đồ phân tán theo nhóm trên Learn; đây không phải tài liệu hướng dẫn histogram.")],
  features: [52, 54, p("Reducing the attribute set", "Giảm số thuộc tính đầu vào"), p("Identify which original columns survive this selection. Contrast that with PCA in Learn, where the output columns are new combinations. Do not treat the author's illustrative column choices as validation evidence.", "Xác định cột gốc nào được giữ sau bước chọn biến. Đối chiếu với PCA trên Learn: các cột mới là tổ hợp của biến gốc. Danh sách cột minh họa trong sách không phải bằng chứng mô hình tốt hơn.")],
  similarity: [94, 97, p("Interpreting a k-means result", "Diễn giải kết quả phân cụm k-means"), p("Read the cluster sizes and attribute means. Connect them to the course's spreadsheet case and test whether a change of scale changes membership before assigning business labels.", "Đọc số quan sát và giá trị trung bình từng thuộc tính theo cụm. Đối chiếu với bài bảng tính; thử đổi thang đo xem thành viên cụm có đổi không trước khi đặt tên nghiệp vụ cho cụm.")],
  generalization: [219, 221, p("Evaluation and cross-validation", "Đánh giá và kiểm định chéo"), p("Distinguish fitting from checking on held-out rows. Use Learn's dated or grouped split when records are time-ordered or share an entity; do not apply random folds automatically.", "Phân biệt bước huấn luyện và bước kiểm tra trên dữ liệu giữ riêng. Nếu dữ liệu có thứ tự thời gian hoặc nhiều dòng thuộc cùng đối tượng, dùng cách chia theo thời gian hoặc theo nhóm trong bài; không mặc định chia ngẫu nhiên.")],
  evaluation: [224, 227, p("Reading a classification performance matrix", "Đọc bảng kết quả phân loại"), p("Trace each denominator in the multiclass matrix. Then use the course's independent case to compare decision cost and workload; do not use accuracy alone to choose a threshold.", "Xác định mẫu số khi đọc ma trận nhiều lớp. Sau đó làm bài riêng của khóa học để so chi phí quyết định và khối lượng xử lý; không chọn ngưỡng chỉ theo độ chính xác chung.")],
  web: [231, 232, p("Ethical judgment about using data", "Cân nhắc đạo đức khi sử dụng dữ liệu"), p("Use this general ethics reading alongside the case about a permitted export. It is not a source of legal permissions or technical collection instructions; use the course's own provenance and coverage checks.", "Dùng bài đọc đạo đức chung cùng tình huống về bản xuất đã được phép sử dụng. Đây không phải căn cứ cấp quyền hay hướng dẫn thu thập; hãy kiểm tra nguồn gốc và độ bao phủ theo nội dung của khóa học.")],
  text: [198, 202, p("Tokenization, filtering and n-grams", "Tách từ, lọc từ và cụm n-gram"), p("Read how representation changes across tokenization, filtering and n-grams. The examples are in English; in the course's Vietnamese text, check whether removing a word would reverse a negative phrase. Use the Learn TF–IDF lesson for its exact formula.", "Xem cách biểu diễn thay đổi qua các bước tách từ, lọc và tạo n-gram. Sách minh họa bằng tiếng Anh; ở ví dụ tiếng Việt của khóa học, kiểm tra xem bỏ một từ có làm mất nghĩa phủ định không. Dùng bài TF–IDF trên Learn để đối chiếu đúng công thức.")],
} as const;

export type MiningAuditUnit = keyof typeof passages;
export const miningAuditUnits = Object.keys(passages) as MiningAuditUnit[];

export function miningAuditExcerpt(unit: MiningAuditUnit) {
  const [first, last, title, use] = passages[unit];
  return {
    label: p(`${title[0]} (pp. ${first}–${last})`, `${title[1]} (tr. ${first}–${last})`),
    pdf: `/course-materials/further-reading/data-mining-north-${unit}.pdf`,
    source: `${source}#page=${first + 12}`,
    use,
  };
}

export function miningAuditReading(unit: MiningAuditUnit, lang: 0 | 1) {
  const { label, pdf, source, use } = miningAuditExcerpt(unit);
  return [
    lang ? "## Bản trích giáo trình bổ sung" : "## Companion textbook excerpt",
    `[${label[lang]} · ${lang ? "tải PDF tiếng Anh" : "download English PDF"}](${pdf}). ${use[lang]}`,
    `[${lang ? "Bản sách gốc của Matthew A. North" : "Original textbook by Matthew A. North"}](${source}). CC BY 3.0.`,
  ].join("\n\n");
}

export const miningFocusedReferences = {
  "workflow-evidence-concept": p(
    "## Supporting reading\n\n[North, pp. 219–221: evaluation before deployment](/course-materials/further-reading/data-mining-north-generalization.pdf). Distinguish finding a pattern while exploring from measuring its performance against a criterion fixed before the later data are opened.",
    "## Đọc thêm để kiểm chứng kết quả\n\n[North, tr. 219–221: đánh giá trước khi triển khai](/course-materials/further-reading/data-mining-north-generalization.pdf). Phân biệt phát hiện một mẫu khi khám phá với việc kiểm tra mẫu đó theo tiêu chí đã chốt trước khi mở dữ liệu kỳ sau.",
  ),
  "web-provenance-concept": p(
    "## Supporting reading\n\n[W3C, Data on the Web Best Practices, §8.4: Data Provenance](https://www.w3.org/TR/dwbp/#provenance). Compare the original export, the version studied, and the operations used to derive the reported rows. A timestamp alone cannot identify these relationships.",
    "## Đọc thêm về nguồn gốc dữ liệu\n\n[W3C, Data on the Web Best Practices, mục 8.4: Nguồn gốc dữ liệu](https://www.w3.org/TR/dwbp/#provenance). Đối chiếu tệp xuất gốc, phiên bản dùng trong bài và các bước tạo ra bảng báo cáo. Chỉ có thời điểm không đủ để xác định mối liên hệ giữa chúng.",
  ),
  "text-corpus-concept": p(
    "## Supporting reading\n\n[Manning, Raghavan and Schütze, Chapter 2: document delineation and character sequence decoding](https://nlp.stanford.edu/IR-book/html/htmledition/document-delineation-and-character-sequence-decoding-1.html). Decide whether a ticket thread or a single message counts as a document before constructing the vocabulary or split.",
    "## Đọc thêm về đơn vị văn bản\n\n[Manning, Raghavan và Schütze, chương 2: xác định ranh giới văn bản và giải mã ký tự](https://nlp.stanford.edu/IR-book/html/htmledition/document-delineation-and-character-sequence-decoding-1.html). Trước khi xây từ vựng hoặc chia tập, quyết định một văn bản là cả luồng trao đổi hay chỉ một tin nhắn.",
  ),
} as const;
