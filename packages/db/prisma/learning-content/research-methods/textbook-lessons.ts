import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import {
  researchBookMap,
  researchExcerptPdf,
  researchExcerpts,
  researchTextbook,
  type ResearchExcerpt,
} from "./textbook";

const reading = (key: ResearchExcerpt) => {
  const { chapter, label, pages } = researchExcerpts[key];
  return p(
    `**Assigned reading:** [Chapter ${chapter}: ${label[0]}, pp. ${pages.join("–")} (English excerpt PDF)](${researchExcerptPdf(key)}). [Source](${researchTextbook.url}) · CC BY-NC-SA 3.0.`,
    `**Phần đọc:** [Chương ${chapter}: ${label[1]}, tr. ${pages.join("–")} (trích đoạn PDF tiếng Anh)](${researchExcerptPdf(key)}). [Source](${researchTextbook.url}) · CC BY-NC-SA 3.0.`,
  );
};

export const researchTextbookLessons = {
  "foundations-knowledge": {
    before: p(
      "## How the course uses the textbook\n\n" +
        researchBookMap[0] +
        "\n\n" +
        reading("process")[0],
      "## Đọc giáo trình theo trình tự nào?\n\n" +
        researchBookMap[1] +
        "\n\n" +
        reading("process")[1],
    ),
  },
  "design-comparison": {
    before: p(
      "## A comparison must stand in for an unobserved outcome\n\nThe outcome a borrower would have recorded without receiving a reminder is not observed for a borrower who actually received one. A comparison group estimates that missing outcome. Merely choosing a group with the same number of borrowers does not make it a valid stand-in: check how eligibility was determined, when the outcome was measured, and whether the groups already differed in overdue history.\n\n" +
        "| Design check | Question to ask | Evidence to collect |\n| --- | --- | --- |\n| Internal validity | Could another change explain the difference? | Assignment rule and pre-intervention outcomes |\n| Construct validity | Does the field actually measure repayment? | Ledger definition: posted payment versus scheduled debit |\n| External validity | Who is represented by this study? | Eligibility and coverage across branches |\n| Statistical conclusion validity | How precise is the estimated difference? | Sample sizes, dependence and uncertainty intervals |\n\n" +
        reading("design")[0],
      "## Nhóm so sánh dùng để ước lượng kết quả không quan sát được\n\nVới người đã nhận tin nhắc, ta không quan sát được kết quả trả nợ của chính người đó nếu không nhận tin. Nhóm so sánh giúp ước lượng kết quả còn thiếu. Hai nhóm bằng nhau về số người chưa đủ: cần xem ai đủ điều kiện tham gia, kết quả được đo khi nào, và hai nhóm có khác nhau về lịch sử quá hạn ngay từ đầu không.\n\n" +
        "| Tiêu chí | Câu hỏi cần trả lời | Bằng chứng cần có |\n| --- | --- | --- |\n| Độ giá trị nội tại | Một thay đổi khác có thể giải thích chênh lệch không? | Quy tắc phân nhóm và dữ liệu trước can thiệp |\n| Độ giá trị của phép đo | Trường dữ liệu có đo đúng việc trả nợ không? | Định nghĩa trong sổ: đã ghi nhận thanh toán hay mới hẹn trích tiền |\n| Khả năng khái quát | Nghiên cứu đại diện cho nhóm nào? | Điều kiện tham gia và phạm vi chi nhánh |\n| Độ vững của kết luận thống kê | Ước lượng chênh lệch chính xác đến đâu? | Cỡ mẫu, sự phụ thuộc giữa quan sát và khoảng bất định |\n\n" +
        reading("design")[1],
    ),
    practice: [
      p(
        "A branch sent reminders to people with at least two late payments last year. Their February late-payment rate was 18%, versus 10% among people not reminded. What should the report say, and what change in design would answer the causal question more directly?",
        "Một chi nhánh gửi tin nhắc cho người từng trả muộn ít nhất hai lần năm trước. Tỷ lệ trả muộn tháng 2 là 18%, so với 10% ở nhóm không được nhắc. Báo cáo nên kết luận gì? Đổi thiết kế thế nào để trả lời câu hỏi nhân quả trực tiếp hơn?",
      ),
      p(
        "The groups differ by 8 percentage points in the observed data. It is not evidence that reminders increased late repayment: the reminder group was selected precisely for prior lateness. Randomly assign eligible borrowers in the same prior-history group to reminder and comparison conditions, retain both groups in the analysis, and measure the same February outcome.",
        "Dữ liệu cho thấy chênh lệch 8 điểm phần trăm. Chưa thể nói tin nhắc làm tăng tỷ lệ trả muộn: nhóm nhận tin được chọn vì đã trả muộn nhiều lần. Có thể phân ngẫu nhiên người đủ điều kiện, cùng nhóm lịch sử trả muộn, vào hai nhóm có và không nhắc. Giữ cả hai nhóm khi phân tích và đo cùng một kết quả trong tháng 2.",
      ),
    ],
  },
  "measurement-validity": {
    before: p(
      "## A consistent proxy can still measure the wrong thing\n\nStart by naming the construct, the idea you want to measure. Then specify an indicator, the observation you record, and an operational rule that turns the observation into data. Reliability asks whether the rule is consistent under comparable conditions. Validity asks whether the resulting measurement is a defensible representation of the construct. Stable values across weeks do not establish validity if the indicator reflects a different process.\n\n| Level | Digital finance example |\n| --- | --- |\n| Construct | Ability to use a service independently |\n| Indicator | Whether the user completes a test transfer without assistance |\n| Operational rule | Record success only if a transfer to a test account is completed within five minutes, without a prompt |\n\n" +
        reading("measurement")[0],
      "## Đo nhất quán chưa chắc đã đo đúng\n\nTrước hết, nêu rõ khái niệm muốn đo. Sau đó chọn chỉ báo, tức điều có thể quan sát, và quy định cách ghi nhận quan sát thành dữ liệu. Độ tin cậy cho biết cách đo có cho kết quả nhất quán trong điều kiện tương đương không. Độ giá trị cho biết kết quả đo có đại diện đúng cho khái niệm không. Một chỉ số ổn định qua nhiều tuần vẫn có thể đo nhầm nếu nó chịu chi phối bởi một quá trình khác.\n\n| Tầng | Ví dụ trong tài chính số |\n| --- | --- |\n| Khái niệm | Khả năng tự sử dụng dịch vụ |\n| Chỉ báo | Người dùng có tự hoàn thành giao dịch thử không |\n| Quy tắc ghi nhận | Chỉ ghi thành công nếu chuyển tiền vào tài khoản thử trong năm phút và không được nhắc thao tác |\n\n" +
        reading("measurement")[1],
    ),
    practice: [
      p(
        "A team uses app sign-ins as its only measure of independent use. Sign-ins are stable, but staff sign in on behalf of some customers. Diagnose the problem and propose one validation check.",
        "Nhóm chỉ đếm lượt đăng nhập để đo khả năng tự sử dụng ứng dụng. Số lượt khá ổn định, nhưng nhân viên đăng nhập hộ một số khách hàng. Hãy chỉ ra vấn đề và đề xuất một cách kiểm tra phép đo.",
      ),
      p(
        "Stable counts may be reliable as login counts but are not sufficient evidence of independent use. With consent, compare the sign-in measure against an observed unassisted test transaction in a pilot, and record staff-assisted use separately.",
        "Số lượt ổn định có thể là cách đếm đăng nhập đáng tin cậy, nhưng chưa đo đúng khả năng tự thao tác. Nếu được đồng ý, đối chiếu lượt đăng nhập với kết quả giao dịch thử không có trợ giúp trong một nhóm thử nghiệm; ghi riêng những lần nhân viên thao tác hộ.",
      ),
    ],
  },
  "measurement-sampling": {
    before: p(
      "## Find who is missing before increasing sample size\n\nThe target population is the group the conclusion describes. The sampling frame is the list or mechanism from which units can actually be selected. The achieved sample excludes cases that cannot be reached or that decline. Keep these three sets distinct: a probability draw from an incomplete list can be representative of the list but still omit part of the target. Increasing the sample inside the same list reduces random variation, not the coverage gap.\n\n" +
        reading("sampling")[0],
      "## Trước khi tăng cỡ mẫu, xem ai không có cơ hội được chọn\n\nTổng thể đích là nhóm mà kết luận muốn nói đến. Khung mẫu là danh sách hay cơ chế dùng để chọn các đơn vị. Mẫu thực tế không gồm người không liên hệ được hoặc từ chối. Cần phân biệt ba tập này: chọn ngẫu nhiên từ danh sách thiếu có thể đại diện cho chính danh sách đó, nhưng vẫn bỏ sót một phần tổng thể đích. Tăng cỡ mẫu trên cùng danh sách giúp giảm dao động ngẫu nhiên, không khắc phục phần bị bỏ sót.\n\n" +
        reading("sampling")[1],
    ),
    practice: [
      p(
        "A bank invites 2,000 randomly chosen mobile app users to estimate confidence among all retail customers. It obtains 620 replies. Identify a coverage problem and a separate non-response problem.",
        "Ngân hàng mời ngẫu nhiên 2.000 người dùng ứng dụng để ước lượng mức độ tự tin của toàn bộ khách hàng cá nhân. Có 620 người trả lời. Chỉ ra một vấn đề về độ bao phủ và một vấn đề riêng do không trả lời.",
      ),
      p(
        "Customers without the app were never eligible, which is undercoverage. Among app users, the 620 respondents may differ from the 1,380 nonrespondents. An invitation list drawn from all eligible retail customers can address the first issue; compare respondent characteristics and follow up using other contact channels to investigate the second.",
        "Khách không dùng ứng dụng không có cơ hội được chọn: đó là thiếu bao phủ. Trong nhóm dùng ứng dụng, 620 người trả lời có thể khác 1.380 người không trả lời. Lấy danh sách từ toàn bộ khách cá nhân đủ điều kiện để xử lý vấn đề đầu; đối chiếu đặc điểm người trả lời và liên hệ lại qua kênh khác để tìm hiểu vấn đề thứ hai.",
      ),
    ],
  },
  "analysis-summarize": {
    before: p(
      "## Choose a denominator before comparing results\n\nA summary is a measurement decision. When reporting a proportion, note which units qualified for the denominator and which were excluded because their status was unknown. A pooled proportion uses the total numerator over the total denominator. An average of branch proportions instead gives each branch equal weight, regardless of its size. Use the method that matches the question, and report both counts so someone else can reproduce it.\n\n" +
        reading("descriptive")[0],
      "## Chọn mẫu số trước khi so sánh\n\nTóm tắt dữ liệu cũng là một quyết định đo lường. Khi báo cáo tỷ lệ, ghi rõ đơn vị nào được tính vào mẫu số và đơn vị nào bị loại vì chưa biết trạng thái. Tỷ lệ gộp bằng tổng tử số chia tổng mẫu số. Còn trung bình tỷ lệ các chi nhánh coi mỗi chi nhánh có trọng số như nhau, bất kể quy mô. Chọn cách tính theo câu hỏi nghiên cứu và công bố các số đếm để người đọc tính lại được.\n\n" +
        reading("descriptive")[1],
    ),
    practice: [
      p(
        "Branch A completed 9 of 10 applications with observed status; branch B completed 45 of 90. Five other cases have unknown outcomes. Compute the pooled known-case rate and the unweighted branch mean. State how you handled the five other cases.",
        "Chi nhánh A hoàn tất 9/10 hồ sơ có trạng thái được ghi nhận; chi nhánh B hoàn tất 45/90. Năm hồ sơ khác chưa biết kết quả. Tính tỷ lệ gộp trên hồ sơ biết trạng thái và trung bình tỷ lệ theo chi nhánh. Nêu cách xử lý năm hồ sơ còn lại.",
      ),
      p(
        "The pooled rate is (9 + 45)/(10 + 90) = 54%. The unweighted branch mean is (90% + 50%)/2 = 70%. The first answers a question about observed applications, the second about the average branch. State that five unknown cases were excluded rather than silently counting them as incomplete.",
        "Tỷ lệ gộp là (9 + 45)/(10 + 90) = 54%. Trung bình theo chi nhánh là (90% + 50%)/2 = 70%. Số đầu nói về hồ sơ biết trạng thái, số sau nói về chi nhánh trung bình. Ghi rõ đã loại năm hồ sơ chưa biết kết quả, không ngầm coi chúng là chưa hoàn tất.",
      ),
    ],
  },
} satisfies Record<
  string,
  {
    before: ReturnType<typeof p>;
    practice?: Parameters<typeof independentPractice>[0];
  }
>;
