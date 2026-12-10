import { fintechCapstoneId } from "../../../../../apps/web/sites/learn/lib/projectRules";
import { fintechPractice } from "./model";

// Authoring draft. Leave the project out of provisioning until the full course is ready.
export const fintechCapstoneDraft = {
  id: fintechCapstoneId,
  type: "PROJECT" as const,
  title: "A financing decision for Xưởng Sổ",
  titleVi: "Quyết định gọi vốn và thử tín dụng cho Xưởng Sổ",
  estimatedMinutes: 150,
  content: `## Your assignment

Xưởng Sổ is a fictional tool for small print shops that check whether deposits and balance payments match their print orders. Its software checks records; it does not transfer money. A lending partner has a separate experimental portfolio. Write a short investor brief and a separate appendix for that partner's risk reviewer. Support one recommendation about the software pilot and a separate decision about new credit commitments. Use a spreadsheet; no programming is required.

## Stage 1: Evidence and customer promise

The team invited 15 independent shop owners and 12 branch clerks to demonstrations using synthetic orders. Nine owners and six clerks started; six owners and five clerks completed the match independently. Three owners paid a one-time 100,000 VND setup fee each. No branch bought anything; headquarters, not the clerks, controls purchasing and approves file access. No participant has reached a renewal date. Owners now check bank messages against a paper job register. Clerks export records from the branch order system, but the group has not observed the headquarters approval process. The same non-exclusive supplier newsletter is how both groups heard about the demo.

1. Build a nine-box Lean Canvas for independent shops. Mark the assumptions about price, delivery cost, and any durable advantage. Use evidence only for claims it can support. Calculate independent completion among starters for both groups and describe the payment evidence in a way that an investor could check. Do not extrapolate the branch clerks' behavior into centralized purchases.
2. Propose one testable improvement over the paper workflow. Identify the measure, eligible group, period and a condition that must not get worse. Specify whose permission is needed before real records can be used. Explain why a second canvas may be needed for the branches.

## Stage 2: Size and compare the funding

Use [the capstone funding inputs](${fintechPractice}/capstone-funding.csv), in VND. The full-plan outflows column already includes the scope-expansion column; do not add that column a second time. The optional work would add a second order-file source. It is not needed for a one-source checkpoint. Open with 52 million VND of spendable cash and maintain at least 18 million at each week end. Assume any new launch capital arrives at the start, with no fees, unless an offer states otherwise. The spreadsheet receipts refer to future cash collections: do not add the three completed setup payments again.

3. Report the four closing balances without funding, their lowest point and the smallest initial raise for three cases: base with the full plan, downside with the full plan, and downside with all expansion work deferred. Compare Option A, 40 million VND at the start for new shares, with Option B, 25 million at the start and 30 million conditional on a review after week 4. Recommend the offer and scope you would consider, or name terms that must change. Do not infer ownership percentage or governance rights without terms.
4. Define one observable checkpoint for the recommended scope and a condition for stopping. Explain why a sufficient amount at weekly cutoffs still does not prove every daily bill can be paid.

## Stage 3: Make an independent credit decision

Use [the capstone credit portfolio](${fintechPractice}/capstone-portfolio.csv). Each row is one outstanding credit exposure. The two cohorts are exactly 30 and 16 days old. Use only the day-30 cohort to measure payment outcomes. Keep unresolved outcomes in the original denominator for bounds, but out of the denominator for the rate among known statuses. Use all outstanding amounts for the exposure share dependent on the shared buyer.

5. Compute coverage, observed late rate, full-cohort bounds and the shared-buyer exposure share. The fictional partner pauses new commitments if coverage is below 80%, observed lateness is above 30%, or the shared-buyer share is above 45%. Treat the tests separately. State which controls act, what still happens for existing customers, and what must be verified before an independent reviewer can consider restart.
6. Recompute the four measures after a new verified receipt changes F03's day-30 status from unresolved to on time. For this sensitivity check, the exposure snapshot remains unchanged. Keep the original source files and day-30 roster. Check whether this one correction actually clears every trigger. Document the evidence and date you would retain.

## Submit

Submit two PDFs: the investor brief and the risk and calculation appendix. In the appendix, explain the decisions for the lending partner, show denominators, and include before-and-after tables with units. Include a small table of inputs, cell references and formulas as selectable text so the reviewer can recreate your spreadsheet and change one assumption. Distinguish evidence, assumptions, and authorization. The instructor grades the customer and test plan, cash and financing, portfolio reconciliation, decision and restart rule, and reproducibility (two points each).`,
  contentVi: `## Nhiệm vụ

Xưởng Sổ là công cụ giả định cho các cơ sở in nhỏ, giúp đối chiếu tiền đặt cọc và tiền còn lại với đơn in. Phần mềm chỉ so hồ sơ, không chuyển tiền. Một đối tác cho vay quản lý danh mục thử riêng. Viết bản đề xuất ngắn cho nhà đầu tư và phụ lục riêng cho người rà rủi ro của đối tác. Đưa ra một đề xuất cho đợt thử phần mềm và một quyết định riêng về cam kết tín dụng mới. Dùng bảng tính, không cần lập trình.

## Phần 1: Bằng chứng và giá trị dành cho khách

Nhóm mời 15 chủ cơ sở độc lập và 12 nhân viên chi nhánh xem trình diễn trên đơn giả lập. Có chín chủ cơ sở và sáu nhân viên bắt đầu; sáu chủ và năm nhân viên tự đối chiếu xong. Ba chủ trả phí cài đặt một lần, mỗi người 100.000 đồng. Không chi nhánh nào mua; trụ sở mới quyết định mua và duyệt quyền dùng tệp. Chưa khách nào đến kỳ gia hạn. Chủ cơ sở hiện so thông báo ngân hàng với sổ đơn giấy. Nhân viên xuất hồ sơ từ hệ thống đơn của chi nhánh, nhưng nhóm chưa quan sát cách trụ sở phê duyệt. Cả hai nhóm biết đến buổi thử qua bản tin của nhà cung cấp, một kênh không độc quyền.

1. Lập Lean Canvas chín ô cho nhóm độc lập. Đánh dấu giả định về giá, chi phí cung cấp và lợi thế khó sao chép. Chỉ dùng bằng chứng cho điều nó thực sự hỗ trợ. Tính tỷ lệ tự hoàn thành trong số bắt đầu của từng nhóm và mô tả khoản đã thu sao cho nhà đầu tư có thể kiểm tra. Không suy từ thao tác của nhân viên sang việc mua tập trung.
2. Đề xuất một cải tiến có thể kiểm so với cách ghi sổ giấy. Nêu chỉ số, nhóm đủ điều kiện, thời gian thử và một điều không được xấu đi. Xác định cần ai chấp thuận trước khi dùng hồ sơ thật. Giải thích vì sao nhóm chi nhánh có thể cần bản Lean Canvas riêng.

## Phần 2: Tính nhu cầu vốn và so đề nghị

Dùng [dữ liệu gọi vốn của đồ án](${fintechPractice}/capstone-funding.csv), đơn vị đồng. Cột tổng chi là chi phí phương án đầy đủ và đã gồm cột mở rộng, không cộng cột mở rộng lần nữa. Phần mở rộng thêm nguồn tệp đơn thứ hai; không cần cho mốc chỉ thử một nguồn. Đầu kỳ có 52 triệu đồng được dùng và phải giữ ít nhất 18 triệu cuối mỗi tuần. Nếu đề nghị không ghi khác, giả sử nhận vốn mới ngay đầu kỳ và không mất phí. Các dòng tiền thu trong bảng là dự kiến tương lai: không cộng lại ba khoản phí cài đặt đã thu.

3. Báo bốn số dư cuối tuần khi chưa có vốn mới, số dư thấp nhất và số vốn đầu kỳ tối thiểu cho ba trường hợp: cơ sở đủ phạm vi, bất lợi đủ phạm vi, bất lợi hoãn hết phần mở rộng. So A, nhận 40 triệu ngay đầu kỳ qua phát hành cổ phần mới, với B, nhận 25 triệu ngay và có thể nhận thêm 30 triệu sau khi rà đạt ở cuối tuần 4. Nêu đề nghị và phạm vi có thể cân nhắc, hoặc điều khoản cần đổi. Chưa có điều khoản thì không suy tỷ lệ vốn hay quyền quyết định.
4. Nêu một cột mốc có thể quan sát cho phạm vi đã chọn và điều kiện phải dừng. Giải thích vì sao đủ tiền cuối tuần chưa chứng minh mọi hóa đơn trong tuần đều trả đúng hạn.

## Phần 3: Ra quyết định tín dụng độc lập

Dùng [danh mục tín dụng của đồ án](${fintechPractice}/capstone-portfolio.csv). Mỗi dòng là một khoản còn dư nợ. Hai nhóm giải ngân đã được đúng 30 ngày và 16 ngày. Chỉ dùng nhóm 30 ngày để đo tình trạng trả nợ. Giữ khoản chưa rõ trong mẫu số nhóm gốc khi tính cận, nhưng không đưa vào mẫu số của tỷ lệ chậm trong số đã rõ. Khi tính tỷ trọng phụ thuộc bên mua chung, dùng toàn bộ số dư còn lại.

5. Tính tỷ lệ có dữ liệu, tỷ lệ chậm trong số đã rõ, hai cận cho toàn nhóm và tỷ trọng dư nợ phụ thuộc bên mua chung. Đối tác giả định dừng cam kết mới nếu độ phủ dưới 80%, tỷ lệ chậm quan sát trên 30% hoặc tỷ trọng phụ thuộc bên mua vượt 45%. Xét riêng từng điều kiện. Nêu điều kiện nào buộc dừng, việc gì vẫn phải làm cho khách đang vay, và phải xác minh gì trước khi người rà độc lập cân nhắc cho mở lại.
6. Tính lại bốn chỉ số sau khi có biên nhận được xác minh làm trạng thái của F03 tại ngày 30 chuyển từ chưa rõ sang đúng hạn. Phép kiểm độ nhạy này giữ nguyên số dư tại mốc chốt. Giữ tệp gốc và danh sách ngày 30. Kiểm xem một điều chỉnh đó có gỡ được mọi lý do dừng không. Nêu chứng từ và ngày cần lưu.

## Nộp bài

Nộp hai tệp PDF: bản đề xuất cho nhà đầu tư và phụ lục tính toán, quản trị rủi ro. Phụ lục giải thích quyết định cho đối tác, ghi rõ mẫu số và có bảng so trước, sau kèm đơn vị. Thêm bảng nhỏ ghi đầu vào, địa chỉ ô và công thức dưới dạng văn bản sao chép được để người rà có thể dựng lại bảng tính rồi đổi một giả định. Tách bằng chứng, giả định và quyền phê duyệt. Năm tiêu chí, mỗi tiêu chí hai điểm: khách hàng và kế hoạch thử, tiền và vốn, đối chiếu danh mục, quyết định và điều kiện mở lại, khả năng tính lại.`,
};
