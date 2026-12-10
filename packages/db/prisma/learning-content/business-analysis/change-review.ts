import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { baCourseId, t } from "./model";
import { changeReleaseReview } from "./release-review";

type Decision = readonly [Text, Text, Text, Text, Text];
const cases: readonly Decision[] = [
  [
    t(
      "An accepted export requires whole reference IDs. One release drops the leading zero.",
      "Tệp xuất đã duyệt phải giữ nguyên mã. Một bản làm mất số 0 đầu.",
    ),
    t(
      "This is a mismatch with the applicable baseline.",
      "Đây là chỗ không khớp mốc đang áp dụng.",
    ),
    t(
      "Retest identifiers with leading zeros and the linked import.",
      "Thử lại mã có số 0 đầu và bước nhập liên quan.",
    ),
    t(
      "It is new scope simply because the defect is newly found.",
      "Đó là phạm vi mới chỉ vì vừa phát hiện lỗi.",
    ),
    t(
      "Rewrite the approved baseline to match the broken export.",
      "Sửa mốc đã duyệt để khớp tệp lỗi.",
    ),
  ],
  [
    t(
      "A department requests a shipment tracker that is outside the approved notice service.",
      "Một phòng xin thêm theo dõi giao hàng ngoài dịch vụ thông báo đã duyệt.",
    ),
    t(
      "Record a proposed scope change, not a current commitment.",
      "Ghi là đề nghị đổi phạm vi, chưa cam kết làm.",
    ),
    t(
      "Identify its separate owner and decision boundary.",
      "Chỉ ra người phụ trách và ranh giới quyết định riêng.",
    ),
    t(
      "Treat every related downstream activity as already included.",
      "Coi mọi việc khâu sau liên quan đã thuộc phạm vi.",
    ),
    t(
      "Mark the feature as delivered because it was requested.",
      "Đánh dấu đã bàn giao vì có người đề nghị.",
    ),
  ],
  [
    t(
      "A rule says ‘by close’ but operations close at different times on weekends.",
      "Quy tắc ghi ‘đến lúc đóng cửa’, nhưng cuối tuần đóng giờ khác.",
    ),
    t(
      "Record an unresolved definition with the applicable owner.",
      "Ghi định nghĩa chưa chốt và người có quyền xử lý.",
    ),
    t(
      "Test precise weekday and weekend boundaries after clarification.",
      "Thử sát giờ đóng cả ngày thường lẫn cuối tuần sau khi làm rõ.",
    ),
    t(
      "Assume all sites close at the same time.",
      "Mặc định mọi nơi đóng cùng giờ.",
    ),
    t(
      "Use any passing case to settle the policy unilaterally.",
      "Lấy một ca qua kiểm để tự chốt quy tắc.",
    ),
  ],
  [
    t(
      "A report reuses the stable requirement ID after changing its approved threshold.",
      "Báo cáo dùng lại mã yêu cầu cũ sau khi đổi ngưỡng đã duyệt.",
    ),
    t(
      "Keep the identifier but distinguish the revised content by version.",
      "Giữ mã nhưng phân biệt nội dung sửa bằng phiên bản.",
    ),
    t(
      "Link the new decision and retest the exact boundary.",
      "Nối quyết định mới và thử đúng tại ngưỡng.",
    ),
    t(
      "Treat the stable ID as proof both contents were accepted.",
      "Coi cùng mã là bằng chứng đã chấp nhận cả hai bản.",
    ),
    t(
      "Remove the original approved statement from history.",
      "Xóa nội dung đã duyệt cũ khỏi lịch sử.",
    ),
  ],
  [
    t(
      "A routing design has no upstream requirement link, although staff use it.",
      "Thiết kế luồng không nối tới yêu cầu nào ở phía trước dù nhân viên đang dùng.",
    ),
    t(
      "Investigate which need or rule justifies the design.",
      "Tìm nhu cầu hoặc quy tắc làm căn cứ cho thiết kế.",
    ),
    t(
      "Record the gap and repair the trace if evidence supports it.",
      "Ghi chỗ thiếu rồi bổ sung liên kết nếu đủ căn cứ.",
    ),
    t(
      "Delete the operating route automatically.",
      "Tự xóa luồng đang vận hành.",
    ),
    t(
      "Invent an approval reference to fill the row.",
      "Tự đặt mã duyệt cho đủ dòng.",
    ),
  ],
  [
    t(
      "A highly requested dashboard skin competes with an undocumented, mandatory decision trail.",
      "Giao diện bảng theo dõi được nhiều người thích, nhưng đang thiếu dấu vết quyết định bắt buộc.",
    ),
    t(
      "Treat the decision trail as a mandatory control, with its basis recorded.",
      "Ghi dấu vết quyết định là điều kiện bắt buộc và nêu căn cứ.",
    ),
    t(
      "Defer the optional skin if the required path uses the available capacity.",
      "Hoãn giao diện nếu tuyến bắt buộc dùng hết công.",
    ),
    t(
      "Let popularity supersede the requirement to keep evidence.",
      "Để số lượt thích thay điều kiện giữ bằng chứng.",
    ),
    t(
      "Call all proposed improvements mandatory to avoid deciding.",
      "Gọi mọi cải tiến là bắt buộc để khỏi phải chọn.",
    ),
  ],
  [
    t(
      "A faster response starts on June 3 for new receipts only.",
      "Hạn nhanh hơn bắt đầu 3/6, chỉ cho hồ sơ mới nhận.",
    ),
    t(
      "Distinguish new receipts from older open cases.",
      "Tách hồ sơ mới nhận khỏi hồ sơ cũ còn mở.",
    ),
    t(
      "Test routing of one receipt on each side of the cutoff.",
      "Thử một hồ sơ ở mỗi phía mốc áp dụng.",
    ),
    t(
      "Overwrite historical due dates for all cases.",
      "Ghi đè hạn lịch sử của mọi hồ sơ.",
    ),
    t(
      "Assume the whole change was operational on signature day.",
      "Coi toàn bộ thay đổi đã chạy từ ngày ký.",
    ),
  ],
  [
    t(
      "An approved condition requires an audit export; the exported identifiers still cannot be reconciled.",
      "Phê duyệt có điều kiện cần tệp xuất để đối chiếu; mã trong tệp vẫn không ghép được.",
    ),
    t(
      "The release condition has not been met.",
      "Điều kiện đưa vào dùng chưa đạt.",
    ),
    t(
      "Hold expansion until the authorized reviewer can reconcile the export.",
      "Chưa mở rộng cho tới khi người có quyền đối chiếu được tệp.",
    ),
    t(
      "Deploy because a signature appears on the proposal.",
      "Triển khai vì đề nghị đã có chữ ký.",
    ),
    t(
      "Ignore export checks because the main interface works.",
      "Bỏ kiểm tệp xuất vì màn hình chính chạy.",
    ),
  ],
  [
    t(
      "A notice redesign has no direct effect on the independent-approval control.",
      "Sửa thông báo không có tác động trực tiếp lên bước duyệt độc lập.",
    ),
    t(
      "Keep the approval control unless separate evidence supports a change.",
      "Giữ bước duyệt trừ khi có căn cứ riêng để thay.",
    ),
    t(
      "Verify whether any indirect dependency warrants reviewing its test.",
      "Kiểm có phụ thuộc gián tiếp nào cần xem lại ca kiểm không.",
    ),
    t(
      "Disable unrelated controls to simplify the release.",
      "Tắt điều kiện không liên quan cho dễ đưa vào dùng.",
    ),
    t(
      "Approve every change under the same task ID with no details.",
      "Duyệt mọi thay đổi dưới một mã việc không ghi chi tiết.",
    ),
  ],
  [
    t(
      "A new draft began on last week's baseline, then another proposal altered entitlement rules.",
      "Nháp mới dựa mốc tuần trước, sau đó đề nghị khác đổi điều kiện được hưởng.",
    ),
    t(
      "Reconcile the pending change against the current accepted version.",
      "Đối chiếu bản đang chờ với bản được chấp nhận hiện tại.",
    ),
    t(
      "Check combined cases where the changed entitlement controls the new route.",
      "Thử ca kết hợp mà điều kiện mới chi phối tuyến mới.",
    ),
    t(
      "Restore last week's baseline without approval.",
      "Tự khôi phục mốc tuần trước.",
    ),
    t(
      "Review the new route without checking who may use it.",
      "Xem tuyến mới mà không kiểm ai được dùng.",
    ),
  ],
];

const classify = cases.map(([p, a, , c, d]) =>
  one(
    t(
      `${p[0]} Which interpretation is defensible?`,
      `${p[1]} Nhận định nào có căn cứ?`,
    ),
    a,
    c,
    d,
    t(
      "There is no decision or evidence to record.",
      "Không cần ghi quyết định hay bằng chứng.",
    ),
  ),
);
const responses = cases.map(([p, a, b, c, d]) =>
  both(
    t(
      `${p[0]} Choose the accurate interpretation and the next step.`,
      `${p[1]} Chọn nhận định đúng và việc nên làm tiếp.`,
    ),
    a,
    b,
    c,
    d,
  ),
);

const domains = [
  t("laptop loans", "mượn máy tính"),
  t("visitor passes", "thẻ khách"),
  t("equipment booking", "đặt thiết bị"),
  t("shift swaps", "đổi ca trực"),
  t("school meal eligibility", "điều kiện suất ăn"),
  t("book returns", "trả sách"),
  t("parking reimbursement", "hoàn phí đỗ xe"),
  t("studio accounts", "tài khoản phòng thu"),
  t("grant requests", "đề nghị hỗ trợ"),
  t("training registration", "đăng ký tập huấn"),
];
const coverage = domains.map((area, i) => {
  const p = 900 + i * 100;
  const unit = t("points", "điểm");
  const value = (n: number) => t(`${n} ${unit[0]}`, `${n} ${unit[1]}`);
  return one(
    t(
      `In ${area[0]}, the new rule says that a second reviewer is required at ${p} points or above. Which greatest whole-number score is still below the threshold?`,
      `Với ${area[1]}, quy tắc mới cần người xét thứ hai từ ${p} điểm trở lên. Số nguyên lớn nhất vẫn dưới ngưỡng là bao nhiêu?`,
    ),
    value(p - 1),
    value(p),
    value(p + 1),
    value(p - 2),
  );
});

const trace = domains.map((area, i) => {
  const [req, data, view, test, independent] = ["R", "D", "V", "T", "X"].map(
    (key) => key + (i + 21),
  );
  return both(
    t(
      `For ${area[0]}, ${data} and ${view} depend on ${req}; ${test} verifies ${view}, while ${independent} verifies an unrelated approval. The request changes ${req}. Which two statements about tests are supported?`,
      `Với ${area[1]}, ${data} và ${view} phụ thuộc ${req}; ${test} kiểm ${view}, còn ${independent} kiểm một lượt duyệt độc lập không liên quan. Đề nghị muốn đổi ${req}. Chọn hai nhận định có căn cứ về ca kiểm.`,
    ),
    t(
      `Review ${test} as an indirect impact through ${view}.`,
      `Xem ${test} vì có tác động gián tiếp qua ${view}.`,
    ),
    t(
      `Retain ${independent} unless separate impact is established.`,
      `Giữ ${independent} trừ khi có căn cứ tác động riêng.`,
    ),
    t(
      `Delete ${test} because it does not name the requirement directly.`,
      `Xóa ${test} vì không ghi trực tiếp mã yêu cầu.`,
    ),
    t(
      `Replace ${independent} automatically because other tests changed.`,
      `Tự thay ${independent} vì có ca khác thay đổi.`,
    ),
  );
});

const threshold = domains.map((area, i) => {
  const days = 2 + (i % 4);
  const start = 10 + i;
  return both(
    t(
      `For ${area[0]}, version 1 is in force until the end of day ${start - 1}. An approved version 2 takes effect on day ${start} only for new requests; it shortens the deadline by ${days} days. Choose the rules for a request opened the previous day and a new request opened on day ${start}.`,
      `Với ${area[1]}, bản 1 có hiệu lực tới hết ngày ${start - 1}. Bản 2 áp từ ngày ${start} cho hồ sơ mới và rút hạn ${days} ngày. Chọn quy tắc cho hồ sơ mở hôm trước và hồ sơ mới mở ngày ${start}.`,
    ),
    t(
      "Keep version 1 for the previous-day request.",
      "Giữ bản 1 cho hồ sơ mở hôm trước.",
    ),
    t(
      "Use version 2 for the new request on the effective day.",
      "Dùng bản 2 cho hồ sơ mới trong ngày hiệu lực.",
    ),
    t(
      "Shorten the previous-day request retroactively.",
      "Rút hạn hồi tố cho hồ sơ mở hôm trước.",
    ),
    t(
      "Keep version 1 for the new request because the earlier case is still open.",
      "Giữ bản 1 cho hồ sơ mới vì hồ sơ cũ còn mở.",
    ),
  );
});

const extra: readonly Decision[] = [
  [
    t(
      "A business owner approves the rule but never sees the updated acceptance test.",
      "Người phụ trách duyệt quy tắc nhưng chưa thấy ca chấp nhận đã sửa.",
    ),
    t(
      "Record the reconciliation gap before deployment.",
      "Ghi phần cần đối chiếu trước khi dùng.",
    ),
    t(
      "Check that the accepted version and expected test outcome agree.",
      "Kiểm bản đã duyệt khớp kết quả mong đợi của ca kiểm.",
    ),
    t(
      "Use an earlier test against the new version with no comparison.",
      "Dùng ca cũ cho bản mới mà không đối chiếu.",
    ),
    t(
      "Treat the signature as evidence that every test already passed.",
      "Coi chữ ký là bằng chứng mọi ca kiểm đã đạt.",
    ),
  ],
  [
    t(
      "A change lowers the review threshold and triples forecast work for one specialized role.",
      "Đổi ngưỡng xét làm dự tính công của một vai trò chuyên môn tăng gấp ba.",
    ),
    t(
      "Separate build effort from operating capacity.",
      "Tách công sửa hệ thống khỏi khả năng vận hành.",
    ),
    t(
      "Check the role's peak workload before approving the change.",
      "Kiểm khối lượng cao điểm của vai trò đó trước khi duyệt.",
    ),
    t(
      "Approve because changing one field is easy.",
      "Duyệt vì chỉ sửa một trường.",
    ),
    t(
      "Use surplus time in other roles without checking authority.",
      "Dùng giờ dư vai trò khác mà không xem quyền.",
    ),
  ],
  [
    t(
      "A proposal claims to correct text but would remove evidence required by an approved control.",
      "Đề nghị ghi là sửa chữ nhưng sẽ bỏ bằng chứng mà bước kiểm đã duyệt cần.",
    ),
    t(
      "Classify it as substantive because outcomes would change.",
      "Xếp là đổi thực chất vì kết quả sẽ khác.",
    ),
    t(
      "Get a decision on the control and test both before and after.",
      "Xin quyết định về bước kiểm rồi thử kết quả trước và sau.",
    ),
    t("Process it as spelling only.", "Xử lý như chỉ sửa chính tả."),
    t(
      "Keep the changed text hidden from the control owner.",
      "Không cho người phụ trách bước kiểm thấy chữ mới.",
    ),
  ],
  [
    t(
      "An earlier draft expands eligibility while an accepted later rule limits it.",
      "Nháp cũ mở rộng đối tượng trong khi quy tắc duyệt sau đó thu hẹp.",
    ),
    t(
      "Identify the conflict rather than simply applying the old draft.",
      "Chỉ ra mâu thuẫn thay vì áp thẳng nháp cũ.",
    ),
    t(
      "Obtain a decision on a combined rule before updating the baseline.",
      "Xin quyết định về quy tắc ghép trước khi đổi bản mốc.",
    ),
    t(
      "Use the newest upload time as the policy decision.",
      "Dùng giờ tải tệp mới nhất thay cho quyết định chính sách.",
    ),
    t(
      "Overwrite the accepted version without preserving it.",
      "Ghi đè bản đã duyệt không giữ lại.",
    ),
  ],
  [
    t(
      "A conditional release was approved for one district, but developers are ready for all districts.",
      "Chỉ một khu được duyệt dùng có điều kiện, nhưng nhóm kỹ thuật đã sẵn sàng cho mọi khu.",
    ),
    t(
      "Keep the authorized rollout boundary.",
      "Giữ phạm vi triển khai được phép.",
    ),
    t(
      "Verify readiness and seek a separate decision before widening it.",
      "Kiểm sự sẵn sàng rồi xin quyết định riêng trước khi mở rộng.",
    ),
    t(
      "Treat build readiness as a policy approval.",
      "Coi bên kỹ thuật sẵn sàng là đã duyệt chính sách.",
    ),
    t(
      "Record all districts as approved after deployment.",
      "Triển khai xong rồi ghi mọi khu đã duyệt.",
    ),
  ],
  [
    t(
      "A proposed deletion affects a requirement that has two source needs.",
      "Đề nghị xóa một yêu cầu có hai nhu cầu làm nguồn.",
    ),
    t(
      "Check both upstream justifications before deciding.",
      "Kiểm cả hai căn cứ phía trước trước khi quyết.",
    ),
    t(
      "Identify how each need remains covered or why it may be retired.",
      "Nêu mỗi nhu cầu còn được đáp ứng thế nào hoặc vì sao có thể bỏ.",
    ),
    t(
      "Check only the source conveniently named on screen.",
      "Chỉ xem nguồn sẵn hiện trên màn hình.",
    ),
    t(
      "Drop both needs with no separate decision.",
      "Bỏ cả hai nhu cầu mà không có quyết định riêng.",
    ),
  ],
  [
    t(
      "A change reduces time for one service and removes the instruction that downstream staff use to handle exceptions.",
      "Thay đổi rút thời gian một dịch vụ và bỏ hướng dẫn mà khâu sau dùng để xử lý ngoại lệ.",
    ),
    t(
      "Include the downstream exception path in impact analysis.",
      "Đưa luồng ngoại lệ khâu sau vào đánh giá tác động.",
    ),
    t(
      "Verify what replacement evidence the receiving role needs.",
      "Kiểm vai trò nhận việc cần bằng chứng thay thế nào.",
    ),
    t(
      "Judge only the faster time in the first role.",
      "Chỉ xét việc vai trò đầu làm nhanh hơn.",
    ),
    t(
      "Assume no downstream impact because the public form looks unchanged.",
      "Coi không có ảnh hưởng sau vì biểu mẫu ngoài không đổi.",
    ),
  ],
  [
    t(
      "A deployment is rolled back after violating an acceptance condition.",
      "Bản triển khai bị quay lại do vi phạm điều kiện nghiệm thu.",
    ),
    t(
      "Record rollback with time, authority and effective version.",
      "Ghi hoàn tác cùng giờ, người có quyền và bản hiệu lực.",
    ),
    t(
      "Preserve the rejected run as evidence and decide how to retest.",
      "Giữ bằng chứng của lần không đạt và chốt kiểm lại ra sao.",
    ),
    t(
      "Delete all records of the failed release.",
      "Xóa mọi bản ghi về lần phát hành lỗi.",
    ),
    t(
      "Call it an unsubmitted proposal rather than a rollback.",
      "Gọi đó là đề nghị chưa gửi thay vì hoàn tác.",
    ),
  ],
  [
    t(
      "A popular feature is affordable only if the team drops the prerequisite for a mandatory control.",
      "Tính năng được thích chỉ đủ công nếu bỏ đầu vào của bước kiểm bắt buộc.",
    ),
    t(
      "Protect the required control and its dependency.",
      "Giữ bước kiểm bắt buộc và việc phải có trước.",
    ),
    t(
      "Ask the owner to revise optional scope or capacity.",
      "Đề nghị người chốt điều chỉnh phần tùy chọn hoặc nguồn lực.",
    ),
    t(
      "Drop the dependency because it has fewer votes.",
      "Bỏ đầu vào vì ít người bầu.",
    ),
    t(
      "Approve both while leaving the budget unexplained.",
      "Duyệt cả hai mà không giải thích đủ công thế nào.",
    ),
  ],
  [
    t(
      "A release changes how late cases are measured; a baseline indicator was recorded under the old definition.",
      "Bản mới đổi cách đo hồ sơ trễ; chỉ số mốc trước đây dùng định nghĩa cũ.",
    ),
    t(
      "Keep the old outcome tied to its definition.",
      "Giữ kết quả cũ gắn đúng định nghĩa.",
    ),
    t(
      "Recompute comparable values where possible and report the definition break.",
      "Tính lại số có thể so nếu đủ dữ liệu và ghi rõ chỗ đổi định nghĩa.",
    ),
    t(
      "Subtract the numbers directly and call it an achieved improvement.",
      "Lấy hai số trừ thẳng rồi gọi là đã cải thiện.",
    ),
    t(
      "Rename the old table as if it used the new definition.",
      "Đổi tên bảng cũ như thể đã dùng định nghĩa mới.",
    ),
  ],
];

const links: Pair[] = cases.slice(0, 6).map(([p, outcome]) => [p, outcome]);
const remedies: Pair[] = extra.slice(4).map(([p, , fix]) => [p, fix]);

export function changeControlReview() {
  const id = baCourseId + "-change-control";
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "classify", cases: classify },
          { key: "boundary", cases: coverage },
        ],
        medium: [
          { key: "respond", cases: responses },
          { key: "trace", cases: trace },
        ],
        hard: [
          {
            key: "authority",
            cases: extra.map(([p, a, b, c, d]) =>
              both(
                t(
                  `${p[0]} Select both defensible actions.`,
                  `${p[1]} Chọn hai việc có căn cứ.`,
                ),
                a,
                b,
                c,
                d,
              ),
            ),
          },
          { key: "effective", cases: threshold },
          { key: "release-and-exceptions", cases: changeReleaseReview },
        ],
        match: links,
        diagnose: remedies,
      }),
    ],
    "SECTION_REVIEW",
  );
}
