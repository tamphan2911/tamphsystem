import { b } from "./contract";
import { examBank, five, pair } from "./exam-design";
import { both, codePrompt, one } from "./review-builder";

export const midtermBaseline = examBank(
  [
    five("missing-is-not-late", (at, { deadline }) =>
      one(
        at(
          `a bulletin describes an order with a ${deadline}-hour promise and a blank elapsed field. Which claim can it make about that order?`,
          `bản tin ghi một đơn cam kết ${deadline} giờ nhưng bỏ trống thời gian thực tế. Có thể khẳng định điều gì về đơn đó?`,
        ),
        b(
          "There is an order, but its delivery performance is unknown.",
          "Có vận đơn, nhưng chưa biết giao đúng hẹn hay không.",
        ),
        b("It missed the promise by one hour.", "Đơn giao trễ một giờ."),
        b("It arrived before the promise.", "Đơn đến trước thời gian cam kết."),
        b(
          "The order was never dispatched.",
          "Đơn chưa bao giờ được điều phối.",
        ),
      ),
    ),
    five("shared-scan-provenance", (at, { measured }) =>
      one(
        at(
          `both source files give the same durations for ${measured} dispatches. An analyst learns that one system imports its times directly from the other. What does the agreement establish?`,
          `hai tệp ghi cùng số phút cho ${measured} đơn. Sau đó, nhóm phân tích phát hiện một hệ thống lấy số phút trực tiếp từ hệ thống kia. Hai số đo khớp cho phép kết luận gì?`,
        ),
        b(
          "The two extracts are consistent on these records, but they do not independently confirm the measurements.",
          "Hai bản trích nhất quán ở các đơn này, nhưng không phải hai phép đo độc lập.",
        ),
        b(
          "The measures are independently verified because there are two files.",
          "Số phút đã được xác nhận độc lập vì có hai tệp.",
        ),
        b(
          "All dispatches missing from the extracts must have been late.",
          "Mọi đơn vắng mặt trong hai bản trích đều giao trễ.",
        ),
        b(
          "The source files now contain twice as many distinct dispatches.",
          "Hai tệp nay có số vận đơn phân biệt gấp đôi.",
        ),
      ),
    ),
  ],
  [
    pair(
      "A duration is recorded as 0 hours.",
      "Thời gian ghi là 0 giờ.",
      "An observed duration that can be compared with the promise.",
      "Số đo có thể so với mức cam kết.",
    ),
    pair(
      "A chart reads “known on time: 2 of 3 measured.”",
      "Biểu đồ ghi “đúng hẹn: 2 trong 3 đơn có số đo”.",
      "The denominator is the measured subset.",
      "Mẫu số là nhóm có số đo.",
    ),
    pair(
      "Two separate exports carry the same dispatch identifier.",
      "Hai bản xuất có cùng mã điều phối.",
      "Check for replay before counting a second shipment.",
      "Kiểm tra có xuất lại dữ liệu trước khi đếm thêm đơn.",
    ),
    pair(
      "The identifier “07” becomes the integer 7.",
      "Mã “07” được đọc thành số nguyên 7.",
      "The import altered the original key.",
      "Bước nhập đã đổi khóa gốc.",
    ),
    pair(
      "The table shows no measured orders for a hub.",
      "Bảng không có bất kỳ đơn nào đo được ở một điểm.",
      "Do not publish an observed on-time percentage for that group.",
      "Không công bố phần trăm đúng hẹn trong nhóm có số đo cho điểm này.",
    ),
  ],
  {
    choose: [
      five("audit-zero", (at, { deadline }) =>
        both(
          codePrompt(
            at(
              `the script reports a measured duration of zero as missing. Which two changes preserve the distinction while checking a ${deadline}-hour promise?`,
              `mã coi số đo 0 là thiếu. Hai thay đổi nào giữ đúng phân biệt khi đối chiếu mức cam kết ${deadline} giờ?`,
            ),
            `elapsed = [0, None, ${deadline + 1}]\nkept = [x for x in elapsed if x]\nrate = sum(x <= ${deadline} for x in kept) / len(kept)`,
          ),
          b("Filter with x is not None.", "Lọc bằng x is not None."),
          b(
            "Use the count remaining after that filter as the measured denominator.",
            "Dùng số dòng còn lại sau bộ lọc đó làm mẫu số có số đo.",
          ),
          b(
            "Replace every None with zero before filtering.",
            "Đổi mọi None thành 0 trước khi lọc.",
          ),
          b(
            "Change the denominator to the number of source files.",
            "Đổi mẫu số thành số tệp nguồn.",
          ),
        ),
      ),
      five("bounds-transfer", (at, { measured }) =>
        both(
          at(
            `a weekly report has ${measured + 3} orders, ${measured} measured and 2 known late. Which two claims need no assumption about the three missing orders?`,
            `báo cáo tuần có ${measured + 3} đơn, ${measured} đơn có số đo và 2 đơn xác nhận trễ. Hai nhận định nào không cần giả định về ba đơn thiếu?`,
          ),
          b(
            `At least ${measured - 2} orders arrived on time.`,
            `Ít nhất ${measured - 2} đơn giao đúng hẹn.`,
          ),
          b(
            `At most ${measured + 1} orders arrived on time.`,
            `Nhiều nhất ${measured + 1} đơn giao đúng hẹn.`,
          ),
          b(
            `Exactly ${measured + 1} orders arrived on time.`,
            `Đúng ${measured + 1} đơn giao đúng hẹn.`,
          ),
          b(
            "No order was definitely late.",
            "Chưa xác nhận được đơn nào giao trễ.",
          ),
        ),
      ),
    ],
  },
);

export const midtermDistributed = examBank(
  [
    five("task", (at, { measured }) =>
      one(
        at(
          `the same hub appears in ${measured} input partitions. What data should each partition send to reconstruct a measured on-time rate?`,
          `cùng mã điểm xuất hiện ở ${measured} phân vùng đầu vào. Mỗi phân vùng nên gửi gì để tính tỷ lệ đúng hẹn trong nhóm có số đo?`,
        ),
        b(
          "The group key with both partial counts.",
          "Khóa nhóm cùng hai số đếm tạm.",
        ),
        b("A rounded percentage only.", "Chỉ một phần trăm đã làm tròn."),
        b("The file extension.", "Phần mở rộng của tệp."),
        b(
          "Only the count of input partitions.",
          "Chỉ số lượng phân vùng đầu vào.",
        ),
      ),
    ),
    five("deferred-cache", (at, { deadline }) =>
      one(
        codePrompt(
          at(
            `the analyst starts a fresh session to summarize orders with a ${deadline}-hour promise. What is the first action in the code?`,
            `người phân tích mở phiên mới để tổng hợp các đơn cam kết ${deadline} giờ. Lệnh nào thực thi để lấy kết quả đầu tiên?`,
          ),
          `shared = shipments.where(F.col("promised_hours") == ${deadline}).persist()\nreport = shared.groupBy("hub").count()\nreport.explain()\nrows = report.collect()`,
        ),
        b(
          "The fourth line, which actually requests the grouped rows.",
          "Dòng thứ tư, vì dòng đó yêu cầu trả về các dòng đã nhóm.",
        ),
        b(
          "The first line, because persist() immediately fills the cache.",
          "Dòng đầu tiên, vì persist() lập tức nạp dữ liệu vào bộ nhớ đệm.",
        ),
        b(
          "The second line, because this grouped count returns a number immediately.",
          "Dòng thứ hai, vì count() khi lập bảng nhóm trả ngay một con số.",
        ),
        b(
          "The third line, because explain() reads every input row.",
          "Dòng thứ ba, vì explain() đọc từng dòng đầu vào.",
        ),
      ),
    ),
  ],
  [
    pair(
      "A worker appends to a separate database, then its task fails.",
      "Tác vụ ghi thêm vào cơ sở dữ liệu riêng rồi lỗi.",
      "Check how outside writes are committed before relying on a retry.",
      "Kiểm tra cách xác nhận lượt ghi bên ngoài trước khi dựa vào việc chạy lại.",
    ),
    pair(
      "A customer places an order in each of two batches for the same hub.",
      "Một khách đặt đơn trong cả hai lô tại cùng một điểm.",
      "Count that ID once in the hub's distinct customer result.",
      "Chỉ đếm mã đó một lần trong kết quả khách không trùng của điểm.",
    ),
    pair(
      "One shuffle run has a final adaptive plan, but no coalesced reader.",
      "Một lần trao đổi có kế hoạch thích ứng cuối nhưng không đọc phân vùng đã gộp.",
      "The query executed without applying that coalescing rule.",
      "Truy vấn đã chạy mà không áp dụng quy tắc gộp đó.",
    ),
    pair(
      "An approximate count is close to the exact result but lands across a policy boundary.",
      "Số đếm gần đúng sát kết quả chính xác nhưng nằm phía bên kia ngưỡng chính sách.",
      "Flag the changed decision even when the numerical tolerance passes.",
      "Báo kết luận bị đổi dù sai số số học trong mức cho phép.",
    ),
    pair(
      "One task handles almost all intermediate rows.",
      "Một tác vụ nhận gần như mọi dòng trung gian.",
      "Inspect key frequencies and individual task metrics.",
      "Xem tần suất khóa và chỉ số của từng tác vụ.",
    ),
  ],
  {
    choose: [
      five("no-observations-partition", (at, { measured }) =>
        both(
          at(
            `a partition contributes ${measured} orders but none has elapsed hours. What two effects can merging the raw counts have?`,
            `một phân vùng góp ${measured} đơn nhưng không đơn nào có số giờ thực tế. Khi gộp số đếm gốc, hai điều nào đúng?`,
          ),
          b(
            "All orders still contribute to the dispatch total.",
            "Mọi đơn vẫn vào tổng số đã điều phối.",
          ),
          b(
            "The partition does not change the total measured count.",
            "Phân vùng không làm đổi tổng số có số đo.",
          ),
          b(
            "The added orders contribute a measured rate of 0% to a mean.",
            "Các đơn mới góp một tỷ lệ có số đo 0% vào phép lấy trung bình.",
          ),
          b(
            "The partition proves all its shipments arrived late.",
            "Phân vùng chứng minh mọi đơn đó giao trễ.",
          ),
        ),
      ),
      five("materialize", (at, { measured }) =>
        both(
          codePrompt(
            at(
              `the shipment list can grow to ${measured} million records. Which two changes lower the amount returned to one process?`,
              `danh sách có thể tăng tới ${measured} triệu bản ghi. Hai thay đổi nào giảm dữ liệu trả về một tiến trình?`,
            ),
            'detail = shipments.select("shipment_id", "hub", "elapsed_hours")\nresult = detail.collect()',
          ),
          b(
            "Write the detailed export without collecting it to the driver.",
            "Ghi dữ liệu chi tiết mà không lấy toàn bộ về driver.",
          ),
          b(
            "For a dashboard, collect only a bounded hub summary.",
            "Với bảng điều hành, chỉ lấy bảng tổng hợp theo điểm có kích thước giới hạn.",
          ),
          b(
            "Collect the original full table first, then select its columns on the driver.",
            "Lấy toàn bộ bảng gốc trước rồi mới chọn cột trên driver.",
          ),
          b(
            "Create the same in-memory result a second time.",
            "Tạo lại cùng kết quả trong bộ nhớ lần thứ hai.",
          ),
        ),
      ),
    ],
  },
);
