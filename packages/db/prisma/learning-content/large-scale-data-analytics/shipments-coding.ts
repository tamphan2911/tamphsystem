const cases = [
  {
    data: [
      "001,NORTH,24,24",
      "002,NORTH,24,25",
      "003,NORTH,24,",
      "004,SOUTH,48,0",
      "005,SOUTH,48,40",
    ],
    expected: "NORTH:3,2,1,1\nSOUTH:2,2,2,0",
  },
  {
    data: ["01,WEST,10,", "1,WEST,10,", "2,EAST,6,7"],
    expected: "EAST:1,1,0,0\nWEST:2,0,0,2",
  },
  {
    data: ["000,A,1,0", "003,B,7,7", "004,A,12,13", "005,B,7,", "006,B,7,3"],
    expected: "A:2,2,1,0\nB:3,2,2,1",
  },
  {
    data: [
      "099,SOUTH,24,25",
      "100,EAST,4,",
      "101,NORTH,8,8",
      "102,EAST,7,7",
      "103,SOUTH,24,0",
      "104,SOUTH,24,",
    ],
    expected: "EAST:2,1,1,1\nNORTH:1,1,1,0\nSOUTH:3,2,1,1",
  },
  { data: [], expected: "NO SHIPMENTS" },
] as const;

const header = "shipment_id,hub,promised_hours,elapsed_hours";

export const shipmentCoding = {
  key: "code-status-counts",
  type: "EXERCISE_CODING" as const,
  title: "Write a shipment coverage report",
  titleVi: "Viết chương trình thống kê mức độ có dữ liệu giao hàng",
  estimatedMinutes: 30,
  codingLanguage: "python" as const,
  content: `## Task

The editor sends CSV text through standard input. Each record has a unique string ID, a hub code, a positive promised duration and a non-negative elapsed duration in hours. A blank elapsed field means that the delivery time was not measured; a measured duration of zero is valid. A delivery is on time if the elapsed duration is less than or equal to the promised duration.

1. Read the input with Python's built-in CSV reader.
2. Group by hub. Count every shipment, measured shipments, known on-time shipments and shipments with no measurement.
3. Sort the hub codes and print one line for each hub in the format \`HUB:all,measured,on_time,missing\`. If the input has only the header, print \`NO SHIPMENTS\`.

For example, an on-time shipment at 8 hours and one unmeasured shipment with the same promise at \`EAST\` produce \`EAST:2,1,1,1\`. Do not print a heading or a percentage. Use the editor; packages and files are not required for this check.`,
  contentVi: `## Bài cần làm

Trình chạy gửi dữ liệu CSV qua đầu vào chuẩn. Mỗi dòng có mã vận đơn dạng chuỗi không trùng, mã điểm trung chuyển, thời gian cam kết dương và thời gian thực tế không âm, đều tính bằng giờ. Thời gian thực tế bỏ trống nghĩa là chưa có số đo; số đo bằng 0 vẫn hợp lệ. Đơn đúng hẹn khi thời gian thực tế không vượt quá thời gian cam kết.

1. Đọc dữ liệu bằng bộ đọc CSV có sẵn của Python.
2. Nhóm theo điểm trung chuyển. Đếm tổng số đơn, số có số đo, số xác nhận đúng hẹn và số thiếu số đo.
3. Sắp mã theo thứ tự chữ cái. Mỗi điểm in một dòng dạng \`HUB:all,measured,on_time,missing\`. Nếu đầu vào chỉ có tiêu đề cột, in \`NO SHIPMENTS\`.

Ví dụ, một đơn giao đúng hẹn trong 8 giờ và một đơn cùng mức cam kết nhưng thiếu số đo tại \`EAST\` cho kết quả \`EAST:2,1,1,1\`. Không in tiêu đề hay tỷ lệ phần trăm. Làm trong trình soạn thảo; bài này không cần cài thư viện hay tải tệp.`,
  initialCode: `import csv
import sys

rows = csv.DictReader(sys.stdin)
# Count and print the four values for each hub.`,
  completionTests: cases.map(({ data, expected }) => ({
    input: [header, ...data].join("\n") + "\n",
    expectedOutput: expected,
  })),
};
