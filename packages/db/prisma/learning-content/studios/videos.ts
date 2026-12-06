import { video } from "../economics-sessions";
import { pair as p } from "./model";

function watch(
  id: string,
  credit: string,
  minutes: number,
  title: ReturnType<typeof p>,
  focus: ReturnType<typeof p>,
  summary: ReturnType<typeof p>,
) {
  return video({ id, credit, minutes, title, focus, summary });
}

const mit = "MIT OpenCourseWare";
const mru = "Marginal Revolution University";
const oslis = "Oregon School Library Information System";

// Each video follows the first worked example it supports.
export const studioVideos: Readonly<
  Record<string, ReturnType<typeof video>[]>
> = {
  "ledger-signed-balances": [
    watch(
      "nykOeWgQcHM",
      mit,
      52,
      p("Video: What is computation?", "Video: Tính toán là gì?"),
      p(
        "Identify the difference between writing instructions and executing them. Predict the value stored after an assignment.",
        "Phân biệt viết chỉ dẫn và thực thi. Dự đoán giá trị được lưu sau một phép gán.",
      ),
      p(
        "An expression yields a value; an assignment binds a name to that value. A ledger program applies these steps in an explicit order.",
        "Biểu thức cho một giá trị; phép gán gắn tên với giá trị ấy. Chương trình sổ tiền thực hiện các bước theo thứ tự rõ ràng.",
      ),
    ),
  ],
  "ledger-overdraft-boundary": [
    watch(
      "0jljZRnHwOI",
      mit,
      51,
      p("Video: Branching and iteration", "Video: Rẽ nhánh và lặp"),
      p(
        "Pause at a conditional and predict which indented block runs. How would you test a withdrawal exactly at its allowed limit?",
        "Dừng ở một câu điều kiện và dự đoán khối thụt lề nào chạy. Kiểm thế nào khi số tiền rút đúng hạn mức?",
      ),
      p(
        "Conditionals choose a block; loops repeat a block. Boundary tests distinguish policies such as < and <=.",
        "Điều kiện chọn khối; vòng lặp lặp lại khối. Ca biên phân biệt quy tắc < và <=.",
      ),
    ),
  ],
  "ledger-interest-function": [
    watch(
      "MjbuarJ7SE0",
      mit,
      50,
      p("Video: Design reusable functions", "Video: Thiết kế hàm tái sử dụng"),
      p(
        "What is the difference between printing a result and returning it? Sketch how a second function could use the returned interest.",
        "Khác nhau thế nào giữa in và trả kết quả? Vẽ cách hàm thứ hai dùng số lãi được trả về.",
      ),
      p(
        "A function contract describes inputs and results. A return value can be used in later calculations, unlike a printed message.",
        "Hợp đồng hàm mô tả đầu vào và đầu ra. Giá trị trả về dùng được trong phép tính sau, khác thông báo in.",
      ),
    ),
  ],
  "ledger-csv-reconcile": [
    watch(
      "9H6muyZjms0",
      mit,
      52,
      p(
        "Video: Testing, debugging, and exceptions",
        "Video: Kiểm thử, gỡ lỗi và ngoại lệ",
      ),
      p(
        "Write a normal import test and one test for a malformed amount. What should happen before the ledger is updated?",
        "Viết một ca nhập bình thường và một ca số tiền lỗi. Điều gì nên xảy ra trước khi cập nhật sổ?",
      ),
      p(
        "Design tests around expected behavior and edge cases. Handle bad inputs explicitly; normal-looking output is not enough to prove correctness.",
        "Thiết kế kiểm thử quanh hành vi mong đợi và ca biên. Xử lý dữ liệu lỗi rõ ràng; kết quả nhìn hợp lý chưa đủ chứng minh đúng.",
      ),
    ),
  ],
  "ds-grain": [
    watch(
      "Z1Yd7upQsXY",
      "CS Dojo",
      18,
      p("Video: Refresh Python variables", "Video: Ôn biến trong Python"),
      p(
        "Watch how assignments change a name’s value. When is a dictionary or set preferable to saving each buyer to a new variable?",
        "Theo dõi phép gán đổi giá trị theo tên. Khi nào nên dùng từ điển hoặc tập hợp thay vì mỗi người mua một biến?",
      ),
      p(
        "Names clarify what values mean. A meaningful name does not replace a grain definition or a type check.",
        "Tên làm rõ ý nghĩa giá trị. Tên tốt không thay định nghĩa cấp quan sát hay kiểm tra kiểu.",
      ),
    ),
  ],
  "ds-group-count": [
    watch(
      "qy0fDqoMJx8",
      "Data School",
      16,
      p(
        "Video: When to use pandas groupby",
        "Video: Khi nào dùng groupby trong pandas",
      ),
      p(
        "Find the grouping key and the aggregation in an example. Change the aggregation from a mean to a count in your own notebook.",
        "Tìm khóa nhóm và phép gộp trong một ví dụ. Đổi phép gộp từ trung bình sang số đếm trong notebook.",
      ),
      p(
        "Grouping defines sets of rows; aggregation summarizes each set. Choose between row counts, non-missing field counts, and totals deliberately.",
        "Phân nhóm tạo tập hàng; tổng hợp tóm tắt từng tập. Chọn có chủ đích giữa đếm hàng, đếm giá trị có dữ liệu và tính tổng.",
      ),
    ),
  ],
  "ds-outlier-impact": [
    watch(
      "9H6muyZjms0",
      mit,
      52,
      p(
        "Video: Test a data-quality rule before trusting a report",
        "Video: Kiểm thử quy tắc chất lượng dữ liệu trước khi tin báo cáo",
      ),
      p(
        "Use the debugging examples as a checklist. Test a missing denominator, a valid zero, and an unexpectedly large observation.",
        "Dùng ví dụ gỡ lỗi làm danh sách kiểm. Thử mẫu số thiếu, số 0 hợp lệ và quan sát lớn bất thường.",
      ),
      p(
        "A regression test captures a known failure. Validating calculation behavior is separate from judging whether a real-world observation is plausible.",
        "Kiểm thử hồi quy ghi lại lỗi đã biết. Kiểm tính toán khác với đánh giá quan sát thực có hợp lý không.",
      ),
    ),
  ],
  "micro-elastic-revenue": [
    watch(
      "J82_xd5XxXg",
      mru,
      13,
      p(
        "Video: Elasticity and access to substitutes",
        "Video: Co giãn và hàng thay thế",
      ),
      p(
        "Compare the steep and flat demand examples. Predict how availability of substitutes affects the size of an observed response.",
        "So ví dụ cầu dốc và thoải. Dự đoán hàng thay thế ảnh hưởng độ lớn phản ứng thế nào.",
      ),
      p(
        "Elasticity compares proportional responses. Different products and time horizons can show very different responses to the same price change.",
        "Co giãn so phản ứng theo tỷ lệ. Sản phẩm và khoảng thời gian khác có thể phản ứng rất khác với cùng mức đổi giá.",
      ),
    ),
  ],
  "micro-monopoly-repricing": [
    watch(
      "SZCV-Gm0Tf4",
      mru,
      8,
      p(
        "Video: Price discrimination and resale",
        "Video: Phân biệt giá và bán lại",
      ),
      p(
        "Identify two groups in a real example and explain why resale could undermine the pricing strategy.",
        "Xác định hai nhóm trong ví dụ và giải thích vì sao bán lại có thể phá chiến lược giá.",
      ),
      p(
        "Segmented pricing can reflect different demand responses. A price difference by itself is not proof of price discrimination if costs differ.",
        "Giá theo nhóm có thể phản ánh phản ứng cầu khác nhau. Chênh giá riêng nó không chứng minh phân biệt giá nếu chi phí khác.",
      ),
    ),
  ],
  "macro-real-rate": [
    watch(
      "q59tZKP0HME",
      mru,
      7,
      p(
        "Video: Money, velocity, and nominal spending",
        "Video: Tiền, vòng quay và chi tiêu danh nghĩa",
      ),
      p(
        "Identify the role of velocity. If velocity changes along with money, why is the change in nominal spending not determined by money alone?",
        "Xác định vai trò vòng quay. Nếu vòng quay đổi cùng cung tiền, vì sao chi danh nghĩa không do riêng cung tiền quyết định?",
      ),
      p(
        "The quantity equation relates money and velocity to nominal output. A prediction about prices needs extra assumptions about velocity and real output.",
        "Phương trình số lượng nối tiền và vòng quay với sản lượng danh nghĩa. Dự báo giá cần giả định thêm về vòng quay và sản lượng thực.",
      ),
    ),
  ],
  "macro-exchange-quote": [
    watch(
      "GJjfCPGt7lg",
      mru,
      6,
      p("Video: Real exchange rates", "Video: Tỷ giá thực"),
      p(
        "Write down the quote convention before using the price-level ratio in the video. What would change under the reciprocal convention?",
        "Ghi chiều yết trước khi dùng tỷ lệ mức giá trong video. Quy ước nghịch đảo sẽ đổi điều gì?",
      ),
      p(
        "Real exchange rates adjust a currency quote for differences in price levels. Keep the quote convention and price ratio consistent.",
        "Tỷ giá thực điều chỉnh tỷ giá theo chênh mức giá. Giữ nhất quán chiều yết và tỷ lệ giá.",
      ),
    ),
  ],
  "research-search-union": [
    watch(
      "rL3JmEgmcSE",
      oslis,
      7,
      p("Video: Boolean search operators", "Video: Toán tử Boolean khi tìm"),
      p(
        "Predict how OR and AND affect the list of hits before each example. Apply the same logic to one block from your search log.",
        "Dự đoán OR và AND đổi kết quả ra sao trước mỗi ví dụ. Áp dụng logic vào một cụm trong nhật ký.",
      ),
      p(
        "OR combines alternatives; AND intersects concepts. NOT excludes records and can accidentally remove relevant papers.",
        "OR gộp lựa chọn; AND lấy giao các khái niệm. NOT loại hồ sơ và có thể bỏ nhầm bài phù hợp.",
      ),
    ),
  ],
  "research-screen-yield": [
    watch(
      "rSajulSMY34",
      oslis,
      7,
      p(
        "Video: Nesting, phrases, and truncation",
        "Video: Ngoặc nhóm, cụm từ và ký tự cắt",
      ),
      p(
        "Write (mobile OR digital) AND lending, then explain how a phrase search or a truncation symbol might change the hits.",
        "Viết (mobile OR digital) AND lending rồi giải thích tìm cụm từ hay ký tự cắt làm đổi kết quả thế nào.",
      ),
      p(
        "Parentheses tell a database which concepts to combine first. Phrase and wildcard syntax varies, so log the query as executed on each platform.",
        "Ngoặc cho biết cụm nào gộp trước. Cú pháp cụm từ và ký tự đại diện khác nhau, nên ghi truy vấn thực chạy ở từng nền tảng.",
      ),
    ),
  ],
};
