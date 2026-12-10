import { b } from "./contract";
import { examBank, five, pair } from "./exam-design";
import { both, codePrompt, one } from "./review-builder";

export const finalBaseline = examBank(
  [
    five("state-vs-duration", (at, { measured }) =>
      one(
        at(
          `one extract has ${measured} rows that represent scans, not unique dispatches. What is an appropriate first step before comparing shipment coverage?`,
          `một bản trích có ${measured} dòng lượt quét, không phải các vận đơn riêng. Nên làm gì trước khi so tỷ lệ có số đo?`,
        ),
        b(
          "Reconcile scan records to a unique list of dispatched shipments.",
          "Đối chiếu lượt quét với danh sách không trùng của các đơn đã điều phối.",
        ),
        b(
          "Rename the scan count as the dispatch count.",
          "Đổi tên số lượt quét thành số đơn điều phối.",
        ),
        b(
          "Discard the identifiers and group by scan status.",
          "Bỏ mã rồi nhóm theo trạng thái quét.",
        ),
        b(
          "Use the number of routes as the shipment denominator.",
          "Lấy số tuyến làm mẫu số vận đơn.",
        ),
      ),
    ),
    five("caption-tail", (at, { measured }) =>
      one(
        at(
          `of ${measured} verified deliveries, one appears above +20 minutes in the signed-gap data. Some dispatches could not be verified. Which caption best describes the tail?`,
          `trong ${measured} đơn đã xác nhận, dữ liệu chênh lệch có một đơn vượt mốc +20 phút. Một số đơn khác chưa xác nhận được. Chú thích nào mô tả đúng phần giao trễ nhiều?`,
        ),
        b(
          `One of ${measured} verified orders was over 20 minutes late; that fraction does not describe the unverified dispatches.`,
          `Một trong ${measured} đơn đã xác nhận trễ hơn 20 phút; tỷ lệ này không mô tả các đơn chưa xác nhận.`,
        ),
        b(
          `One of ${measured} orders in the full register was over 20 minutes late.`,
          `Một trong ${measured} đơn của toàn bộ sổ điều phối trễ hơn 20 phút.`,
        ),
        b(
          "Exactly one verified order was at the 20-minute boundary.",
          "Có đúng một đơn đã xác nhận trễ đúng 20 phút.",
        ),
        b(
          "Every unverified order was within 20 minutes of the promise.",
          "Mọi đơn chưa xác nhận đều không trễ quá 20 phút.",
        ),
      ),
    ),
  ],
  [
    pair(
      "A shared shipment ID switches hubs between two extracts.",
      "Cùng một mã vận đơn đổi điểm giữa hai bản xuất.",
      "Record a transfer out and in, not a fleet addition or removal.",
      "Ghi một lượt chuyển ra và vào, không tính là thêm hay bỏ đơn toàn hệ thống.",
    ),
    pair(
      "A new order has no measured duration.",
      "Một đơn mới chưa có thời gian thực tế.",
      "Include it in the shipment total, not the measured count.",
      "Tính vào tổng số đơn nhưng không tính vào số có số đo.",
    ),
    pair(
      "Even if every unresolved shipment were on time, the fleet would still fall short of the target.",
      "Ngay cả nếu mọi đơn chưa rõ đều đúng hẹn, toàn bộ vẫn thấp hơn mục tiêu.",
      "The upper bound rules out meeting the target on this roster.",
      "Cận trên loại trừ khả năng đạt mục tiêu trên danh sách này.",
    ),
    pair(
      "The delivered parcel arrived at its promised time.",
      "Kiện hàng đến đúng bằng thời gian cam kết.",
      "It qualifies as on time under the inclusive rule.",
      "Được tính đúng hẹn theo điều kiện có dấu bằng.",
    ),
    pair(
      "A verified on-time status is withdrawn without changing the roster.",
      "Rút lại xác nhận đúng hẹn của một đơn nhưng vẫn giữ nguyên danh sách.",
      "The lower bound moves down; the upper bound stays unchanged.",
      "Cận dưới giảm còn cận trên giữ nguyên.",
    ),
    pair(
      "A hub percentage is undefined because every duration is missing.",
      "Tỷ lệ của điểm không xác định vì thiếu mọi thời gian.",
      "The observed on-time denominator is zero.",
      "Mẫu số đúng hẹn trong nhóm có số đo bằng 0.",
    ),
  ],
  {
    choose: [
      five("qualified-groups", (at, { measured }) =>
        both(
          at(
            `adding ${measured} unmeasured shipments changes the coverage rate. Which two statements keep the delivery comparison valid?`,
            `thêm ${measured} đơn thiếu thời gian làm đổi tỷ lệ có số đo. Hai nhận định nào giữ đúng cách so kết quả giao hàng?`,
          ),
          b(
            "The new shipments affect the denominator of coverage.",
            "Các đơn mới làm đổi mẫu số của tỷ lệ có số đo.",
          ),
          b(
            "The observed on-time fraction alone says nothing about these unmeasured shipments.",
            "Tỷ lệ đúng hẹn trong nhóm có số đo không cho biết kết quả của các đơn mới.",
          ),
          b(
            "All added orders count as confirmed late.",
            "Mọi đơn mới đều được xác nhận giao trễ.",
          ),
          b(
            "The measured count must increase by the added number of orders.",
            "Số đơn có số đo phải tăng bằng số đơn mới.",
          ),
        ),
      ),
      five("mean-of-rates", (at, { measured }) =>
        both(
          codePrompt(
            at(
              "one team sends a summary built this way. Which two inputs should replace the stored percentages?",
              "một nhóm gửi kết quả theo đoạn mã dưới đây. Nên giữ hai đầu vào nào thay cho các phần trăm đã tính?",
            ),
            `rates_by_hub = [1 / ${measured}, 1 / 1]\ncompany_rate = sum(rates_by_hub) / len(rates_by_hub)`,
          ),
          b(
            "The on-time count from each hub.",
            "Số đơn đúng hẹn tại mỗi điểm.",
          ),
          b(
            "The measured count from each hub.",
            "Số đơn có số đo tại mỗi điểm.",
          ),
          b("The count of hub names only.", "Chỉ số lượng tên điểm."),
          b(
            "The number of files retrieved by each analyst.",
            "Số tệp mỗi người phân tích lấy về.",
          ),
        ),
      ),
    ],
  },
);

export const finalDistributed = examBank(
  [
    five("bounded-summary", (at, { measured }) =>
      one(
        at(
          `a notebook is expected to inspect only ${measured} grouped rows. Which operation should precede collect()?`,
          `notebook chỉ cần xem ${measured} dòng tổng hợp. Nên làm gì trước collect()?`,
        ),
        b(
          "Aggregate and limit the result to the requested reporting grain.",
          "Tổng hợp để chỉ còn mức chi tiết báo cáo cần.",
        ),
        b(
          "Collect all raw rows to verify that the grouped result fits.",
          "Lấy mọi dòng thô về để xem kết quả tổng hợp có vừa bộ nhớ không.",
        ),
        b(
          "Attach an extra copy of the source to the output.",
          "Gắn thêm một bản sao bảng nguồn vào kết quả.",
        ),
        b(
          "Increase the number of columns in every shipment row.",
          "Tăng số cột ở mọi dòng vận đơn.",
        ),
      ),
    ),
    five("after-unpersist", (at, { measured }) =>
      one(
        at(
          `a cached intermediate yields ${measured} grouped rows. The analyst releases the cache and builds a fresh report from the same immutable input. What best checks that the caching choice did not alter the answer?`,
          `dữ liệu trung gian có lưu đệm cho ra ${measured} dòng tổng hợp. Nhóm gỡ bộ nhớ đệm rồi lập báo cáo mới từ cùng đầu vào không thay đổi. Kiểm tra cách nào để biết việc lưu đệm không làm đổi kết quả?`,
        ),
        b(
          "Compare all grouping keys and their counts across the two reports.",
          "Đối chiếu toàn bộ khóa nhóm và số đếm tương ứng ở hai báo cáo.",
        ),
        b(
          "Compare only elapsed time; matching time proves the data agrees.",
          "Chỉ so thời gian chạy; nếu giống nhau thì dữ liệu phải khớp.",
        ),
        b(
          "Require the same physical operator names in both plans.",
          "Bắt buộc tên toán tử vật lý trong hai kế hoạch giống nhau.",
        ),
        b(
          "Compare row counts only, without checking which rows or values remain.",
          "Chỉ so số dòng, không đối chiếu dòng nào còn và số liệu trong đó.",
        ),
      ),
    ),
  ],
  [
    pair(
      "A frequency table keeps exact minutes and their occurrence counts.",
      "Bảng tần số giữ từng giá trị số phút chính xác cùng số lần xuất hiện.",
      "Use the merged frequencies to recover the positions of pooled percentiles.",
      "Dùng tần số đã gộp để xác định vị trí phân vị trên toàn bộ số đo.",
    ),
    pair(
      "The group has contributions from separate partitions.",
      "Một nhóm nhận dữ liệu từ nhiều phân vùng.",
      "Partial counts for the key must be combined.",
      "Phải gộp các số đếm tạm có cùng khóa.",
    ),
    pair(
      "The final output is detailed rather than aggregated.",
      "Kết quả cuối giữ ở mức chi tiết thay vì tổng hợp.",
      "Prefer writing it to storage over collecting it to one process.",
      "Ưu tiên ghi vào kho thay vì lấy hết về một tiến trình.",
    ),
    pair(
      "All rows from a dominant key flow to one task.",
      "Mọi dòng của khóa chiếm đa số dồn vào một tác vụ.",
      "Inspect skew before concluding that the cluster is uniformly slow.",
      "Kiểm tra lệch phân bố trước khi kết luận cả cụm đều chạy chậm.",
    ),
    pair(
      "Two partitions have the same number of rows but very different bytes read.",
      "Hai phân vùng có cùng số dòng nhưng số byte đọc chênh lệch lớn.",
      "Check byte and task metrics before claiming balanced work.",
      "Xem chỉ số byte và tác vụ trước khi kết luận công việc đã chia đều.",
    ),
  ],
  {
    choose: [
      five("partition-timing", (at, { measured }) =>
        both(
          at(
            `one task processes ${measured * 5}% of intermediate records and dominates elapsed time. Which two observations help investigate?`,
            `một tác vụ xử lý ${measured * 5}% số bản ghi trung gian và chiếm phần lớn thời gian chạy. Hai thông tin nào giúp điều tra?`,
          ),
          b(
            "The frequency of the grouping keys in the input.",
            "Tần suất các khóa nhóm trong đầu vào.",
          ),
          b(
            "Input size and duration for individual tasks.",
            "Kích thước đầu vào và thời gian từng tác vụ.",
          ),
          b("Just the number of chart panels.", "Chỉ số khung biểu đồ."),
          b(
            "Only the average across all tasks, ignoring the largest one.",
            "Chỉ dùng thời gian trung bình và bỏ qua tác vụ lớn nhất.",
          ),
        ),
      ),
      five("sufficient-counts", (at, { measured }) =>
        both(
          at(
            `a partial with ${measured} measured orders and 3 on time merges with a second partial containing 4 orders with no durations. No other rows exist. Choose two correct combined ratios.`,
            `một phần có ${measured} đơn đo được, 3 đơn đúng hẹn; phần kia có 4 đơn đều thiếu thời gian. Không có dòng nào khác. Chọn hai tỷ lệ gộp đúng.`,
          ),
          b(
            `On time among measured: 3/${measured}.`,
            `Đúng hẹn trong nhóm có số đo: 3/${measured}.`,
          ),
          b(
            `Measurement coverage: ${measured}/${measured + 4}.`,
            `Tỷ lệ có số đo: ${measured}/${measured + 4}.`,
          ),
          b(
            `On time among measured: 3/${measured + 4}.`,
            `Đúng hẹn trong nhóm có số đo: 3/${measured + 4}.`,
          ),
          b(
            `Measurement coverage: 3/${measured}.`,
            `Tỷ lệ có số đo: 3/${measured}.`,
          ),
        ),
      ),
    ],
  },
);
