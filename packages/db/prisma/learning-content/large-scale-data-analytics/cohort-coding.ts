const checks = [
  {
    start: 0,
    end: 7,
    cutoffs: [7, 14],
    manifest: [
      ["01", "N", 0, 4],
      ["1", "N", 3, 4],
      ["3", "N", 7, 4],
      ["4", "S", 6, 12],
      ["5", "N", -1, 4],
    ],
    scans: [
      ["01", 4, 4],
      ["1", 7, 5],
      ["3", 8, 0],
      ["4", 14, 0],
      ["5", 2, 1],
    ],
    expectedOutput: "7,N:2,1,1\n7,S:1,0,0\n14,N:2,2,1\n14,S:1,0,0",
  },
  {
    start: 5,
    end: 9,
    cutoffs: [9, 12],
    manifest: [
      ["03", "WEST", 5, 6],
      ["04", "WEST", 7, 5],
      ["05", "EAST", 8, 2],
      ["06", "EAST", 9, 2],
    ],
    scans: [
      ["03", 5, 0],
      ["05", 8, 4],
      ["04", 10, 5],
      ["06", 9, 0],
      ["99", 8, 1],
    ],
    expectedOutput: "9,EAST:1,1,0\n9,WEST:2,1,1\n12,EAST:1,1,0\n12,WEST:2,2,2",
  },
  {
    start: 0,
    end: 4,
    cutoffs: [4, 6],
    manifest: [
      ["2", "B", 2, 3],
      ["1", "A", 1, 3],
      ["3", "B", 3, 6],
      ["4", "A", 3, 7],
    ],
    scans: [
      ["2", 4, 3],
      ["1", 5, 4],
      ["4", 6, 1],
      ["3", 3, 0],
    ],
    expectedOutput: "4,A:2,0,0\n4,B:2,1,1\n6,A:2,1,0\n6,B:2,2,2",
  },
  {
    start: 4,
    end: 8,
    cutoffs: [8, 18],
    manifest: [
      ["11", "N", 4, 5],
      ["22", "N", 5, 5],
      ["33", "E", 6, 4],
      ["44", "E", 8, 4],
      ["55", "E", 7, 4],
    ],
    scans: [
      ["11", 6, 7],
      ["22", 16, 3],
      ["33", 17, 4],
      ["44", 9, 0],
    ],
    expectedOutput: "8,E:2,0,0\n8,N:2,1,0\n18,E:2,1,1\n18,N:2,2,1",
  },
  {
    start: 4,
    end: 8,
    cutoffs: [8, 9],
    manifest: [["01", "N", 8, 5]],
    scans: [
      ["01", 8, 0],
      ["9", 6, 2],
    ],
    expectedOutput: "NO DISPATCHES",
  },
] as const;

export const cohortCoding = {
  key: "code-weekly-cutoff-snapshots",
  type: "EXERCISE_CODING" as const,
  title: "Reconcile a fixed cohort at two cut-offs",
  titleVi: "Viết mã đối chiếu cùng nhóm vận đơn tại hai mốc",
  codingLanguage: "python" as const,
  estimatedMinutes: 35,
  content: `## Task

Read a JSON object. \`manifest\` contains [ID, hub, dispatch offset, promised hours]. \`scans\` contains [ID, availability offset, elapsed hours]. Offsets are integers on the same timeline, separate from hours of duration. Shipment IDs are unique strings within each array. Elapsed hours are measured non-negative integers, and availability never precedes dispatch for matched IDs.

1. The shipment cohort includes dispatch offsets at or above \`start\`, strictly below \`end\`. Keep this same cohort for both snapshots listed in \`cutoffs\`. Ignore scan-only IDs and dispatches outside the cohort.
2. For a snapshot, count measured when a cohort scan is available strictly before its cut-off. Count on time only for measured orders at or below their own promised hours. A measured zero is valid.
3. In the order of the supplied cut-offs, print one line per hub in alphabetical order: \`cutoff,HUB:total,measured,on_time\`. Keep hubs with zero measurements. If the dispatch cohort is empty, print only \`NO DISPATCHES\`.

Run without manual input for two EAST orders. One has a measurement available just before 7; the second is available exactly at 7. The expected output is \`7,EAST:2,1,1\` and \`14,EAST:2,2,1\`. Use standard Python in the editor.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON. Mỗi dòng \`manifest\` có dạng [mã, điểm, mốc điều phối, giờ cam kết]; mỗi dòng \`scans\` có dạng [mã, mốc có số đo, giờ thực tế]. Các mốc là số nguyên trên cùng trục thời gian, khác với số giờ chỉ thời lượng. Mã vận đơn là chuỗi không trùng trong từng mảng. Thời gian thực tế là số nguyên không âm; với mã khớp, lúc có số đo không trước lúc điều phối.

1. Giữ các đơn có mốc điều phối từ \`start\` đến trước \`end\`. Dùng đúng nhóm đó cho cả hai mốc trong \`cutoffs\`. Bỏ qua mã chỉ có ở nguồn quét và đơn ngoài khoảng.
2. Tại mỗi mốc báo cáo, chỉ đếm số đo nếu đã có trước mốc đó. Trong số đơn có số đo, đếm đúng hẹn nếu giờ thực tế không vượt số giờ cam kết của chính đơn đó. Số 0 là số đo hợp lệ.
3. Theo thứ tự mốc được cung cấp, in một dòng mỗi điểm, sắp theo mã điểm: \`cutoff,HUB:total,measured,on_time\`. Giữ cả điểm không có số đo. Nếu không đơn nào thuộc khoảng điều phối, chỉ in \`NO DISPATCHES\`.

Chạy mà không nhập tay để thử hai đơn EAST: một số đo có ngay trước mốc 7, số đo kia có đúng mốc 7. Kết quả gồm \`7,EAST:2,1,1\` và \`14,EAST:2,2,1\`. Dùng Python có sẵn trong trình soạn thảo.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "start": 0, "end": 7, "cutoffs": [7, 14],
    "manifest": [["01", "EAST", 2, 4], ["02", "EAST", 5, 4]],
    "scans": [["01", 6, 4], ["02", 7, 6]],
}
# Freeze the dispatch cohort, then reuse it at each reporting cut-off.`,
  completionTests: checks.map(({ expectedOutput, ...data }) => ({
    input: JSON.stringify(data) + "\n",
    expectedOutput,
  })),
};
