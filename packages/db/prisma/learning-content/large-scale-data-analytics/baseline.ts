import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";

const b = (en: string, vi: string) => [en, vi] as const;
const source =
  "/course-materials/practice/large-scale-data-analytics/shipments.csv";

export const baselineCode = `import pandas as pd

rows = pd.read_csv(
    "shipments.csv",
    dtype={"shipment_id": "string", "promised_hours": "Int64", "elapsed_hours": "Int64"},
)
assert rows["shipment_id"].is_unique and rows["shipment_id"].notna().all()
rows["on_time"] = rows["elapsed_hours"].le(rows["promised_hours"])
by_hub = rows.groupby("hub", sort=True).agg(
    all_rows=("shipment_id", "size"),
    measured=("elapsed_hours", "count"),
    on_time=("on_time", "sum"),
)
by_hub["missing"] = by_hub["all_rows"] - by_hub["measured"]
by_hub["rate"] = by_hub["on_time"] / by_hub["measured"].replace(0, pd.NA)
print(by_hub.to_csv(na_rep="NA", float_format="%.4f"), end="")`;
export const baselineOutput = `hub,all_rows,measured,on_time,missing,rate
NORTH,4,3,2,1,0.6667
SOUTH,4,3,2,1,0.6667`;

const concept = b(
  "A courier wants a report on whether each hub keeps its promised delivery time. One row is one shipment, not one scan. A blank elapsed time means no measurement is available. Treating that row as late would answer a different question from the one the report asks. Keep the fraction observed in view so a hub with poor scan coverage does not look artificially reliable.",
  "Đơn vị vận chuyển muốn biết từng điểm trung chuyển có giao đúng thời gian cam kết không. Mỗi dòng là một vận đơn, không phải một lần quét. Ô thời gian thực tế bỏ trống nghĩa là chưa có số đo. Coi ô trống là giao trễ sẽ trả lời một câu hỏi khác với báo cáo yêu cầu. Cần để tỷ lệ có số đo bên cạnh tỷ lệ đúng hẹn, tránh làm điểm có dữ liệu quét kém trông đáng tin hơn thực tế.",
);
const worked = b(
  "NORTH has four shipment rows. Three have measured times. Two comply, including shipment 005, which arrives at exactly 48 hours against a 48-hour promise. The denominator for the rate is three, so the observed rate is two thirds. Keep the fourth row in the coverage column, not the measured denominator. SOUTH has the same counts despite different shipment IDs.",
  "NORTH có bốn vận đơn; ba vận đơn có thời gian đo được. Hai đơn đúng hẹn, gồm đơn 005 giao đúng 48 giờ so với cam kết 48 giờ. Mẫu số của tỷ lệ đúng hẹn là ba, nên tỷ lệ trong nhóm có số đo bằng hai phần ba. Đơn thứ tư vẫn nằm trong tổng số đơn nhưng không vào mẫu số có số đo. SOUTH cho cùng số đếm, dù mã vận đơn khác.",
);

export const shipmentBaseline = note(
  "counts-before-scaling",
  b(
    "Count measured and missing shipments before scaling",
    "Đếm riêng vận đơn có và thiếu số đo trước khi mở rộng",
  ),
  bilingual((lang) => {
    const method = b(
      `[Download shipments.csv](${source}) to your notebook folder. In your Anaconda environment for this course, install pandas 2.2.3 with \`python -m pip install pandas==2.2.3\`. Launch Jupyter Notebook from Anaconda Navigator, use that environment's Python 3.12 kernel and run the example next to the CSV. Import the ID as a string so 001 stays distinct from 1. Promised and elapsed times are in hours; nullable integers preserve missing elapsed times. Check that IDs are unique before grouping so no shipment is counted twice.`,
      `[Tải shipments.csv](${source}) vào thư mục chứa notebook. Trong môi trường Anaconda của khóa học, cài pandas 2.2.3 bằng \`python -m pip install pandas==2.2.3\`. Mở Jupyter Notebook từ Anaconda Navigator, chọn kernel Python 3.12 của môi trường đó rồi chạy ví dụ trong cùng thư mục với CSV. Đọc mã dưới dạng chuỗi để phân biệt 001 với 1. Hai cột thời gian đều tính bằng giờ; dùng kiểu số nguyên cho phép giữ giá trị thiếu. Trước khi nhóm, kiểm tra mã không trùng để không đếm hai lần một vận đơn.`,
    );
    return readingBody(
      {
        concept: concept[lang],
        method: method[lang],
        worked: [
          worked[lang],
          "\x60\x60\x60python\n" + baselineCode + "\n\x60\x60\x60",
          "\x60\x60\x60text\n" + baselineOutput + "\n\x60\x60\x60",
        ].join("\n\n"),
        variationHeading: b(
          "A hub has no measured shipments",
          "Một điểm trung chuyển không có đơn nào đo được",
        ),
        variation: b(
          "If WEST has two records and both times are blank, count two rows, zero measured, and zero known on-time arrivals. The rate is undefined, not 0%. Filling blanks with zero would falsely make both shipments on time.",
          "Nếu WEST có hai vận đơn mà cả hai thiếu thời gian thực tế, tổng là hai, số có số đo là 0 và số đã xác nhận đúng hẹn là 0. Tỷ lệ không xác định, không phải 0%. Điền 0 vào ô trống sẽ làm cả hai vận đơn bị tính nhầm là đúng hẹn.",
        )[lang],
        practice: [
          b(
            "Make a fresh copy of the file. Change shipment 003 from 24 hours to blank. Rerun the program and compare SOUTH's rate and measurement coverage before and after the change.",
            "Tạo bản sao tệp. Đổi thời gian của vận đơn 003 từ 24 giờ thành ô trống. Chạy lại và so tỷ lệ đúng hẹn cùng tỷ lệ có số đo của SOUTH trước và sau.",
          ),
          b(
            "SOUTH keeps four rows, but measured falls from three to two and on-time falls from two to one. The observed rate falls to 0.5000. Coverage falls from three quarters to one half. Do not treat this artificial loss of a scan as evidence that a shipment became late.",
            "SOUTH vẫn có bốn dòng nhưng số có số đo từ ba còn hai, số đúng hẹn từ hai còn một. Tỷ lệ đúng hẹn trong nhóm có số đo còn 0,5000. Tỷ lệ có số đo giảm từ ba phần tư còn một nửa. Việc bỏ dấu quét trong ví dụ không chứng tỏ vận đơn chuyển thành giao trễ.",
          ),
        ],
      },
      lang,
    );
  }),
  b(
    "Which metric changes when a previously measured on-time shipment loses its scan?",
    "Khi một vận đơn đúng hẹn bị mất dấu quét, chỉ tiêu nào thay đổi?",
  ),
  [
    b(
      "The total shipment count must fall.",
      "Tổng số vận đơn nhất thiết giảm.",
    ),
    b(
      "The observed count falls while the shipment remains in the total.",
      "Số đơn có số đo giảm, nhưng vận đơn vẫn thuộc tổng số.",
    ),
    b(
      "The shipment must be classified as late.",
      "Vận đơn phải được xếp là giao trễ.",
    ),
  ],
  { correct: 1, minutes: 26 },
);
