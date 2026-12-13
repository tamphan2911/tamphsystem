import { node, p, value as v } from "../lesson-figures/model";
import { choice, multi, section as s, source, type Clinic } from "./model";

const chapter = (n: number, en: string, vi: string) =>
  source(
    p(en, vi),
    "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_" + n,
  );
export const crowdRemaining = [
  {
    key: "settlement-funnel",
    module: "crowdfunding-and-crowd-markets-platforms-and-matching",
    lesson: "textbook-participation-compatible-matches-and-settlement-v1",
    title: p(
      "Measure compatible matches and settlements with different denominators",
      "Đo tỷ lệ ghép phù hợp và tỷ lệ hoàn tất thanh toán với mẫu số riêng",
    ),
    opening: p(
      "Build a cohort of eligible requests, then follow match, payment and settlement outcomes. Identify whether matching capacity or collection is the constraint.",
      "Lập một nhóm yêu cầu đủ điều kiện rồi theo dõi ghép, thanh toán và quyết toán. Xác định giới hạn nằm ở năng lực ghép hay khâu thu tiền.",
    ),
    theory: [
      s(
        p(
          "A two-sided platform needs fit, not just activity",
          "Nền tảng hai phía cần sự phù hợp, không chỉ nhiều người tham gia",
        ),
        p(
          "More listings increase potential choice, but an eligible request still needs an available counterpart that meets price, delivery, risk or other rules. The match rate divides compatible assignments by eligible requests in a declared cohort. When one listing can serve multiple requests, count available slots rather than counting the listing once. Separate excluded requests from unmatched eligible ones.",
          "Nhiều tin đăng làm tăng lựa chọn tiềm năng, nhưng mỗi yêu cầu đủ điều kiện vẫn cần một bên còn khả năng phục vụ và đáp ứng giá, giao hàng, rủi ro hoặc quy tắc khác. Tỷ lệ ghép bằng số yêu cầu ghép phù hợp chia số yêu cầu đủ điều kiện trong nhóm quan sát đã nêu. Nếu một tin có thể phục vụ nhiều yêu cầu, đếm số suất thay vì chỉ đếm tin. Tách yêu cầu không đủ điều kiện khỏi yêu cầu hợp lệ chưa ghép được.",
        ),
      ),
      s(
        p(
          "A match is not payment or settlement",
          "Ghép thành công chưa phải đã thu và quyết toán",
        ),
        p(
          "A match may reserve capacity. Authorization confirms a payment can proceed at that point, while collection and settlement are later states. Use one durable request identifier so retries do not inflate denominators. At a declared horizon, report incomplete cases separately when they have not had enough follow-up.",
          "Ghép cặp có thể giữ chỗ. Chấp thuận thanh toán xác nhận giao dịch có thể tiếp tục ở mốc đó; thu tiền và quyết toán là các trạng thái sau. Dùng một mã yêu cầu nhất quán để lượt thử lại không làm tăng mẫu số. Ở thời hạn đã chọn, tách riêng các trường hợp chưa đủ thời gian theo dõi.",
        ),
      ),
    ],
    figure: {
      kind: "flow",
      title: p(
        "From an eligible request to settled funds",
        "Từ yêu cầu đủ điều kiện đến tiền đã quyết toán",
      ),
      caption: p(
        "Hypothetical same-cohort counts. The arrows are event order; not every request proceeds to the next stage.",
        "Số liệu giả định trên cùng một nhóm. Mũi tên chỉ thứ tự sự kiện; không phải yêu cầu nào cũng sang bước sau.",
      ),
      steps: [
        node(
          p("120 eligible", "120 yêu cầu hợp lệ"),
          p(
            "The denominator for an overall success rate.",
            "Mẫu số của tỷ lệ thành công toàn quy trình.",
          ),
        ),
        node(
          p("84 matched", "84 ghép phù hợp"),
          p(
            "Capacity and compatibility filters applied.",
            "Đã áp dụng giới hạn năng lực và điều kiện phù hợp.",
          ),
        ),
        node(
          p("72 collected", "72 đã thu tiền"),
          p(
            "Retries do not create new orders.",
            "Lượt thanh toán lại không tạo đơn mới.",
          ),
        ),
        node(
          p("66 settled", "66 đã quyết toán"),
          p(
            "Count actual settlement by the cutoff.",
            "Tính tiền quyết toán thực tế trước thời hạn.",
          ),
        ),
      ],
    },
    worked: p(
      "The match rate is 84/120 = 70%. Settlement among matched requests is 66/84 ≈ 78.6%; overall settlement is 66/120 = 55%. There are 36 unmatched eligible requests and 18 matched requests not settled by the cutoff; these groups need different follow-up.",
      "Tỷ lệ ghép là 84/120 = 70%. Tỷ lệ quyết toán trong nhóm đã ghép là 66/84 ≈ 78,6%; toàn quy trình là 66/120 = 55%. Có 36 yêu cầu hợp lệ chưa ghép và 18 yêu cầu đã ghép nhưng chưa quyết toán trước hạn; hai nhóm cần xử lý khác nhau.",
    ),
    task: p(
      "Event records show 12 retries, all belonging to six original requests, and six of the 72 collections are pending settlement. What is the settled count at the cutoff? Does the eligible denominator change?",
      "Nhật ký có 12 lượt thử lại, đều thuộc sáu yêu cầu cũ; sáu trong số 72 đơn đã thu còn chờ quyết toán. Có bao nhiêu đơn đã quyết toán trước hạn? Mẫu số yêu cầu hợp lệ có đổi không?",
    ),
    solution: p(
      "66 have settled. The eligible denominator remains 120 because retries are events, not new requests. Pending settlement is not the same as failed payment; report it separately.",
      "Có 66 đơn đã quyết toán. Mẫu số vẫn là 120 vì thử lại là sự kiện của yêu cầu cũ, không phải yêu cầu mới. Chờ quyết toán khác với thanh toán thất bại; báo cáo riêng trạng thái chờ.",
    ),
    sources: [
      chapter(
        6,
        "Advances in Crowdfunding, Ch. 6: reward-based funding",
        "Advances in Crowdfunding, Chương 6: Gọi vốn đổi phần thưởng",
      ),
    ],
    check: choice(
      p(
        "90 of 150 eligible requests are matched; 60 of those are settled. What is the match rate?",
        "90 trong 150 yêu cầu hợp lệ được ghép; 60 trong số đó đã quyết toán. Tỷ lệ ghép là bao nhiêu?",
      ),
      2,
      v("40%"),
      p("66.7%", "66,7%"),
      v("60%"),
    ),
    applied: multi(
      p(
        "Which checks keep the settlement rate interpretable across two platform cohorts?",
        "Kiểm tra nào giúp so sánh tỷ lệ quyết toán giữa hai nhóm có ý nghĩa?",
      ),
      [0, 2],
      p(
        "Follow each original request for the same time horizon.",
        "Theo dõi mỗi yêu cầu gốc trong cùng khoảng thời gian.",
      ),
      p(
        "Count each payment retry as a new eligible request.",
        "Tính mỗi lượt thử trả tiền là yêu cầu hợp lệ mới.",
      ),
      p(
        "Report unresolved settlements separately.",
        "Báo cáo riêng khoản chưa quyết toán.",
      ),
      p(
        "Use page views as the denominator for request settlement.",
        "Dùng lượt xem trang làm mẫu số cho tỷ lệ quyết toán yêu cầu.",
      ),
    ),
  },
  {
    key: "payout-reconciliation",
    module: "crowdfunding-and-crowd-markets-governance-and-controls",
    lesson: "textbook-controls-authorization-reconciliation-v1",
    title: p(
      "Authorize payouts against reconciled cash, not dashboard totals",
      "Phê duyệt chi trả theo tiền đã đối chiếu, không theo số trên bảng tổng hợp",
    ),
    opening: p(
      "Match the campaign ledger, processor batch and bank statement. Separate preventative approval from detection and resolution of discrepancies.",
      "Đối chiếu sổ chiến dịch, bảng giao dịch của đơn vị xử lý và sao kê. Phân biệt phê duyệt phòng ngừa với phát hiện và xử lý chênh lệch.",
    ),
    theory: [
      s(
        p(
          "Separate recording, review and release",
          "Tách ghi nhận, kiểm tra và giải ngân",
        ),
        p(
          "A preventive control makes a wrong payout harder, for example independent approval of changed account details before release. A detective control reveals a mismatch, such as transaction-level reconciliation across the internal ledger, processor batch and bank. A corrective control governs what happens next: pause the affected payout, document the exception and release after resolution. One control cannot replace the other two.",
          "Kiểm soát phòng ngừa làm khó việc chi sai, chẳng hạn yêu cầu người độc lập duyệt thay đổi tài khoản nhận trước khi giải ngân. Kiểm soát phát hiện tìm chênh lệch, chẳng hạn khớp từng giao dịch giữa sổ nội bộ, danh sách của bên xử lý và sao kê. Kiểm soát khắc phục quy định làm gì tiếp theo: tạm giữ khoản có vấn đề, ghi lại ngoại lệ và chỉ giải ngân sau khi xử lý. Một loại không thay được hai loại kia.",
        ),
      ),
      s(
        p(
          "Reconcile cash available, then amounts payable",
          "Đối chiếu tiền có thể dùng rồi mới xác định khoản phải trả",
        ),
        p(
          "Match on transaction and batch IDs, cut-off date and currency. Gross pledges, captured payments, refunds and fees must be kept distinct. An unreconciled amount could be timing, a fee, or an error; no reason should be assigned without evidence. Approval to pay does not manufacture cash or excuse a discrepancy. The example teaches internal control, not the legal treatment of platform money in Vietnam.",
          "Đối chiếu theo mã giao dịch, mã lô, ngày chốt và đồng tiền. Tách số cam kết, tiền đã thu, tiền hoàn và phí. Khoản chưa khớp có thể do lệch thời điểm, phí hoặc sai sót; chưa có bằng chứng thì không tự gán nguyên nhân. Chữ ký duyệt không làm tiền xuất hiện và không thay cho đối chiếu. Ví dụ chỉ dạy kiểm soát nội bộ, không diễn giải cách pháp luật Việt Nam xử lý tiền trên nền tảng.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p("A three-record payout check", "Kiểm tra chi trả bằng ba nguồn"),
      caption: p(
        "Hypothetical batch, million VND, same cut-off and currency.",
        "Lô giả định, triệu đồng, cùng ngày chốt và đồng tiền.",
      ),
      corner: p("Evidence", "Bằng chứng"),
      columns: [p("Amount", "Số tiền"), p("Interpretation", "Cách đọc")],
      rows: [
        {
          label: p(
            "Internal expected cash: 125 captured − 7 refunds − 5 fees",
            "Sổ nội bộ: thu 125 − hoàn 7 − phí 5",
          ),
          cells: [
            v("113"),
            p("Expected bank settlement", "Tiền kỳ vọng về ngân hàng"),
          ],
        },
        {
          label: p("Processor report", "Báo cáo đơn vị xử lý"),
          cells: [
            v("113"),
            p("Batch total supports ledger", "Tổng lô khớp với sổ"),
          ],
        },
        {
          label: p("Bank credit", "Tiền vào ngân hàng"),
          cells: [v("110"), p("Actual cash received", "Tiền thực nhận")],
        },
        {
          label: p("Open difference", "Chênh lệch chưa giải quyết"),
          cells: [
            v("3"),
            p(
              "Investigate before releasing affected payout",
              "Xác minh trước khi giải ngân khoản liên quan",
            ),
          ],
          tone: "result",
        },
      ],
    },
    worked: p(
      "The ledger and processor both imply 113; the bank showed 110. Match settlement references and check whether a documented lag explains 3. Do not book it as fees simply to close the batch. If the recipient account recently changed, verify that independently before releasing the payout.",
      "Sổ và đơn vị xử lý đều cho ra 113, ngân hàng mới nhận 110. Khớp mã quyết toán và kiểm tra có chứng từ cho thấy 3 triệu về chậm hay không. Không tự ghi vào phí để đóng lô. Nếu tài khoản người nhận vừa đổi, cần xác minh độc lập trước khi chi trả.",
    ),
    task: p(
      "The missing 3 arrives on the following day under the same batch reference. At the original cutoff, was the cash already available? What evidence closes the timing exception?",
      "Ba triệu còn thiếu về hôm sau với cùng mã lô. Tại ngày chốt ban đầu, khoản tiền đó đã dùng được chưa? Bằng chứng nào dùng để đóng ngoại lệ do lệch thời điểm?",
    ),
    solution: p(
      "It was not available at the original cutoff. Match the next-day credit to the batch, save the bank and processor evidence, update the resolved status and record who approved release. Keep the original cutoff record intact.",
      "Tại mốc ban đầu tiền chưa sẵn có. Khớp khoản ghi Có hôm sau với mã lô, lưu chứng từ ngân hàng và đơn vị xử lý, cập nhật trạng thái đã giải quyết và ghi người duyệt chi. Không sửa số tiền thực có ở ngày chốt ban đầu.",
    ),
    sources: [
      chapter(
        8,
        "Advances in Crowdfunding, Ch. 8: ethical considerations",
        "Advances in Crowdfunding, Chương 8: Các vấn đề đạo đức trong gọi vốn cộng đồng",
      ),
    ],
    check: choice(
      p(
        "Which is a detective payout control?",
        "Biện pháp nào là kiểm soát phát hiện trong chi trả?",
      ),
      0,
      p(
        "Compare processor batches with bank credits.",
        "Đối chiếu lô xử lý với các khoản tiền vào ngân hàng.",
      ),
      p(
        "Authorize a recipient change before payment.",
        "Duyệt đổi người nhận trước khi chi.",
      ),
      p(
        "Correct a confirmed posting after investigation.",
        "Sửa bút toán đã xác minh sai sau điều tra.",
      ),
    ),
    applied: multi(
      p(
        "The payout ledger says 113 but only 110 is in the bank. Select valid next steps.",
        "Sổ chi trả ghi 113 nhưng ngân hàng mới nhận 110. Chọn bước tiếp theo phù hợp.",
      ),
      [1, 3],
      p(
        "Call the difference a fee without evidence.",
        "Tự coi phần chênh lệch là phí.",
      ),
      p(
        "Check batch references, currency and cut-off.",
        "Kiểm tra mã lô, đồng tiền và thời điểm chốt.",
      ),
      p(
        "Treat the missing funds as cash already received.",
        "Coi phần thiếu là tiền đã nhận.",
      ),
      p(
        "Document the exception and hold the affected payout under the control policy.",
        "Lập hồ sơ ngoại lệ và giữ khoản chi liên quan theo quy trình.",
      ),
    ),
  },
] satisfies readonly Clinic[];
