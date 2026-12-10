const cases = [
  {
    shipments: [
      ["001", "N", "a", 7],
      ["002", "N", "a", 8],
      ["1", "N", "b", 8],
      ["9", "S", "a", 8],
    ],
    routes: [
      ["N", "a", "early", 0, 8, 5],
      ["N", "a", "late", 8, null, 7],
      ["N", "b", "unknown", 1, null, null],
    ],
    expectedOutput: "001:early,5\n002:late,7\n1:unknown,NA\n9:NO ROUTE,NA",
  },
  {
    shipments: [
      ["01", "N", "x", 1],
      ["02", "N", "x", 3],
      ["03", "N", "x", 5],
      ["04", "N", "x", 9],
    ],
    routes: [
      ["N", "x", "late", 5, 9, 0],
      ["N", "x", "early", 1, 3, 14],
    ],
    expectedOutput: "01:early,14\n02:NO ROUTE,NA\n03:late,0\n04:NO ROUTE,NA",
  },
  {
    shipments: [["1", "A", "x", 2]],
    routes: [
      ["Z", "x", "new", 5, 7, 12],
      ["Z", "x", "open", 1, null, 20],
    ],
    expectedOutput: "OVERLAP",
  },
  {
    shipments: [["1", "N", "x", 2]],
    routes: [
      ["N", "x", "old", 0, 4, 5],
      ["N", "x", "overlap", 3, 7, 7],
      ["N", "y", "bad", 9, 9, 4],
    ],
    expectedOutput: "INVALID INTERVAL",
  },
  {
    shipments: [],
    routes: [["H", "x", "ready", 4, null, 3]],
    expectedOutput: "NO SHIPMENTS",
  },
] as const;

export const temporalCoding = {
  key: "code-effective-route-lookup",
  type: "EXERCISE_CODING" as const,
  title: "Validate and use a route timeline",
  titleVi: "Kiểm tra và tra cứu theo lịch hiệu lực tuyến",
  codingLanguage: "python" as const,
  estimatedMinutes: 36,
  content: `## Task

Read a JSON object. Each \`shipments\` row is [ID, hub, service, dispatch hour]. Each \`routes\` row is [hub, service, version, start hour, end hour, distance km]. The hour fields are integer offsets on the same timeline. IDs, service codes, hub codes and version labels are nonempty strings; shipment IDs are unique. A blank end or distance is represented by null. A distance of zero is a known distance.

1. Check every interval first. If any non-null end is at or before its start, print only \`INVALID INTERVAL\`.
2. Next find overlaps within each (hub, service), regardless of whether those routes appear in shipments. The start is inclusive and the end exclusive. Null end means open. Adjacent intervals may meet exactly; overlaps must print only \`OVERLAP\`.
3. For valid routes, keep every shipment. Sort IDs as strings. Print \`ID:version,km\`; use \`NA\` for an absent distance and \`NO ROUTE,NA\` when no interval matches. With valid routes and no shipments, print \`NO SHIPMENTS\`.

With no manual input, Run code uses two EAST shipments, one at hour 7 and one at hour 8. The old route ends at 8; the newer route begins at 8 with no recorded distance. The expected lines are \`001:old,75\` and \`002:new,NA\`. Use standard Python in the editor. Spark is not needed.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON. Dòng \`shipments\` có dạng [mã, điểm, dịch vụ, giờ điều phối]. Dòng \`routes\` có dạng [điểm, dịch vụ, phiên bản, giờ bắt đầu, giờ kết thúc, quãng đường km]. Các mốc giờ là số nguyên tính từ cùng mốc gốc. Mã vận đơn, điểm, dịch vụ và phiên bản là chuỗi không rỗng; mã vận đơn không trùng. Mốc kết thúc hoặc quãng đường để thiếu được ghi là null. Quãng đường bằng 0 vẫn là số đo.

1. Kiểm tra mọi khoảng trước. Nếu có mốc kết thúc không null mà nhỏ hơn hoặc bằng mốc bắt đầu, chỉ in \`INVALID INTERVAL\`.
2. Tìm khoảng chồng lấn trong từng cặp (điểm, dịch vụ), kể cả khi không có vận đơn dùng tuyến đó. Tính mốc bắt đầu, không tính mốc kết thúc. Kết thúc null nghĩa là chưa có mốc kết thúc. Hai khoảng được phép tiếp giáp đúng một mốc; nếu chồng lấn, chỉ in \`OVERLAP\`.
3. Nếu bảng tuyến hợp lệ, giữ mọi đơn và sắp mã theo thứ tự chuỗi. In \`ID:version,km\`; dùng \`NA\` khi thiếu quãng đường và \`NO ROUTE,NA\` nếu không có khoảng khớp. Nếu tuyến hợp lệ nhưng không có vận đơn, in \`NO SHIPMENTS\`.

Khi không nhập tay, nút Chạy mã dùng hai đơn EAST xuất phát ở giờ 7 và 8. Tuyến cũ kết thúc ở giờ 8; tuyến mới bắt đầu ở giờ 8 nhưng thiếu quãng đường. Kết quả gồm hai dòng \`001:old,75\` và \`002:new,NA\`. Dùng Python có sẵn trong trình soạn thảo, không cần Spark.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "shipments": [["001", "EAST", "x", 7], ["002", "EAST", "x", 8]],
    "routes": [["EAST", "x", "old", 0, 8, 75], ["EAST", "x", "new", 8, None, None]],
}
# Validate intervals and look up the route effective at each dispatch hour.`,
  completionTests: cases.map(({ shipments, routes, expectedOutput }) => ({
    input: JSON.stringify({ shipments, routes }) + "\n",
    expectedOutput,
  })),
};
