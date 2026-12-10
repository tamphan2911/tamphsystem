import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { baCourseId, t } from "./model";
import { forecastRiskReview, liquidityReview } from "./capacity-review";

const counts = [
  {
    base: [14, 9],
    proposal: [25, 7, -2],
    name: t("parking permits", "giấy phép đỗ xe"),
  },
  {
    base: [32, 16],
    proposal: [50, 4, 2],
    name: t("library cards", "thẻ thư viện"),
  },
  {
    base: [22, 8],
    proposal: [39, 6, -4],
    name: t("staff training records", "hồ sơ tập huấn"),
  },
  {
    base: [17, 6],
    proposal: [28, 9, -5],
    name: t("sports bookings", "đặt sân thể thao"),
  },
  {
    base: [24, 6],
    proposal: [39, 9, -5],
    name: t("resident permits", "giấy phép cư trú"),
  },
  {
    base: [28, 7],
    proposal: [42, 8, -3],
    name: t("equipment inspections", "kiểm định thiết bị"),
  },
  {
    base: [21, 12],
    proposal: [44, 8, -5],
    name: t("childcare bookings", "đặt chỗ giữ trẻ"),
  },
  {
    base: [13, 9],
    proposal: [27, 7, -2],
    name: t("studio access", "quyền vào phòng ghi hình"),
  },
  {
    base: [28, 12],
    proposal: [55, 8, -5],
    name: t("emergency stock", "hàng dự phòng khẩn cấp"),
  },
  {
    base: [16, 10],
    proposal: [33, 8, -3],
    name: t("shuttle scheduling", "xếp lịch xe đưa đón"),
  },
] as const;

const money = (n: number) => t(`${n} million VND`, `${n} triệu đồng`);
const time = (n: number) =>
  t(`${n} minutes`, `${String(n).replace(".", ",")} phút`);

const incremental = counts.map(
  ({ name, base: [u, c], proposal: [s, o, adjustment] }) => {
    const project = s + o + adjustment;
    const delta = project - u - c;
    const adjust =
      adjustment < 0
        ? t(
            `a documented ${-adjustment} million rebate`,
            `khoản hoàn có xác nhận ${-adjustment} triệu`,
          )
        : t(
            `a ${adjustment} million exit fee`,
            `phí chấm dứt ${adjustment} triệu`,
          );
    return one(
      t(
        `For ${name[0]}, keeping the current system costs ${u} million for upkeep and ${c} million for compliance. Its replacement costs ${s} million for setup and ${o} million for service, with ${adjust[0]}. All occur next year. What is the incremental cost?`,
        `Với việc ${name[1]}, giữ hệ thống hiện tại tốn ${u} triệu bảo trì và ${c} triệu tuân thủ. Thay mới tốn ${s} triệu thiết lập, ${o} triệu vận hành, có ${adjust[1]}. Mọi khoản đều thuộc năm tới. Chi phí tăng thêm là bao nhiêu?`,
      ),
      money(delta),
      money(project),
      money(project - u),
      money(s + o - u - c),
    );
  },
);

type Decision = readonly [Text, Text, Text, Text, Text];
const decisions: readonly Decision[] = [
  [
    t(
      "A new membership app fits the annual budget but cash is released quarterly after its initial payment is due.",
      "Ứng dụng hội viên trong ngân sách năm nhưng chỉ giải ngân theo quý, sau hạn thanh toán đợt đầu.",
    ),
    t(
      "Check funding on the actual payment dates.",
      "Kiểm tiền có sẵn vào đúng các ngày phải trả.",
    ),
    t(
      "Compare staged payment or a smaller pilot with do-minimum.",
      "So trả theo đợt hoặc thử nhỏ với phương án duy trì.",
    ),
    t(
      "Use annual affordability as proof of cash on the due date.",
      "Coi vừa ngân sách năm là có sẵn tiền ngày đến hạn.",
    ),
    t(
      "Start before funding approval because future benefit is positive.",
      "Bắt đầu trước khi duyệt tiền vì lợi ích dự tính dương.",
    ),
  ],
  [
    t(
      "A medical-stock system demo works, but the night shift has no qualified substitute.",
      "Bản trình diễn hệ thống kho y tế chạy được, nhưng ca đêm thiếu người thay đủ điều kiện.",
    ),
    t(
      "Treat staffing as an unresolved business feasibility condition.",
      "Coi bố trí người là điều kiện nghiệp vụ chưa xử lý.",
    ),
    t(
      "Rehearse a night-shift absence after a substitute is authorized.",
      "Diễn tập vắng người ca đêm sau khi có người thay được ủy quyền.",
    ),
    t(
      "Mark the roster complete because the program runs.",
      "Coi lịch trực đủ vì phần mềm chạy.",
    ),
    t(
      "Record the absence only after campus-wide adoption.",
      "Chỉ ghi thiếu người sau khi áp dụng toàn trường.",
    ),
  ],
  [
    t(
      "A shared booking desk saves time on paper, but salaries and overtime remain unchanged.",
      "Bàn đặt lịch chung giảm công theo dự tính, nhưng lương và giờ làm thêm phải trả không đổi.",
    ),
    t(
      "Separate freed hours from confirmed cash savings.",
      "Tách giờ có thêm khỏi khoản tiền tiết kiệm đã xác nhận.",
    ),
    t(
      "Name the new work assigned to those hours and verify it.",
      "Nêu việc sẽ chuyển sang số giờ đó và kiểm có thực hiện không.",
    ),
    t(
      "Book the full wage value as an immediate bank saving.",
      "Ghi toàn bộ giá trị tiền lương thành tiền tiết kiệm ngay.",
    ),
    t(
      "Count each hour twice to capture all benefits.",
      "Đếm mỗi giờ hai lần để thu đủ lợi ích.",
    ),
  ],
  [
    t(
      "The archive exporter already omits confirmation IDs needed for audits.",
      "Công cụ xuất sổ hiện đã thiếu mã xác nhận cần cho kiểm tra.",
    ),
    t(
      "Record a known issue rather than only a likelihood.",
      "Ghi một vấn đề đã có, không chỉ ghi xác suất.",
    ),
    t(
      "Reconcile a known sample to identify what is omitted.",
      "Đối chiếu tập mẫu đã biết để xác định phần thiếu.",
    ),
    t(
      "Mark the current data usable pending a post-launch check.",
      "Coi dữ liệu hiện tại dùng được, sau mở rộng mới kiểm.",
    ),
    t(
      "Treat the supplied missing values as confirmed negative responses.",
      "Coi trường bị thiếu là đã xác nhận câu trả lời không.",
    ),
  ],
  [
    t(
      "A free migration is offered now, but ending the old contract next year would create a fee.",
      "Hiện được miễn phí chuyển, nhưng nếu chấm dứt hợp đồng cũ năm sau phải trả phí.",
    ),
    t(
      "Include the fee if owed only under the change.",
      "Đưa phí vào nếu chỉ phải trả khi đổi.",
    ),
    t(
      "Place it in the correct period in the incremental comparison.",
      "Ghi phí đúng kỳ trong phép so tăng thêm.",
    ),
    t(
      "Ignore every old-system payment as sunk.",
      "Bỏ mọi khoản của hệ thống cũ vì cho là chi phí chìm.",
    ),
    t(
      "Assume the word free covers later obligations.",
      "Coi chữ miễn phí là không còn nghĩa vụ sau này.",
    ),
  ],
  [
    t(
      "A staffing forecast alternates ordinary and deadline weeks; the deadline moved this month.",
      "Dự báo nhân lực xen tuần thường và tuần chốt; tháng này hạn đã dời.",
    ),
    t(
      "Verify which weeks actually had deadline conditions.",
      "Kiểm tuần nào thực sự có điều kiện chốt hạn.",
    ),
    t(
      "Evaluate forecasts using only data known when each was made.",
      "Đánh giá dự báo bằng dữ liệu đã biết lúc lập từng dự báo.",
    ),
    t(
      "Use this month's eventual actuals when reconstructing predictions.",
      "Dùng số thực tế sau này của tháng này để dựng dự báo cũ.",
    ),
    t(
      "Keep the old alternating positions even if labels now differ.",
      "Giữ vị trí xen kẽ cũ dù tính chất tuần đã đổi.",
    ),
  ],
  [
    t(
      "In the same holiday window, cancellations and corrections both tend to peak.",
      "Trong cùng đợt nghỉ, lượt hủy và sửa đều có xu hướng cao điểm.",
    ),
    t(
      "Model the peaks together when measuring overload.",
      "Đưa hai cao điểm vào tình huống chung khi đo quá tải.",
    ),
    t(
      "Distinguish expected minutes from the chance capacity is exceeded.",
      "Tách số phút kỳ vọng khỏi khả năng vượt công suất.",
    ),
    t(
      "Multiply probabilities without an independence justification.",
      "Nhân xác suất dù chưa có căn cứ độc lập.",
    ),
    t(
      "Average away the peak because mean effort is low.",
      "Lấy bình quân để bỏ cao điểm vì công kỳ vọng thấp.",
    ),
  ],
  [
    t(
      "A legal-review desk has 20 spare minutes, but the separate approval role is short 15.",
      "Bàn soát pháp lý dư 20 phút nhưng vai trò duyệt riêng lại thiếu 15.",
    ),
    t(
      "Identify the shortfall by authorised role.",
      "Chỉ ra phần thiếu theo từng vai trò có thẩm quyền.",
    ),
    t(
      "Verify whether work may be reassigned before counting spare capacity.",
      "Kiểm có được giao chéo trước khi dùng số phút dư làm bù.",
    ),
    t(
      "Publish a pooled surplus as evidence that all roles are covered.",
      "Báo tổng còn dư nên mọi vai trò đã đủ.",
    ),
    t(
      "Swap qualifications merely because both measures use minutes.",
      "Đổi quyền làm việc chỉ vì cùng đo bằng phút.",
    ),
  ],
  [
    t(
      "An option ranks first only when onboarding has much less weight than speed.",
      "Một phương án chỉ xếp đầu khi dễ triển khai có trọng số thấp hơn tốc độ nhiều.",
    ),
    t(
      "Show how rankings change under agreed plausible weights.",
      "Cho xem thứ tự đổi thế nào theo các bộ trọng số có lý.",
    ),
    t(
      "Ask the decision owner to confirm which trade-off is acceptable.",
      "Đề nghị người có quyền xác nhận đánh đổi nào chấp nhận được.",
    ),
    t(
      "Choose the weight that guarantees the desired proposal wins.",
      "Chọn trọng số bảo đảm phương án mình muốn thắng.",
    ),
    t(
      "Label the ranking insensitive to priorities.",
      "Gọi thứ tự này là không đổi theo ưu tiên.",
    ),
  ],
  [
    t(
      "The dean funded a two-week trial. Supplier renewal would commit another nine months.",
      "Trưởng đơn vị duyệt thử hai tuần. Gia hạn nhà cung cấp sẽ cam kết thêm chín tháng.",
    ),
    t(
      "Treat renewal as a separate funding decision.",
      "Coi gia hạn là quyết định cấp kinh phí riêng.",
    ),
    t(
      "Review the agreed trial evidence before requesting renewal.",
      "Xem kết quả đợt thử theo tiêu chí đã chốt rồi mới xin gia hạn.",
    ),
    t(
      "Allow renewal based on the earlier pilot signature alone.",
      "Cho gia hạn chỉ dựa vào chữ ký duyệt thử.",
    ),
    t(
      "Remove the baseline from the renewal proposal.",
      "Bỏ cách làm mốc khỏi hồ sơ xin gia hạn.",
    ),
  ],
];

const interpretation = decisions.map(([prompt, correct, , wrong1, wrong2]) =>
  one(
    t(
      `${prompt[0]} What belongs in the assessment?`,
      `${prompt[1]} Nên ghi gì trong đánh giá?`,
    ),
    correct,
    wrong1,
    wrong2,
    t(
      "Approve immediately with no stated condition.",
      "Duyệt ngay mà không nêu điều kiện.",
    ),
  ),
);
const diligence = decisions.map(([prompt, correct, verify, wrong1, wrong2]) =>
  both(
    t(
      `${prompt[0]} Choose the appropriate treatment and supporting action.`,
      `${prompt[1]} Chọn cách xử lý và việc kiểm tra phù hợp.`,
    ),
    correct,
    verify,
    wrong1,
    wrong2,
  ),
);
const investments = [
  [23, 15, 18],
  [47, 25, 31],
  [36, 16, 17],
  [51, 29, 26],
  [29, 12, 18],
] as const;
const appraisal = investments.map(([cost, y1, y2]) => {
  const npv = (-cost + y1 / 1.1 + y2 / 1.1 ** 2).toFixed(2);
  const value = (s: string) =>
    t(`NPV is ${s} million VND.`, `NPV là ${s.replace(".", ",")} triệu đồng.`);
  return both(
    t(
      `An option costs ${cost} million VND today and yields ${y1} and ${y2} million at the next two year ends, relative to do-minimum. At a 10% annual rate, choose the NPV to two decimals and its correct use.`,
      `Phương án tốn ${cost} triệu đồng hôm nay, cuối hai năm lần lượt thu thêm ${y1} và ${y2} triệu so với duy trì tối thiểu. Chiết khấu 10%/năm. Chọn NPV đến hai chữ số và cách dùng đúng.`,
    ),
    value(npv),
    t(
      "Check the spending authority and cash availability separately before committing.",
      "Kiểm riêng quyền duyệt và tiền có sẵn trước khi cam kết.",
    ),
    value((-cost + y1 + y2).toFixed(2)),
    t(
      "Use NPV alone as proof of authorization.",
      "Chỉ dựa vào NPV để khẳng định đã được duyệt.",
    ),
  );
});

const series = [
  [16, 41, 17, 44, 21, 49],
  [24, 64, 27, 66, 26, 72],
  [35, 71, 40, 76, 44, 80],
  [45, 86, 48, 87, 46, 94],
  [19, 45, 20, 50, 22, 58],
] as const;
const forecast = series.map((row) => {
  const mae = (lag: number) =>
    (Math.abs(row[4] - row[4 - lag]!) + Math.abs(row[5] - row[5 - lag]!)) / 2;
  const error = (label: Text, n: number) =>
    t(
      `${label[0]}: ${n} claims.`,
      `${label[1]}: ${String(n).replace(".", ",")} hồ sơ.`,
    );
  const seasonal = t("Same-phase MAE", "MAE lấy cùng vị trí chu kỳ");
  const naive = t("Last-value MAE", "MAE lấy kỳ ngay trước");
  return both(
    t(
      `Six observations alternate ordinary and cutoff weeks: ${row.join(", ")}. Use rolling one-week-ahead forecasts. For weeks 5 and 6, select both correct mean absolute errors.`,
      `Sáu số quan sát xen tuần thường và tuần chốt: ${row.join(", ")}. Mỗi lần dự báo trước một tuần, chỉ dùng số đã có lúc đó. Chọn đúng hai sai số tuyệt đối bình quân ở tuần 5 và 6.`,
    ),
    error(seasonal, mae(2)),
    error(naive, mae(1)),
    error(seasonal, mae(1)),
    error(naive, mae(2)),
  );
});

const workloads = [
  [18, 4, 3, 9, 80],
  [20, 7, 2, 11, 115],
  [16, 5, 4, 6, 94],
  [26, 8, 3, 5, 122],
  [13, 9, 5, 8, 140],
  [33, 6, 2, 13, 150],
  [40, 4, 2, 12, 118],
  [24, 10, 3, 7, 135],
  [16, 15, 4, 5, 130],
  [37, 7, 3, 9, 166],
] as const;
const perRole = workloads.map(([normal, special, a, b, capacity], i) => {
  const required = a * normal + b * special;
  const signedGap = capacity - required;
  const gap = (n: number): Text =>
    n >= 0
      ? t(`A surplus of ${n} minutes.`, `Dư ${n} phút.`)
      : t(`A shortfall of ${-n} minutes.`, `Thiếu ${-n} phút.`);
  const subject =
    i % 2
      ? t("the specialist", "chuyên viên")
      : t("the assessor", "người thẩm định");
  return both(
    t(
      `Demand is ${normal} regular and ${special} special cases. For ${subject[0]}, one case takes ${a} and ${b} minutes, respectively; ${capacity} minutes are staffed. Select work required and the resulting capacity gap.`,
      `Nhu cầu là ${normal} hồ sơ thường và ${special} hồ sơ đặc biệt. ${subject[1]} cần lần lượt ${a} và ${b} phút mỗi hồ sơ; ca có ${capacity} phút. Chọn số phút cần và phần thừa hoặc thiếu.`,
    ),
    time(required),
    gap(signedGap),
    time(a * (normal + special)),
    gap(-signedGap || -1),
  );
});

const stress = [
  [0.2, 70, 180, 120],
  [0.3, 90, 170, 130],
  [0.4, 60, 210, 140],
  [0.25, 96, 184, 130],
  [0.15, 80, 220, 120],
  [0.35, 60, 180, 125],
  [0.1, 110, 250, 135],
  [0.45, 50, 190, 125],
  [0.25, 72, 200, 126],
  [0.2, 88, 208, 121],
] as const;
const workloadRisk = stress.map(([p, regular, peak, max]) => {
  const percent = (n: number) =>
    t(
      `${Math.round(100 * n)}% probability of overload.`,
      `Xác suất quá tải ${Math.round(100 * n)}%.`,
    );
  const mean = Number(((1 - p) * regular + p * peak).toFixed(2));
  return both(
    t(
      `A forecast has only two workload states. The peak has probability ${Math.round(100 * p)}% and needs ${peak} minutes; output in the other state needs ${regular}. Capacity is ${max} minutes. Select the expected workload and overload probability.`,
      `Dự báo chỉ có hai tình huống. Cao điểm xác suất ${Math.round(100 * p)}%, cần ${peak} phút; bình thường cần ${regular}. Có ${max} phút. Chọn công kỳ vọng và xác suất quá tải.`,
    ),
    time(mean),
    percent(p),
    time((regular + peak) / 2),
    percent(1 - p),
  );
});

const evidence: Pair[] = decisions
  .slice(0, 6)
  .map(([prompt, correct]) => [prompt, correct]);
const controls: Pair[] = decisions
  .slice(4)
  .map(([prompt, , verify]) => [prompt, verify]);

export function feasibilityReview() {
  const id = baCourseId + "-feasibility";
  const pool = analyticsPool(id, {
    easy: [
      { key: "incremental", cases: incremental },
      { key: "interpretation", cases: interpretation },
    ],
    medium: [
      { key: "capacity", cases: perRole },
      { key: "diligence", cases: diligence },
    ],
    hard: [
      { key: "stress", cases: workloadRisk },
      { key: "appraisal-and-forecast", cases: [...appraisal, ...forecast] },
      {
        key: "liquidity-and-forecast-risk",
        cases: [...liquidityReview, ...forecastRiskReview],
      },
    ],
    match: evidence,
    diagnose: controls,
  });
  return composeAssessment(id + "-review", [pool], "SECTION_REVIEW");
}
