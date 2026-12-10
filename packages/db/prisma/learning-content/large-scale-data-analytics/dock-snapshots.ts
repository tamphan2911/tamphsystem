import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";
import { dockSchema, dockSpark } from "./dock-validation";

export const snapshotCode = `${dockSpark("Reconcile two dock extracts")}
def ready(rows, side):
    frame = spark.createDataFrame(rows, "${dockSchema}")
    keys = frame.groupBy("slot_id").count()
    if keys.where(F.col("slot_id").isNull() | (F.col("count") > 1)).limit(1).count():
        raise ValueError(f"invalid {side} slot IDs")
    return frame.select(
        "slot_id",
        F.lit(True).alias(side + "_present"),
        F.col("capacity").alias(side + "_capacity"),
        F.col("occupied").alias(side + "_occupied"),
    )

try:
    old = ready([("01", 8, 0), ("02", 8, None), ("03", 8, None),
                 ("04", 6, None), ("05", 4, 1)], "old")
    new = ready([("01", 8, None), ("02", 8, None), ("03", 8, 0),
                 ("05", 5, 1), ("06", 6, None)], "new")
    equal_payload = (
        F.col("old_capacity").eqNullSafe(F.col("new_capacity"))
        & F.col("old_occupied").eqNullSafe(F.col("new_occupied"))
    )
    diff = old.join(new, "slot_id", "full_outer").withColumn(
        "status",
        F.when(F.col("old_present").isNull(), "added")
        .when(F.col("new_present").isNull(), "removed")
        .when(equal_payload, "unchanged")
        .otherwise("changed"),
    )
    for row in diff.select("slot_id", "status").orderBy("slot_id").collect():
        print(f"{row.slot_id}:{row.status}")
    counts = {row.status: row["count"] for row in diff.groupBy("status").count().collect()}
    added, removed, changed, same = (counts.get(s, 0) for s in
                                    ("added", "removed", "changed", "unchanged"))
    if old.count() != removed + changed + same or new.count() != added + changed + same:
        raise ValueError("diff does not reconcile to both inputs")
    print(f"added:{added},removed:{removed},changed:{changed},unchanged:{same}")
finally:
    spark.stop()`;

export const snapshotOutput = `01:changed
02:unchanged
03:changed
04:removed
05:changed
06:added
added:1,removed:1,changed:3,unchanged:1`;

export const readingDockSnapshots = note(
  "audit-two-dock-snapshots-by-key",
  b(
    "Find exactly which records changed between extracts",
    "Tìm đúng các dòng thay đổi giữa hai lần xuất dữ liệu",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Yesterday's dock extract and today's correction each contain five rows, but management needs a change log, not a net row count. Compare the same dock's scheduled slots, with one unique slot ID per extract. In this audit, two copies of the same missing value count as an unchanged recorded field. That does not mean the actual occupancy was unchanged; neither extract measured it.",
          "Bản xuất hôm qua và bản đính chính hôm nay đều có năm dòng, nhưng quản lý cần biết dòng nào thay đổi chứ không chỉ cần chênh lệch số dòng. Hai bản nói về các khung giờ của cùng một cửa xuất hàng; trong từng bản, mỗi mã khung giờ chỉ xuất hiện một lần. Nếu cùng một trường để trống ở cả hai bản thì nội dung ghi nhận không đổi. Không thể từ đó kết luận số chỗ dùng thực tế không đổi, vì cả hai bản đều không đo được.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Reject null and duplicate IDs before joining; this sample assumes all non-null IDs are nonempty strings. Use the ID alone for a full outer join and give each input a non-null presence marker. Use the markers first to detect one-sided records. Compare both typed data columns on matched IDs using null-safe equality. The old count must equal removed + changed + unchanged; the new count must equal added + changed + unchanged. These identities are checks, not a replacement for validating keys or comparing payloads.",
            "Trước khi nối, từ chối mã bị thiếu (NULL) và mã trùng; nếu có mã thì ví dụ giả định đó là chuỗi không rỗng. Nối ngoài đầy đủ chỉ theo mã, với một cột đánh dấu có mặt ở mỗi bản. Đọc hai cột đánh dấu trước để nhận ra dòng chỉ có ở một bản. Với mã có ở cả hai bản, so sánh cả hai cột dữ liệu bằng phép so sánh coi hai giá trị NULL là bằng nhau. Số dòng bản cũ phải bằng số dòng bị bỏ + số dòng đổi + số dòng giữ nguyên. Số dòng bản mới phải bằng số dòng thêm + số dòng đổi + số dòng giữ nguyên. Hai phép đối chiếu này không thay cho kiểm tra khóa hay so sánh nội dung.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Slot 01 lost its recorded zero and slot 03 gained one. Both changed. Slot 02 is still present with missing occupancy and unchanged capacity. Slot 04 was removed even though its old occupancy was missing; slot 06 was added even though its new occupancy is also missing. Only capacity changed on slot 05, so comparing occupancy alone would miss it.",
            "Khung 01 không còn số 0 đã ghi, còn khung 03 mới có số 0. Cả hai đều thay đổi. Khung 02 vẫn còn, sức chứa không đổi và số chỗ dùng vẫn thiếu. Khung 04 bị bỏ dù số chỗ dùng ở bản cũ vốn đã thiếu; khung 06 được thêm dù bản mới cũng thiếu số này. Khung 05 chỉ đổi sức chứa, nên chỉ so cột số chỗ dùng sẽ bỏ sót.",
          )[lang],
          pythonFence(snapshotCode),
          outputFence(snapshotOutput),
        ].join("\n\n"),
        variationHeading: b(
          "What would an inner join hide?",
          "Nối trong sẽ che mất điều gì?",
        ),
        variation: b(
          "An inner join would show only slots 01, 02, 03 and 05. The audit would miss both the removed and the added slot, even though the original row totals match. Joining on both ID and payload is also wrong: an edited payload would produce two unmatched rows instead of one changed record. Use null-safe comparison for nullable payload fields, not to legitimize a null key.",
          "Nối trong chỉ còn các khung 01, 02, 03 và 05. Bảng đối chiếu thiếu cả dòng bị bỏ lẫn dòng được thêm, dù hai bản có cùng tổng số dòng. Nối theo cả mã và nội dung cũng sai: dòng được sửa thành hai dòng không khớp thay vì một dòng thay đổi. Chỉ dùng phép so sánh NULL này cho trường nội dung có thể thiếu; mã NULL vẫn là khóa không hợp lệ.",
        )[lang],
        practice: [
          b(
            "Change new slot 05 back to capacity 4. Then rerun with a second copy of slot 05 in the new extract. What should happen in each run?",
            "Đổi khung 05 ở bản mới về sức chứa 4. Sau đó, chạy lại lần nữa với một dòng 05 lặp ở bản mới. Mỗi lần chạy nên cho kết quả gì?",
          ),
          b(
            "The first run has two changed and two unchanged IDs. The second stops during key validation; an exact duplicate is still a breach of the one-row-per-ID contract.",
            "Lần đầu có hai mã đổi và hai mã giữ nguyên. Lần sau dừng ngay khi kiểm tra khóa; dù hai dòng giống hệt nhau, bản mới vẫn vi phạm yêu cầu mỗi mã chỉ có một dòng.",
          ),
        ],
        further: b(
          "Read the full join section of [Spark SQL join types](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-join.html) and the comparison table in [Spark SQL null semantics](https://spark.apache.org/docs/3.5.10/sql-ref-null-semantics.html). Explain why a presence marker can be safer than testing a nullable payload column.",
          "Đọc mục nối ngoài đầy đủ trong [Các kiểu nối của Spark SQL](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-join.html) và bảng so sánh trong [Quy tắc xử lý NULL](https://spark.apache.org/docs/3.5.10/sql-ref-null-semantics.html) (tiếng Anh). Giải thích vì sao cần cột đánh dấu có mặt thay vì nhìn vào một cột nội dung có thể bị thiếu.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Both extracts contain slot 02, and both leave occupancy blank. If its capacity is unchanged, how should the audit label it?",
    "Cả hai bản đều có khung 02 nhưng đều thiếu số chỗ dùng. Nếu sức chứa không đổi, bảng đối chiếu ghi gì?",
  ),
  [
    b(
      "Unchanged recorded fields; actual occupancy is still unknown.",
      "Nội dung ghi nhận không đổi; số chỗ dùng thực tế vẫn chưa rõ.",
    ),
    b(
      "Removed, because new occupancy is null.",
      "Bị bỏ, vì bản mới thiếu số chỗ dùng.",
    ),
    b(
      "Changed, because null is always different from null for this comparison.",
      "Đã đổi, vì khi so sánh kiểu này hai giá trị NULL luôn khác nhau.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
