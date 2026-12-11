import { p } from "../textbook-path/model";
import { pgDocs, sqlChapter, sqlFence } from "./model";
import { sqlPeriodLab } from "./period-lab";

const ch12 =
  "https://github.com/anthonydb/practical-sql-2/blob/main/Chapter_12/Chapter_12.sql";
const ch12Exercises =
  "https://github.com/anthonydb/practical-sql-2/blob/main/Try_It_Yourself/Try_It_Yourself.sql#L742-L808";
const datetime = pgDocs("functions-datetime");

const chapter = sqlChapter({
  key: "reporting-periods",
  title: p(
    "Date boundaries and reporting periods",
    "Mốc thời gian và kỳ báo cáo",
  ),
  bookRange: p(
    "Practical SQL, 2nd edition, Chapter 12: dates, times, timezones and intervals.",
    "Practical SQL, ấn bản thứ hai, chương 12: ngày, thời điểm, múi giờ và khoảng thời gian.",
  ),
  map: p(
    "Distinguish a calendar date, a wall-clock time and an instant. Build reporting boundaries in a named timezone, then select the eligible records and audit the ones that cannot be placed in a period.",
    "Phân biệt ngày theo lịch, giờ hiển thị tại địa phương và một thời điểm xác định. Tạo hai mốc của kỳ báo cáo theo tên múi giờ, rồi lọc giao dịch và kiểm tra những dòng chưa thể xếp vào kỳ nào.",
  ),
  outcomes: [
    p(
      "Choose the correct timestamp field and distinguish a typed instant from its local display.",
      "Chọn đúng cột thời điểm và phân biệt thời điểm đã xác định với cách hiển thị theo giờ địa phương.",
    ),
    p(
      "Compute both boundaries independently in the reporting timezone and apply an inclusive-start, exclusive-end filter.",
      "Tính riêng hai mốc trong múi giờ báo cáo, sau đó lọc theo quy tắc tính cả mốc đầu và không tính mốc cuối.",
    ),
    p(
      "Test boundary records, reconcile excluded rows, and separate calendar time from elapsed time.",
      "Thử giao dịch sát mốc, đối chiếu các dòng bị loại và phân biệt kỳ theo lịch với thời gian thực đã trôi qua.",
    ),
  ],
  concepts: [
    {
      key: "dates-wall-times-and-instants",
      after: "introduction",
      title: p(
        "Choose the time field and data type",
        "Chọn cột thời gian và kiểu dữ liệu",
      ),
      passage: [
        "DeBarros, Ch. 12: constructing timestamp values",
        ch12 + "#L9-L63",
      ],
      focus: p(
        "Identify which input supplies a calendar date, a local clock reading or an offset.",
        "Xác định dữ liệu đầu vào cho biết ngày theo lịch, giờ địa phương hay độ lệch UTC.",
      ),
      companion: {
        passage: [
          "PostgreSQL 16: date/time types",
          pgDocs("datatype-datetime"),
        ],
        focus: p(
          "Compare timestamp with and without time zone, and read how their inputs and displays differ.",
          "So sánh hai kiểu timestamp có và không có múi giờ, cả khi nhập lẫn khi hiển thị.",
        ),
      },
      theory: [
        [
          p(
            "The business event determines the time column",
            "Sự kiện cần báo cáo quyết định cột thời gian",
          ),
          p(
            "One payment can have an authorization, a posting and a settlement time. An authorization report can include a payment in one month while a ledger report puts it in the next. State the event before writing a date predicate. If a posted row has no posted_at, classify it as an exception; its authorization time does not silently become its posting time.",
            "Một giao dịch có thể có thời điểm chấp thuận, ghi sổ và quyết toán. Cùng một giao dịch có thể thuộc tháng này trong báo cáo chấp thuận nhưng sang tháng sau trong sổ kế toán. Nêu rõ sự kiện cần thống kê trước khi viết điều kiện ngày. Nếu giao dịch đã đánh dấu ghi sổ nhưng thiếu posted_at, hãy đưa vào danh sách cần kiểm tra, không tự lấy thời điểm chấp thuận thay thế.",
          ),
        ],
        [
          p(
            "A clock reading does not always identify an instant",
            "Chỉ biết giờ trên đồng hồ chưa chắc xác định được thời điểm",
          ),
          p(
            "DATE stores a calendar day without a time of day. TIMESTAMP WITHOUT TIME ZONE stores date and clock fields, without specifying where they apply. For an event instant, use TIMESTAMPTZ and supply an offset or interpret the wall-clock input in a known timezone. PostgreSQL keeps the instant, not the source timezone name or original offset; its display depends on the session timezone. Store the source zone separately if you need to preserve it.",
            "DATE lưu ngày theo lịch, không kèm giờ. TIMESTAMP WITHOUT TIME ZONE lưu cả ngày và giờ nhưng không cho biết đó là giờ ở đâu. Để lưu thời điểm của một sự kiện, dùng TIMESTAMPTZ và cung cấp độ lệch UTC, hoặc diễn giải giờ nhập theo một múi giờ đã biết. PostgreSQL giữ thời điểm thực, không giữ riêng tên múi giờ hay độ lệch ban đầu. Cách hiển thị tùy múi giờ của phiên làm việc. Nếu cần lưu múi giờ nguồn, hãy dùng thêm một cột riêng.",
          ),
        ],
      ],
    },
    {
      key: "report-zone-and-boundaries",
      after: "dates-wall-times-and-instants",
      title: p(
        "Convert local boundaries to comparable instants",
        "Đổi hai mốc theo giờ địa phương thành thời điểm để so sánh",
      ),
      passage: [
        "DeBarros, Ch. 12: named zones and session settings",
        ch12 + "#L64-L109",
      ],
      focus: p(
        "Change a display timezone without changing the underlying instant.",
        "Xem cách đổi múi giờ hiển thị mà không thay đổi thời điểm thực.",
      ),
      companion: {
        passage: [
          "PostgreSQL 16: AT TIME ZONE",
          datetime + "#FUNCTIONS-DATETIME-ZONECONVERT",
        ],
        focus: p(
          "Compare the result types when the operand has a timezone and when it does not.",
          "So sánh kiểu kết quả khi đầu vào có và không có múi giờ.",
        ),
      },
      theory: [
        [
          p(
            "The reporting timezone defines midnight",
            "Múi giờ báo cáo quyết định mốc 0 giờ",
          ),
          p(
            "A month starts at midnight on its first local date and ends at midnight on the first local date of the next month. Build those two wall-clock timestamps independently, then apply AT TIME ZONE with a named zone to each. In Ho Chi Minh City, local 2024-02-01 00:00 corresponds to January 31 at 17:00 UTC. A filter starting at February 1 at 00:00 UTC would miss seven hours of that local month.",
            "Tháng bắt đầu lúc 0 giờ ngày đầu tháng theo giờ địa phương và kết thúc lúc 0 giờ ngày đầu tháng sau. Tạo hai mốc giờ địa phương riêng, rồi dùng AT TIME ZONE kèm tên múi giờ cho từng mốc. Tại Thành phố Hồ Chí Minh, 0 giờ ngày 1/2/2024 tương ứng 17 giờ UTC ngày 31/1. Nếu lọc từ 0 giờ UTC ngày 1/2 thì sẽ bỏ sót bảy giờ đầu của tháng theo giờ địa phương.",
          ),
        ],
        [
          p(
            "The type controls the direction of AT TIME ZONE",
            "Kiểu dữ liệu đầu vào quyết định chiều đổi múi giờ",
          ),
          p(
            "For a timestamp without time zone, AT TIME ZONE interprets that clock reading in the named zone and returns a timestamptz. For a timestamptz, it shows that instant as a timestamp without time zone in the named zone. Avoid implicit casts between the two for a reporting boundary: they can depend on the connection's TimeZone setting. Use a named zone, not the current offset, when historical or seasonal offsets can differ.",
            "Với timestamp không kèm múi giờ, AT TIME ZONE hiểu ngày giờ đó theo múi giờ được chỉ định và trả một timestamptz. Với timestamptz, phép này hiển thị thời điểm theo giờ của múi giờ được chỉ định và trả timestamp không kèm múi giờ. Khi tạo mốc báo cáo, đừng để PostgreSQL tự chuyển giữa hai kiểu, vì kết quả có thể phụ thuộc cài đặt TimeZone của phiên kết nối. Dùng tên múi giờ thay vì một độ lệch hiện tại nếu độ lệch từng thay đổi hoặc thay đổi theo mùa.",
          ),
        ],
      ],
    },
    {
      key: "half-open-filters-and-audits",
      after: "report-zone-and-boundaries",
      title: p(
        "Avoid double-counting at adjacent boundaries",
        "Tránh đếm trùng ở mốc nối giữa hai kỳ",
      ),
      passage: [
        "PostgreSQL 16: range comparisons and BETWEEN",
        pgDocs("functions-comparison"),
      ],
      passageHeading: p(
        "Consult the PostgreSQL reference",
        "Tra cứu tài liệu PostgreSQL",
      ),
      focus: p(
        "Check whether a comparison includes or excludes each endpoint.",
        "Kiểm tra phép so sánh có tính cả từng mốc hay không.",
      ),
      theory: [
        [
          p(
            "A half-open interval has one included endpoint",
            "Khoảng nửa mở chỉ tính một trong hai mốc",
          ),
          p(
            "Compare event_at >= start_at AND event_at < end_at. A row exactly at the next midnight appears in the next period only. BETWEEN includes both endpoints; replacing the upper bound with a last-second timestamp risks losing fractional seconds. Comparing the unmodified timestamp with two typed constants also keeps the predicate usable as an index range in suitable queries; putting a function on every row can require a matching expression index.",
            "Viết event_at >= start_at AND event_at < end_at. Dòng đúng 0 giờ đầu kỳ sau chỉ xuất hiện ở kỳ sau. BETWEEN tính cả hai đầu. Nếu cố lùi mốc cuối về giây cuối cùng của ngày, em có thể bỏ sót giao dịch ở phần lẻ của giây. So sánh trực tiếp cột thời điểm với hai mốc đã định kiểu cũng cho phép dùng chỉ mục theo khoảng khi phù hợp; nếu áp dụng hàm lên từng dòng, có thể cần chỉ mục trên chính biểu thức đó.",
          ),
        ],
        [
          p(
            "Reconcile inclusion separately from data quality",
            "Đối chiếu phạm vi báo cáo riêng với chất lượng dữ liệu",
          ),
          p(
            "Within the posted population, split rows into in-period, outside-period and missing time. Their counts should reconcile to all posted rows. Pending or void are excluded by the business rule even if their times fall within the interval. A missing amount does not make a known time missing. Keep the payment in the in-period count and disclose the amount issue separately.",
            "Trong tập giao dịch đã ghi sổ, chia dòng thành ba nhóm: trong kỳ, ngoài kỳ và thiếu thời điểm. Tổng số dòng của ba nhóm phải bằng số giao dịch đã ghi sổ. Giao dịch đang chờ hoặc đã hủy bị loại theo quy tắc báo cáo, kể cả khi thời điểm nằm trong kỳ. Số tiền thiếu không làm mất thời điểm đã biết: vẫn đếm giao dịch trong kỳ và báo riêng lỗi thiếu số tiền.",
          ),
        ],
      ],
    },
    {
      key: "calendar-period-vs-elapsed-time",
      after: "half-open-filters-and-audits",
      title: p(
        "Distinguish calendar periods from elapsed time",
        "Phân biệt kỳ theo lịch và thời gian đã trôi qua",
      ),
      passage: [
        "DeBarros, Ch. 12: intervals and elapsed trip times",
        ch12 + "#L200-L241",
      ],
      focus: p(
        "Separate a duration between two instants from a position on the calendar.",
        "Phân biệt khoảng thời gian giữa hai thời điểm với vị trí của một ngày trên lịch.",
      ),
      theory: [
        [
          p(
            "A local day does not always contain 24 hours",
            "Một ngày theo giờ địa phương không phải lúc nào cũng dài 24 giờ",
          ),
          p(
            "Calendar windows follow local clock rules. In New York in March 2024, the month starts at 05:00 UTC and ends at 04:00 UTC on April 1. It lasts 743 elapsed hours, not 31 times 24, because the clocks move forward. In November, the clocks move back and two distinct instants can have the same local clock display. Order by the stored instant, not by its local label.",
            "Kỳ theo lịch đi theo quy tắc giờ địa phương. Tại New York, tháng 3/2024 bắt đầu lúc 05:00 UTC ngày 1/3 và kết thúc lúc 04:00 UTC ngày 1/4. Đồng hồ được chỉnh tiến một giờ nên cả tháng dài 743 giờ thực, không phải 31 nhân 24. Đến tháng 11, đồng hồ chỉnh lùi khiến hai thời điểm khác nhau có thể hiển thị cùng một giờ địa phương. Hãy sắp theo thời điểm đã lưu, không theo giờ hiển thị.",
          ),
        ],
        [
          p(
            "Choose a measure that matches the decision",
            "Dùng thước đo phù hợp với mục đích",
          ),
          p(
            "A monthly ledger uses calendar boundaries. A response-time promise in elapsed hours uses the difference between instants. To check elapsed hours in PostgreSQL, subtract the two timestamptz values and use EXTRACT(EPOCH FROM the_interval) / 3600. Avoid replacing a calendar month with a fixed number of hours, or an elapsed-time promise with a difference between local dates.",
            "Sổ theo tháng dùng mốc theo lịch. Cam kết thời gian phản hồi tính theo số giờ thực dùng chênh lệch giữa hai thời điểm. Để kiểm số giờ thực trong PostgreSQL, trừ hai giá trị timestamptz rồi dùng EXTRACT(EPOCH FROM the_interval) / 3600. Không thay tháng theo lịch bằng một số giờ cố định; cũng không dùng chênh lệch giữa hai ngày địa phương để đo thời gian phản hồi thực.",
          ),
        ],
      ],
    },
  ],
  checks: [
    [
      p(
        "Write the WHERE predicates for posted payments with a posting timestamp at or after a supplied start and before a supplied end. What happens for a NULL timestamp?",
        "Viết điều kiện WHERE để lấy giao dịch đã ghi sổ từ mốc đầu cho đến trước mốc cuối. Truy vấn xử lý thế nào nếu thời điểm là NULL?",
      ),
      p(
        "Use status = 'posted' AND posted_at >= start_at AND posted_at < end_at. A comparison with NULL is UNKNOWN, so the row is not selected. Flag it in a separate exception query.",
        "Dùng status = 'posted' AND posted_at >= start_at AND posted_at < end_at. So sánh với NULL cho kết quả chưa xác định nên dòng bị loại. Hãy tìm các dòng thiếu thời điểm trong một truy vấn kiểm tra riêng.",
      ),
    ],
    [
      p(
        "Payment 81 is authorized before local midnight and posted exactly at the next month boundary. Which timestamp should a ledger use?",
        "Giao dịch 81 được chấp thuận trước 0 giờ nhưng ghi sổ đúng 0 giờ đầu tháng sau. Sổ kế toán nên dùng thời điểm nào?",
      ),
      p(
        "The ledger uses posting time. Because the upper endpoint of the first month is exclusive, the payment belongs to the next month only.",
        "Dùng thời điểm ghi sổ. Do tháng trước không tính mốc cuối, giao dịch chỉ thuộc tháng sau.",
      ),
    ],
    [
      p(
        "A report changes when two connections run the same SQL in different session timezones. What should you inspect first?",
        "Hai kết nối chạy cùng câu SQL nhưng báo cáo khác nhau khi đặt múi giờ phiên khác nhau. Em nên kiểm tra điều gì trước?",
      ),
      p(
        "Distinguish different textual displays of the same instants from a different set of payments. If membership changes, look for implicit casts of local timestamp values or a cast of the event to DATE. Build the boundaries explicitly in the named reporting zone.",
        "Trước tiên, xem chỉ cách hiển thị thay đổi hay danh sách giao dịch cũng thay đổi. Nếu danh sách khác, kiểm tra xem truy vấn có tự chuyển kiểu từ giờ địa phương hoặc ép thời điểm sang DATE không. Hãy tạo hai mốc theo tên múi giờ báo cáo.",
      ),
    ],
    [
      p(
        "When clocks move back, two payments both display 01:30. What do you sort and inspect to confirm their order?",
        "Khi đồng hồ được chỉnh lùi, hai giao dịch cùng hiển thị 01:30. Sắp theo gì và xem gì để xác nhận thứ tự?",
      ),
      p(
        "Sort by the stored instant and compare their UTC displays or recorded offsets. Break genuine equal-instant ties with the payment ID. A shared local clock label is not proof of a tie.",
        "Sắp theo thời điểm đã lưu, rồi đối chiếu cách hiển thị UTC hoặc độ lệch UTC ghi trong nguồn. Nếu cùng thời điểm thực thì dùng mã giao dịch để xếp thứ tự. Cùng giờ địa phương chưa chắc là cùng thời điểm.",
      ),
    ],
  ],
  reviewLinks: [
    ["DeBarros Ch. 12 exercises: date and time analysis", ch12Exercises],
  ],
});

export const periodWorkshopSql = `WITH settings(zone, month_start) AS (
    VALUES ('Asia/Ho_Chi_Minh', DATE '2024-03-01'),
           ('America/New_York', DATE '2024-03-01'),
           ('America/New_York', DATE '2024-11-01')
), bounds AS (
    SELECT zone, month_start,
           month_start::timestamp AT TIME ZONE zone AS start_at,
           (month_start + INTERVAL '1 month') AT TIME ZONE zone AS end_at
    FROM settings
)
SELECT zone, month_start::text,
       start_at AT TIME ZONE 'UTC' AS start_utc,
       end_at AT TIME ZONE 'UTC' AS end_utc,
       CAST(EXTRACT(EPOCH FROM (end_at - start_at)) / 3600 AS INTEGER) AS elapsed_hours
FROM bounds
ORDER BY month_start, zone;`;

function workshopBody(lang: 0 | 1) {
  return [
    p(
      "## Audit the same reporting month in two zones",
      "## Đối chiếu cùng tháng báo cáo ở hai múi giờ",
    )[lang],
    p(
      "Run this original query in a PostgreSQL practice database. The first WITH query sets the months and zones; the second computes their boundaries. The final SELECT displays the resulting instants in UTC. The examples have whole-hour lengths, so the query casts the hours to integer for display.",
      "Chạy truy vấn dưới đây trong cơ sở dữ liệu PostgreSQL thực hành. Phần WITH đầu khai báo tháng và múi giờ, phần sau tính hai mốc. SELECT cuối hiển thị các mốc theo giờ UTC. Vì ba kỳ mẫu đều dài một số nguyên giờ nên truy vấn chuyển số giờ sang kiểu số nguyên để hiển thị.",
    )[lang],
    sqlFence(periodWorkshopSql),
    p(
      "1. Compare the start and end UTC times and elapsed hours for March in the two zones. Explain why the span differs even though both have 31 local calendar days.\n2. Compare the two New York months. Why does adding a fixed 31 days of 24 hours to the start not identify the next midnight?\n3. In the same tab, optionally run SET TIME ZONE 'UTC', repeat the SELECT, then try SET TIME ZONE 'Asia/Tokyo' and repeat. Finally RESET TIME ZONE. Explain why the UTC columns and elapsed hours do not change.",
      "1. So sánh mốc đầu, mốc cuối theo UTC và số giờ thực của tháng 3 ở hai múi giờ. Giải thích vì sao thời lượng khác nhau dù tháng này có 31 ngày theo lịch ở cả hai nơi.\n2. So sánh hai tháng của New York. Vì sao cộng 31 ngày, mỗi ngày đúng 24 giờ, vào mốc đầu không cho đúng mốc 0 giờ đầu tháng sau?\n3. Trong cùng cửa sổ, có thể chạy SET TIME ZONE 'UTC', chạy lại truy vấn, rồi thử SET TIME ZONE 'Asia/Tokyo' và chạy lại. Cuối cùng chạy RESET TIME ZONE. Giải thích vì sao các cột UTC và số giờ thực không đổi.",
    )[lang],
    "::reading-answer",
    p(
      "March in Ho Chi Minh City runs February 29 17:00 to March 31 17:00 UTC (744 hours). March in New York runs March 1 05:00 to April 1 04:00 UTC (743 hours). November in New York runs November 1 04:00 to December 1 05:00 UTC (721 hours). New York's spring clock change removes one elapsed hour from the 31-day March, and its fall change adds one to the 30-day November. The size of a local month depends on its dates as well as its zone. The query names a zone for each boundary and uses UTC explicitly in the output, so the session's display setting cannot change these values.",
      "Tại Thành phố Hồ Chí Minh, tháng 3 chạy từ 17 giờ UTC ngày 29/2 đến 17 giờ UTC ngày 31/3 (744 giờ). Tại New York, tháng 3 từ 05 giờ UTC ngày 1/3 đến 04 giờ UTC ngày 1/4 (743 giờ); tháng 11 từ 04 giờ UTC ngày 1/11 đến 05 giờ UTC ngày 1/12 (721 giờ). Chỉnh đồng hồ tiến vào mùa xuân làm tháng 3 có 31 ngày nhưng ngắn đi một giờ thực; chỉnh lùi vào mùa thu làm tháng 11 có 30 ngày nhưng dài thêm một giờ. Thời lượng của tháng phụ thuộc số ngày và múi giờ. Truy vấn chỉ định tên múi giờ khi tạo mốc và dùng UTC khi hiển thị nên cài đặt của phiên không đổi các kết quả này.",
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

const workshop = {
  key: "verify-timezone-boundaries",
  title: "Verify month boundaries in two reporting zones",
  titleVi: "Kiểm tra mốc tháng trong hai múi giờ báo cáo",
  type: "LESSON_WORKSHOP" as const,
  estimatedMinutes: 18,
  content: workshopBody(0),
  contentVi: workshopBody(1),
};

export const sqlPeriodUnit = {
  id: chapter.id,
  title: chapter.title,
  titleVi: chapter.titleVi,
  lessons: [
    chapter.opening,
    ...chapter.concepts,
    workshop,
    sqlPeriodLab,
    chapter.practice,
  ],
};
