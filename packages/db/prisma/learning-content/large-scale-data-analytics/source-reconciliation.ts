import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const sourceReconciliationCode = `import pandas as pd


def load_table(filename, minutes, extra_types=None):
    frame = pd.read_csv(filename, dtype={
        "shipment_id": "string", minutes: "Int64", **(extra_types or {}),
    }, keep_default_na=False, na_values=[""])
    ids = frame["shipment_id"]
    if ids.isna().any() or not ids.fillna("").str.fullmatch(r"[0-9]+").all() or ids.duplicated().any():
        raise ValueError(f"{filename}: invalid or repeated shipment ID")
    if frame[minutes].dropna().lt(0).any():
        raise ValueError(f"{filename}: negative duration")
    return frame


dispatch = load_table("source-dispatches.csv", "promised_minutes", {"hub": "string"})
if dispatch[["hub", "promised_minutes"]].isna().any().any():
    raise ValueError("dispatch requires hub and promise")

owned = dispatch.copy()
for name in ("gate", "proof"):
    source = load_table(f"source-{name}.csv", "elapsed_minutes")
    audit = dispatch[["shipment_id"]].merge(source, how="outer", on="shipment_id",
                                          validate="one_to_one", indicator=True)
    orphan_ids = sorted(audit.loc[audit["_merge"].eq("right_only"), "shipment_id"])
    print(f"{name}_without_dispatch:" + (",".join(orphan_ids) or "none"))
    owned = owned.merge(source.rename(columns={"elapsed_minutes": name}),
                        on="shipment_id", how="left", validate="one_to_one")

gate, proof = owned["gate"], owned["proof"]
paired = gate.notna() & proof.notna()
agree = paired & gate.eq(proof).fillna(False)
owned["agree"] = agree
owned["conflict"] = paired & ~agree
owned["gate_only"] = gate.notna() & proof.isna()
owned["proof_only"] = gate.isna() & proof.notna()
owned["no_measurement"] = gate.isna() & proof.isna()
owned["verified_on_time"] = agree & gate.le(owned["promised_minutes"]).fillna(False)
states = ["agree", "conflict", "gate_only", "proof_only", "no_measurement"]
assert owned[states].sum(axis=1).eq(1).all()

for hub, rows in owned.groupby("hub", sort=True):
    counts = rows[states].sum()
    verified = int(counts["agree"])
    on_time = int(rows["verified_on_time"].sum())
    fraction = f"{on_time}/{verified}" if verified else "NA"
    detail = ",".join(f"{state}={counts[state]}" for state in states)
    print(f"{hub}:total={len(rows)},{detail},verified_on_time={fraction}")`;

export const sourceReconciliationOutput = `gate_without_dispatch:0099
proof_without_dispatch:0088,0099
EAST:total=2,agree=0,conflict=1,gate_only=0,proof_only=1,no_measurement=0,verified_on_time=NA
NORTH:total=5,agree=2,conflict=1,gate_only=1,proof_only=0,no_measurement=1,verified_on_time=1/2
SOUTH:total=5,agree=3,conflict=0,gate_only=0,proof_only=1,no_measurement=1,verified_on_time=2/3`;

const inputs = b(
  `- [Dispatch register](${courseFiles}/source-dispatches.csv): one row per dispatched shipment, with its hub and promised minutes.
- [Gate system](${courseFiles}/source-gate.csv) and [proof-of-delivery system](${courseFiles}/source-proof.csv): one row per registered ID and source, with minutes elapsed from dispatch when known. A blank duration means that source has no measurement. All three files are synthetic extracts taken at the same reporting cut-off.`,
  `- [Sổ điều phối](${courseFiles}/source-dispatches.csv): mỗi vận đơn đã điều phối có một dòng, kèm điểm phụ trách và số phút cam kết.
- [Hệ thống cổng](${courseFiles}/source-gate.csv) và [hệ thống xác nhận giao hàng](${courseFiles}/source-proof.csv): mỗi nguồn có tối đa một dòng cho mỗi mã; nếu có số đo thì ghi số phút kể từ lúc điều phối. Ô trống nghĩa là nguồn đó chưa có số đo. Cả ba tệp đều là dữ liệu mô phỏng chốt cùng thời điểm.`,
);

export const readingSourceReconciliation = note(
  "verify-two-sources-before-counting",
  b(
    "Reconcile two reports without erasing disagreement",
    "Đối chiếu hai nguồn mà không che mất số liệu mâu thuẫn",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The dispatcher must account for every shipment even when neither source can verify times. The operations team tentatively requires two identical measurements in whole minutes. Classify each dispatch as agreement, conflict, gate only, proof only, or no measurement. Keep a separate list of source IDs that cannot be tied to this dispatch register; they do not belong in the denominator.",
          "Nhóm điều phối cần báo đủ số đơn, kể cả khi không có nguồn nào xác nhận được thời gian. Tạm thời, nhóm chỉ công nhận số đo khi hai nguồn ghi cùng số phút. Xếp từng đơn vào một trong năm nhóm: hai nguồn khớp, hai nguồn mâu thuẫn, chỉ cổng có số đo, chỉ xác nhận giao hàng có số đo, hoặc cả hai đều thiếu. Liệt kê riêng mã chỉ có ở nguồn báo cáo; không đưa các mã đó vào mẫu số.",
        )[lang],
        method: [
          inputs[lang],
          b(
            "Run locally with Python 3.12 and pandas 2.2.3. Use the dispatch register as the left side for metrics. Use an outer join with an indicator separately to find unmatched source rows, even when a source-only duration is blank. Reject missing, malformed and duplicate IDs before joining. Represent elapsed minutes as nullable integers so a recorded zero is not lost. The [pandas merge reference](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.merge.html) explains the one-to-one check and source indicator.",
            "Chạy trên máy với Python 3.12 và pandas 2.2.3. Lấy sổ điều phối làm bảng bên trái khi tính chỉ tiêu. Dùng phép nối ngoài có cột báo nguồn để tìm các dòng không khớp, kể cả dòng có số phút bỏ trống. Loại đầu vào có mã thiếu, sai dạng hoặc trùng trước khi nối. Dùng kiểu số nguyên cho phép thiếu để không làm mất số 0. [Tài liệu pandas về merge](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.merge.html) giải thích cách kiểm tra khóa một-một và cột báo nguồn.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(sourceReconciliationCode),
          outputFence(sourceReconciliationOutput),
          b(
            "NORTH has five dispatches; only two have exactly matching durations, and one of those met the promise. For 0004, the 125-minute gate value would be late and the 115-minute proof value would be on time. Taking the minimum would hide the dispute. EAST has one disagreement even though both values for that shipment exceed the promise. Exact duration agreement is a different test from agreement on late status.",
            "NORTH có năm đơn. Chỉ hai đơn có thời gian trùng khớp ở hai nguồn, trong đó một đơn đúng hẹn. Với mã 0004, số đo 125 phút từ cổng là trễ, còn 115 phút ở nguồn xác nhận là đúng hẹn. Chọn số nhỏ hơn sẽ che mất mâu thuẫn. EAST có một đơn mà cả hai nguồn đều ghi trễ, nhưng số phút vẫn khác nhau. Kiểm tra số phút trùng khớp không giống kiểm tra hai nguồn cùng kết luận đúng hay trễ.",
          )[lang],
          b(
            "All five states sum to the dispatch total. Matching duration is still not proof of independent accuracy: both systems may copy the same scan. A different policy needs business justification and a new comparison on the same dispatch population.",
            "Tổng năm nhóm phải bằng số đơn trong sổ. Hai số đo trùng nhau vẫn chưa chứng minh kết quả chính xác từ hai nguồn độc lập: cả hai hệ thống có thể sao chép cùng lượt quét. Muốn đổi quy tắc xác nhận, cần lý do nghiệp vụ và so lại trên đúng nhóm đơn cũ.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "Reporting source-row presence is a different audit. Both files contain 0009, but both durations are blank, so that dispatch is in no_measurement. The proof-only ID 0088 is still listed in the unmatched audit even though it carries no duration.",
          "Việc nguồn có dòng hay không là một câu hỏi khác. Cả hai tệp đều có mã 0009 nhưng cùng bỏ trống số phút, nên đơn thuộc nhóm no_measurement. Mã 0088 chỉ có trong nguồn xác nhận vẫn xuất hiện ở danh sách không khớp dù không có số đo.",
        )[lang],
        practice: [
          b(
            "In a copy, add 0003 with elapsed_minutes 0 to source-proof.csv, then rerun. Which counts change in NORTH? Why does the total not move?",
            "Trên bản sao, thêm mã 0003 với elapsed_minutes bằng 0 vào source-proof.csv rồi chạy lại. NORTH thay đổi những số đếm nào? Vì sao tổng đơn không đổi?",
          ),
          b(
            "Agreement rises from two to three and gate_only falls from one to zero. The confirmed on-time fraction becomes 2/3. This is a new measurement for an existing dispatch, not another shipment.",
            "Số đơn hai nguồn khớp tăng từ hai lên ba; số chỉ có số đo ở cổng giảm từ một xuống không. Tỷ lệ đúng hẹn đã xác nhận thành 2/3. Đây là số đo mới của một đơn đã có trong sổ, không phải thêm đơn.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "A dispatch has 145 minutes in one system and 150 in the other; its promise is 120. How does this audit classify it?",
    "Một đơn có hai số đo là 145 và 150 phút, trong khi cam kết 120 phút. Quy tắc của bài xếp đơn vào nhóm nào?",
  ),
  [
    b("Conflict: the durations disagree.", "Mâu thuẫn: hai số phút khác nhau."),
    b(
      "Agreement: both durations are late.",
      "Khớp: cả hai số phút đều vượt cam kết.",
    ),
    b(
      "No measurement: both durations are over the promise.",
      "Không có số đo vì cả hai đều vượt cam kết.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
