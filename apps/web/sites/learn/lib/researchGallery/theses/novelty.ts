import { bi, type LocalText } from "../fields";

export const noveltyLevels = {
  benchmark: {
    label: bi("Replication / benchmark", "Tái lập / đối chiếu"),
    definition: bi("Reproduces or benchmarks an established question or measure. Useful for checking whether results hold in another sample.", "Kiểm chứng một câu hỏi hoặc chỉ tiêu đã có. Hữu ích để xem kết quả có đứng vững trên mẫu khác không."),
  },
  extension: {
    label: bi("Research extension", "Mở rộng nghiên cứu"),
    definition: bi("Tests a meaningful new outcome, comparison, or mechanism beyond changing the market, period, or algorithm alone.", "Kiểm tra kết quả, phép so sánh hoặc cơ chế mới có ý nghĩa, không chỉ đổi thị trường, giai đoạn hoặc thuật toán."),
  },
  potential: {
    label: bi("Stronger potential", "Tiềm năng đóng góp cao hơn"),
    definition: bi("Could contribute new evidence, a reusable measurement method, or a design that addresses an important blind spot.", "Có thể đóng góp bằng chứng mới, thước đo dùng lại được hoặc thiết kế xử lý một hạn chế quan trọng."),
  },
} as const;

export type NoveltyLevel = keyof typeof noveltyLevels;
export type Novelty = { level: NoveltyLevel; rationale: LocalText };

const benchmark: Novelty = {
  level: "benchmark",
  rationale: bi("The main contribution is testing whether an established result or measure holds in another sample or period, rather than asking a new question.", "Đóng góp chính là kiểm tra kết quả hoặc chỉ tiêu đã có trên mẫu hay giai đoạn khác, chưa phải đặt câu hỏi mới."),
};
const audit: Novelty = {
  level: "benchmark",
  rationale: bi("The value is in a transparent audit of a familiar outcome. The audit or web app alone does not establish a new research finding.", "Giá trị nằm ở việc kiểm tra minh bạch một kết quả quen thuộc. Bản kiểm tra hay ứng dụng web tự nó chưa tạo ra phát hiện mới."),
};
const extension: Novelty = {
  level: "extension",
  rationale: bi("The proposal changes what is measured or adds a focused comparison. The thesis should show what that change adds relative to the existing benchmark.", "Đề tài đổi kết quả cần đo hoặc bổ sung một phép so sánh cụ thể. Cần chỉ ra phần bổ sung cho biết gì so với mô hình hoặc cách đo đã có."),
};

// Stable topic IDs are reviewed explicitly. Novelty is not inferred from the model, country, or access tag.
const benchmarkIds = [
  1, 2, 3, 5, 6, 9, 26, 31, 33, 37, 38, 39, 40, 41, 42, 43, 46, 47,
  55, 57, 58, 61, 67, 68, 69, 73, 82, 84, 90, 93, 94, 98, 106, 120, 128, 150,
  152, 165, 169, 178, 186, 187, 200, 201, 202, 208, 209, 211, 222,
];
const auditIds = [
  4, 10, 13, 18, 21, 22, 23, 36, 48, 49, 50, 53, 64, 65, 66, 76, 83, 85,
  97, 115, 124, 132, 142, 146, 153, 162, 182, 204, 207, 212, 214, 224,
];
const extensionIds = [
  7, 8, 11, 12, 14, 15, 19, 24, 25, 27, 28, 30, 32, 34, 35, 44, 45, 51,
  52, 54, 56, 59, 63, 70, 72, 74, 75, 77, 78, 79, 80, 86, 87, 89, 91, 92,
  95, 96, 99, 100, 101, 102, 103, 104, 105, 107, 108, 110, 111, 112, 114, 117, 121, 122,
  126, 127, 129, 130, 131, 133, 134, 135, 136, 139, 140, 141, 144, 145, 147, 148, 149, 151,
  154, 155, 158, 159, 160, 161, 163, 164, 166, 167, 168, 170, 171, 172, 174, 175, 176, 177,
  179, 180, 181, 184, 185, 188, 189, 191, 192, 193, 196, 197, 198, 199, 203, 205, 206, 210,
  213, 215, 216, 217, 219, 220, 221, 223,
];
const stronger: Record<number, LocalText> = {
  16: bi("A labelled Vietnamese bank-statement benchmark could reveal layout errors that English-language extraction tests miss.", "Bộ chuẩn báo cáo ngân hàng Việt Nam có nhãn có thể chỉ ra lỗi bố cục mà phép thử trích xuất tiếng Anh bỏ sót."),
  17: bi("A Vietnamese risk taxonomy with independently labelled passages could provide reusable evidence if it generalizes to new issuers.", "Bộ phân loại rủi ro tiếng Việt với các đoạn được gắn nhãn độc lập có thể dùng lại nếu còn đúng ở doanh nghiệp mới."),
  20: bi("Linking each climate-risk claim to an annotated passage could measure disclosure quality rather than keyword frequency.", "Nối từng thông tin rủi ro khí hậu với đoạn văn được gắn nhãn giúp đo chất lượng công bố thay vì đếm từ khóa."),
  29: bi("Reconstructing fund holdings as publicly known on each date could test whether overlapping exposures predict later overlap beyond fund categories.", "Dựng lại danh mục theo ngày công bố giúp kiểm phần nắm giữ chung có dự báo được mức trùng kỳ sau tốt hơn phân loại quỹ không."),
  60: bi("A dated dataset of explicitly disclosed major customers could separate measured concentration from assumptions about who buys from a firm.", "Bộ dữ liệu theo ngày về khách hàng lớn được công bố giúp tách độ tập trung đo được khỏi suy đoán về người mua."),
  62: bi("Recovering covenant types, thresholds, and source clauses creates auditable evidence, provided missing disclosures are not treated as absent covenants.", "Trích loại cam kết, ngưỡng và điều khoản gốc tạo bằng chứng kiểm được, với điều kiện không đánh đồng thiếu công bố với không có cam kết."),
  71: bi("A historical-only search with later outcomes held out could test whether visually similar drawdowns have useful predictive value.", "Chỉ tìm trong quá khứ rồi giữ riêng kết quả kỳ sau giúp kiểm xem các đợt giảm có hình dạng giống nhau có giá trị dự báo không."),
  81: bi("An as-published archive could establish what an analyst knew before the stress index was released, avoiding hindsight in the comparison.", "Lưu số theo từng bản công bố giúp xác định thông tin thực sự có trước khi chỉ số căng thẳng xuất hiện, tránh dùng dữ liệu biết sau."),
  88: bi("A dated network of bilateral bank claims could uncover funding dependencies hidden by country totals if the underlying series are comparable.", "Mạng dư nợ ngân hàng song phương theo thời gian có thể thấy quan hệ huy động bị che trong số tổng quốc gia, nếu các chuỗi so được."),
  109: bi("Matching reported loan-category changes to later recorded write-offs could test timing without claiming to observe each loan's migration.", "Ghép thay đổi nhóm nợ công bố với khoản xử lý nợ ghi nhận sau đó giúp kiểm độ trễ mà không suy chuyển nhóm từng khoản."),
  113: bi("Matching lender decisions with transaction summaries observed before the decision could test incremental value. The contribution requires approved access and usable outcome records.", "Ghép quyết định cho vay với tổng hợp giao dịch có trước quyết định giúp đo giá trị thông tin bổ sung. Cần được cấp quyền và có hồ sơ kết quả dùng được."),
  116: bi("A verified set of aliases and relationships could measure false merges in related-party networks instead of assuming similar names identify the same company.", "Tập tên thay thế và quan hệ đã xác minh giúp đo lỗi gộp nhầm trong mạng bên liên quan, thay vì coi tên giống là cùng doanh nghiệp."),
  118: bi("Amounts rekeyed independently, with page-level currency labels, provide evidence on real extraction errors without injecting artificial errors.", "Nhập đối chiếu độc lập và gắn nhãn đồng tiền từng trang tạo bằng chứng về lỗi trích xuất thật, không cần tạo lỗi giả."),
  119: bi("Pairing original with restated figures could separate what changed in the financial statements from what an analyst could have known at the earlier date.", "Ghép số gốc với số trình bày lại giúp tách nội dung báo cáo thay đổi khỏi thông tin nhà phân tích có thể biết lúc trước."),
  123: bi("A labelled history of segment splits, merges, and renames could make year-on-year comparison auditable without mistaking a rename for a change in operations.", "Lịch sử có nhãn về tách, gộp và đổi tên phân khúc giúp kiểm tra so sánh từng năm mà không nhầm đổi tên với đổi hoạt động."),
  125: bi("An archive of dated duplicates and substantive corrections could improve event studies by recovering the actual first public release.", "Kho lưu bản trùng và bản đính chính theo ngày có thể cải thiện nghiên cứu sự kiện nhờ tìm đúng lần công bố đầu tiên."),
  137: bi("Matching new and older bonds on date and remaining maturity could distinguish an issuance-status effect from maturity, if security-level history is usable.", "Ghép trái phiếu mới và cũ theo ngày, kỳ hạn còn lại giúp tách chênh lệch do trạng thái phát hành khỏi kỳ hạn, nếu có dữ liệu từng mã."),
  138: bi("Independently labelling reported use of proceeds could separate a green label from verifiable allocations. Sparse evidence may limit it to a case series.", "Gắn nhãn độc lập về mục đích sử dụng vốn có thể tách nhãn xanh khỏi phân bổ vốn kiểm chứng được. Ít hồ sơ thì chỉ nên làm chuỗi trường hợp."),
  143: bi("Keeping inactive trading pairs and documenting missing archive periods could quantify survivorship bias in a way a current market snapshot cannot.", "Giữ cặp đã ngừng và ghi kỳ thiếu tệp giúp đo sai lệch sống sót mà ảnh chụp thị trường hiện tại không cho thấy."),
  156: bi("Matching authorized repurchases to results could measure execution shortfalls separately from the decision to announce a buyback.", "Ghép số được phép mua lại với kết quả thực tế giúp đo hụt thực hiện, tách khỏi quyết định công bố mua lại."),
  157: bi("Separating tax-loss utilization, write-downs, and expiry in source notes could provide a better realization measure than counting every decline as utilization.", "Tách sử dụng, ghi giảm và hết hạn từ thuyết minh gốc giúp đo hiện thực hóa chính xác hơn việc xem mọi khoản giảm là sử dụng lỗ."),
  173: bi("Verified ex-dates and cash terms could quantify false drawdown alerts caused by unadjusted equity prices in this market.", "Ngày không hưởng quyền và điều khoản tiền mặt đã kiểm có thể đo cảnh báo sụt giảm sai do dùng giá cổ phiếu chưa điều chỉnh."),
  183: bi("Reconstructing the historical universe could quantify the effect of dropping removed securities on turnover-risk estimates; gaps still need to be reported.", "Dựng lại tập mã tại từng thời điểm giúp đo việc bỏ mã đã rời sàn làm đổi ước lượng rủi ro luân chuyển ra sao; vẫn phải báo phần thiếu."),
  190: bi("Recovering published FDI equity and debt components could reveal shifts hidden by total inflows, if detailed coverage is sufficient.", "Thu lại cấu phần vốn góp và nợ FDI đã công bố có thể thấy thay đổi bị che trong dòng vốn tổng, nếu dữ liệu chi tiết đủ."),
  194: bi("Dated debt and GDP releases could identify alerts created or removed by revisions rather than by changes in fiscal conditions.", "Các bản số nợ và GDP theo ngày giúp nhận diện cảnh báo xuất hiện hay biến mất do sửa số thay vì do điều kiện tài khóa đổi."),
  195: bi("Reconciling flows and positions could distinguish changes backed by transaction or revaluation records from changes that remain unexplained.", "Đối chiếu dòng và vị thế giúp tách biến động có chứng từ giao dịch hoặc định giá khỏi phần chưa giải thích."),
  218: bi("A documented boundary crosswalk could distinguish genuine provincial recovery differences from changes caused by redrawn boundaries.", "Bảng quy đổi địa giới có nguồn giúp tách khác biệt phục hồi thực giữa các tỉnh khỏi khác biệt do đổi ranh giới."),
};

const reviewed = new Map<number, Novelty>();
function add(id: number, rating: Novelty) {
  if (reviewed.has(id)) throw new Error(`Duplicate thesis novelty review for topic ${id}`);
  reviewed.set(id, rating);
}
for (const id of benchmarkIds) add(id, benchmark);
for (const id of auditIds) add(id, audit);
for (const id of extensionIds) add(id, extension);
for (const [id, rationale] of Object.entries(stronger)) add(Number(id), { level: "potential", rationale });

export function reviewedNovelty(id: number): Novelty {
  const rating = reviewed.get(id);
  if (!rating) throw new Error(`Missing thesis novelty review for topic ${id}`);
  return rating;
}
