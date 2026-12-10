import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const cohortCode = `import pandas as pd

def read_unique(name, fields, timestamp):
    rows = pd.read_csv(name, dtype=fields)
    if rows.shipment_id.isna().any() or rows.shipment_id.duplicated().any():
        raise ValueError(f"{name}: missing or repeated shipment ID")
    if not rows[timestamp].str.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(Z|[+-][0-9]{2}:[0-9]{2})", na=False).all():
        raise ValueError(f"{name}: timestamp must have an explicit offset")
    rows[timestamp] = pd.to_datetime(rows[timestamp], utc=True, format="ISO8601")
    return rows

manifest = read_unique(
    "week-dispatch-cutoff.csv",
    {"shipment_id": "string", "hub": "string", "dispatched_at": "string", "promised_hours": "Int64"},
    "dispatched_at",
)
scans = read_unique(
    "week-scan-cutoff.csv",
    {"shipment_id": "string", "available_at": "string", "elapsed_hours": "Int64"},
    "available_at",
)
if manifest.hub.isna().any() or (manifest.promised_hours.fillna(0) <= 0).any():
    raise ValueError("invalid manifest fields")
if scans.elapsed_hours.isna().any() or (scans.elapsed_hours < 0).any():
    raise ValueError("invalid elapsed value")

start = pd.Timestamp("2026-04-06 00:00:00+07:00")
close = pd.Timestamp("2026-04-13 00:00:00+07:00")
revision = pd.Timestamp("2026-04-20 00:00:00+07:00")
joined = manifest.merge(scans, how="left", on="shipment_id", validate="one_to_one")
premature = joined.available_at.notna() & joined.available_at.lt(joined.dispatched_at)
if premature.any():
    raise ValueError("scan availability precedes dispatch")
cohort = joined.loc[joined.dispatched_at.ge(start) & joined.dispatched_at.lt(close)].copy()
scan_only = scans.loc[~scans.shipment_id.isin(manifest.shipment_id), "shipment_id"]
print("scan_only:" + (",".join(sorted(scan_only.astype(str))) or "NONE"))

def snapshot(as_of):
    known = cohort.available_at.notna() & cohort.available_at.lt(as_of)
    on_time = known & cohort.elapsed_hours.le(cohort.promised_hours).fillna(False)
    summary = cohort.assign(known=known, on_time=on_time).groupby("hub", sort=True).agg(
        total=("shipment_id", "size"),
        measured=("known", "sum"),
        on_time=("on_time", "sum"),
    )
    assert (summary.on_time <= summary.measured).all()
    return summary

before, after = snapshot(close), snapshot(revision)
assert before.total.equals(after.total)
assert (after.measured >= before.measured).all()
for label, report in [("close", before), ("revised", after)]:
    for row in report.itertuples():
        rate = f"{row.on_time}/{row.measured}" if row.measured else "NA"
        print(f"{label},{row.Index}:{row.total},{row.measured},{rate}")`;

export const cohortOutput = [
  "scan_only:0099",
  "close,COAST:3,2,1/2",
  "close,DELTA:3,1,1/1",
  "close,EAST:2,0,NA",
  "revised,COAST:3,3,2/3",
  "revised,DELTA:3,2,1/2",
  "revised,EAST:2,0,NA",
].join("\n");

export const readingCohortCutoff = note(
  "freeze-dispatch-cohort-before-revising",
  b(
    "Freeze the dispatch week before revising its results",
    "Cố định danh sách đơn trong tuần trước khi cập nhật kết quả",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Two weekly reports use different definitions. One counts shipments released that week and asks how many outcomes were known at publication time. The other counts scans received during the week, which can include orders dispatched earlier. They are both useful, but a scan-arrival count cannot replace the dispatch population in a service report.",
          "Hai báo cáo tuần dùng hai cách tính khác nhau. Một báo cáo lấy các đơn đã điều phối trong tuần rồi xem đến lúc công bố đã có bao nhiêu kết quả. Báo cáo kia đếm lượt quét nhận trong tuần, kể cả đơn điều phối từ trước. Cả hai đều hữu ích nhưng không thể lấy số lượt quét nhận được thay cho tổng số đơn điều phối khi đánh giá dịch vụ.",
        )[lang],
        method: b(
          `Put [week-dispatch-cutoff.csv](${courseFiles}/week-dispatch-cutoff.csv) and [week-scan-cutoff.csv](${courseFiles}/week-scan-cutoff.csv) in one folder. Use Python 3.12 and install \`pandas==2.2.3\` in an isolated environment. Keep the shipment ID as text and require an explicit time offset. Select dispatched orders from April 6 at midnight to April 13 at midnight, Vietnam time: include the start, exclude the end. Join one normalized elapsed measurement per ID. Count it only if it was available strictly before the reporting cut-off. Use April 13 for the first report and April 20 for the revision.`,
          `Đặt [week-dispatch-cutoff.csv](${courseFiles}/week-dispatch-cutoff.csv) và [week-scan-cutoff.csv](${courseFiles}/week-scan-cutoff.csv) trong cùng thư mục. Dùng Python 3.12, cài \`pandas==2.2.3\` trong môi trường riêng. Giữ mã vận đơn ở dạng chuỗi và yêu cầu giờ có độ lệch múi giờ rõ ràng. Lấy các đơn điều phối từ 0 giờ ngày 6/4 đến trước 0 giờ ngày 13/4 theo giờ Việt Nam. Nối tối đa một số đo thời gian thực tế theo mã. Chỉ tính số đo có trước mốc báo cáo. Dùng mốc 13/4 cho bản đầu và 20/4 cho bản cập nhật.`,
        )[lang],
        worked: [
          b(
            "Each line shows the hub, total cohort orders, known measurements and known on time over measured. COAST starts at 1/2 and changes to 2/3 after shipment 0003 becomes available. DELTA starts at 1/1; the later outcome of 0006 is late, so its observed rate falls to 1/2 while coverage improves. EAST stays undefined because no measured durations are available. The two cut-offs do not change when the orders were dispatched.",
            "Mỗi dòng ghi điểm, tổng đơn trong tuần, số đo đã có và phân số đúng hẹn trên số có số đo. COAST từ 1/2 lên 2/3 khi có kết quả của 0003. DELTA ban đầu là 1/1; kết quả về sau của 0006 là giao trễ, nên tỷ lệ trong nhóm có số đo giảm còn 1/2 dù có thêm dữ liệu. EAST vẫn không tính được tỷ lệ vì chưa có số đo. Đổi mốc báo cáo không đổi thời điểm điều phối đơn.",
          )[lang],
          pythonFence(cohortCode),
          outputFence(cohortOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Treat the two boundary clocks separately",
          "Xét riêng ranh giới của hai mốc thời gian",
        ),
        variation: b(
          "A shipment released exactly at April 13 midnight belongs to the next dispatch week. A previously dispatched order whose scan becomes available at exactly that instant remains in the original cohort, but the measurement appears only in a later report. Scan-only ID 0099 is audited separately; it cannot add an order to the dispatch denominator.",
          "Đơn xuất phát đúng 0 giờ ngày 13/4 thuộc tuần điều phối sau. Đơn đã xuất phát trước đó mà có số đo đúng mốc này vẫn thuộc tuần cũ, nhưng số đo chỉ vào báo cáo sau. Mã 0099 chỉ có ở nguồn quét, được đối chiếu riêng và không làm tăng mẫu số đơn điều phối.",
        )[lang],
        practice: [
          b(
            "Move only the availability of scan 0006 one minute earlier, to 23:59 on April 12. Which line changes? Separately try moving its availability before its dispatch date, and explain why the test fails.",
            "Chỉ chuyển lúc có số đo 0006 sớm một phút, thành 23:59 ngày 12/4. Dòng kết quả nào đổi? Sau đó thử chuyển lúc có số đo về trước ngày điều phối và giải thích vì sao kiểm tra dừng.",
          ),
          b(
            "The first DELTA snapshot now has two measured and one on time, so its fraction is 1/2. The revised snapshot and shipment totals do not change. Availability before dispatch is a contradiction in this data model, not evidence of unusually fast delivery.",
            "Bản đầu của DELTA nay có hai số đo và một đơn đúng hẹn, tức 1/2. Bản cập nhật và tổng số đơn giữ nguyên. Số đo có trước lúc điều phối là mâu thuẫn theo mô hình dữ liệu của bài, không phải đơn giao nhanh bất thường.",
          ),
        ],
        further: b(
          "Source: [pandas timestamp conversion](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.to_datetime.html). Compare explicit offsets converted to UTC with timezone-naive inputs.",
          "Source (tiếng Anh): [Đổi kiểu thời gian trong pandas](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.to_datetime.html). So thời gian có độ lệch múi giờ được đổi về UTC với thời gian không ghi múi giờ.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "An order stays in the same cohort but becomes measured a week later. Which count is unchanged?",
    "Một đơn vẫn thuộc cùng tuần điều phối nhưng có số đo muộn một tuần. Số đếm nào giữ nguyên?",
  ),
  [
    b(
      "The number of dispatches in that cohort.",
      "Tổng số đơn điều phối trong tuần đó.",
    ),
    b("The number of known measurements.", "Số đơn đã có số đo."),
    b("The number of unmeasured dispatches.", "Số đơn chưa có số đo."),
  ],
  { correct: 0, minutes: 40 },
);
