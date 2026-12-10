import {
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export type BusinessExam = "MIDTERM" | "FINAL";
export type ExamRow = {
  setting: Text;
  id: string;
  n: number;
  checked: number;
  late: number;
  extra: number;
};

const sources: Record<
  BusinessExam,
  readonly (readonly [Text, number, number, number, number])[]
> = {
  MIDTERM: [
    [t("marina permit office", "nơi cấp giấy phép bến thuyền"), 25, 18, 3, 7],
    [t("community pantry", "điểm phát thực phẩm cộng đồng"), 34, 23, 7, 8],
    [t("sports facility desk", "quầy sân thể thao"), 38, 24, 6, 9],
    [t("museum tour office", "phòng đặt tour bảo tàng"), 30, 22, 2, 5],
    [t("community transit desk", "quầy xe cộng đồng"), 41, 32, 7, 6],
    [t("recycling program", "chương trình tái chế"), 23, 15, 4, 8],
    [
      t("shared equipment center", "trung tâm thiết bị dùng chung"),
      48,
      29,
      8,
      4,
    ],
    [t("language tutoring office", "nơi phụ đạo ngoại ngữ"), 31, 19, 6, 7],
    [t("community radio station", "đài phát thanh cộng đồng"), 52, 39, 9, 5],
    [t("bicycle parking desk", "quầy giữ xe đạp"), 28, 17, 5, 9],
  ],
  FINAL: [
    [t("riverside park office", "phòng công viên ven sông"), 58, 41, 13, 10],
    [t("shared freezer service", "dịch vụ kho lạnh dùng chung"), 49, 33, 7, 12],
    [t("seasonal exhibition", "đợt triển lãm theo mùa"), 43, 37, 12, 8],
    [
      t("employment workshop office", "phòng tổ chức hướng nghiệp"),
      60,
      47,
      9,
      7,
    ],
    [t("small repairs desk", "quầy tiếp nhận sửa chữa nhỏ"), 33, 25, 6, 11],
    [
      t("first-year support center", "trung tâm hỗ trợ sinh viên năm nhất"),
      57,
      42,
      8,
      9,
    ],
    [
      t("translation booking service", "dịch vụ đặt lịch phiên dịch"),
      47,
      29,
      10,
      13,
    ],
    [
      t("festival entry office", "quầy tiếp nhận đăng ký lễ hội"),
      61,
      34,
      14,
      6,
    ],
    [t("book restoration unit", "nhóm phục chế sách"), 36, 21, 7, 10],
    [t("materials return service", "nơi trả vật tư"), 45, 36, 11, 12],
  ],
};

export function businessExamRows(kind: BusinessExam): ExamRow[] {
  return sources[kind].map(([setting, n, checked, late, extra], i) => ({
    setting,
    id: (kind === "MIDTERM" ? "M" : "F") + (i + 21),
    n,
    checked,
    late,
    extra,
  }));
}

const intro = ({ setting, id }: ExamRow, en: string, vi: string) =>
  t(`Case ${id}, ${setting[0]}: ${en}`, `Ca ${id}, ${setting[1]}: ${vi}`);
const units = (x: number, en: string, vi: string) =>
  t(`${x} ${en}`, `${x} ${vi}`);
const count = (x: number) => units(x, "requests", "hồ sơ");
const time = (x: number) => units(x, "minutes", "phút");
const money = (x: number) => units(x, "million VND", "triệu đồng");

export const examQuestions = {
  profession: {
    easy: (r: ExamRow) =>
      one(
        intro(
          r,
          "Users make repeat calls because they cannot tell whether their submitted request was received. Which is the need, rather than a design or action?",
          "Người dùng gọi lại vì không biết hồ sơ đã được nhận chưa. Câu nào nêu nhu cầu, không phải thiết kế hay việc cần làm?",
        ),
        t(
          "Find out whether the original request was received.",
          "Biết hồ sơ gốc đã được nhận hay chưa.",
        ),
        t(
          "Install a queue display from a particular vendor.",
          "Lắp bảng hiển thị hàng chờ của một nhà cung cấp.",
        ),
        t("Conduct a one-hour interview.", "Tổ chức phỏng vấn một giờ."),
        t(
          "Put a blue status badge in the second tab.",
          "Đặt nhãn xanh ở thẻ thứ hai.",
        ),
      ),
    hard: (r: ExamRow) =>
      both(
        intro(
          r,
          `A coordinator reports ${r.n} receipt requests; ${r.checked} are eligible and have complete follow-up. Of these, ${r.late} people made at least one repeat inquiry. The analyst needs a defensible incidence measure and a clear authority claim. Select both statements.`,
          `Điều phối viên báo ${r.n} hồ sơ xin xác nhận; ${r.checked} đủ điều kiện và được theo dõi trọn kỳ. Trong số này, ${r.late} người hỏi lại ít nhất một lần. Chọn cách báo tỷ lệ có căn cứ và nhận định đúng về thẩm quyền.`,
        ),
        t(
          `Report ${r.late}/${r.checked} for the observed eligible group.`,
          `Báo ${r.late}/${r.checked} trong nhóm đủ điều kiện đã theo dõi.`,
        ),
        t(
          "The analyst recommends an action; the service authority decides adoption.",
          "Người phân tích đề xuất; người có thẩm quyền dịch vụ quyết áp dụng.",
        ),
        t(
          `Report ${r.late}/${r.n} by treating every unchecked request as having no repeat.`,
          `Báo ${r.late}/${r.n} bằng cách coi mọi hồ sơ chưa kiểm là không hỏi lại.`,
        ),
        t(
          "The analyst automatically has authority to change policy.",
          "Người phân tích mặc nhiên được quyền đổi quy tắc.",
        ),
      ),
  },
  enterprise: {
    easy: (r: ExamRow) =>
      one(
        intro(
          r,
          `The queue opens with ${r.extra}, receives ${r.n}, processes ${r.checked}, and has ${r.late} withdrawals that exit the queue. How many remain?`,
          `Tồn đầu ${r.extra}, nhận ${r.n}, xét xong ${r.checked}, có ${r.late} lượt rút khỏi hàng chờ. Tồn cuối bao nhiêu?`,
        ),
        count(r.extra + r.n - r.checked - r.late),
        count(r.extra + r.n - r.checked),
        count(r.n - r.checked - r.late),
        count(r.extra + r.n + r.late),
      ),
    hard: (r: ExamRow) =>
      both(
        intro(
          r,
          `For one approved scenario, intake takes ${r.extra} minutes, waiting before review takes ${r.checked}, and independent review takes ${r.late}. A proposed change removes the review without replacing its mandatory control. Select total time and the correct disposition.`,
          `Trong một tình huống đã duyệt, tiếp nhận ${r.extra} phút, chờ xét ${r.checked}, xét độc lập ${r.late}. Phương án mới bỏ bước xét mà không thay điều kiện bắt buộc. Chọn tổng thời gian và cách xử lý.`,
        ),
        time(r.extra + r.checked + r.late),
        t(
          "Reject the new route as proposed even if it is faster.",
          "Không chấp nhận luồng mới theo đề xuất dù nhanh hơn.",
        ),
        time(r.extra + r.late),
        t(
          "Adopt whenever average waiting time drops.",
          "Áp dụng hễ thời gian chờ trung bình giảm.",
        ),
      ),
  },
  feasibility: {
    easy: (r: ExamRow) =>
      one(
        intro(
          r,
          `Continuing costs ${r.checked} million VND next year. Replacement costs ${r.n} plus a future exit fee of ${r.extra}, in the same units and year. Last year's unrecoverable setup was ${r.late}. What is the incremental cost?`,
          `Giữ cách cũ tốn ${r.checked} triệu năm tới. Thay mới tốn ${r.n}, thêm phí rời hợp đồng ${r.extra} cùng đơn vị, cùng kỳ. Khoản thiết lập ${r.late} triệu năm trước không thu hồi được. Chi phí tăng thêm là bao nhiêu?`,
        ),
        money(r.n + r.extra - r.checked),
        money(r.n - r.checked),
        money(r.n + r.extra - r.checked + r.late),
        money(r.n + r.extra),
      ),
    hard: (r: ExamRow) => {
      const peak = 2 * r.n + r.extra,
        regular = r.checked;
      const mean = (3 * regular + peak) / 4;
      const cap = Math.ceil(mean) + 1;
      const meanLabel = (n: number) =>
        t(
          `Expected work: ${n} minutes.`,
          `Công kỳ vọng: ${String(n).replace(".", ",")} phút.`,
        );
      return both(
        intro(
          r,
          `Ordinary and peak demands may occur as two joint states. The ordinary state needs ${regular} minutes with probability 75%; the peak needs ${peak} with probability 25%. There are ${cap} staffed minutes. Choose the expected work and overload probability.`,
          `Nhu cầu thường và cao điểm tạo hai tình huống kết hợp. Thường cần ${regular} phút với xác suất 75%; cao điểm cần ${peak} với xác suất 25%. Có ${cap} phút công. Chọn công kỳ vọng và xác suất quá tải.`,
        ),
        meanLabel(mean),
        t("Overload probability is 25%.", "Xác suất quá tải 25%."),
        meanLabel((regular + peak) / 2),
        t(
          "Overload probability is zero because the mean fits.",
          "Xác suất quá tải bằng 0 vì trung bình còn đủ công.",
        ),
      );
    },
  },
  planning: {
    easy: (r: ExamRow) =>
      one(
        intro(
          r,
          `One analyst spends ${r.n} minutes preparing, ${r.checked} doing each of two observations and ${r.extra} per observation making notes. How many person-minutes of analyst effort is that?`,
          `Một người chuẩn bị ${r.n} phút, hai lượt quan sát mỗi lượt ${r.checked} và ghi chép mỗi lượt ${r.extra}. Tổng phút công phân tích là bao nhiêu?`,
        ),
        units(r.n + 2 * (r.checked + r.extra), "person-minutes", "phút công"),
        units(r.n + 2 * r.checked, "person-minutes", "phút công"),
        units(r.n + r.checked + r.extra, "person-minutes", "phút công"),
        units(r.n + 2 * r.checked + 3 * r.extra, "person-minutes", "phút công"),
      ),
    hard: (r: ExamRow) => {
      const a = 1 + (r.late % 3),
        b = a + 2;
      const day = (x: number) =>
        t(`Earliest approval: day ${x}.`, `Duyệt sớm nhất: ngày ${x}.`);
      return both(
        intro(
          r,
          `One input is ready at the end of day ${a}, the other at the end of day ${b}. The account owner can approve only at the start of days ${b} or ${b + 2}. An unrelated template is ready earlier. Choose the approval day and how to plan independent work.`,
          `Một đầu vào sẵn cuối ngày ${a}, đầu kia cuối ngày ${b}. Người có quyền chỉ duyệt đầu ngày ${b} hoặc ${b + 2}. Biểu mẫu không liên quan đã có trước. Chọn ngày duyệt và cách xếp việc độc lập.`,
        ),
        day(b + 2),
        t(
          "Continue the independent template work without treating it as a prerequisite.",
          "Tiếp tục phần mẫu độc lập, không biến nó thành điều kiện bắt buộc.",
        ),
        day(b),
        t(
          "Delay all parts even if they do not depend on approval.",
          "Hoãn mọi phần dù không phụ thuộc phê duyệt.",
        ),
      );
    },
  },
  "change-control": {
    easy: (r: ExamRow) =>
      one(
        intro(
          r,
          `The accepted v1 notice rule requires ${r.extra} working days. The live service violates that rule. An unapproved v2 would shorten it. Which version is the reference for a defect report?`,
          `Quy tắc v1 đã chốt yêu cầu ${r.extra} ngày làm việc. Dịch vụ đang chạy vi phạm. Nháp v2 chưa duyệt định rút hạn. Dùng bản nào làm mốc báo lỗi?`,
        ),
        t(
          "The effective v1 for the affected case.",
          "Bản v1 đang hiệu lực với hồ sơ đó.",
        ),
        t(
          "The newest draft regardless of approval.",
          "Nháp mới nhất dù chưa duyệt.",
        ),
        t(
          "No reference is needed for defect classification.",
          "Không cần mốc để phân loại lỗi.",
        ),
        t("The tester's preferred time limit.", "Thời hạn người kiểm thích."),
      ),
    hard: (r: ExamRow) =>
      both(
        intro(
          r,
          `Change ${r.id} affects a deadline field linked to a notice test; an independent approval rule has no shown link. A department wants to deploy from next Monday only for new cases. Select both defensible steps.`,
          `Đổi ${r.id} chạm trường hạn có liên kết đến ca kiểm thông báo; quy tắc duyệt độc lập chưa thấy liên kết. Phòng đề nghị áp từ thứ Hai tới, chỉ cho hồ sơ mới. Chọn hai bước có căn cứ.`,
        ),
        t(
          "Review the linked notice test and preserve unrelated controls unless other impact is established.",
          "Xem ca kiểm thông báo và giữ điều kiện không liên quan nếu chưa xác định tác động khác.",
        ),
        t(
          "Seek a versioned decision and test one old and one new case around the boundary.",
          "Xin quyết định đúng phiên bản và thử một hồ sơ cũ, một hồ sơ mới qua mốc.",
        ),
        t(
          "Rewrite all historical records to use the new date.",
          "Đổi mọi hồ sơ lịch sử theo mốc mới.",
        ),
        t(
          "Skip the notice test because only a data field changes.",
          "Bỏ ca thông báo vì chỉ đổi trường dữ liệu.",
        ),
      ),
  },
  elicitation: {
    easy: (r: ExamRow) =>
      one(
        intro(
          r,
          "A policy says to send a notice, but one operational export is blank. Which source most directly checks whether the value was entered for that case?",
          "Quy định yêu cầu gửi báo, nhưng một dòng tệp xuất trống. Nguồn nào kiểm trực tiếp giá trị đã được ghi ở hồ sơ đó hay chưa?",
        ),
        t(
          "The matched original event or decision record.",
          "Bản ghi sự kiện hoặc quyết định gốc ghép đúng mã.",
        ),
        t("A general preference poll.", "Phiếu hỏi sở thích chung."),
        t("The current screen template alone.", "Chỉ mẫu màn hình hiện tại."),
        t(
          "A verbal claim from a different cohort.",
          "Lời kể về một nhóm khác.",
        ),
      ),
    hard: (r: ExamRow) =>
      both(
        intro(
          r,
          `An export shows ${r.n} cases; ${r.checked} have matched receipt evidence and ${r.late} of the matched cases exceeded the time target. A focus group thinks every case is slow. Choose a defensible metric and follow-up.`,
          `Tệp có ${r.n} hồ sơ; ${r.checked} ghép được xác nhận và ${r.late} trong số ghép được vượt mục tiêu. Nhóm thảo luận cho rằng ca nào cũng chậm. Chọn cách đo và việc cần kiểm tiếp.`,
        ),
        t(
          `Show ${r.late}/${r.checked} among verified cases and report coverage separately.`,
          `Báo ${r.late}/${r.checked} trong số đã kiểm, kèm độ bao phủ riêng.`,
        ),
        t(
          "Investigate unmatched IDs and compare comparable channels without treating group opinions as counts.",
          "Tìm mã chưa khớp, so các kênh tương đương và không đổi ý kiến nhóm thành số đếm.",
        ),
        t(
          `Report ${r.late}/${r.n} as the true service-wide rate without caveat.`,
          `Báo ${r.late}/${r.n} là tỷ lệ thật toàn dịch vụ không kèm giới hạn.`,
        ),
        t(
          "Replace every missing outcome with the opinion from the discussion.",
          "Thay mỗi kết quả thiếu bằng ý kiến trong buổi thảo luận.",
        ),
      ),
  },
  prototyping: {
    easy: (r: ExamRow) =>
      one(
        intro(
          r,
          "What can a paper prototype directly test in a notice redesign?",
          "Mẫu giấy có thể kiểm trực tiếp điều gì khi sửa thông báo?",
        ),
        t(
          "Whether a participant interprets the shown state as intended.",
          "Người thử có hiểu đúng trạng thái được hiện không.",
        ),
        t(
          "Whether production receipt logs persist after restart.",
          "Sổ nhận bản thật có còn khi khởi động lại không.",
        ),
        t(
          "Whether the external receiver meets an uptime target.",
          "Bên nhận bên ngoài có đạt mục tiêu thời gian hoạt động không.",
        ),
        t(
          "Whether keyboard focus actually moves between deployable controls.",
          "Vị trí chọn bằng phím có thực sự đi qua các nút bản chạy không.",
        ),
      ),
    hard: (r: ExamRow) => {
      const assisted = Math.min(r.late, r.n - r.checked - 1);
      return both(
        intro(
          r,
          `There were ${r.n} valid task attempts: ${r.checked} succeeded unassisted and ${assisted} additional attempts succeeded with a prompt. Some users could not identify errors without a mouse. Choose a supported success measure and a separate follow-up.`,
          `Có ${r.n} lượt hợp lệ: ${r.checked} lượt tự làm xong và ${assisted} lượt nữa chỉ xong sau khi được gợi ý. Một số người không nhận ra lỗi nếu không dùng chuột. Chọn cách tính tỷ lệ có căn cứ và phép kiểm cần làm thêm.`,
        ),
        t(
          `Independent success is ${r.checked}/${r.n}.`,
          `Tự đạt là ${r.checked}/${r.n}.`,
        ),
        t(
          "Retest error identification and recovery with keyboard-only interaction.",
          "Thử lại nhận biết và sửa lỗi chỉ bằng bàn phím.",
        ),
        t(
          `Independent success is ${r.checked + assisted}/${r.n}.`,
          `Tỷ lệ tự làm xong là ${r.checked + assisted}/${r.n}.`,
        ),
        t(
          "Count all prompt-assisted cases as proof of accessible recovery.",
          "Lấy mọi ca có trợ giúp làm bằng chứng sửa lỗi tiếp cận được.",
        ),
      );
    },
  },
  validation: {
    easy: (r: ExamRow) =>
      one(
        intro(
          r,
          `A specification is internally consistent and tests reproduce it, but the outcome does not answer the claimant's question. Which activity was not demonstrated?`,
          `Yêu cầu viết nhất quán, ca kiểm tái hiện được, nhưng kết quả không trả lời câu hỏi người nộp. Hoạt động nào chưa được chứng minh?`,
        ),
        t(
          "Validation against the underlying stakeholder need.",
          "Xác nhận yêu cầu theo nhu cầu gốc.",
        ),
        t(
          "A successful execution of the specified test.",
          "Chạy đúng ca kiểm đã nêu.",
        ),
        t(
          "A consistency check on the wording.",
          "Đối chiếu tính nhất quán của nội dung.",
        ),
        t(
          "Retention of the observed result within that test.",
          "Giữ kết quả quan sát trong lần kiểm đó.",
        ),
      ),
    hard: (r: ExamRow) =>
      both(
        intro(
          r,
          `The event log for one case has a failed attempt at minute ${r.extra}, a successful notice at ${r.extra + r.late}, and a successful retry ${r.checked} minutes later. The requirement shows the first success and the audit must preserve all attempts. Choose the correct display and storage behavior.`,
          `Sổ một hồ sơ có lượt lỗi phút ${r.extra}, báo thành công phút ${r.extra + r.late}, gửi lại thành công sau thêm ${r.checked} phút. Yêu cầu hiện thành công đầu tiên và lịch sử phải giữ đủ lượt. Chọn cách hiện và lưu đúng.`,
        ),
        t(
          `Display minute ${r.extra + r.late}.`,
          `Hiện phút ${r.extra + r.late}.`,
        ),
        t(
          "Retain each event with its own key and the original claim ID.",
          "Giữ từng lượt có mã riêng và mã hồ sơ gốc.",
        ),
        t(
          `Display minute ${r.extra + r.late + r.checked}.`,
          `Hiện phút ${r.extra + r.late + r.checked}.`,
        ),
        t(
          "Retain only the last successful notice.",
          "Chỉ giữ lượt thành công cuối.",
        ),
      ),
  },
} satisfies Record<
  string,
  {
    easy: (r: ExamRow) => ReturnType<typeof one>;
    hard: (r: ExamRow) => ReturnType<typeof both>;
  }
>;
