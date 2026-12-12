import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b } from "./contract";
import { addMissingnessTheory } from "./missingness";

const coverageTable = b(
  `| Dispatch shift | All shipments | Measured | Confirmed on time | Missing duration |
| --- | ---: | ---: | ---: | ---: |
| Day | 40 | 36 | 27 | 4 |
| Night | 40 | 8 | 7 | 32 |`,
  `| Ca điều phối | Tổng đơn | Có số đo | Xác nhận đúng hẹn | Thiếu thời gian |
| --- | ---: | ---: | ---: | ---: |
| Ngày | 40 | 36 | 27 | 4 |
| Đêm | 40 | 8 | 7 | 32 |`,
);

export const originalMeasurementBias = note(
  "missingness-by-dispatch-shift",
  b(
    "Check whether measured orders represent all orders",
    "Kiểm tra số đo có đại diện cho toàn bộ vận đơn không",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A manager sees better on-time performance at night and proposes moving staff to the day shift. Before changing staffing, check whether the night figure comes from a different slice of orders. The manifest identifies every dispatch; the scan system reports a duration only when the relevant scans arrive. Keep both sources in the denominator audit.",
          "Quản lý thấy tỷ lệ đúng hẹn ban đêm cao hơn nên muốn chuyển nhân sự sang ca ngày. Trước khi đổi lịch, hãy xem số liệu ban đêm có đến từ một nhóm đơn quá khác hay không. Danh sách điều phối ghi mọi vận đơn; hệ thống quét chỉ có thời gian khi nhận đủ lượt quét cần thiết. Dùng cả hai nguồn để đối chiếu mẫu số.",
        )[lang],
        method: b(
          "For each shift, calculate how much of the manifest has a duration before comparing on-time rates. Investigate missing results at their source. Lost records could be unrelated to shift or outcome; they could depend on known fields such as shift; or, even within a shift, long delays might make the final scan less likely to be recorded. The table can show unequal coverage, but cannot establish the last mechanism by itself.",
          "Ở mỗi ca, tính tỷ lệ đơn trong danh sách điều phối có số đo trước khi so tỷ lệ đúng hẹn. Kiểm tra nguyên nhân thiếu ngay tại nguồn. Bản ghi có thể thất lạc không liên quan đến ca hay kết quả; có thể thiếu nhiều hơn ở một ca đã biết; hoặc ngay trong cùng một ca, đơn trễ lâu dễ mất lượt quét cuối hơn. Bảng phát hiện mức độ có số đo khác nhau nhưng tự nó không xác định được nguyên nhân cuối cùng.",
        )[lang],
        worked: [
          b(
            "This separate synthetic audit uses one row per shift. Counts refer to shipments, not scan events. A known on-time count excludes all unmeasured shipments.",
            "Bảng giả lập riêng này có một dòng cho mỗi ca. Số đếm là số vận đơn, không phải số lượt quét. Số đơn xác nhận đúng hẹn không tính các đơn thiếu số đo.",
          )[lang],
          coverageTable[lang],
          b(
            "The day shift measures 36/40 (90%) and 27/36 measured orders are on time (75%). The night shift measures only 8/40 (20%), though 7/8 are on time among those eight (87.5%). At night, at least 7 and at most 39 of the 40 shipments could be on time: one is known late, the other 32 are unknown. The observed ordering does not justify moving staff. Request an independent sample of night orders from the manifest, including unmeasured ones, and verify outcomes in dispatch or recipient records.",
            "Ca ngày đo được 36/40 đơn (90%), trong đó 27/36 đơn đúng hẹn (75%). Ca đêm chỉ đo được 8/40 đơn (20%), dù 7/8 đơn đó đúng hẹn (87,5%). Trong cả 40 đơn ca đêm, số đúng hẹn có thể từ 7 đến 39: một đơn đã biết là trễ, còn 32 đơn chưa biết. Thứ hạng trong nhóm có số đo chưa đủ để chuyển nhân sự. Hãy lấy mẫu độc lập từ danh sách đơn ca đêm, gồm cả đơn thiếu số đo, rồi xác minh bằng chứng từ điều phối hoặc từ người nhận.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Sampling from the scan file cannot recover absent orders",
          "Lấy mẫu trong tệp quét không tìm lại được đơn vắng mặt",
        ),
        variation: b(
          "A sample drawn only from successful scans excludes every order without a usable scan, no matter how large it is. Start from the manifest and define day and night strata. If you oversample night to diagnose the issue, report shift-specific results or use weights tied to the sampling design before estimating a combined rate.",
          "Mẫu chỉ rút từ các lượt quét thành công bỏ hết đơn không có lượt quét dùng được, dù mẫu lớn đến đâu. Hãy bắt đầu từ danh sách điều phối và chia thành hai tầng ngày, đêm. Nếu lấy nhiều đơn ca đêm hơn để kiểm tra sự cố, hãy báo riêng theo ca hoặc dùng trọng số theo cách lấy mẫu trước khi ước lượng tỷ lệ chung.",
        )[lang],
        practice: [
          b(
            "A reconciliation recovers ten night durations, only two of them on time. Update the observed rate and coverage. Does this alone establish why durations were missing?",
            "Đối chiếu tìm lại thời gian cho mười đơn ca đêm, trong đó chỉ hai đơn đúng hẹn. Cập nhật tỷ lệ trong nhóm có số đo và mức độ có số đo. Kết quả này đã đủ xác định vì sao ban đầu bị thiếu chưa?",
          ),
          b(
            "Coverage increases to 18/40 and the observed rate becomes 9/18. The new results change the description materially. The reconciliation is not necessarily a random sample and 22 orders remain unknown, so neither the missingness mechanism nor the true night rate is established.",
            "Tỷ lệ có số đo tăng lên 18/40 và tỷ lệ đúng hẹn trong nhóm này còn 9/18. Kết quả mô tả thay đổi rõ rệt. Các đơn tìm lại chưa chắc là mẫu ngẫu nhiên và 22 đơn vẫn chưa biết kết quả, nên chưa xác định được nguyên nhân thiếu hay tỷ lệ thật của ca đêm.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "A hub reports 99% on time, but reliable scans cover 10% of its manifest. What check most directly tests how representative that figure is?",
    "Một điểm báo đúng hẹn 99%, nhưng chỉ 10% số đơn trong danh sách có lượt quét đáng tin. Cách nào kiểm tra trực tiếp nhất mức độ đại diện của con số này?",
  ),
  [
    b(
      "Sample from the manifest, including unmeasured shipments, and verify their outcomes independently.",
      "Lấy mẫu từ danh sách điều phối, gồm cả đơn thiếu số đo, rồi xác minh kết quả từ nguồn độc lập.",
    ),
    b(
      "Double the sample of orders that already have reliable scans.",
      "Tăng gấp đôi mẫu lấy trong nhóm đã có lượt quét đáng tin.",
    ),
    b(
      "Replace every missing duration with the median from measured shipments.",
      "Điền mọi giờ còn thiếu bằng trung vị của các đơn đo được.",
    ),
  ],
  { correct: 0, minutes: 25 },
);

export const readingMeasurementBias = {
  ...originalMeasurementBias,
  content: addMissingnessTheory(originalMeasurementBias.content, 0),
  contentVi: addMissingnessTheory(originalMeasurementBias.contentVi, 1),
  completionCheck: {
    ...originalMeasurementBias.completionCheck,
    explanation:
      "The full manifest includes shipments missing from the scan file. Sampling from it and verifying outcomes independently can reveal whether the measured subset differs from the rest. A larger scan-only sample still excludes all unmeasured shipments.",
    explanationVi:
      "Danh sách điều phối đầy đủ có cả các đơn vắng mặt trong tệp quét. Lấy mẫu từ danh sách rồi xác minh bằng nguồn độc lập giúp kiểm tra nhóm có số đo có khác phần còn lại không. Tăng cỡ mẫu trong tệp quét vẫn bỏ sót mọi đơn thiếu số đo.",
  },
};
