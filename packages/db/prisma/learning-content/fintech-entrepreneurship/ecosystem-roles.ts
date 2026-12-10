import { fintechLesson, source, sources, t } from "./model";

export const ecosystemRoles = [
  fintechLesson({
    key: "map-a-payment-to-the-party-responsible-for-each-step",
    title: t(
      "Map who handles money, records and customer issues",
      "Vẽ luồng để biết ai giữ tiền, ai giữ chứng từ và ai xử lý khiếu nại",
    ),
    concept: t(
      "A payment interface, a payment service provider, a settlement participant and a reconciliation tool may all appear in one journey. A single firm may perform several roles, but the roles are not interchangeable. A ledger records entries; it does not prove the firm receiving a copy owns the funds. The most useful map shows both the movement of money and the movement of information, with responsibility for unresolved cases.",
      "Một hành trình thanh toán có thể có giao diện, nhà cung cấp dịch vụ thanh toán, bên tham gia quyết toán và công cụ đối soát. Một đơn vị có thể kiêm nhiều vai nhưng các vai không giống nhau. Sổ giao dịch ghi bút toán; nhận được bản sao sổ không chứng minh bên nhận sở hữu tiền. Sơ đồ hữu ích phải có cả luồng tiền lẫn luồng thông tin, và chỉ ra ai xử lý việc còn vướng.",
    ),
    method: t(
      "List each actor, what it receives, what it produces, and which balance it can change. Draw one arrow for verified movement of funds and a different arrow for notifications or records. Write the evidence required at each hand-off. For an exception, identify who can check, explain and correct it; do not infer that the company showing the message can reverse an external transfer.",
      "Liệt kê từng bên nhận gì, tạo ra gì và có thể thay đổi số dư nào. Dùng một kiểu mũi tên cho tiền đã xác minh, kiểu khác cho thông báo hoặc chứng từ. Ghi bằng chứng cần có ở mỗi bước bàn giao. Khi có sai lệch, xác định ai đủ quyền kiểm, giải thích và sửa; đừng suy đơn vị hiện thông báo có thể đảo giao dịch ở bên khác.",
    ),
    worked: t(
      "At a shop's checkout, the customer's payment is accepted by provider P. P marks it approved and later sends the shop a net payout. The shop's bank posts a credit. Sổ Quầy imports P's report and the bank entry to flag mismatches. Sổ Quầy can explain why its match failed and correct its own records, but it cannot send or reverse P's payout in this setup. P needs to trace a missing payout; the bank can confirm what posted to the shop's account. A file sent to Sổ Quầy is information, not another transfer.",
      "Tại quầy, nhà cung cấp P nhận yêu cầu thanh toán của khách. P ghi đã duyệt rồi chuyển số tiền ròng cho quầy. Ngân hàng của quầy ghi có. Sổ Quầy nhập bảng kê P và dòng sao kê để đánh dấu không khớp. Sổ Quầy có thể giải thích vì sao ghép thất bại và sửa bản ghi của mình, nhưng trong cách bố trí này không thể chuyển hay đảo khoản chi của P. Khoản chưa thấy về cần P truy vết; ngân hàng xác nhận tiền đã ghi có. Gửi tệp cho Sổ Quầy là gửi thông tin, không phải chuyển tiền lần nữa.",
    ),
    variation: t(
      "If an app later transmits a payment instruction through a partner, add that activity explicitly and verify the delegation and customer-facing responsibilities. Do not assume the old read-only analysis still describes the product. These are operational roles; actual permissions and legal responsibilities depend on the applicable agreements.",
      "Nếu sau này ứng dụng gửi lệnh thanh toán qua đối tác, bổ sung đúng hoạt động đó và kiểm phạm vi được giao cùng trách nhiệm với khách. Không mặc định mô tả chỉ đọc ban đầu còn đúng. Bài này nói về vai trò vận hành; quyền và trách nhiệm pháp lý còn tùy văn bản áp dụng.",
    ),
    practice: [
      t(
        "A booking app sends an invoice link. Provider Q processes the payment and publishes a batch report. A bank receives the batch payout for the merchant. A spreadsheet tool reads both files. The report says the batch is marked sent, but no bank credit is visible. Draw a funds arrow and two information arrows, identify the unsettled claim, and name which actor can provide the next piece of evidence.",
        "Ứng dụng đặt chỗ gửi liên kết hóa đơn. Nhà cung cấp Q xử lý thanh toán, xuất báo cáo theo lô. Ngân hàng nhận tiền lô cho bên bán. Công cụ bảng tính đọc hai tệp. Báo cáo ghi đã gửi lô nhưng chưa thấy ghi có ngân hàng. Vẽ một mũi tên tiền và hai mũi tên thông tin, chỉ ra điều chưa xác minh và ai cung cấp được bằng chứng tiếp.",
      ),
      t(
        "The provider-to-merchant-bank batch leg is the proposed funds arrow, dashed until corroborated by the bank credit. The provider report and the account statement flowing to the spreadsheet are information. The claim not yet verified is receipt by the merchant. Ask Q for the dated payout reference and the bank for the corresponding posted credit; check currency and cutoff. The spreadsheet cannot prove receipt merely by importing the report.",
        "Mũi tên tiền là từ Q tới tài khoản bên bán, nên vẽ nét đứt đến khi có ghi có xác nhận. Báo cáo Q và sao kê đi vào bảng tính là thông tin. Chưa xác minh bên bán đã nhận. Xin Q mã chi trả có ngày, đối chiếu khoản ghi có tương ứng từ ngân hàng, kiểm loại tiền và thời điểm chốt. Chỉ nhập báo cáo không chứng minh tiền đã về.",
      ),
    ],
    reading: source(
      sources.payments,
      "BIS CPMI glossary: payment, clearing and settlement",
      t(
        "Use the institutional definitions to distinguish a record hand-off from the movement of funds.",
        "Dựa vào định nghĩa để tách bàn giao chứng từ khỏi chuyển tiền.",
      ),
    ),
    check: [
      t(
        "A dashboard reads data from two organizations and shows a red mismatch. What is the supported interpretation?",
        "Bảng theo dõi đọc dữ liệu hai bên và báo một chênh lệch màu đỏ. Kết luận nào có căn cứ?",
      ),
      t(
        "The matching rules detected inconsistent records; they have not shown where the funds are.",
        "Quy tắc ghép thấy chứng từ không khớp; chưa xác định được tiền đang ở đâu.",
      ),
      t(
        "The dashboard has reversed the payment.",
        "Bảng theo dõi đã đảo giao dịch.",
      ),
      t(
        "The merchant has received less cash by exactly the gross transaction value.",
        "Chủ quầy đã nhận thiếu đúng bằng giá trị gộp của giao dịch.",
      ),
    ],
    explanation: t(
      "A reconciliation alert describes evidence relative to matching criteria. Money movement must be verified from the responsible financial records.",
      "Cảnh báo đối soát mô tả chứng từ theo tiêu chí ghép. Tiền đã chuyển hay chưa cần xác minh bằng hồ sơ của bên có trách nhiệm.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "separate-an-investment-quote-from-execution",
    title: t(
      "A quote, an order and a completed trade are different events",
      "Giá hiển thị, lệnh đặt và giao dịch đã khớp là ba việc khác nhau",
    ),
    concept: t(
      "Research provides information or analysis. A quote describes a possible price and typically has a time and available size. An order is an instruction with terms. Execution confirms the quantity traded at actual prices; settlement is a later step that completes the relevant delivery and payment obligations. An app that displays market information need not be the broker, execution venue or custodian.",
      "Nghiên cứu cung cấp thông tin hoặc phân tích. Báo giá cho biết một mức giá có thể giao dịch, thường gắn với thời điểm và khối lượng. Lệnh là chỉ thị kèm điều kiện. Khớp lệnh xác nhận số lượng đã giao dịch với giá thực tế; quyết toán là bước sau để hoàn tất nghĩa vụ giao tài sản và trả tiền. Ứng dụng hiện thông tin không nhất thiết là bên môi giới, nơi khớp lệnh hay bên lưu ký.",
    ),
    method: t(
      "Draw the sequence from displayed information to accepted instruction, executions and settlement. Keep order quantity, executed quantity and remaining quantity separate. Where multiple prices appear, calculate trade value from each confirmed fill and sum it; divide by executed quantity for the weighted average price. Add explicit fees only when estimating total cash cost. A pending balance is not a confirmed final statement.",
      "Vẽ từ thông tin hiển thị đến lệnh đã nhận, từng lượt khớp và quyết toán. Ghi riêng lượng đặt, lượng khớp và số còn lại. Nếu có nhiều mức giá, lấy giá nhân lượng của từng lượt khớp đã xác nhận rồi cộng; chia cho lượng đã khớp để tính giá bình quân gia quyền. Chỉ cộng phí khi tính tổng tiền phải chi. Số đang chờ chưa phải sao kê cuối đã xác nhận.",
    ),
    worked: t(
      "A trainee sees an indicative quote of 20,000 VND and submits an order for 100 units. The broker confirms 40 at 20,200 and 30 at 20,400; the remaining 30 are not filled. Executed value is 808,000 + 612,000 = 1,420,000 VND, at an average of about 20,286 VND for the 70 units. A stated fee of 8,000 VND makes the modeled cash total for these fills 1,428,000 VND. Do not report 100 units bought or claim settlement solely from the execution fills.",
      "Người học thấy giá tham khảo 20.000 đồng và đặt 100 đơn vị. Bên môi giới xác nhận khớp 40 ở giá 20.200 và 30 ở giá 20.400; 30 chưa khớp. Giá trị đã khớp là 808.000 + 612.000 = 1.420.000 đồng, giá bình quân khoảng 20.286 đồng cho 70 đơn vị. Nếu phí là 8.000 đồng, tổng tiền dự kiến cho số đã khớp là 1.428.000 đồng. Không báo đã mua 100 đơn vị hoặc đã quyết toán chỉ dựa vào báo khớp.",
    ),
    variation: t(
      "Some tools show an alert such as 'sent' before receiving the broker status. Treat that as application evidence only. If order terms allow cancellation, still check whether additional fills occurred before cancellation was confirmed.",
      "Có công cụ hiện ‘đã gửi’ trước khi nhận trạng thái môi giới. Đó mới là bằng chứng ở ứng dụng. Nếu lệnh được phép hủy, vẫn cần kiểm có lượt khớp thêm trước khi xác nhận hủy không.",
    ),
    practice: [
      t(
        "A synthetic order requests 90 units after displaying 30,000 VND. The broker confirms 25 at 30,200 and 45 at 30,400. There is one 12,000 VND fee for the posted fills; the remaining units are pending. Report the executed quantity, unfilled quantity, weighted price before fees and total modeled cost. What record would confirm actual settlement?",
        "Lệnh giả lập đặt 90 đơn vị sau khi thấy giá 30.000 đồng. Bên môi giới xác nhận khớp 25 ở 30.200 và 45 ở 30.400. Các lượt khớp có một khoản phí 12.000 đồng, phần còn lại đang chờ. Tính lượng khớp, lượng chưa khớp, giá bình quân chưa phí và tổng tiền dự kiến. Hồ sơ nào xác nhận đã quyết toán?",
      ),
      t(
        "Seventy fill and twenty remain. Executed value is 755,000 + 1,368,000 = 2,123,000 VND. Divide by 70 for about 30,329 VND per unit. Including the stated fee gives 2,135,000 VND. Use the dated settlement record confirming the movement of cash and the asset, not the original quote or submitted order size.",
        "Đã khớp 70, còn 20. Giá trị khớp là 755.000 + 1.368.000 = 2.123.000 đồng. Chia 70 được khoảng 30.329 đồng mỗi đơn vị. Cộng phí đã nêu được 2.135.000 đồng. Dùng hồ sơ quyết toán có ngày xác nhận chuyển tiền và tài sản, không dùng báo giá ban đầu hay lượng đặt.",
      ),
    ],
    reading: source(
      "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order",
      "Investor.gov: Executing an Order",
      t(
        "Identify why an indicative price cannot substitute for a fill. The source explains US market examples, not rules for this synthetic order.",
        "Xác định vì sao giá tham khảo không thay được xác nhận khớp. Nguồn dùng ví dụ thị trường Hoa Kỳ, không quy định lệnh giả lập này.",
      ),
    ),
    check: [
      t(
        "An order for 50 units shows only one confirmed fill for 20. What should the ledger report before further evidence arrives?",
        "Lệnh 50 đơn vị chỉ có một lượt xác nhận khớp 20. Trước khi có bằng chứng khác, sổ nên ghi gì?",
      ),
      t(
        "Twenty units executed; the remaining thirty are not confirmed as filled.",
        "Đã khớp 20; 30 còn lại chưa xác nhận khớp.",
      ),
      t(
        "All 50 units settled because the order was submitted.",
        "Cả 50 đã quyết toán vì đã gửi lệnh.",
      ),
      t(
        "No units executed because the order is not complete.",
        "Không có đơn vị nào khớp vì lệnh chưa xong.",
      ),
    ],
    explanation: t(
      "An order may fill in parts. Preserve the actual fills and the status of what remains.",
      "Lệnh có thể khớp từng phần. Ghi đúng phần đã khớp và trạng thái phần còn lại.",
    ),
    minutes: 23,
    workshop: true,
  }),
];
