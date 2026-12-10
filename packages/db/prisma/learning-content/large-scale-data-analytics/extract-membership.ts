import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const extractMembershipCode = `from collections import Counter
import pandas as pd

def load(name):
    data = pd.read_csv(name, usecols=["id", "hub"], dtype="string")
    for column in ("id", "hub"):
        if data[column].isna().any() or data[column].str.strip().eq("").any():
            raise ValueError("missing ID or hub")
    return data

before = load("dispatch-extract-first.csv")
after = load("dispatch-extract-corrected.csv")
compared = before.merge(after, how="outer", on="id", suffixes=("_before", "_after"),
                        indicator=True, validate="one_to_one")
added, removed, incoming, outgoing = Counter(), Counter(), Counter(), Counter()
for id, old, new, member in compared[["id", "hub_before", "hub_after", "_merge"]].itertuples(index=False, name=None):
    if member == "left_only":
        removed[old] += 1
        print(f"removed:{id},{old}")
    elif member == "right_only":
        added[new] += 1
        print(f"added:{id},{new}")
    elif old != new:
        outgoing[old] += 1
        incoming[new] += 1
        print(f"moved:{id},{old}->{new}")

base, revised = Counter(before["hub"]), Counter(after["hub"])
for hub in sorted(base.keys() | revised.keys()):
    delta = added[hub] - removed[hub] + incoming[hub] - outgoing[hub]
    assert revised[hub] - base[hub] == delta
    print(f"{hub}:{base[hub]}->{revised[hub]},added={added[hub]},removed={removed[hub]},"
          f"moved_in={incoming[hub]},moved_out={outgoing[hub]}")
print(f"all:{len(before)}->{len(after)}")`;

export const extractMembershipOutput = `removed:004,S
removed:005,W
added:010,N
added:011,E
moved:1,N->S
E:0->1,added=1,removed=0,moved_in=0,moved_out=0
N:3->3,added=1,removed=0,moved_in=0,moved_out=1
S:2->2,added=0,removed=1,moved_in=1,moved_out=0
W:1->0,added=0,removed=1,moved_in=0,moved_out=0
all:6->6`;

export const extractFiles = b(
  `Put [dispatch-extract-first.csv](${courseFiles}/dispatch-extract-first.csv) and [dispatch-extract-corrected.csv](${courseFiles}/dispatch-extract-corrected.csv) in the working folder.`,
  `Đặt [dispatch-extract-first.csv](${courseFiles}/dispatch-extract-first.csv) và [dispatch-extract-corrected.csv](${courseFiles}/dispatch-extract-corrected.csv) vào thư mục làm việc.`,
);

export const readingExtractMembership = note(
  "reconcile-membership-in-two-dispatch-extracts",
  b(
    "Find additions, removals and hub corrections in two extracts",
    "Tìm đơn thêm, đơn bỏ và đơn đổi điểm giữa hai bản xuất",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The dispatch week is nominally the same, but a corrected extract can add or remove shipments and change which hub gets credit. Equal shipment totals do not prove the roster is unchanged. This example audits one row per shipment. It keeps IDs such as 001 and 1 distinct and treats a hub correction on the same ID as a move, not a new shipment.",
          "Hai bản xuất cùng ghi một tuần điều phối, nhưng bản sửa có thể thêm hoặc bỏ đơn và đổi điểm được ghi nhận. Tổng số đơn bằng nhau không có nghĩa danh sách không đổi. Ví dụ kiểm tra bảng mỗi đơn một dòng. Giữ mã 001 khác mã 1; cùng một mã đổi điểm thì tính là chuyển điểm, không phải thêm đơn mới.",
        )[lang],
        method: [
          extractFiles[lang],
          b(
            "Run with Python 3.12 and pandas 2.2.3. Read IDs and hub labels as strings, reject blank keys, and outer-join one to one on shipment ID. The indicator tells you whether an ID is in one extract or both. For IDs in both, compare hub labels. The change in each hub's total must equal added minus removed plus moves in minus moves out. This is an extract audit: added means present only in the correction, not necessarily dispatched later.",
            "Chạy với Python 3.12 và pandas 2.2.3. Đọc mã và nhãn điểm dưới dạng chuỗi, từ chối khóa trống rồi nối ngoài một-một theo mã vận đơn. Cột đánh dấu cho biết mã xuất hiện ở một bản hay cả hai. Với mã có ở cả hai bản, so tên điểm. Thay đổi tổng ở mỗi điểm phải bằng số thêm trừ số bỏ, cộng số chuyển vào rồi trừ số chuyển ra. Đây là đối chiếu bản xuất: thêm nghĩa là chỉ có ở bản sửa, chưa chắc được điều phối muộn hơn.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Both extracts have six shipments. N still counts three, but it gains 010 and loses 1 to S. S still counts two because it drops 004 and receives 1. E gains a new ID, while W disappears from the revised extract. Do not join by hub and shipment ID together: a hub correction would look like an addition and a removal instead of one shared shipment with a revised label.",
            "Hai bản đều có sáu đơn. N vẫn có ba đơn, nhưng thêm 010 và chuyển 1 sang S. S vẫn có hai đơn vì bỏ 004 và nhận 1. E có thêm một mã, còn W không xuất hiện trong bản sửa. Không nối đồng thời theo điểm và mã đơn: sửa tên điểm sẽ bị coi nhầm là thêm một đơn và bỏ một đơn, thay vì cùng một đơn đổi nhãn.",
          )[lang],
          pythonFence(extractMembershipCode),
          outputFence(extractMembershipOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Check the roster before comparing rates",
          "Kiểm tra danh sách trước khi so tỷ lệ",
        ),
        variation: b(
          "The zero net change for N hides two changes to who is counted there. If a rate changes, do not assume delivery behavior changed for the same shipments. Keep the original extracts, investigate unmatched IDs, and compare measured outcomes on a stated shared population as a separate step.",
          "Tổng N không đổi nhưng thành phần đơn đã thay đổi theo hai hướng. Nếu tỷ lệ đổi, chưa thể nói cách giao của cùng các đơn đã thay đổi. Giữ hai bản gốc, kiểm tra các mã không khớp rồi so kết quả trên nhóm đơn chung đã nêu rõ, như một bước riêng.",
        )[lang],
        practice: [
          b(
            "In a copy of the corrected extract, change the hub of shipment 1 from S back to N. Rerun and check both hub totals and the move list.",
            "Trong bản sao của bản sửa, đổi điểm của đơn 1 từ S về N. Chạy lại rồi kiểm tra tổng từng điểm và danh sách chuyển điểm.",
          ),
          b(
            "The move disappears. N increases from three to four due to 010. S falls from two to one because 004 is absent. The fleet count stays six.",
            "Không còn dòng chuyển điểm. N tăng từ ba lên bốn do thêm 010. S giảm từ hai còn một vì thiếu 004. Tổng chung vẫn là sáu.",
          ),
        ],
        further: b(
          "[Source](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html): pandas merge. Review indicator and validate, and explain why missing IDs must be rejected before this audit.",
          "[Source](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html): phép merge của pandas (tiếng Anh). Xem indicator và validate, rồi giải thích vì sao phải từ chối mã thiếu trước khi nối.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "The two extracts have the same fleet total and the same total for hub N. Is the roster necessarily unchanged?",
    "Hai bản có cùng tổng chung và cùng tổng ở N. Danh sách đơn có chắc giữ nguyên không?",
  ),
  [
    b(
      "No; additions, removals or hub transfers can offset.",
      "Không; số thêm, bỏ hoặc chuyển điểm có thể bù nhau.",
    ),
    b(
      "Yes; a matching total proves every ID is present in both.",
      "Có; tổng khớp chứng minh mọi mã đều có ở cả hai.",
    ),
    b(
      "Yes if the extracts have the same column order.",
      "Có nếu hai bản có cùng thứ tự cột.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
