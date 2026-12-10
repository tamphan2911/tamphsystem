import { b } from "./contract";
import { examBank, five, pair } from "./exam-design";
import { both, codePrompt, one } from "./review-builder";

export const finalSql = examBank(
  [
    five("known-count", (at, { measured, hub }) =>
      one(
        codePrompt(
          at(
            `there are ${measured + 1} rows, with exactly ${measured} durations measured, including one zero. What does this query return?`,
            `có ${measured + 1} dòng, đúng ${measured} dòng có số đo, gồm một số 0. Truy vấn trả về gì?`,
          ),
          `SELECT COUNT(elapsed_hours) FROM manifest WHERE hub = '${hub}'`,
          "sql",
        ),
        b(`${measured} measured shipments.`, `${measured} vận đơn có số đo.`),
        b(
          `${measured - 1} because zero does not count.`,
          `${measured - 1} vì không tính số 0.`,
        ),
        b(
          `${measured + 1} because null counts as a duration.`,
          `${measured + 1} vì null được tính như thời gian.`,
        ),
        b(
          "NULL because at least one duration is missing.",
          "NULL vì có ít nhất một thời gian bị thiếu.",
        ),
      ),
    ),
    five("complete-pair", (at, { measured }) =>
      one(
        at(
          `there are ${measured} measured durations but only two of those same shipments have known distances. How many complete pairs can a distance-time chart show?`,
          `có ${measured} đơn có thời gian, nhưng chỉ hai đơn trong số đó có quãng đường. Biểu đồ quãng đường và thời gian vẽ được bao nhiêu cặp đầy đủ?`,
        ),
        b("Two.", "Hai cặp."),
        b(
          `All ${measured} durations, after giving missing distances a value of zero.`,
          `Cả ${measured} số giờ, sau khi điền 0 vào quãng đường thiếu.`,
        ),
        b(
          "None, because incomplete shipments invalidate the complete pairs.",
          "Không cặp nào vì đơn thiếu dữ liệu làm các cặp đầy đủ không hợp lệ.",
        ),
        b(
          "One per distinct duration, regardless of distance.",
          "Một cặp cho mỗi giá trị thời gian khác nhau, bất kể quãng đường.",
        ),
      ),
    ),
  ],
  [
    pair(
      "A frozen alert rule reaches its detection target but exceeds the desk's stated capacity in one week.",
      "Quy tắc đã chốt đạt tỷ lệ phát hiện yêu cầu nhưng có một tuần vượt công suất của nhóm kiểm tra.",
      "Keep expansion on hold and verify a capacity response before reconsidering.",
      "Tạm dừng mở rộng và kiểm tra cách xử lý thiếu công suất trước khi xem xét lại.",
    ),
    pair(
      "An end scan is missing although an independent recipient confirmation arrived within the fixed observation window.",
      "Thiếu lượt quét cuối dù đã có xác nhận độc lập từ người nhận trong khoảng theo dõi đã định.",
      "Investigate capture or export failure before classifying the delivery as unfinished.",
      "Kiểm tra khâu ghi nhận hoặc xuất tệp trước khi xếp đơn vào nhóm chưa giao xong.",
    ),
    pair(
      "The follow-up sample gives smaller shifts a higher chance of selection, but some audited cases remain unresolved.",
      "Mẫu xác minh cho ca ít đơn xác suất được chọn cao hơn, nhưng một số đơn được kiểm tra vẫn chưa rõ kết quả.",
      "Retain the unequal design weights and show unresolved evidence separately.",
      "Giữ trọng số thiết kế khác nhau và báo riêng các đơn chưa xác minh được.",
    ),
    pair(
      "The report shows identical observed recall in two hubs, but one hub has far fewer scored incidents.",
      "Hai điểm có cùng tỷ lệ phát hiện quan sát, nhưng một điểm có ít sự cố được chấm hơn hẳn.",
      "Show the incident denominator and uncertainty rather than treating the evidence as equally precise.",
      "Báo mẫu số sự cố và độ bất định thay vì coi hai kết quả có cùng độ chính xác.",
    ),
    pair(
      "A pooled coefficient is negative while separately measured service groups have positive coefficients.",
      "Hệ số tính chung là âm trong khi các nhóm dịch vụ có số đo riêng đều cho hệ số dương.",
      "Check service composition and overlapping ranges before interpreting the pooled association.",
      "Kiểm tra cơ cấu dịch vụ và phần quãng đường chung trước khi diễn giải hệ số gộp.",
    ),
  ],
  {
    choose: [
      five("wrong-filter", (at, { hub }) =>
        both(
          codePrompt(
            at(
              "an analyst wants every service represented, even if no orders were measured. Which two issues must be fixed?",
              "người phân tích muốn giữ mọi dịch vụ, kể cả nhóm chưa đo được đơn nào. Hai vấn đề nào cần sửa?",
            ),
            `SELECT service, COUNT(*) AS total, COUNT(elapsed_hours) AS measured\nFROM manifest WHERE hub = '${hub}' AND elapsed_hours IS NOT NULL\nGROUP BY service`,
            "sql",
          ),
          b(
            "A service that is entirely unmeasured disappears.",
            "Dịch vụ không có số đo biến mất.",
          ),
          b(
            "For other services, total no longer represents every order.",
            "Ở dịch vụ còn lại, total không còn đại diện cho mọi đơn.",
          ),
          b(
            "Every row with elapsed hours of zero is excluded by IS NOT NULL.",
            "Mọi dòng có số giờ 0 đều bị IS NOT NULL loại.",
          ),
          b(
            "COUNT(elapsed_hours) always exceeds COUNT(*) after this filter.",
            "COUNT(elapsed_hours) luôn lớn hơn COUNT(*) sau bộ lọc.",
          ),
        ),
      ),
      five("sample-frame", (at, { measured }) =>
        both(
          at(
            `there are ${measured} complete distance-time pairs, all from the express service. The manager wants a claim about all services. Which two steps are justified?`,
            `có ${measured} cặp đủ số đo quãng đường và thời gian, đều thuộc express. Quản lý muốn nhận định cho mọi dịch vụ. Hai bước nào hợp lý?`,
          ),
          b(
            "Report which services are represented in the paired sample.",
            "Nêu dịch vụ nào có mặt trong mẫu đủ hai số đo.",
          ),
          b(
            "Check the full manifest and collect independent measurements before generalizing.",
            "Kiểm tra toàn bộ danh sách và thu thêm số đo độc lập trước khi khái quát.",
          ),
          b(
            "Use all services as the reported population without checking coverage.",
            "Báo cho mọi dịch vụ mà không kiểm tra độ bao phủ.",
          ),
          b(
            "Use the express coefficient as a causal estimate for standard.",
            "Dùng hệ số của express để ước lượng tác động nhân quả cho standard.",
          ),
        ),
      ),
    ],
  },
);

export const finalReport = examBank(
  [
    five("rerun-hashes", (at, { deadline }) =>
      one(
        at(
          `a new run at the ${deadline}-hour service produces an identical chart after the input fingerprint changes. What does that establish?`,
          `chạy lại báo cáo dịch vụ ${deadline} giờ cho cùng biểu đồ dù dấu vân tay đầu vào đổi. Điều đó chứng minh gì?`,
        ),
        b(
          "The plotted result can be unchanged even though the source bytes changed.",
          "Kết quả trên biểu đồ có thể không đổi dù nội dung tệp nguồn đổi.",
        ),
        b(
          "The byte content is identical because the charts match.",
          "Nội dung từng byte phải giống nhau vì biểu đồ khớp.",
        ),
        b(
          "The new input is necessarily more accurate.",
          "Đầu vào mới chắc chắn chính xác hơn.",
        ),
        b(
          "The chart proves delivery operations were identical.",
          "Biểu đồ chứng minh vận hành giao hàng không đổi.",
        ),
      ),
    ),
    five("conditional-action", (at, { measured }) =>
      one(
        at(
          `a correction raises the number of measured shipments from ${measured - 1} to ${measured}. Dispatch times were not changed. Which conclusion is warranted?`,
          `một đợt sửa tệp làm số đơn có số đo tăng từ ${measured - 1} lên ${measured}. Thời gian điều phối không đổi. Kết luận nào có căn cứ?`,
        ),
        b(
          "Measurement coverage improved in the report; this does not by itself prove better service.",
          "Báo cáo có thêm số đo; chỉ thế chưa chứng minh dịch vụ tốt hơn.",
        ),
        b("Services became faster by one hour.", "Dịch vụ nhanh lên một giờ."),
        b(
          "The manifest must contain one new dispatch.",
          "Danh sách chắc chắn thêm một đơn.",
        ),
        b(
          "Every unmeasured order was late.",
          "Mọi đơn thiếu số đo đều giao trễ.",
        ),
      ),
    ),
  ],
  [
    pair(
      "A release logs the exact inputs and tool versions.",
      "Bản phát hành ghi rõ đầu vào và phiên bản công cụ.",
      "Another analyst can identify the materials for a rerun.",
      "Người khác xác định được tài liệu cần để chạy lại.",
    ),
    pair(
      "Correcting a scan changes which shipments are measured.",
      "Sửa bản ghi quét làm đổi nhóm đơn có số đo.",
      "The measured rate can change without a new delivery event.",
      "Tỷ lệ trong nhóm có số đo có thể đổi dù không có lượt giao mới.",
    ),
    pair(
      "An event is invalid and also lists a conflicting hub.",
      "Bản ghi không hợp lệ và đồng thời ghi sai điểm.",
      "Use the specified precedence so its primary state is counted once.",
      "Dùng thứ tự ưu tiên để chỉ đếm một trạng thái chính.",
    ),
    pair(
      "A manifest order exists, but no scan matches.",
      "Đơn có trong danh sách nhưng không có bản ghi quét khớp.",
      "The order stays in scope with no scan evidence.",
      "Đơn vẫn thuộc phạm vi báo cáo nhưng thiếu bằng chứng quét.",
    ),
    pair(
      "A route gap is counted independently of scan status.",
      "Thiếu tuyến được đếm riêng với trạng thái quét.",
      "The route gap can overlap a delivery-state count.",
      "Số đơn thiếu tuyến có thể trùng với một nhóm trạng thái giao.",
    ),
  ],
  {
    diagnose: [
      pair(
        "A second analyst has the PDF but cannot reproduce its numbers.",
        "Người phân tích thứ hai có PDF nhưng không tái lập được số liệu.",
        "Provide the runnable script, tool versions and exact input fingerprints.",
        "Cung cấp mã chạy được, phiên bản công cụ và dấu vân tay đúng của đầu vào.",
      ),
      pair(
        "Correcting one scan changes the source and several counts.",
        "Sửa một lượt quét làm đổi dữ liệu nguồn và một số chỉ tiêu.",
        "Run a controlled comparison with other inputs held fixed.",
        "Chạy phép so có kiểm soát, giữ nguyên các đầu vào khác.",
      ),
      pair(
        "A hub has an exceptionally high measured on-time rate and poor coverage.",
        "Một điểm đúng hẹn rất cao trong nhóm có số đo nhưng độ bao phủ thấp.",
        "Check unmeasured outcomes before changing staffing priorities.",
        "Xác minh kết quả của đơn chưa đo trước khi đổi ưu tiên nhân sự.",
      ),
      pair(
        "A new report version has all filenames, but one checksum differs from its manifest.",
        "Bản báo cáo mới có đủ tên tệp nhưng một giá trị kiểm tra khác danh mục.",
        "Keep readers on the current version until the candidate is verified.",
        "Giữ người đọc ở phiên bản hiện hành cho đến khi đối chiếu đạt bản mới.",
      ),
      pair(
        "A join leads to both repeated states and unexpected missing orders.",
        "Phép nối gây lặp trạng thái và làm mất đơn ngoài dự kiến.",
        "Verify unique keys at the input and reconcile one state per manifest order.",
        "Kiểm tra khóa đầu vào không trùng và đối chiếu đúng một trạng thái mỗi đơn.",
      ),
      pair(
        "Two unexpected hub changes offset in the fleet total after an approved edit.",
        "Hai thay đổi ngoài dự kiến ở hai điểm triệt tiêu trong tổng sau một lần sửa đã duyệt.",
        "Compare each hub with its approved change before publishing.",
        "So từng điểm với mức chênh đã duyệt trước khi công bố.",
      ),
      pair(
        "The hub counts match an independent reference, but two shipments have swapped on-time and late statuses.",
        "Số đếm theo điểm khớp bảng đối chiếu độc lập, nhưng hai vận đơn đổi trạng thái theo chiều ngược nhau.",
        "Audit the exact shipment identifiers and trace both discrepancies to source evidence.",
        "Đối chiếu đúng từng mã vận đơn và truy cả hai sai lệch về bằng chứng gốc.",
      ),
      pair(
        "A report process exits successfully from a new folder, but it loads a same-named input with a different fingerprint.",
        "Chạy báo cáo trong thư mục mới không báo lỗi, nhưng tệp đầu vào trùng tên lại có mã băm khác.",
        "Rerun with the explicit path to the pinned input and verify that fingerprint first.",
        "Chạy lại với đường dẫn tới đúng tệp đã chốt và xác minh mã băm trước.",
      ),
    ],
  },
);
