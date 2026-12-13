import { t, type Pair } from "./types";

type Table = {
  caption: Pair;
  cols: readonly Pair[];
  rows: readonly (readonly Pair[])[];
  read: Pair;
};
const v = (value: string): Pair => [value, value];
const table = (
  caption: Pair,
  cols: readonly Pair[],
  rows: readonly (readonly Pair[])[],
  read: Pair,
): Table => ({ caption, cols, rows, read });

export const workedTables: Readonly<Record<string, Table>> = {
  "workflow-decision": table(
    t(
      "Count the work created by the rule",
      "Đếm số lượt xử lý do quy tắc tạo ra",
    ),
    [
      t("Placement", "Vị trí"),
      t("Late", "Trả chậm"),
      t("On time", "Đúng hạn"),
      t("Total", "Tổng"),
    ],
    [
      [t("First eight", "Tám hồ sơ đầu"), v("3"), v("5"), v("8")],
      [t("Not contacted", "Không liên hệ"), v("2"), v("90"), v("92")],
      [
        t("All eligible accounts", "Tất cả tài khoản đủ điều kiện"),
        v("5"),
        v("95"),
        v("100"),
      ],
    ],
    t(
      "Read the first row for workload and precision; read the late-payment column for recall. There is room for only eight calls, so finding more of the five late accounts requires a different ranking, not simply moving the cutoff downward.",
      "Đọc hàng đầu để biết tải và precision; đọc cột trả chậm để tính recall. Chỉ có tám lượt gọi, nên muốn tìm được nhiều hơn trong năm ca chậm cần cách xếp hạng tốt hơn, không thể chỉ hạ ngưỡng rồi gọi thêm.",
    ),
  ),
  "workflow-evidence": table(
    t(
      "Use the same comparison in both months",
      "Dùng cùng phép so ở cả hai tháng",
    ),
    [
      t("Month", "Tháng"),
      t("Category A", "Nhóm A"),
      t("Other categories", "Các nhóm còn lại"),
      t("Gap", "Chênh lệch"),
    ],
    [
      [
        t("April: discovery", "Tháng 4: phát hiện"),
        v("9/60 = 15%"),
        v("12/240 = 5%"),
        t("10 points", "10 điểm %"),
      ],
      [
        t("May: verification", "Tháng 5: kiểm chứng"),
        v("4/80 = 5%"),
        v("12/300 = 4%"),
        t("1 point", "1 điểm %"),
      ],
    ],
    t(
      "Use within-group rates because category sizes differ. Apply the five-point rule only to May; comparing April's gap with the rule would reuse the data that motivated it.",
      "Dùng tỷ lệ trong từng nhóm vì quy mô khác nhau. Chỉ áp ngưỡng năm điểm cho tháng 5; áp cho tháng 4 là dùng lại dữ liệu đã gợi ra quy tắc.",
    ),
  ),
  "workflow-cutoff": table(
    t(
      "Check the clock that controls availability",
      "Kiểm tra mốc quyết định dữ liệu có dùng được không",
    ),
    [
      t("Field", "Trường"),
      t("Timing evidence", "Bằng chứng thời điểm"),
      t("At 10:00?", "Dùng lúc 10:00?"),
    ],
    [
      [
        t("Order value", "Giá trị đơn"),
        t("Entered 09:48", "Nhập lúc 09:48"),
        t("Yes", "Có"),
      ],
      [
        t("Carrier scan", "Lượt quét vận chuyển"),
        t(
          "Occurred 09:50; uploaded 10:15",
          "Quét lúc 09:50; tải lên lúc 10:15",
        ),
        t("No", "Không"),
      ],
      [
        t("Refund request", "Yêu cầu hoàn tiền"),
        t("Requested three days later", "Yêu cầu sau ba ngày"),
        t("No; later outcome evidence", "Không; dùng để quan sát kết quả"),
      ],
    ],
    t(
      "The second row fails even though the event happened before the cutoff. This is why the data should preserve when a field became visible, not just when the event occurred.",
      "Dòng thứ hai bị loại dù sự kiện xảy ra trước mốc chốt. Vì vậy, cần giữ thời điểm trường có thể dùng, chứ không chỉ lúc sự kiện xảy ra.",
    ),
  ),
  "preparation-types": table(
    t(
      "Preserve the meaning that a default import can lose",
      "Giữ ý nghĩa mà cách nhập mặc định có thể làm mất",
    ),
    [
      t("Raw record", "Bản ghi gốc"),
      t("Canonical value", "Giá trị dùng để so"),
      t("Reason", "Lý do"),
    ],
    [
      [
        v("0012 / 12"),
        t("Two distinct text IDs", "Hai mã văn bản khác nhau"),
        t("Leading zeros are significant here", "Số 0 đầu có ý nghĩa"),
      ],
      [
        t("0 / blank", "0 / ô trống"),
        t("Observed zero / unknown", "Số 0 quan sát / chưa biết"),
        t("Different value states", "Hai trạng thái khác nhau"),
      ],
      [
        v("09:00 UTC+7"),
        v("02:00 UTC"),
        t("Same instant on a common clock", "Cùng thời điểm trên một múi giờ"),
      ],
    ],
    t(
      "Do not turn this table into a global rule that all leading zeros are always meaningful. The data dictionary decides whether the two strings identify separate entities here.",
      "Không suy rộng rằng số 0 đầu luôn có ý nghĩa trong mọi bộ dữ liệu. Chính từ điển dữ liệu cho biết hai chuỗi ở đây có phải hai mã khác nhau không.",
    ),
  ),
  "preparation-scale": table(
    t(
      "Transform the later waits without recalculating the reference",
      "Đổi thang thời gian chờ kỳ sau mà không tính lại mốc",
    ),
    [
      t("Wait (min)", "Chờ (phút)"),
      t("z = (wait − 20)/5", "z = (chờ − 20)/5"),
      t("Min–max", "Min–max"),
    ],
    [
      [v("15"), v("−1"), v("0.25")],
      [v("30"), v("2"), v("1")],
      [v("35"), v("3"), v("1.25")],
    ],
    t(
      "The 35-minute result exceeds the old maximum in original units. The value 1.25 records that fact; it is not an error to fix by changing the reference.",
      "35 phút vượt mức tối đa cũ theo đơn vị gốc. Giá trị 1,25 ghi lại điều đó; không phải lỗi cần sửa bằng cách đổi mốc.",
    ),
  ),
  "visualization-distribution": table(
    t(
      "Check that each area recovers the share",
      "Kiểm tra diện tích mỗi cột có cho lại tỷ trọng không",
    ),
    [
      t("Interval (million VND)", "Khoảng (triệu đồng)"),
      t("Width", "Độ rộng"),
      t("Count", "Số lượt"),
      t("Share", "Tỷ trọng"),
      t("Density", "Mật độ"),
    ],
    [
      [v("[0, 5)"), v("5"), v("2"), v("20%"), v("0.04")],
      [v("[5, 15)"), v("10"), v("4"), v("40%"), v("0.04")],
      [v("[15, 35)"), v("20"), v("4"), v("40%"), v("0.02")],
    ],
    t(
      "Read down the density column first, then compare it with the count and share columns. The first two bars have equal height but unequal area; the next two have equal area but unequal height. The units of height are proportion per million VND.",
      "Đọc cột mật độ rồi đối chiếu với số lượt và tỷ trọng. Hai cột đầu cao bằng nhau nhưng diện tích khác; hai cột cuối có diện tích bằng nhau nhưng cao khác nhau. Đơn vị chiều cao là tỷ trọng trên mỗi triệu đồng.",
    ),
  ),
  "visualization-time-plots": table(
    t(
      "Separate a missing rate from a verified zero",
      "Tách tỷ lệ bị thiếu khỏi số 0 có thật",
    ),
    [
      t("Date", "Ngày"),
      t("Attempts", "Số lượt"),
      t("Failures", "Số lỗi"),
      t("Failure rate", "Tỷ lệ lỗi"),
    ],
    [
      [v("01/06"), v("100"), v("6"), v("6%")],
      [v("02/06"), v("400"), v("8"), v("2%")],
      [
        v("03/06"),
        t("Unknown", "Chưa biết"),
        t("Unknown", "Chưa biết"),
        t("Not observed", "Chưa quan sát"),
      ],
      [v("04/06"), v("200"), v("0"), v("0%")],
      [t("Observed total", "Tổng đã quan sát"), v("700"), v("14"), v("2%")],
    ],
    t(
      "More failures occurred on June 2, yet the rate fell because the number of attempts increased. June 3 contributes to neither numerator nor denominator; June 4 contributes 200 attempts, even though it contributes no failures.",
      "Ngày 2/6 có nhiều lỗi hơn nhưng tỷ lệ giảm vì số lượt tăng. Ngày 3/6 không đóng góp vào tử số hay mẫu số; ngày 4/6 vẫn đóng góp 200 lượt dù không có lỗi.",
    ),
  ),
  "features-filters": table(
    t(
      "Classify why a field is removed before fitting",
      "Phân loại lý do loại biến trước khi huấn luyện",
    ),
    [t("Input", "Đầu vào"), t("Finding", "Nhận định"), t("Action", "Xử lý")],
    [
      [
        t("Amounts in thousands and millions", "Số tiền theo nghìn và triệu"),
        t("Same measurement; correlation 1", "Cùng đại lượng; tương quan 1"),
        t("Keep one in a declared unit", "Giữ một cột, ghi đơn vị"),
      ],
      [
        t("Channel", "Kênh"),
        t(
          "Constant in these training rows",
          "Không đổi trên các dòng huấn luyện",
        ),
        t("Remove for this fit", "Loại ở lần huấn luyện này"),
      ],
      [
        t("Refund time", "Thời điểm hoàn tiền"),
        t("Arrives after the decision", "Có sau quyết định"),
        t("Exclude regardless of score", "Loại dù điểm đánh giá cao"),
      ],
    ],
    t(
      "These reasons are not interchangeable: redundancy, lack of variation and late arrival need different checks. Only the third is an eligibility violation independent of the sample.",
      "Ba lý do không thay thế cho nhau: trùng thông tin, không biến thiên và đến muộn cần ba cách kiểm tra. Chỉ lý do thứ ba là vi phạm điều kiện dùng dữ liệu, không phụ thuộc mẫu.",
    ),
  ),
  "features-wrappers": table(
    t("Read the gain within each period", "Đọc mức cải thiện trong từng kỳ"),
    [
      t("Period", "Kỳ"),
      t("MAE with sensor", "MAE có cảm biến"),
      t("MAE without", "MAE không có"),
      t("Gain (days)", "Cải thiện (ngày)"),
    ],
    [
      [v("1"), v("8.0"), v("8.1"), v("0.1")],
      [v("2"), v("10.0"), v("10.1"), v("0.1")],
    ],
    t(
      "The sensor wins twice, but the gain is one quarter of the required 0.4 day in each period. Comparing a model in period 1 to the other model in period 2 would conflate model choice with workload differences.",
      "Cảm biến cho lỗi thấp hơn ở cả hai kỳ, nhưng mỗi mức cải thiện chỉ bằng một phần tư ngưỡng 0,4 ngày. So mô hình ở kỳ 1 với mô hình kia ở kỳ 2 sẽ trộn tác động của mô hình với khác biệt giữa hai kỳ.",
    ),
  ),
  "similarity-neighborhood": table(
    t(
      "Trace how additional votes change the result",
      "Theo dõi lá phiếu thêm làm kết quả đổi ra sao",
    ),
    [
      v("k"),
      t("Labels used, nearest first", "Nhãn dùng, theo thứ tự gần trước"),
      t("Positive : negative", "Dương : âm"),
      t("Prediction", "Dự báo"),
    ],
    [
      [v("1"), v("1"), v("1 : 0"), v("1")],
      [v("3"), v("1, 0, 0"), v("1 : 2"), v("0")],
      [v("5"), v("1, 0, 0, 0, 1"), v("2 : 3"), v("0")],
    ],
    t(
      "The distance ranking does not change; only the set allowed to vote changes. Adding the last positive vote does not undo the existing negative majority.",
      "Thứ tự khoảng cách không đổi; chỉ tập có quyền bỏ phiếu thay đổi. Thêm lá phiếu dương cuối cùng vẫn không đảo được đa số âm.",
    ),
  ),
  "generalization-errors": table(
    t(
      "Normalize errors before comparing fits",
      "Đưa sai số về cùng thang trước khi so",
    ),
    [
      t("Candidate", "Phương án"),
      t("Training", "Huấn luyện"),
      t("Validation", "Xác thực"),
      t("Gap", "Chênh lệch"),
    ],
    [
      [
        t("Deep tree", "Cây sâu"),
        v("4/200 = 2%"),
        v("24/100 = 24%"),
        t("22 points", "22 điểm %"),
      ],
      [
        t("Shallow tree", "Cây nông"),
        v("16/200 = 8%"),
        v("13/100 = 13%"),
        t("5 points", "5 điểm %"),
      ],
      [t("Baseline", "Quy tắc mốc"), v("—"), v("20/100 = 20%"), v("—")],
    ],
    t(
      "Compare the validation column first for candidate selection, then use the training column for diagnosis. The deep tree's better fit in training does not translate to the later records.",
      "Đọc cột xác thực trước để chọn, rồi dùng cột huấn luyện để chẩn đoán. Cây sâu khớp tốt hơn ở tập học nhưng không giữ được ưu thế trên dữ liệu sau.",
    ),
  ),
  "generalization-regularize": table(
    t(
      "Read subgroup error alongside aggregate error",
      "Đọc sai số nhóm cạnh sai số chung",
    ),
    [
      t("Min. leaf size", "Số dòng tối thiểu mỗi lá"),
      t("All errors", "Lỗi chung"),
      t("Subgroup errors", "Lỗi trong nhóm"),
    ],
    [
      [v("1"), v("22/100"), v("5/10")],
      [v("10"), v("15/100"), v("2/10")],
      [v("25"), v("16/100"), v("5/10")],
    ],
    t(
      "Size 25 is only one point worse than size 10 overall, but three more of the ten subgroup records fail. Keep the subgroup's denominator visible so students can judge both the difference and how few records it comes from.",
      "Mức 25 chỉ kém mức 10 một điểm phần trăm tính chung, nhưng sai thêm ba trong mười hồ sơ của nhóm. Cần giữ mẫu số để thấy cả mức chênh lệch lẫn việc phép so dựa trên ít hồ sơ.",
    ),
  ),
  "evaluation-matrix": table(
    t(
      "Reconcile the matrix to all 40 loans",
      "Đối chiếu ma trận với đủ 40 khoản vay",
    ),
    [
      t("Decision", "Quyết định"),
      t("Actually late", "Thực tế trả chậm"),
      t("Actually on time", "Thực tế đúng hạn"),
      t("Total", "Tổng"),
    ],
    [
      [t("Flagged", "Có cảnh báo"), v("6 (TP)"), v("2 (FP)"), v("8")],
      [t("Not flagged", "Không cảnh báo"), v("4 (FN)"), v("28 (TN)"), v("32")],
      [t("Total", "Tổng"), v("10"), v("30"), v("40")],
    ],
    t(
      "Follow the alerted row for precision and the actually-late column for recall. Both start from six correct alerts, but dividing by eight answers a different question from dividing by ten.",
      "Đọc hàng có cảnh báo để tính precision và cột thực tế trả chậm để tính recall. Cả hai bắt đầu từ sáu ca cảnh báo đúng, nhưng chia cho tám trả lời câu hỏi khác với chia cho mười.",
    ),
  ),
  "evaluation-comparison": table(
    t(
      "Identify which records account for the average gain",
      "Tìm hồ sơ tạo ra mức cải thiện trung bình",
    ),
    [
      t("Order", "Đơn"),
      t("Model A error", "Lỗi mô hình A"),
      t("Baseline B error", "Lỗi quy tắc B"),
      t("B − A (min)", "B − A (phút)"),
    ],
    [
      [v("1"), v("3"), v("4"), v("+1")],
      [v("2"), v("4"), v("3"), v("−1")],
      [v("3"), v("5"), v("5"), v("0")],
      [v("4"), v("4"), v("8"), v("+4")],
      [v("5"), v("6"), v("6"), v("0")],
      [v("6"), v("2"), v("4"), v("+2")],
    ],
    t(
      "The total gain is six minutes, and order 4 contributes four. This tells you which record should be inspected before arguing that the improvement will be broadly distributed.",
      "Tổng cải thiện là sáu phút và đơn 4 đóng góp bốn phút. Vì vậy đây là hồ sơ cần kiểm tra trước khi nói rằng cải thiện trải đều ở mọi đơn.",
    ),
  ),
  "web-event": table(
    t(
      "Keep the zero-event eligible sessions in the denominator",
      "Giữ phiên đủ điều kiện nhưng không có sự kiện trong mẫu số",
    ),
    [
      t("Eligible session", "Phiên đủ điều kiện"),
      t("Event IDs after reconciliation", "Mã sự kiện sau đối chiếu"),
      t("Had a click?", "Có lượt nhấp?"),
    ],
    [
      [v("S1"), v("C1, C2"), t("Yes", "Có")],
      [v("S2"), v("C3"), t("Yes", "Có")],
      [
        v("S3"),
        v("—"),
        t("No in this complete example", "Không, trong ví dụ đủ dữ liệu"),
      ],
      [
        v("S4"),
        v("—"),
        t("No in this complete example", "Không, trong ví dụ đủ dữ liệu"),
      ],
    ],
    t(
      "C1 counts once; C2 is a distinct event even though it comes from the same session. Counting the rows marked yes yields two sessions, not three events.",
      "C1 chỉ tính một lần; C2 là sự kiện khác dù cùng phiên. Đếm dòng Có cho hai phiên, không phải ba sự kiện.",
    ),
  ),
  "web-provenance": table(
    t(
      "Compare prices only after bringing both versions to the same unit",
      "Chỉ so giá sau khi đưa hai phiên bản về cùng đơn vị",
    ),
    [
      t("Item", "Sản phẩm"),
      t("v1 (dollars)", "v1 (đô la)"),
      t("v2 (cents)", "v2 (xu)"),
      t("v2 (dollars)", "v2 (đô la)"),
    ],
    [
      [v("1"), v("12"), v("1200"), v("12")],
      [v("2"), v("18"), v("1800"), v("18")],
    ],
    t(
      "Comparing matched items makes the conversion visible. Without the source unit or overlap records you could not safely guess that the factor is 100.",
      "So các sản phẩm trùng nhau giúp kiểm tra phép quy đổi. Nếu không biết đơn vị gốc hoặc không có bản ghi chung, không thể đoán an toàn rằng hệ số là 100.",
    ),
  ),
  "text-tokens": table(
    t(
      "Trace a Vietnamese negation through the representation",
      "Theo dõi phủ định tiếng Việt qua bước biểu diễn",
    ),
    [
      t("Message", "Tin nhắn"),
      t("Tokens", "Đơn vị tách"),
      t("Adjacent pairs", "Cặp liền nhau"),
    ],
    [
      [v("không thu phí"), v("không / thu / phí"), v("không thu; thu phí")],
      [v("thu phí"), v("thu / phí"), v("thu phí")],
    ],
    t(
      "Both retain the pair thu phí, but only the first retains không thu. The example uses whitespace for a transparent comparison; production Vietnamese tokenization need not use that rule.",
      "Cả hai giữ cặp «thu phí», nhưng chỉ dòng đầu có «không thu». Ví dụ dùng dấu cách để dễ kiểm tra; khi làm thật không nhất thiết chọn cách tách đó cho tiếng Việt.",
    ),
  ),
  "text-text-evaluation": table(
    t(
      "Check for a subgroup regression hidden by the overall score",
      "Kiểm tra nhóm bị giảm chất lượng dù điểm chung tăng",
    ),
    [
      t("Group", "Nhóm"),
      t("New pipeline", "Phương án mới"),
      t("Baseline", "Quy tắc mốc"),
    ],
    [
      [t("Vietnamese", "Tiếng Việt"), v("90/100"), v("86/100")],
      [t("Multilingual", "Đa ngôn ngữ"), v("5/10"), v("7/10")],
      [t("Overall", "Chung"), v("95/110"), v("93/110")],
    ],
    t(
      "Four extra correct Vietnamese routes outweigh two lost multilingual routes in the total. That arithmetic explains how the overall result improves even though the multilingual group violates a 60% floor.",
      "Bốn lượt phân đúng thêm ở nhóm tiếng Việt lớn hơn hai lượt phân sai thêm ở nhóm đa ngôn ngữ. Vì vậy điểm chung tăng dù nhóm đa ngôn ngữ không đạt mức tối thiểu 60%.",
    ),
  ),
};

export function renderTable(data: Table, lang: 0 | 1) {
  const row = (cells: readonly Pair[]) =>
    "| " + cells.map((cell) => cell[lang]).join(" | ") + " |";
  return [
    "**" + data.caption[lang] + "**",
    [
      row(data.cols),
      row(data.cols.map(() => v("---"))),
      ...data.rows.map(row),
    ].join("\n"),
    data.read[lang],
  ].join("\n\n");
}
