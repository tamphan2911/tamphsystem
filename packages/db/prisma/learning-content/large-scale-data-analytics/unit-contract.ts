import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const unitContractCode = `from collections import Counter
import csv
from fractions import Fraction
import re

UNITS = {"scanner": "ms", "partner": "min"}
SECONDS = {"ms": Fraction(1, 1000), "min": Fraction(60)}
DECIMAL = re.compile(r"-?[0-9]{1,12}(?:\\.[0-9]{1,18})?")

def check(record):
    expected = UNITS.get(record["feed"])
    if expected is None:
        return "unknown_feed", None
    if record["unit"] != expected:
        return "wrong_unit", None
    raw = record["value"]
    if raw == "":
        return "unmeasured", None
    if not DECIMAL.fullmatch(raw):
        return "invalid_number", None
    elapsed = Fraction(raw) * SECONDS[expected]
    if elapsed < 0:
        return "negative_duration", None
    promised = int(record["promise_seconds"])
    return ("on_time" if elapsed <= promised else "late"), elapsed

with open("mixed-unit-feed.csv", encoding="utf-8", newline="") as file:
    rows = list(csv.DictReader(file))
seen, summary = set(), Counter()
for record in rows:
    ident = record["id"]
    if not ident or ident in seen:
        raise ValueError("expected one input row per text ID")
    seen.add(ident)
    status, seconds = check(record)
    summary[status] += 1
    view = f":{seconds}" if seconds is not None else ""
    print(f"{ident}:{status}{view}")
clean = summary["on_time"] + summary["late"] + summary["unmeasured"]
print(f"input={len(rows)};accepted={clean};quarantined={len(rows)-clean};"
      f"measured={summary['on_time']+summary['late']};on_time={summary['on_time']}")`;

export const unitContractOutput = `001:on_time:60
1:late:60001/1000
002:on_time:90
003:late:4500000000000000003/50000000000000000
004:on_time:0
005:unmeasured
006:negative_duration
007:wrong_unit
008:invalid_number
009:unknown_feed
input=10;accepted=6;quarantined=4;measured=5;on_time=3`;

export const readingUnitContract = note(
  "classify-exact-units-before-rounding",
  b(
    "Validate duration units before scoring delivery",
    "Kiểm tra đơn vị thời gian trước khi tính đúng hẹn",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A scanner reports milliseconds while a partner reports decimal minutes. The reporting contract uses seconds. Choose the unit using the declared feed and reject a mismatched label; a plausible number in the wrong unit is still invalid. Convert and compare before rounding for display.",
          "Máy quét gửi mili giây, còn đối tác gửi phút dạng thập phân. Báo cáo dùng giây. Kiểm tra đơn vị theo nguồn đã khai báo và loại nhãn không khớp; số trông hợp lý nhưng sai đơn vị vẫn không hợp lệ. Hãy đổi đơn vị và so ngưỡng trước khi làm tròn để hiển thị.",
        )[lang],
        method: b(
          `Download [mixed-unit-feed.csv](${courseFiles}/mixed-unit-feed.csv) and run with Python 3.12. The file is synthetic and contains one row per text ID; promised seconds are trusted, nonnegative integers in this example. Parse durations only after a restricted decimal-text check, then use Fraction directly from the original string. A blank valid feed row is accepted as unmeasured, not quarantined or counted on time. Classify rejection reasons in the order shown in the code.`,
          `Tải [mixed-unit-feed.csv](${courseFiles}/mixed-unit-feed.csv) và chạy bằng Python 3.12. Tệp mô phỏng có mỗi mã chuỗi một dòng; bài giả định số giây cam kết là số nguyên không âm đã được kiểm tra. Chỉ đọc thời gian sau khi kiểm tra dạng chuỗi thập phân cho phép, rồi dùng Fraction trực tiếp từ chuỗi gốc. Ô trống ở dòng đúng nguồn và đơn vị được giữ là chưa đo, không đưa vào danh sách loại hay đếm đúng hẹn. Phân loại lỗi theo thứ tự trong mã.`,
        )[lang],
        worked: [
          pythonFence(unitContractCode),
          outputFence(unitContractOutput),
          b(
            "001 is exactly on time at 60 seconds. ID 1 takes 60.001 seconds and is late, even if a whole-second label would display 60. The two partner values around 1.5 minutes illustrate an even smaller boundary; exact comparison still distinguishes them. Some accepted rows have no measurement, and the four quarantined rows are not unmeasured accepted rows.",
            "Mã 001 vừa đúng hẹn ở 60 giây. Mã 1 mất 60,001 giây nên trễ, dù nhãn làm tròn theo giây có thể hiện 60. Hai số phút của đối tác quanh 1,5 còn sát nhau hơn, nhưng phép so chính xác vẫn phân biệt được. Dòng được nhận có thể chưa có số đo; bốn dòng bị loại không thuộc nhóm chưa đo trong số dòng được nhận.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "The long fractional value is synthetic boundary evidence, not a claim that delivery systems really measure to that precision. A real feed needs an explicit resolution policy. Do not label a 'known unit, wrong feed' record as valid just because the unit exists elsewhere in the company.",
          "Giá trị nhiều chữ số chỉ để thử sát ngưỡng, không nói hệ thống giao hàng đo chính xác tới mức đó. Nguồn thật cần quy định độ phân giải. Không chấp nhận đơn vị sai của một nguồn chỉ vì nguồn khác trong công ty có dùng đơn vị ấy.",
        )[lang],
        practice: [
          b(
            "Change the promise for shipment 1 to 61 seconds, then remove 005's declared unit while keeping its value blank. Predict which two statuses change and how the partition of input rows changes.",
            "Đổi cam kết của mã 1 thành 61 giây, rồi bỏ nhãn đơn vị ở mã 005 nhưng giữ ô số đo trống. Dự đoán hai trạng thái đổi và số dòng trong mỗi nhóm thay đổi thế nào.",
          ),
          b(
            "Shipment 1 becomes on time. Shipment 005 is rejected for the wrong unit before the blank value is considered. Input stays ten; five are accepted, five quarantined, and four of five measured deliveries are on time.",
            "Mã 1 thành đúng hẹn. Mã 005 bị loại vì đơn vị không khớp, trước bước xét ô trống. Đầu vào vẫn là mười dòng; nhận năm, loại năm, và bốn trong năm đơn có số đo đúng hẹn.",
          ),
        ],
        further: b(
          "See [Python Fraction](https://docs.python.org/3.12/library/fractions.html) for the difference between constructing from decimal text and a binary float.",
          "Xem [Fraction của Python](https://docs.python.org/3.12/library/fractions.html) để phân biệt tạo số từ chuỗi thập phân và từ số dấu phẩy động nhị phân.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What should happen to 60.001 seconds against a 60-second promise?",
    "Số đo 60,001 giây so với cam kết 60 giây phải được xếp thế nào?",
  ),
  [
    b(
      "Count late before any display rounding.",
      "Tính giao trễ trước khi làm tròn để hiển thị.",
    ),
    b(
      "Round to a whole second first and count on time.",
      "Làm tròn thành giây nguyên trước rồi tính đúng hẹn.",
    ),
    b(
      "Treat it as missing because it has a decimal part.",
      "Coi là thiếu vì có phần thập phân.",
    ),
  ],
  { correct: 0, minutes: 37 },
);
