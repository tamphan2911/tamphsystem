import type { Text } from "./types";

const doi = "https://doi.org/10.1016/B978-0-12-804291-5.";
const appendix =
  "https://ml.cms.waikato.ac.nz/weka/Witten_et_al_2016_appendix.pdf";
type Assignment = readonly [citation: string, href: string, use: Text];

export const miningReadings: Readonly<Partial<Record<string, Assignment>>> = {
  "workflow-decision-concept": [
    "Witten et al., §1.4, pp. 28–30",
    doi + "00001-5",
    [
      "Follow how a business question determines what to measure and evaluate.",
      "Xem câu hỏi kinh doanh quyết định việc cần đo gì và đánh giá ra sao.",
    ],
  ],
  "preparation-types-concept": [
    "Witten et al., §2.3, pp. 53–56",
    doi + "00002-7",
    [
      "Check why a code that looks like a number can still be a category.",
      "Đối chiếu vì sao mã viết bằng chữ số vẫn có thể là một nhóm, không phải đại lượng.",
    ],
  ],
  "visualization-scatter-concept": [
    "Weka Workbench, §2.2.8, p. 27",
    appendix + "#page=27",
    [
      "Find the two-dimensional visualization controls and compare two variables on the axes.",
      "Tìm mục đồ thị hai chiều và thử đặt hai biến lên hai trục.",
    ],
  ],
  "features-pca-concept": [
    "Witten et al., §8.3, pp. 304–307",
    doi + "00008-8",
    [
      "Compare retaining original columns with forming new directions from them.",
      "So cách giữ cột gốc với cách tạo các hướng biến thiên mới từ những cột đó.",
    ],
  ],
  "similarity-hierarchy-concept": [
    "Witten et al., §4.8, pp. 148–150",
    doi + "00004-0",
    [
      "Compare linkage choices and how the hierarchy represents nested clusters.",
      "Đối chiếu các tiêu chí gộp và cách cây thể hiện nhóm con nằm trong nhóm lớn hơn.",
    ],
  ],
  "generalization-split-concept": [
    "Witten et al., §5.1, pp. 163–165",
    doi + "00005-2",
    [
      "Identify which records are used to fit and which are used to estimate performance.",
      "Xác định dữ liệu nào dùng để huấn luyện, dữ liệu nào dùng để ước lượng chất lượng dự báo.",
    ],
  ],
  "text-weights-concept": [
    "Manning, Raghavan and Schütze: TF–IDF weighting",
    "https://nlp.stanford.edu/IR-book/html/htmledition/tf-idf-weighting-1.html",
    [
      "Compare the meaning of document frequency with a word's count inside one document; the reference uses a different IDF convention.",
      "Phân biệt số tài liệu có chứa từ với số lần từ xuất hiện trong một tài liệu. Tài liệu tham khảo dùng công thức IDF khác bài học.",
    ],
  ],
};

const terminology = [
  ["so lát lỗi", "so sánh lỗi theo từng nhóm"],
  [
    "tránh rò và đối chứng",
    "tránh dùng thông tin chưa có lúc dự báo và chọn một cách dự báo để so sánh",
  ],
  ["nhiều phần chia", "cả tập huấn luyện lẫn tập kiểm tra"],
  ["bên trong từng phần chia", "riêng trong từng tập huấn luyện"],
  ["trên phần giữ lại", "trên tập được giữ riêng"],
  ["cùng phần chia", "cùng cách chia dữ liệu"],
  ["các phần chia tương đương", "các lần chia mẫu theo cùng một cách"],
  [
    "xác minh phần chia đại diện cách dùng",
    "kiểm tra cách chia mẫu có giống tình huống sử dụng thực tế không",
  ],
  ["chuẩn đếm từ", "phương án đối chứng chỉ đếm từ"],
  ["Nhãn người", "Nhãn do người đọc gán"],
  ["độ phủ chưa biết", "phần chưa có dữ liệu"],
  ["sai lệch độ phủ", "sai lệch do dữ liệu không bao quát đủ"],
  [
    "căn kỳ và xử lý khoảng trống",
    "căn các mốc thời gian cho khớp rồi xử lý kỳ bị thiếu",
  ],
  ["Giữ khoảng trống cho ngày thiếu", "Để trống ngày không có số liệu"],
  [
    "Lập từ vựng và tần số tài liệu từ huấn luyện",
    "Lập danh sách từ và đếm số tài liệu chứa từng từ trong tập huấn luyện",
  ],
  [
    "biết véc-tơ có chuẩn hóa không",
    "kiểm tra xem véc-tơ có được chuẩn hóa hay không",
  ],
] as const;

export function naturalMiningVietnamese(body: string) {
  return terminology.reduce(
    (text, [before, after]) => text.replaceAll(before, after),
    body,
  );
}
