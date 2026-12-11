import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { readabilityKey } from "./readability-data";

const cases = [
  item(
    "One strip chart shows four x positions for 40 requests.|Một dải điểm có bốn vị trí x cho 40 yêu cầu.",
    "The positions do not reveal how many rows share each value.|Chỉ nhìn vị trí không biết có bao nhiêu dòng trùng mỗi giá trị.",
    "Count repeated coordinates and keep the observation count visible.|Đếm số điểm trùng tọa độ và ghi số quan sát.",
    "There can be only four requests because there are four positions.|Chỉ có thể có bốn yêu cầu vì có bốn vị trí.",
    "Delete duplicate coordinates before summarizing the data.|Xóa các tọa độ trùng trước khi tóm tắt dữ liệu.",
  ),
  item(
    "A plot uses a small random displacement to reveal identical records.|Biểu đồ dịch nhẹ các điểm ngẫu nhiên để thấy những lượt có cùng giá trị.",
    "The displaced positions are not new measurements.|Vị trí đã dịch không phải số đo mới.",
    "Disclose the displacement and compute statistics from the original values.|Ghi rõ việc dịch điểm và tính thống kê từ giá trị gốc.",
    "The displacement creates a more accurate measurement.|Việc dịch điểm tạo ra số đo chính xác hơn.",
    "Fit the numeric model to the displayed coordinates instead of the original rows.|Khớp mô hình bằng tọa độ đã dịch thay vì các dòng gốc.",
  ),
  item(
    "A dense chart uses transparency to reveal frequent positions.|Biểu đồ nhiều điểm dùng độ trong suốt để lộ nơi có nhiều quan sát.",
    "Darker marks suggest overlap but do not give exact counts.|Điểm đậm gợi có chồng lấp nhưng không cho số đếm chính xác.",
    "Provide a frequency table or counted cells for exact comparisons.|Cung cấp bảng tần số hoặc ô ghi số đếm để so chính xác.",
    "Every shade uniquely identifies an exact count to the reader.|Mỗi sắc độ cho người đọc biết chính xác số điểm.",
    "Rank exact frequencies by eye without any counted values.|Xếp hạng tần số chính xác bằng mắt mà không cần số đếm.",
  ),
  item(
    "A printout uses two lines distinguished only by hue.|Bản in có hai đường chỉ khác màu.",
    "A grayscale reader may not know which group each line represents.|Người đọc bản xám có thể không biết đường nào thuộc nhóm nào.",
    "Use direct labels and different line styles as well as color.|Dùng nhãn tên và kiểu nét khác nhau bên cạnh màu.",
    "A legend using the same colors always fixes the grayscale version.|Chú giải dùng đúng các màu đó luôn sửa được bản xám.",
    "Add more hues without changing labels or line styles.|Thêm màu mà không đổi nhãn hay kiểu nét.",
  ),
  item(
    "A chart title reads 'Success doubled' but the axis shows a barely changed rate.|Tiêu đề ghi 'Thành công tăng gấp đôi' nhưng trục cho thấy tỷ lệ chỉ thay đổi nhẹ.",
    "The text claims more than the plotted evidence supports.|Phần chữ đưa ra kết luận vượt quá bằng chứng trên hình.",
    "Name the actual rate change and explain the numerator and denominator.|Ghi thay đổi tỷ lệ thực và giải thích tử số, mẫu số.",
    "A headline can exaggerate because axis labels show the truth.|Tiêu đề có thể phóng đại vì nhãn trục vẫn cho biết sự thật.",
    "Crop the axis further so the headline appears accurate.|Cắt trục thêm để tiêu đề trông có vẻ đúng.",
  ),
  item(
    "A figure image will be included in an online report with a data table.|Ảnh biểu đồ sẽ đưa vào báo cáo trực tuyến có kèm bảng số liệu.",
    "Text and the exact-value table can make the comparison available without the image.|Mô tả bằng chữ và bảng số liệu giúp hiểu phép so mà không cần xem ảnh.",
    "State the main relationship in text and give the units and missing labels in the table.|Nêu mối liên hệ chính bằng chữ, ghi đơn vị và nhãn dữ liệu thiếu trong bảng.",
    "An alternative needs only to say 'image of a chart'.|Mô tả thay thế chỉ cần ghi 'ảnh biểu đồ'.",
    "Use unlabeled colored table cells to indicate all values.|Dùng các ô màu không nhãn để biểu thị mọi giá trị.",
  ),
  item(
    "Chart labels are hard to read after export at the target size.|Sau khi xuất theo kích thước sử dụng, nhãn trục rất khó đọc.",
    "Export size can change whether otherwise correct content is legible.|Kích thước xuất ảnh ảnh hưởng việc đọc nội dung dù số liệu đúng.",
    "Check text and contrast at the actual size and remove only nonessential clutter.|Kiểm tra chữ và tương phản ở kích thước thật, chỉ bỏ chi tiết không cần thiết.",
    "Correct calculations make unreadable labels irrelevant.|Phép tính đúng làm nhãn khó đọc không còn quan trọng.",
    "Delete the units and rely on decorative background elements.|Xóa đơn vị và dựa vào nền trang trí.",
  ),
  item(
    "A note calls a two-branch comparison the effect of a pilot policy.|Chú thích dùng so sánh hai chi nhánh để gọi là tác động của chính sách thử.",
    "An observed difference does not identify what would have happened without the policy.|Chênh lệch quan sát không xác định điều gì sẽ xảy ra nếu không có chính sách.",
    "Describe the difference and state what design or added evidence a causal claim would require.|Mô tả chênh lệch và nêu thiết kế hay bằng chứng cần thêm để kết luận nhân quả.",
    "A chart label can make the comparison causal.|Nhãn biểu đồ có thể biến phép so sánh thành kết luận nhân quả.",
    "Suppress uncertainty and recommend the policy directly from the comparison.|Giấu phần bất định và đề xuất chính sách ngay từ phép so.",
  ),
  item(
    "A new analyst needs to update a chart after another row arrives.|Người phân tích mới cần cập nhật hình sau khi có thêm một dòng.",
    "An image alone is not enough to regenerate the result.|Chỉ có ảnh không đủ để tái tạo kết quả.",
    "Keep the source, runnable code and checks that distinguish changed and unchanged outputs.|Giữ nguồn, mã chạy được và các phép kiểm phần đổi hay không đổi.",
    "The original version can be discarded once an image is exported.|Có thể bỏ phiên bản gốc ngay khi xuất ảnh.",
    "Edit the exported graphic's labels by hand instead of recalculating.|Sửa nhãn trực tiếp trên ảnh xuất thay vì tính lại.",
  ),
  item(
    "A rate caption shows 90% but omits how open requests were counted.|Chú thích tỷ lệ ghi 90% nhưng không cho biết yêu cầu còn mở được tính thế nào.",
    "Different denominator rules can make identical percentages mean different things.|Quy tắc mẫu số khác nhau có thể làm cùng tỷ lệ mang ý nghĩa khác nhau.",
    "State eligibility, cutoff, treatment of open requests and sample count.|Ghi điều kiện đưa vào, thời điểm chốt, cách tính lượt còn mở và số lượt.",
    "The percentage fixes the denominator without knowing the data scope.|Chỉ cần tỷ lệ là đã biết mẫu số, không cần phạm vi dữ liệu.",
    "Compare the rates as identical definitions because both use a percent symbol.|Coi định nghĩa tỷ lệ giống nhau vì cả hai đều có ký hiệu phần trăm.",
  ),
] as const;

const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);
const match = pairs([
  [
    "Observed duplicate value|Giá trị quan sát trùng",
    "Several requests share a recorded value|Nhiều yêu cầu có cùng giá trị ghi nhận",
  ],
  [
    "Light horizontal grid at major ticks|Lưới ngang nhẹ tại các mốc chính",
    "Context for reading quantities|Ngữ cảnh để đọc số lượng",
  ],
  [
    "Shape and color encode the same group|Hình dạng và màu chỉ cùng một nhóm",
    "Redundant encoding|Biểu diễn bổ sung",
  ],
  [
    "Caption explicitly names unresolved cases in denominator|Chú thích ghi trường hợp chưa xử lý trong mẫu số",
    "Defines how the rate is constructed|Xác định cách lập tỷ lệ",
  ],
  [
    "Brief text alternative|Mô tả ngắn thay thế",
    "Communicates the main comparison without the image|Truyền đạt phép so chính mà không cần hình",
  ],
  [
    "Exact-value table|Bảng số liệu chính xác",
    "Supports independent verification of reported figures|Hỗ trợ kiểm tra độc lập số liệu đã báo",
  ],
]);

export const readabilityPool = analyticsPool(readabilityKey, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([base, fact, , wrong, action]) =>
        one(
          ask(base, "Which reading is supported?", "Cách đọc nào có căn cứ?"),
          fact,
          wrong,
          action,
          p(
            "The chart title alone validates every underlying quantity.",
            "Chỉ tiêu đề là đủ để xác minh mọi số liệu gốc.",
          ),
        ),
      ),
    },
    {
      key: "repair",
      cases: cases.map(([base, , check, wrong, action]) =>
        one(
          ask(
            base,
            "What should the analyst do?",
            "Người phân tích nên làm gì?",
          ),
          check,
          action,
          wrong,
          p(
            "Remove the source so the figure is shorter.",
            "Bỏ nguồn để biểu đồ gọn hơn.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "audit",
      cases: cases.flatMap(([base, fact, check, wrong, action]) => [
        both(
          ask(
            base,
            "Select the supported conclusion and an appropriate action.",
            "Chọn kết luận có căn cứ và cách xử lý phù hợp.",
          ),
          fact,
          check,
          wrong,
          action,
        ),
        both(
          ask(
            base,
            "Select the two claims or actions to reject.",
            "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          action,
          fact,
          check,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "audit-two-figures",
      cases: cases.flatMap(([a, , check, , wrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , checkB, , wrongB]) =>
            both(
              p(
                `Figure A: ${a[0]} Figure B: ${b[0]} Select one appropriate action per figure.`,
                `Hình A: ${a[1]} Hình B: ${b[1]} Chọn một cách xử lý phù hợp cho mỗi hình.`,
              ),
              check,
              checkB,
              wrong,
              wrongB,
            ),
          ),
      ),
    },
  ],
  match,
  diagnose: cases.slice(0, 6).map(([base, , check]) => [base, check]),
});

export const readabilityReview = () =>
  composeAssessment(
    `${readabilityKey}-review`,
    [readabilityPool],
    "SECTION_REVIEW",
  );
