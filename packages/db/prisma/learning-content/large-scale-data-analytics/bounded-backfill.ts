import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const boundedBackfillCode = `import pandas as pd

START, END = "2026-04-03", "2026-04-05"
base = pd.DataFrame(
    [("001", "2026-04-02", "N", 9), ("1", "2026-04-03", "N", 8),
     ("003", "2026-04-04", "S", None), ("004", "2026-04-05", "S", 4),
     ("005", "2026-04-04", "S", 10)],
    columns=["id", "day", "hub", "minutes"],
).astype({"id": "string", "day": "string", "hub": "string", "minutes": "Int64"})

def scope(frame):
    return (frame["day"] >= START) & (frame["day"] < END)

def patch_readings(original, changes):
    patch = pd.DataFrame(changes, columns=["id", "new_minutes"]).astype(
        {"id": "string", "new_minutes": "Int64"})
    if patch["id"].isna().any() or patch["id"].duplicated().any():
        raise ValueError("patch IDs must be known and unique")
    if patch["new_minutes"].dropna().lt(0).any():
        raise ValueError("negative duration")
    audit = patch.merge(original[["id", "day"]], on="id", how="left",
                        validate="one_to_one", indicator=True)
    if audit["_merge"].ne("both").any():
        raise ValueError("unknown dispatch")
    if not scope(audit).all():
        raise ValueError("dispatch outside backfill")

    candidate = original.merge(patch, on="id", how="left", validate="one_to_one", indicator=True)
    # Matching the key, not the nonnull value, distinguishes withdrawal from no update.
    candidate["minutes"] = candidate["minutes"].mask(candidate["_merge"].eq("both"),
                                                      candidate["new_minutes"])
    candidate = candidate[original.columns].sort_values("id").reset_index(drop=True)
    baseline = original.sort_values("id").reset_index(drop=True)
    pd.testing.assert_frame_equal(candidate[["id", "day", "hub"]], baseline[["id", "day", "hub"]])
    pd.testing.assert_frame_equal(candidate.loc[~scope(candidate)], baseline.loc[~scope(baseline)])
    return candidate

before = base.copy(deep=True)
try:
    patch_readings(base, [("1", 6), ("004", 2)])
except ValueError as error:
    print("rejected:" + str(error))
pd.testing.assert_frame_equal(base, before)

candidate = patch_readings(base, [("1", 6), ("003", 0), ("005", None)])
baseline = base.set_index("id").sort_index()
changes = candidate.set_index("id").join(baseline["minutes"].rename("old"), validate="one_to_one")
equal = changes["minutes"].eq(changes["old"]).fillna(False) | (
    changes["minutes"].isna() & changes["old"].isna()
)
print("changed:" + ",".join(changes.index[~equal]))
print("outside_unchanged:" + ",".join(candidate.loc[~scope(candidate), "id"]))
for name, frame in [("before", base), ("after", candidate)]:
    observed = frame["minutes"].notna().sum()
    on_time = frame["minutes"].le(6).fillna(False).sum()
    print(f"{name}:{len(frame)},{observed},{on_time}")
pd.testing.assert_frame_equal(base, before)`;

export const boundedBackfillOutput = `rejected:dispatch outside backfill
changed:003,005,1
outside_unchanged:001,004
before:5,4,1
after:5,4,3`;

export const readingBoundedBackfill = note(
  "build-and-verify-a-bounded-backfill-candidate",
  b(
    "Limit a backfill to the declared dates",
    "Giới hạn lần sửa dữ liệu trong đúng khoảng ngày",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Rerunning corrected history is useful only if the change stays within its declared scope. Build a candidate rather than overwriting the snapshot. In this case the manifest cannot change, and only elapsed minutes for dispatches between two dates may be corrected.",
          "Chạy sửa số liệu lịch sử chỉ có ích khi thay đổi nằm đúng phạm vi đã công bố. Tạo bản ứng viên thay vì ghi đè bản hiện hành. Ở đây danh sách điều phối không được đổi; chỉ được sửa số phút thực tế của đơn trong một khoảng ngày.",
        )[lang],
        method: b(
          "Run with Python 3.12 and pandas 2.2.3. The five input rows are embedded. ISO date strings are comparable here because they all use YYYY-MM-DD. The allowed window includes April 3 and excludes April 5. Validate patch keys and the window before merging, keep identifiers as text, and require a one-to-one left merge. A matching patch with null withdraws the measurement; no matching patch leaves the old value alone.",
          "Chạy với Python 3.12 và pandas 2.2.3. Mã có sẵn năm dòng đầu vào. So được chuỗi ngày ISO vì tất cả dùng dạng YYYY-MM-DD. Khoảng cho phép tính từ ngày 3 đến trước ngày 5 tháng 4. Kiểm tra mã bản sửa và khoảng ngày trước khi nối, giữ mã dạng chuỗi và yêu cầu nối trái một-một. Bản sửa khớp mã nhưng có null là thu hồi số đo; nếu không có bản sửa khớp thì giữ giá trị cũ.",
        )[lang],
        worked: [
          pythonFence(boundedBackfillCode),
          outputFence(boundedBackfillOutput),
          b(
            "The first patch tries to change shipment 004 on the exclusive end date and is rejected. The valid patch changes one late measurement to on time, adds a measured zero, and withdraws another late measurement. Before and after there are five dispatches and four measured, but the on-time count rises from one to three. Total rows and coverage alone would not reveal the changes.",
            "Lô đầu thử sửa mã 004 đúng vào ngày kết thúc không được tính nên bị loại. Lô hợp lệ chuyển một số đo trễ thành đúng hẹn, thêm số đo 0 và thu hồi một số đo trễ khác. Trước và sau đều có năm đơn và bốn số đo, nhưng số đúng hẹn tăng từ một lên ba. Chỉ nhìn tổng dòng và mức độ có số đo thì không thấy các thay đổi này.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "Reconcile the allowed slice at row level and compare every unaffected partition independently. A correction to a dispatch date itself needs a different contract covering both its old and new partitions. For large snapshots, compare exact keys and values with distributed operations; the embedded pandas example is a local reference.",
          "Đối chiếu từng dòng ở phần cho phép sửa và kiểm tra riêng mọi phân vùng không bị tác động. Nếu sửa chính ngày điều phối, cần quy ước khác bao quát cả phân vùng cũ lẫn mới. Với bản dữ liệu lớn, đối chiếu khóa và giá trị bằng phép tính phân tán; ví dụ pandas ở đây chỉ là mốc tham chiếu cục bộ.",
        )[lang],
        practice: [
          b(
            "Expand END to April 6 and rerun. Does that make 004 part of the final valid patch automatically? Check both the first patch attempt and the final changed list.",
            "Mở END đến ngày 6 tháng 4 rồi chạy lại. Mã 004 có tự động vào lô hợp lệ cuối không? Kiểm tra lần thử sửa đầu và danh sách thay đổi cuối.",
          ),
          b(
            "The first candidate now passes validation, so its rejected line disappears. Its result was never assigned as the base. The final patch still only changes 003, 005, and 1. Expanding permission to change a row does not itself change it.",
            "Bản ứng viên đầu qua kiểm tra nên không còn dòng báo bị loại. Kết quả đó không được gán làm bảng gốc. Lô cuối vẫn chỉ đổi 003, 005 và 1. Mở rộng phạm vi được phép sửa không tự làm đổi dòng.",
          ),
        ],
        further: b(
          "Use the [pandas merge reference](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.merge.html) to check validate and indicator.",
          "Tra [pandas merge](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.merge.html) để xem validate và indicator.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why does the candidate use the key-match flag instead of new_minutes.notna()?",
    "Vì sao bảng ứng viên xét cờ khớp mã thay vì new_minutes.notna()?",
  ),
  [
    b(
      "A matching null is an intentional withdrawal and should replace the value.",
      "Null ở dòng khớp mã là thu hồi có chủ đích và phải thay giá trị.",
    ),
    b(
      "A null patch is always the same as no patch.",
      "Bản sửa null luôn giống như không có bản sửa.",
    ),
    b(
      "The flag automatically shifts all dispatch dates into the allowed window.",
      "Cờ tự chuyển ngày mọi đơn vào phạm vi cho phép.",
    ),
  ],
  { correct: 0, minutes: 40 },
);
