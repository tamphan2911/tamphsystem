import { independentPractice, readingSection } from "../reading-structure";
import { b } from "./contract";

const source =
  "https://research-information.bris.ac.uk/ws/files/189416884/dyz032.pdf#page=4";
const spark =
  "https://spark.apache.org/docs/3.5.10/sql-ref-null-semantics.html#builtin-aggregate-expressions-";
const theory = b(
  `**Missingness** describes which values were not recorded and what makes that more likely. Start from the full dispatch manifest, with one row per shipment. Here the missing value is elapsed time, not the shipment itself. A measured zero is a valid duration; a null means the duration is unknown. In SQL, \`COUNT(*)\` counts manifest rows and \`COUNT(elapsed_hours)\` counts recorded durations, including zero. Neither count establishes why values are missing.

- **Missing completely at random (MCAR):** The chance of missing a duration does not depend on observed fields or on the actual duration. A logging system that randomly drops messages with the same probability for every shipment is an example, if the drop really is independent. The measured subset represents the full roster in expectation, not necessarily in a small sample.
- **Missing at random (MAR):** After accounting for observed fields, the chance of missing a duration no longer depends on the duration. For example, night-shift scans may have a higher loss rate, but within each shift short and long shipments could still have equal chances of being recorded. An overall rate from measured rows can be misleading if shifts differ in performance and representation. With MAR and measured outcomes in every shift, weight the within-shift rates by each shift's share of the full roster, not by its share of measured rows.
- **Missing not at random (MNAR):** Even after accounting for the observed fields, whether a duration is missing depends on unobserved information. For example, within the same hub and shift, longer deliveries may be more likely to go unrecorded if the scanner closes an order before delivery. Weighting by hub and shift alone cannot fix this selection.

Unequal coverage can challenge MCAR; equal coverage does not prove it. The measured table alone generally cannot distinguish MAR from MNAR. Check collection rules and verify a sample from the manifest, including missing outcomes. Where evidence is still incomplete, report which assumptions you used and how sensitive the result is to alternatives. A stratum with no measured outcomes cannot supply an estimate simply by assigning it a weight.

Sources: [Hughes et al. (2019), Box 1](${source}) for the definitions; [Spark SQL null semantics](${spark}) for the two counts.`,
  `**Cơ chế dữ liệu thiếu** mô tả giá trị nào không được ghi nhận và điều gì làm khả năng bị thiếu tăng lên. Trước hết, dùng danh sách điều phối đầy đủ, mỗi dòng là một vận đơn. Ở đây thiếu thời gian giao hàng, không phải thiếu vận đơn. Số 0 là một kết quả đã đo; null nghĩa là chưa biết thời gian. Trong SQL, \`COUNT(*)\` đếm tất cả đơn trong danh sách; \`COUNT(elapsed_hours)\` chỉ đếm đơn có số đo, kể cả số 0. Cả hai phép đếm đều không cho biết vì sao có ô trống.

- **Thiếu hoàn toàn ngẫu nhiên (MCAR):** Khả năng thiếu số đo không phụ thuộc vào thông tin đã ghi hay thời gian giao thực tế. Ví dụ, hệ thống làm rơi thông báo với cùng một xác suất cho mọi vận đơn, miễn là việc mất thông báo thực sự không liên quan đến các đặc điểm của đơn. Về trung bình, nhóm đo được đại diện cho toàn bộ danh sách; một mẫu nhỏ vẫn có thể chênh lệch do ngẫu nhiên.
- **Thiếu ngẫu nhiên có điều kiện (MAR):** Sau khi xét các thông tin đã quan sát, khả năng thiếu không còn phụ thuộc vào thời gian giao thực tế. Chẳng hạn, ca đêm có thể mất lượt quét nhiều hơn, nhưng trong cùng một ca, đơn giao nhanh và giao chậm có cơ hội được ghi nhận như nhau. Tỷ lệ chung tính trên các đơn có số đo có thể lệch nếu các ca vừa khác về tỷ lệ đúng hẹn, vừa có mức độ ghi nhận khác nhau. Nếu giả định MAR hợp lý và ca nào cũng có số đo, lấy tỷ lệ của mỗi ca nhân với tỷ trọng của ca đó trong toàn bộ danh sách, không dùng tỷ trọng trong nhóm có số đo.
- **Thiếu không ngẫu nhiên (MNAR):** Ngay cả khi đã xét thông tin quan sát được, khả năng thiếu vẫn phụ thuộc vào thông tin chưa quan sát. Ví dụ, trong cùng điểm trung chuyển và cùng ca, đơn giao lâu dễ mất số đo hơn do máy quét khóa hồ sơ trước khi giao xong. Chỉ đặt lại trọng số theo điểm và ca không giải quyết được chọn lọc này.

Tỷ lệ có số đo chênh lệch rõ có thể là bằng chứng chống lại MCAR; tỷ lệ bằng nhau không chứng minh MCAR. Chỉ nhìn vào bảng đã ghi nhận thường không phân biệt được MAR với MNAR. Hãy kiểm tra quy trình thu thập và xác minh mẫu lấy từ danh sách điều phối, gồm cả các đơn thiếu kết quả. Nếu bằng chứng vẫn chưa đủ, nêu giả định và kiểm tra kết quả thay đổi thế nào khi đổi giả định. Một nhóm không có số đo nào sẽ không tự có ước lượng chỉ vì được gán trọng số.

Nguồn (tiếng Anh): [Hughes và cộng sự (2019), Hộp 1](${source}) giải thích ba cơ chế; [tài liệu Spark SQL về null](${spark}) giải thích hai cách đếm.`,
);

const interpretation = b(
  `The manifest gives day and night equal population weights, but the measured table weights them 36/44 and 8/44. The pooled measured rate is 34/44 (77.27%). If MAR holds given shift, the shift-standardized estimate is 0.5 × 75% + 0.5 × 87.5% = 81.25%. That is an estimate under an assumption, not a verified fleet rate. It can still be too high if the longest night deliveries tend to be unmeasured even within the night shift.`,
  `Trong toàn bộ danh sách, ca ngày và ca đêm có tỷ trọng bằng nhau. Trong nhóm có số đo, hai tỷ trọng lại là 36/44 và 8/44. Tỷ lệ gộp trên nhóm có số đo là 34/44 (77,27%). Nếu MAR đúng sau khi xét ca, ước lượng sau khi điều chỉnh theo tỷ trọng ca là 0,5 × 75% + 0,5 × 87,5% = 81,25%. Đây là ước lượng dựa trên giả định, không phải tỷ lệ đã xác minh. Kết quả vẫn có thể quá cao nếu ngay trong ca đêm, các đơn giao lâu nhất cũng dễ thiếu số đo hơn.`,
);

export function addMissingnessTheory(body: string, lang: 0 | 1) {
  const firstHeading = lang ? "Khái niệm và bối cảnh" : "Concept and context";
  const nextHeading = lang
    ? "Lấy mẫu trong tệp quét không tìm lại được đơn vắng mặt"
    : "Sampling from the scan file cannot recover absent orders";
  const revised = body
    .replace(
      `## ${firstHeading}\n\n`,
      readingSection(
        b("How values go missing", "Vì sao dữ liệu bị thiếu"),
        theory[lang],
        lang,
      ) + `\n\n## ${firstHeading}\n\n`,
    )
    .replace(
      `\n\n## ${nextHeading}`,
      `\n\n${interpretation[lang]}\n\n## ${nextHeading}`,
    );
  return (
    revised +
    "\n\n" +
    independentPractice(
      [
        b(
          "An independent time log shows that even within the night shift, five-hour deliveries are twice as likely to lack a scan as one-hour deliveries. Is a shift-only MAR assumption supported? What should you show alongside the observed night rate?",
          "Nhật ký thời gian độc lập cho thấy ngay trong ca đêm, đơn giao trong năm giờ có khả năng thiếu lượt quét gấp đôi đơn giao trong một giờ. Giả định MAR chỉ dựa vào ca có còn hợp lý không? Bạn nên báo cáo thêm gì bên cạnh tỷ lệ đúng hẹn trong nhóm có số đo của ca đêm?",
        ),
        b(
          "No. Measured coverage still depends on actual duration within the same shift. For the original scan data and a model that only conditions on shift, this supports MNAR. Report coverage and what remains unknown. Use verified outcomes from a manifest sample, or show how the all-shipment rate changes under plausible late-delivery assumptions. Do not fill in zero hours.",
          "Không. Trong cùng một ca, khả năng có số đo vẫn phụ thuộc vào thời gian giao thực tế. Đối với dữ liệu quét ban đầu và mô hình chỉ xét ca, đây là bằng chứng ủng hộ MNAR. Hãy báo tỷ lệ có số đo và số đơn chưa rõ kết quả. Dùng kết quả xác minh trên mẫu từ danh sách điều phối hoặc trình bày tỷ lệ toàn bộ thay đổi thế nào dưới các giả định hợp lý về số đơn trễ. Không điền 0 giờ vào ô thiếu.",
        ),
      ],
      lang,
    )
  );
}
