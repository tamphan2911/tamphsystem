import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { baCourseId, t } from "./model";
import { validationReleaseReview } from "./release-review";

type Case = readonly [Text, Text, Text, Text, Text];

const readings: readonly Case[] = [
  [
    t(
      "A message is delivered within the specified time, but users still cannot tell whether they need to act.",
      "Thông báo gửi đúng hạn, nhưng người dùng vẫn không biết có cần làm gì không.",
    ),
    t(
      "The timing can pass while the need remains unmet.",
      "Có thể đạt về giờ nhưng chưa đúng nhu cầu.",
    ),
    t(
      "Validate comprehension and the next action with affected users.",
      "Xác nhận cách hiểu và việc tiếp theo với người chịu ảnh hưởng.",
    ),
    t(
      "An on-time delivery proves user value.",
      "Gửi đúng hạn chứng minh hữu ích cho người dùng.",
    ),
    t(
      "Remove task comprehension because timing is easier to measure.",
      "Bỏ kiểm cách hiểu vì đo giờ dễ hơn.",
    ),
  ],
  [
    t(
      "A report must show the first successful event, but its only time field is overwritten on retry.",
      "Báo cáo phải hiện mốc thành công đầu tiên, nhưng ô giờ duy nhất bị ghi đè khi gửi lại.",
    ),
    t(
      "The data model cannot reconstruct the first event reliably.",
      "Mô hình dữ liệu không dựng lại được mốc đầu một cách đáng tin.",
    ),
    t(
      "Record the sequence and result of each event, then test failed, successful and retried events.",
      "Lưu thứ tự và kết quả từng lượt rồi thử ca lỗi, thành công và gửi lại.",
    ),
    t(
      "Rename the existing field and assume history exists.",
      "Đổi tên trường rồi coi có lịch sử.",
    ),
    t(
      "Continue using the latest value as the first one.",
      "Vẫn lấy giá trị cuối thay giá trị đầu.",
    ),
  ],
  [
    t(
      "A signed memo names R-5 v1, whereas the catalog shows v2 and has no new decision.",
      "Quyết định ký ghi R-5 v1, còn danh mục có v2 nhưng thiếu quyết định mới.",
    ),
    t(
      "The signature applies to v1, not automatically to v2.",
      "Chữ ký áp dụng v1, không tự áp dụng v2.",
    ),
    t(
      "Reconcile the approved version with the tests and create a distinct decision for v2.",
      "Đối chiếu bản đã duyệt với ca kiểm và xin quyết định riêng cho v2.",
    ),
    t(
      "Treat the newest version as approved because its ID did not change.",
      "Coi bản mới nhất đã duyệt vì mã không đổi.",
    ),
    t("Delete v1 to remove the disagreement.", "Xóa v1 cho hết mâu thuẫn."),
  ],
  [
    t(
      "One accepted criterion says ‘respond quickly’ and no other record defines quickly.",
      "Một tiêu chí đã chấp nhận ghi ‘trả lời nhanh’ mà không có định nghĩa.",
    ),
    t(
      "The requirement needs a measurable bound and clock events.",
      "Yêu cầu cần giới hạn đo được và mốc tính giờ.",
    ),
    t(
      "Ask the authorised owner to resolve the bound before baselining tests.",
      "Hỏi người có quyền chốt ngưỡng trước khi chốt bộ kiểm.",
    ),
    t(
      "Let each tester select any target after observing implementation.",
      "Để mỗi người kiểm tự chọn ngưỡng sau khi xem bản chạy.",
    ),
    t(
      "Call the requirement verifiable because it has an approval.",
      "Gọi là kiểm được chỉ vì đã duyệt.",
    ),
  ],
  [
    t(
      "An interface stores one proof name, but a claimant can submit two documents with that filename.",
      "Kết nối lưu một tên chứng từ, nhưng người nộp có thể gửi hai tệp trùng tên.",
    ),
    t(
      "Filename is insufficient to identify the document reliably.",
      "Tên tệp không đủ nhận diện chứng từ đáng tin.",
    ),
    t(
      "Use distinct identifiers and test selection with duplicate names.",
      "Dùng mã riêng và thử chọn khi trùng tên.",
    ),
    t(
      "Treat the two uploads as one without checking.",
      "Coi hai lượt là một mà không kiểm.",
    ),
    t(
      "Change the font to distinguish records.",
      "Đổi phông chữ để phân biệt bản ghi.",
    ),
  ],
  [
    t(
      "Business users request a blue button before explaining which decision they need to make.",
      "Người dùng yêu cầu nút xanh trước khi giải thích họ cần quyết việc gì.",
    ),
    t(
      "A preferred control is not yet a stated need.",
      "Nút được chọn chưa phải nhu cầu đã nêu.",
    ),
    t(
      "Elicit the role, goal and observable success before specifying design.",
      "Làm rõ vai trò, mục tiêu, kết quả quan sát được trước khi chốt thiết kế.",
    ),
    t(
      "Write colour alone as the acceptance criterion.",
      "Chỉ ghi màu làm tiêu chí chấp nhận.",
    ),
    t(
      "Assume everyone can use the chosen control.",
      "Mặc định ai cũng dùng được nút đó.",
    ),
  ],
  [
    t(
      "A handbook lists one requirement as critical, but the actual version and owner are absent.",
      "Sổ tay đánh dấu một yêu cầu thiết yếu nhưng thiếu bản cụ thể và người phụ trách.",
    ),
    t(
      "Priority alone supplies neither provenance nor authority.",
      "Riêng mức ưu tiên không cho biết nguồn hay thẩm quyền.",
    ),
    t(
      "Locate the exact requirement and authorised decision before relying on it.",
      "Tìm đúng bản yêu cầu và quyết định đúng quyền trước khi dựa vào.",
    ),
    t(
      "Treat a high priority as proof of deployment.",
      "Coi ưu tiên cao là đã đưa vào dùng.",
    ),
    t("Drop provenance to simplify the catalog.", "Bỏ nguồn cho danh mục gọn."),
  ],
  [
    t(
      "A listed test checks that a valid borrower can act, but the requirement also prohibits a different role.",
      "Ca kiểm cho thấy người vay hợp lệ thao tác được, nhưng yêu cầu còn cấm vai trò khác.",
    ),
    t(
      "The positive case does not show the rule blocks an unauthorised role.",
      "Ca hợp lệ chưa chứng minh chặn người không có quyền.",
    ),
    t(
      "Add a case verifying the prohibited action and absence of restricted output.",
      "Thêm ca kiểm thao tác cấm và không lộ đầu ra hạn chế.",
    ),
    t(
      "Mark all permission requirements met after one positive test.",
      "Đánh dấu mọi điều về quyền đạt sau một ca dương.",
    ),
    t(
      "Test only a second authorised user.",
      "Chỉ thử thêm một người được phép.",
    ),
  ],
  [
    t(
      "A proposed package contains all screenshots but not the business decision being requested.",
      "Bộ đề xuất có mọi ảnh nhưng không nêu cần chốt quyết định gì.",
    ),
    t(
      "The package lacks a decision request.",
      "Bộ tài liệu thiếu câu xin quyết định.",
    ),
    t(
      "Link the requested decision to the responsible role and exact versions.",
      "Nối việc cần chốt với người có quyền và đúng phiên bản.",
    ),
    t(
      "Add more screenshots in place of a decision.",
      "Thêm ảnh để thay cho quyết định.",
    ),
    t(
      "Send only a folder name with no owner.",
      "Chỉ gửi tên thư mục không có người phụ trách.",
    ),
  ],
  [
    t(
      "A changed rule retains the same error path for missing eligibility evidence.",
      "Quy tắc sửa vẫn giữ luồng báo lỗi khi thiếu căn cứ đủ điều kiện.",
    ),
    t(
      "The unchanged error path is still a regression candidate.",
      "Luồng lỗi không đổi vẫn nên kiểm không bị hỏng lại.",
    ),
    t(
      "Verify the accepted prior behavior in addition to testing the changed conditions.",
      "Kiểm cách chạy cũ đã chấp nhận ngoài việc thử điều kiện sửa.",
    ),
    t(
      "Drop all unchanged behavior from release evidence.",
      "Bỏ mọi hành vi không đổi khỏi bằng chứng phát hành.",
    ),
    t(
      "Assume changed tests automatically cover all earlier scenarios.",
      "Coi ca mới tự bao phủ mọi tình huống trước.",
    ),
  ],
];

const challenge: readonly Case[] = [
  [
    t(
      "Operators like a shorter review flow, but users cannot correct a missing document.",
      "Người xử lý thích luồng ngắn hơn, nhưng người dùng không sửa được khi thiếu chứng từ.",
    ),
    t(
      "Record the operational benefit and the failed recovery separately.",
      "Ghi lợi ích vận hành riêng với chỗ khắc phục không đạt.",
    ),
    t(
      "Validate what both groups need before recommending the revised flow.",
      "Xác nhận nhu cầu hai phía trước khi đề xuất đưa luồng mới vào.",
    ),
    t(
      "Average away the failed recovery.",
      "Lấy trung bình để bỏ qua ca không sửa được.",
    ),
    t(
      "Conclude all needs are met because staff are faster.",
      "Kết luận mọi nhu cầu đạt vì nhân viên nhanh hơn.",
    ),
  ],
  [
    t(
      "Two notice events share the same timestamp but have different results.",
      "Hai lượt thông báo cùng giờ nhưng cho hai kết quả khác.",
    ),
    t(
      "Include a stable secondary sequence or a documented tie rule.",
      "Thêm thứ tự phụ ổn định hoặc quy tắc xử lý hòa.",
    ),
    t(
      "Write a test that reproduces the tie and checks the selected outcome.",
      "Viết ca tái hiện hòa và kiểm kết quả được chọn.",
    ),
    t(
      "Depend on whichever row sorts first without defining order.",
      "Lấy dòng nào tình cờ xếp trước mà không định nghĩa thứ tự.",
    ),
    t(
      "Drop one event to avoid displaying a tie.",
      "Bỏ một lượt để khỏi thấy hòa.",
    ),
  ],
  [
    t(
      "A run mixes the old and new versions in one pass rate.",
      "Một lượt kiểm gộp bản cũ và mới thành một tỷ lệ đạt.",
    ),
    t(
      "Split results by tested requirement version.",
      "Tách kết quả theo bản quy tắc được kiểm.",
    ),
    t(
      "Retain old cases as regression evidence, not as new-version passes.",
      "Giữ ca cũ làm bằng chứng không hỏng lại, không tính đạt của bản mới.",
    ),
    t(
      "Count every pass as evidence about the new release.",
      "Tính mọi ca đạt là bằng chứng cho bản mới.",
    ),
    t("Remove version from the test sheet.", "Bỏ phiên bản khỏi bảng kiểm."),
  ],
  [
    t(
      "At a holiday cutoff, the displayed due date and the approval record use different clocks.",
      "Qua mốc nghỉ lễ, hạn hiển thị và sổ duyệt dùng hai đồng hồ khác nhau.",
    ),
    t(
      "Reconcile start, time zone and holiday conventions.",
      "Đối chiếu mốc đầu, múi giờ và lịch nghỉ.",
    ),
    t(
      "Test the exact boundary through both models.",
      "Thử đúng mốc qua cả hai mô hình.",
    ),
    t(
      "Compare just the calendar date strings.",
      "Chỉ so chuỗi ngày theo lịch.",
    ),
    t("Label all differences cosmetic.", "Gọi mọi chênh lệch là hình thức."),
  ],
  [
    t(
      "A case touches two requirements and its evidence covers only one assertion.",
      "Một ca chạm hai yêu cầu nhưng bằng chứng chỉ kiểm một điều.",
    ),
    t(
      "Record which assertion supports which requirement.",
      "Ghi điều kiểm nào là căn cứ cho yêu cầu nào.",
    ),
    t(
      "Add missing coverage or narrow the stated trace.",
      "Thêm kiểm còn thiếu hoặc thu hẹp liên kết ghi nhận.",
    ),
    t(
      "Mark both fully covered because IDs appear in the file.",
      "Ghi cả hai đủ kiểm vì có mã trong tệp.",
    ),
    t("Remove the untested requirement silently.", "Tự xóa yêu cầu chưa thử."),
  ],
  [
    t(
      "A catalog marks ‘accepted’ after an analyst confirms consistency, but its owner has not validated relevance.",
      "Danh mục ghi ‘đã chấp nhận’ sau khi người phân tích kiểm nhất quán, nhưng người phụ trách chưa xác nhận phù hợp.",
    ),
    t(
      "Separate the verification result from the validation decision.",
      "Tách kết quả kiểm chất lượng khỏi quyết định xác nhận đúng nhu cầu.",
    ),
    t(
      "Obtain feedback from the stakeholders who rely on the outcome.",
      "Xin phản hồi từ người cần kết quả.",
    ),
    t(
      "Treat consistency and business value as the same thing.",
      "Coi nhất quán và giá trị nghiệp vụ là một.",
    ),
    t(
      "Remove the owner from all future decisions.",
      "Bỏ người phụ trách khỏi mọi quyết định sau.",
    ),
  ],
  [
    t(
      "The domain model links all notices to a batch, not to individual claims.",
      "Mô hình nối mọi thông báo với lô, không nối từng hồ sơ.",
    ),
    t(
      "Check whether claim-level evidence can be reconstructed.",
      "Kiểm có dựng lại bằng chứng theo hồ sơ được không.",
    ),
    t(
      "Test two claims in the same batch with different outcomes.",
      "Thử hai hồ sơ cùng lô có kết quả khác.",
    ),
    t(
      "Assume batches and claims have the same grain.",
      "Coi lô và hồ sơ cùng cấp đếm.",
    ),
    t(
      "Make the report treat all outcomes in a batch as identical.",
      "Cho báo cáo coi mọi kết quả trong lô giống nhau.",
    ),
  ],
  [
    t(
      "A recovery case rejects an upload without explaining which field has an error.",
      "Ca khắc phục từ chối tải lên nhưng không giải thích trường nào sai.",
    ),
    t(
      "Distinguish rejecting invalid input from helping the user recover.",
      "Tách việc từ chối đầu vào sai và giúp người dùng sửa.",
    ),
    t(
      "Add a check for identifying the field and subsequently completing the task.",
      "Thêm kiểm chỉ đúng ô lỗi và làm được việc sau khi sửa.",
    ),
    t(
      "Approve all acceptance because rejection occurred.",
      "Duyệt toàn bộ nghiệm thu vì đã chặn.",
    ),
    t(
      "Use only screenshots taken after a successful submission.",
      "Chỉ dùng ảnh sau khi nộp thành công.",
    ),
  ],
  [
    t(
      "A single valid deposit record is used to justify retention for all exception types.",
      "Dùng một dòng chi hợp lệ để kết luận giữ đủ chứng từ cho mọi ngoại lệ.",
    ),
    t(
      "Limit the evidence to its tested scope.",
      "Giới hạn căn cứ vào phạm vi đã kiểm.",
    ),
    t(
      "Add missing exception cases that exercise retention and traceability.",
      "Bổ sung ngoại lệ còn thiếu để kiểm lưu và truy lại.",
    ),
    t(
      "Approve every retention behavior from one ordinary record.",
      "Duyệt mọi cách lưu từ một hồ sơ thường.",
    ),
    t(
      "Discard the distinction between ordinary and exception.",
      "Bỏ phân loại thường và ngoại lệ.",
    ),
  ],
  [
    t(
      "An approved alternate can act, but the requirement says only the primary approver can see the needed file.",
      "Người thay đã được ủy quyền nhưng yêu cầu ghi chỉ người chính xem được tệp cần dùng.",
    ),
    t(
      "Record a contradiction between permissions and the intended process.",
      "Ghi mâu thuẫn giữa quyền xem và quy trình dự định.",
    ),
    t(
      "Resolve authority and retest both permitted and denied roles.",
      "Làm rõ thẩm quyền rồi kiểm cả vai trò được và không được phép.",
    ),
    t(
      "Grant access to every role to avoid delay.",
      "Cấp quyền mọi vai trò để khỏi trễ.",
    ),
    t(
      "Ignore the file because a role already exists in the chart.",
      "Bỏ qua tệp vì sơ đồ đã có vai trò.",
    ),
  ],
];

const domains = [
  t("permit", "giấy phép"),
  t("travel", "công tác"),
  t("subsidy", "trợ cấp"),
  t("studio", "phòng thu"),
  t("lease", "thuê"),
  t("booking", "đặt lịch"),
  t("bursary", "hỗ trợ học tập"),
  t("refund", "hoàn tiền"),
  t("library", "thư viện"),
  t("visitor", "khách"),
];
const limits = domains.map(([en, vi], i) => {
  const n = 250_000 + i * 25_000;
  const value = (num: number) =>
    t(`${num} VND`, `${num.toLocaleString("vi-VN")} đồng`);
  return one(
    t(
      `The ${en} test must distinguish ‘at least ${n} VND’ from ‘above ${n} VND’. Which input is decisive if eligibility is established?`,
      `Ca ${vi} phải phân biệt ‘từ ${n.toLocaleString("vi-VN")} đồng’ với ‘trên ${n.toLocaleString("vi-VN")} đồng’. Đã đủ điều kiện thì đầu vào nào phân biệt được?`,
    ),
    value(n),
    value(n - 1),
    value(n + 1),
    value(n + 1000),
  );
});
const dataCases = domains.map(([en, vi], i) => {
  const a = 5 + i,
    b = a + 4,
    c = b + 6;
  return both(
    t(
      `The ${en} log has a failed notice at minute ${a}, a successful one at ${b}, and a successful retry at ${c}. Select the correct displayed minute and the count of records needed for complete event history.`,
      `Sổ ${vi} ghi lượt báo lỗi phút ${a}, thành công phút ${b}, gửi lại thành công phút ${c}. Chọn phút hiện theo quy tắc ‘thành công đầu tiên’ và số dòng cần giữ để đủ lịch sử.`,
    ),
    t(`First successful time: minute ${b}.`, `Thành công đầu: phút ${b}.`),
    t("Retain all three events.", "Giữ đủ ba lượt."),
    t(`First successful time: minute ${c}.`, `Thành công đầu: phút ${c}.`),
    t("Retain only the last event.", "Chỉ giữ lượt cuối."),
  );
});
const versionCases = domains.map(([en, vi], i) => {
  const cap = 300_000 + 10_000 * i;
  return both(
    t(
      `In ${en}, version 1 requires a second independent check only above ${cap} VND. Version 2 requires it at ${cap} or above. An otherwise-ready case at exactly ${cap} has one check. Choose the outcomes under both versions.`,
      `Với ${vi}, bản 1 cần lượt kiểm độc lập thứ hai khi trên ${cap.toLocaleString("vi-VN")} đồng; bản 2 cần từ đúng mức đó. Hồ sơ đúng ngưỡng đủ các điều kiện khác nhưng có một lượt. Chọn kết quả từng bản.`,
    ),
    t("Version 1 permits Ready.", "Bản 1 cho vào Sẵn sàng."),
    t("Version 2 holds the case.", "Bản 2 tạm giữ."),
    t("Version 1 holds the case.", "Bản 1 tạm giữ."),
    t("Version 2 permits Ready.", "Bản 2 cho vào Sẵn sàng."),
  );
});
const quick = readings.map(([p, a, , c, d]) =>
  one(
    t(`${p[0]} What is the key finding?`, `${p[1]} Nhận định chính là gì?`),
    a,
    c,
    d,
    t(
      "There is no need to document any result.",
      "Không cần ghi lại kết quả nào.",
    ),
  ),
);
const multi = (cases: readonly Case[]) =>
  cases.map(([p, a, b, c, d]) =>
    both(
      t(
        `${p[0]} Select both defensible statements.`,
        `${p[1]} Chọn hai câu có căn cứ.`,
      ),
      a,
      b,
      c,
      d,
    ),
  );
const diagnostics: Pair[] = challenge.slice(4).map(([p, , b]) => [p, b]);

export function validationReview() {
  const id = baCourseId + "-validation";
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "reading", cases: quick },
          { key: "threshold", cases: limits },
        ],
        medium: [
          { key: "response", cases: multi(readings) },
          { key: "history", cases: dataCases },
        ],
        hard: [
          { key: "audit", cases: multi(challenge) },
          { key: "version", cases: versionCases },
          { key: "migration-and-regression", cases: validationReleaseReview },
        ],
        match: readings.slice(0, 6).map(([p, a]) => [p, a]),
        diagnose: diagnostics,
      }),
    ],
    "SECTION_REVIEW",
  );
}
