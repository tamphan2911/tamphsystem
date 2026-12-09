const checks = [
  {
    rows: [
      ["N", "x", 2, 0],
      ["N", "x", 2, 2],
      ["N", "x", 2, null],
      ["S", "x", 4, 5],
      ["S", "y", 6, null],
    ],
    expectedOutput: "N,x:3,2,2\nS,x:1,1,0\nS,y:1,0,0",
  },
  {
    rows: [
      ["A", "z", 1, null],
      ["B", "a", 3, 3],
      ["A", "a", 2, 0],
      ["A", "a", 3, 4],
      ["A", "z", 5, null],
    ],
    expectedOutput: "A,a:2,2,1\nA,z:2,0,0\nB,a:1,1,1",
  },
  {
    rows: [
      ["H", "x", 3, 4],
      ["H", "x", 3, 5],
      ["H", "y", 12, 12],
      ["H", "y", 12, 11],
    ],
    expectedOutput: "H,x:2,2,0\nH,y:2,2,2",
  },
  {
    rows: [
      ["B", "a", 4, null],
      ["B", "a", 4, 4],
      ["A", "a", 4, 0],
      ["B", "a", 4, 5],
      ["A", "a", 4, null],
    ],
    expectedOutput: "A,a:2,1,1\nB,a:3,2,1",
  },
  { rows: [], expectedOutput: "NO SHIPMENTS" },
] as const;

export const loadSqlite = `import sys

if sys.platform == "emscripten":
    from js import Object
    from pyodide.ffi import create_proxy, to_js
    from pyodide_js import loadPackage

    progress = create_proxy(lambda message: None)
    try:
        options = to_js({"messageCallback": progress}, dict_converter=Object.fromEntries)
        await loadPackage("sqlite3", options)
    finally:
        progress.destroy()
import sqlite3`;

export const sqlStarter = `import json
${loadSqlite}

line = sys.stdin.readline()
rows = json.loads(line) if line.strip() else [
    ["EAST", "express", 8, 8],
    ["EAST", "express", 8, 10],
    ["EAST", "express", 8, None],
]
with sqlite3.connect(":memory:") as db:
    db.execute("""
        CREATE TABLE shipments (
            hub TEXT NOT NULL, service TEXT NOT NULL,
            promised_hours INTEGER NOT NULL, elapsed_hours INTEGER
        )
    """)
    db.executemany("INSERT INTO shipments VALUES (?, ?, ?, ?)", rows)

    query = """
        -- Replace this SELECT with your grouped report.
        SELECT hub, service, 0, 0, 0 FROM shipments WHERE 1 = 0
    """
    result = db.execute(query).fetchall()
    if not result:
        print("NO SHIPMENTS")
    for hub, service, total, measured, on_time in result:
        print(f"{hub},{service}:{total},{measured},{on_time}")`;

export const sqlCoding = {
  key: "code-sql-delivery-counts",
  type: "EXERCISE_CODING" as const,
  title: "Write the grouped shipment query",
  titleVi: "Viết truy vấn thống kê vận đơn theo nhóm",
  estimatedMinutes: 28,
  codingLanguage: "python" as const,
  content: `## Task

The starter loads synthetic shipments into a temporary SQLite database and prints the rows returned by your query. Edit only the SQL inside \`query\`; the surrounding Python connects to SQLite and formats the output. This exercise uses the SQL syntax shared with Spark for grouping, CASE and ordering.

1. Return one row per (hub, service) with five columns in this order: hub, service, total shipments, shipments with measured hours, and shipments confirmed on time.
2. Keep groups even if all durations are null. A known duration at or below the promise counts as on time.
3. Sort by hub, then service. If the table is empty, your query returns no rows; the starter prints \`NO SHIPMENTS\`.

With no manual input, Run code uses the example: three EAST express shipments promised 8 hours with actual durations 8, 10 and null. A correct query prints \`EAST,express:3,2,1\`. The editor loads SQLite automatically; Spark is not required.`,
  contentVi: `## Bài cần làm

Mã khởi đầu nạp vận đơn giả lập vào cơ sở dữ liệu SQLite tạm thời rồi in các dòng truy vấn trả về. Chỉ sửa phần SQL trong \`query\`; Python phụ trách kết nối và định dạng kết quả. Bài dùng cú pháp mà SQLite và Spark đều hỗ trợ cho phân nhóm, CASE và sắp xếp.

1. Trả một dòng cho mỗi cặp (điểm trung chuyển, dịch vụ), gồm năm cột theo thứ tự: điểm, dịch vụ, tổng số đơn, số đơn có thời gian thực tế và số đơn xác nhận đúng hẹn.
2. Giữ cả nhóm mà mọi thời gian thực tế đều thiếu. Có số đo và không vượt cam kết thì tính là đúng hẹn.
3. Sắp theo mã điểm rồi đến dịch vụ. Nếu bảng rỗng, truy vấn không trả dòng nào; mã có sẵn sẽ in \`NO SHIPMENTS\`.

Nếu không nhập dữ liệu, nút Chạy mã dùng ví dụ có sẵn: EAST có ba đơn express cùng cam kết 8 giờ, thời gian thực tế lần lượt là 8, 10 và null. Truy vấn đúng in \`EAST,express:3,2,1\`. Trình soạn thảo tự nạp SQLite, không cần Spark.`,
  initialCode: sqlStarter,
  completionTests: checks.map(({ rows, expectedOutput }) => ({
    input: JSON.stringify(rows) + "\n",
    expectedOutput,
  })),
};
