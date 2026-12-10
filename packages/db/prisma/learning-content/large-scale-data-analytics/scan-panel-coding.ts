import { loadSqlite } from "./sql-coding";

const sample = {
  manifest: [
    ["01", "N", "day"],
    ["02", "N", "day"],
    ["03", "S", "night"],
  ],
  events: [
    ["01", "start"],
    ["01", "end"],
    ["01", "end"],
    ["02", "start"],
    ["90", "end"],
  ],
};
export const scanPanelPlaceholder =
  "SELECT hub, shift, 0, 0, 0, 0, 0 FROM manifest WHERE 1 = 0";

export const scanPanelCoding = {
  key: "code-a-scan-stage-coverage-panel",
  type: "EXERCISE_CODING" as const,
  title: "Write a SQL coverage panel from a manifest and event log",
  titleVi: "Dùng SQL đối chiếu lượt quét với danh sách điều phối",
  estimatedMinutes: 33,
  codingLanguage: "python" as const,
  content: `## Task

The starter loads two SQLite tables: manifest(shipment_id, hub, shift) and events(shipment_id, stage). IDs are strings and the manifest has one row per shipment. Stage is start or end; the event log may repeat a stage for one shipment or contain IDs not in the manifest.

Edit only the SQL in \`query\`. For each hub and shift in the manifest, return seven columns: hub, shift, total shipments, shipments with both stages, start only, end only, neither. Count each shipment once. Ignore orphan events in the panel and keep manifest shipments that have no events. Sort by hub and then shift in string order. If the manifest is empty, return no rows; the starter prints \`NO SHIPMENTS\`.

With no manual input, the sample prints \`N,day:2,1,1,0,0\` and \`S,night:1,0,0,0,1\` on separate lines. The editor loads SQLite automatically.`,
  contentVi: `## Bài cần làm

Mã có sẵn nạp hai bảng SQLite: manifest(shipment_id, hub, shift) là danh sách điều phối và events(shipment_id, stage) là nhật ký quét. Mã đơn là chuỗi; mỗi đơn có đúng một dòng trong danh sách điều phối. Cột stage là start (lượt đầu) hoặc end (lượt cuối). Nhật ký có thể lặp một loại quét cho cùng đơn hoặc chứa mã không có trong danh sách.

Chỉ sửa SQL trong \`query\`. Với mỗi cặp điểm và ca trong danh sách, trả bảy cột: điểm, ca, tổng đơn, đủ hai lượt, chỉ có lượt đầu, chỉ có lượt cuối, không có lượt nào. Mỗi đơn chỉ đếm một lần. Không tính sự kiện ngoài danh sách vào bảng; vẫn giữ các đơn không có sự kiện. Sắp theo mã điểm rồi tới ca theo thứ tự chuỗi. Nếu danh sách rỗng, không trả dòng nào; mã có sẵn in \`NO SHIPMENTS\`.

Nếu không nhập dữ liệu, ví dụ in \`N,day:2,1,1,0,0\` và \`S,night:1,0,0,0,1\`, mỗi kết quả một dòng. Trình soạn thảo tự nạp SQLite.`,
  initialCode: `import json
${loadSqlite}

source = sys.stdin.read().strip()
data = json.loads(source or '${JSON.stringify(sample)}')
with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE manifest(shipment_id TEXT PRIMARY KEY, hub TEXT, shift TEXT)")
    db.execute("CREATE TABLE events(shipment_id TEXT, stage TEXT)")
    db.executemany("INSERT INTO manifest VALUES (?, ?, ?)", data["manifest"])
    db.executemany("INSERT INTO events VALUES (?, ?)", data["events"])
    query = """
        -- Replace this SELECT with a shipment-first coverage panel.
        ${scanPanelPlaceholder}
    """
    result = db.execute(query).fetchall()
    if not result:
        print("NO SHIPMENTS")
    for hub, shift, n, both, start_only, end_only, neither in result:
        print(f"{hub},{shift}:{n},{both},{start_only},{end_only},{neither}")`,
  completionTests: [
    {
      manifest: [
        ["001", "A", "day"],
        ["1", "A", "day"],
        ["02", "A", "day"],
        ["03", "A", "day"],
        ["04", "B", "night"],
      ],
      events: [
        ["001", "end"],
        ["001", "start"],
        ["001", "start"],
        ["1", "end"],
        ["02", "start"],
        ["99", "end"],
      ],
      expectedOutput: "A,day:4,1,1,1,1\nB,night:1,0,0,0,1",
    },
    {
      manifest: [
        ["b", "Z", "night"],
        ["a", "Z", "day"],
        ["c", "C", "night"],
      ],
      events: [],
      expectedOutput: "C,night:1,0,0,0,1\nZ,day:1,0,0,0,1\nZ,night:1,0,0,0,1",
    },
    {
      manifest: [
        ["Q", "N", "day"],
        ["R", "N", "night"],
        ["S", "N", "night"],
      ],
      events: [
        ["Q", "end"],
        ["Q", "end"],
        ["R", "start"],
        ["R", "start"],
        ["S", "end"],
        ["S", "start"],
      ],
      expectedOutput: "N,day:1,0,0,1,0\nN,night:2,1,1,0,0",
    },
    {
      manifest: [["Q", "W", "night"]],
      events: [
        ["q", "start"],
        ["Q", "end"],
      ],
      expectedOutput: "W,night:1,0,0,1,0",
    },
    { manifest: [], events: [["01", "start"]], expectedOutput: "NO SHIPMENTS" },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
