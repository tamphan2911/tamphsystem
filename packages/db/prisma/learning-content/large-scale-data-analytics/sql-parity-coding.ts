import { loadSqlite } from "./sql-coding";

const sample = {
  reference: [
    ["N", "local", 1],
    ["N", "regional", 0],
  ],
  candidate: [
    ["N", "local", 0],
    ["N", "regional", 1],
  ],
};

export const sqlParityPlaceholder =
  "SELECT 0, hub, service, 0, 0, 0, 0, 0, 0 FROM reference WHERE 1 = 0";

export const sqlParityCoding = {
  key: "code-sql-differences-at-two-grains",
  type: "EXERCISE_CODING" as const,
  title: "Find differences in service and hub reports with SQL",
  titleVi: "Dùng SQL tìm sai lệch ở báo cáo theo dịch vụ và theo điểm",
  estimatedMinutes: 36,
  codingLanguage: "python" as const,
  content: `## Task

The starter loads two lists into the reference and candidate tables. Each row is one shipment as [hub, service, on_time]. A service can be null; on_time is 1 for measured on time, 0 for measured late, or null for unmeasured. Identical rows can represent different shipments, so count every row. Hub and non-null service labels contain only letters, digits, underscores or hyphens.

Edit the SQL in \`query\`. Compare three counts (all, measured, on time) for each group at two levels: level 0 by (hub, service), and level 1 by hub alone. Keep groups that occur on only one side; that side's missing counterpart has all three counts zero. Return only groups with any count difference.

Return nine columns in this order: level, hub, service, reference total, reference measured, reference on time, candidate total, candidate measured, candidate on time. Use SQL null for service at level 1. Order by level, hub and service (null service first within a hub). The starter prints \`level,hub,service:ref_total,ref_measured,ref_on_time|cand_total,cand_measured,cand_on_time\`. It displays a missing service as \`?\`, the hub subtotal as \`*\`, and no differences as \`MATCH\`.

With no manual input, the sample prints \`0,N,local:1,1,1|1,1,0\` and \`0,N,regional:1,1,0|1,1,1\`. The hub totals agree, so no level 1 row appears. SQLite loads automatically in the editor.`,
  contentVi: `## Bài cần làm

Mã có sẵn nạp hai danh sách vào bảng reference (chuẩn) và candidate (cần kiểm tra). Mỗi dòng là một vận đơn theo dạng [điểm, dịch vụ, đúng_hẹn]. Dịch vụ có thể để null. Cột on_time bằng 1 nếu xác nhận đúng hẹn, 0 nếu xác nhận trễ, hoặc null nếu chưa có số đo. Hai dòng giống hệt nhau vẫn có thể là hai đơn khác nhau, nên phải đếm cả hai. Mã điểm và tên dịch vụ nếu có chỉ gồm chữ cái, chữ số, dấu gạch dưới hoặc gạch nối.

Chỉ sửa SQL trong \`query\`. Đối chiếu ba số đếm (tất cả, có số đo, đúng hẹn) ở hai cấp: cấp 0 theo (điểm, dịch vụ) và cấp 1 chỉ theo điểm. Giữ cả nhóm chỉ xuất hiện ở một bảng; phía không có nhóm đó có cả ba số đếm bằng 0. Chỉ trả về nhóm có ít nhất một số đếm khác nhau.

Trả chín cột theo thứ tự: cấp, điểm, dịch vụ, tổng đơn chuẩn, có số đo chuẩn, đúng hẹn chuẩn, tổng đơn cần kiểm tra, có số đo cần kiểm tra, đúng hẹn cần kiểm tra. Đặt dịch vụ là null ở cấp 1. Sắp theo cấp, điểm, dịch vụ (trong cùng điểm, dịch vụ null đứng đầu). Mã có sẵn in \`cấp,điểm,dịch_vụ:tổng_chuẩn,đo_chuẩn,đúng_chuẩn|tổng_kiểm,đo_kiểm,đúng_kiểm\`. Dịch vụ chưa rõ hiện \`?\`; dòng tổng theo điểm hiện \`*\`; nếu không có sai lệch thì in \`MATCH\`.

Nếu không nhập dữ liệu, ví dụ in \`0,N,local:1,1,1|1,1,0\` và \`0,N,regional:1,1,0|1,1,1\`. Tổng theo điểm khớp nên không xuất hiện dòng cấp 1. Trình soạn thảo tự nạp SQLite.`,
  initialCode: `import json
${loadSqlite}

source = sys.stdin.read().strip()
data = json.loads(source or '${JSON.stringify(sample)}')
with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE reference(hub TEXT NOT NULL, service TEXT, on_time INTEGER)")
    db.execute("CREATE TABLE candidate(hub TEXT NOT NULL, service TEXT, on_time INTEGER)")
    db.executemany("INSERT INTO reference VALUES (?, ?, ?)", data["reference"])
    db.executemany("INSERT INTO candidate VALUES (?, ?, ?)", data["candidate"])
    query = """
        -- Replace this SELECT with your two-grain comparison.
        ${sqlParityPlaceholder}
    """
    results = db.execute(query).fetchall()
    if not results:
        print("MATCH")
    for level, hub, service, rt, rm, ro, ct, cm, co in results:
        label = "*" if level == 1 else service if service is not None else "?"
        print(f"{level},{hub},{label}:{rt},{rm},{ro}|{ct},{cm},{co}")`,
  completionTests: [
    {
      reference: [
        ["N", "a", 1],
        ["N", "b", 0],
        ["N", null, null],
      ],
      candidate: [
        ["N", "a", 0],
        ["N", "b", 1],
        ["N", null, null],
      ],
      expectedOutput: "0,N,a:1,1,1|1,1,0\n0,N,b:1,1,0|1,1,1",
    },
    {
      reference: [
        ["B", null, 0],
        ["A", "x", null],
        ["A", "x", null],
      ],
      candidate: [
        ["B", null, null],
        ["A", "x", null],
        ["C", "z", 1],
      ],
      expectedOutput:
        "0,A,x:2,0,0|1,0,0\n0,B,?:1,1,0|1,0,0\n0,C,z:0,0,0|1,1,1\n1,A,*:2,0,0|1,0,0\n1,B,*:1,1,0|1,0,0\n1,C,*:0,0,0|1,1,1",
    },
    {
      reference: [
        ["K", null, null],
        ["K", "x", 1],
      ],
      candidate: [
        ["K", "x", 1],
        ["K", null, null],
      ],
      expectedOutput: "MATCH",
    },
    {
      reference: [
        ["Y", null, 1],
        ["Y", "a", 0],
        ["Y", null, null],
      ],
      candidate: [
        ["Y", "a", 1],
        ["Y", "b", 0],
        ["Y", "b", null],
      ],
      expectedOutput: "0,Y,?:2,1,1|0,0,0\n0,Y,a:1,1,0|1,1,1\n0,Y,b:0,0,0|2,1,0",
    },
    { reference: [], candidate: [], expectedOutput: "MATCH" },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
