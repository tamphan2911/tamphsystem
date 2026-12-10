import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportChangeAuditCode = `# Each hub has (manifest shipments, verified shipments, confirmed on time).
prior = {"N": (10, 7, 5), "S": (8, 6, 4), "W": (6, 4, 3)}
expected_delta = {"N": (0, 1, 1)}
candidate = {"S": (8, 5, 4), "W": (6, 5, 3), "N": (10, 8, 6)}

def compare(before, after, allowed):
    if before.keys() != after.keys() or not allowed.keys() <= before.keys():
        raise ValueError("hub scope differs")
    actual = {}
    mismatches = []
    for hub in sorted(before):
        n, v, o = after[hub]
        if not 0 <= o <= v <= n:
            raise ValueError(f"{hub}: invalid count order")
        change = tuple(new - old for old, new in zip(before[hub], after[hub]))
        actual[hub] = change
        wanted = allowed.get(hub, (0, 0, 0))
        if change != wanted:
            mismatches.append((hub, change, wanted))
    return tuple(map(sum, zip(*actual.values()))), mismatches

def check(label, output):
    fleet_delta, errors = compare(prior, output, expected_delta)
    print(f"{label}:fleet_delta={fleet_delta};status={'hold' if errors else 'pass'}")
    for hub, actual, wanted in errors:
        print(f"{hub}:observed={actual};expected={wanted}")

check("candidate", candidate)
check("repaired", prior | {"N": (10, 8, 6)})`;

export const reportChangeAuditOutput = `candidate:fleet_delta=(0, 1, 1);status=hold
S:observed=(0, -1, 0);expected=(0, 0, 0)
W:observed=(0, 1, 0);expected=(0, 0, 0)
repaired:fleet_delta=(0, 1, 1);status=pass`;

export const readingReportChangeAudit = note(
  "compare-clean-report-runs-against-an-approved-correction",
  b(
    "Audit a corrected report at the level the change was approved",
    "Đối chiếu báo cáo đã sửa ở đúng cấp được duyệt",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A clean rerun answers a different question from a correction audit. With pinned inputs and code, the same report should reproduce. When one source record is corrected, the new report should differ only in ways that follow from that correction. Comparing the fleet totals is not enough if decisions are made by hub.",
          "Chạy lại từ đầu và đối chiếu sau khi sửa dữ liệu là hai việc khác nhau. Nếu giữ nguyên đầu vào và mã, báo cáo phải cho lại cùng kết quả. Khi sửa một bản ghi nguồn, báo cáo mới chỉ nên đổi ở những chỗ chịu tác động của lần sửa đó. Nếu ra quyết định theo điểm trung chuyển, chỉ so tổng toàn hệ thống là chưa đủ.",
        )[lang],
        method: b(
          "The approved correction changes one previously unresolved N shipment to verified on time. The dispatch roster, rule, and code are held fixed. Before running the corrected inputs, record the expected change vector in the order (manifest, verified, on time). Compare actual versus expected changes at every hub; a hub not in the approval has a zero vector. The script uses compact summaries from two independent clean runs as its input; it does not regenerate the underlying reports.",
          "Lần sửa được duyệt là xác nhận một đơn chưa rõ tại N thành đúng hẹn. Giữ nguyên danh sách điều phối, quy tắc và mã. Trước khi chạy đầu vào đã sửa, ghi mức chênh dự kiến theo thứ tự (tổng đơn, số đã xác minh, số đúng hẹn). So mức chênh thực tế với dự kiến tại từng điểm; điểm không có trong phiếu duyệt phải giữ nguyên cả ba số. Đầu vào của mã là hai bảng tổng hợp từ hai lần chạy độc lập; mã không tạo lại báo cáo nguồn.",
        )[lang],
        worked: [
          b(
            "N changes by (0, 1, 1), as approved. S loses one verified shipment and W gains one, so the errors cancel in the fleet totals. Both candidates produce the expected fleet change, but only the repaired candidate passes the hub comparison. Reconcile the unexplained records before release; the differing counts alone do not prove that a shipment moved between those hubs.",
            "N tăng đúng mức (0, 1, 1) đã duyệt. S giảm một đơn đã xác minh còn W tăng một, nên hai sai lệch triệt tiêu ở tổng chung. Hai bản đều cho cùng mức chênh tổng, nhưng chỉ bản sửa lại khớp ở từng điểm. Cần đối chiếu các dòng chưa giải thích được trước khi công bố; chỉ nhìn số đếm chưa thể kết luận có vận đơn chuyển từ S sang W.",
          )[lang],
          pythonFence(reportChangeAuditCode),
          outputFence(reportChangeAuditOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Detect a missing expected change",
          "Phát hiện lần sửa chưa đi vào báo cáo",
        ),
        variation: b(
          "Comparing only rows that visibly changed misses an approved edit the pipeline ignored. Iterate over every hub. An unchanged N is a failure against the expected nonzero vector. A different hub set is a scope mismatch and needs its own approval, not an implicit zero for the absent hub.",
          "Nếu chỉ so các dòng có thay đổi, ta bỏ sót lần sửa mà chương trình chưa áp dụng. Hãy duyệt mọi điểm. Nếu N giữ nguyên thì vẫn sai vì mức chênh dự kiến khác 0. Nếu tập điểm thay đổi, cần xử lý riêng việc đổi phạm vi, không tự điền 0 cho điểm bị mất.",
        )[lang],
        practice: [
          b(
            'Run check("not-applied", prior). Then change only N to (10, 8, 5). Explain why verifying one shipment is not enough to pass the approval.',
            'Chạy check("not-applied", prior) rồi thử chỉ đổi N thành (10, 8, 5). Giải thích vì sao xác minh thêm đúng một đơn vẫn chưa đủ để qua bước đối chiếu.',
          ),
          b(
            "The changes are (0, 0, 0) and (0, 1, 0). Neither matches (0, 1, 1): the approval requires the newly verified shipment to be on time.",
            "Mức chênh lần lượt là (0, 0, 0) và (0, 1, 0). Cả hai đều không khớp (0, 1, 1): đơn vừa xác minh phải là đơn đúng hẹn.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "The fleet delta matches the approval, but a separate hub has an unexplained change. What should the reviewer do?",
    "Mức chênh toàn hệ thống khớp phiếu duyệt, nhưng một điểm khác thay đổi chưa rõ lý do. Người kiểm tra nên làm gì?",
  ),
  [
    b(
      "Hold the report and reconcile the unexpected hub change.",
      "Giữ báo cáo chưa công bố và đối chiếu thay đổi bất thường ở điểm đó.",
    ),
    b(
      "Approve it because the fleet total passed.",
      "Duyệt vì tổng toàn hệ thống đã khớp.",
    ),
    b("Delete the hub from both runs.", "Xóa điểm đó khỏi cả hai lần chạy."),
  ],
  { correct: 0, minutes: 40 },
);
