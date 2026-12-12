import {
  comparison,
  n,
  p,
  row,
  type ReadingDepth,
} from "./textbook-reading-depth-model";
import { node } from "../lesson-figures/model";

export const macroMoneyReadings: Readonly<Record<string, ReadingDepth>> = {
  "money-textbook-money-measures-and-liquidity-v1": {
    sections: [
      [
        p(
          "Define liquidity by usability, time and cost",
          "Xét thanh khoản theo khả năng dùng, thời gian và chi phí",
        ),
        p(
          "Liquidity describes how quickly a balance or asset can settle a payment or be converted into payment means without significant cost or price risk. Currency and transaction deposits are typically readily usable. A term deposit may require notice or a penalty; a valuable house can be slow to sell. Liquidity is distinct from wealth: a household can own valuable assets but lack cash at the date a bill is due.",
          "Thanh khoản cho biết một khoản tiền hoặc tài sản có thể dùng thanh toán hay chuyển thành phương tiện trả tiền nhanh đến đâu, với ít chi phí và rủi ro giá. Tiền mặt và tiền gửi giao dịch thường dùng được ngay. Tiền gửi có kỳ hạn có thể cần báo trước hoặc chịu phí. Nhà giá trị lớn vẫn có thể khó bán nhanh. Thanh khoản khác tổng tài sản: hộ có thể sở hữu nhiều tài sản nhưng thiếu tiền vào lúc hóa đơn đến hạn.",
        ),
      ],
      [
        p(
          "Monetary aggregates group balances by a convention",
          "Các khối tiền gom số dư theo quy ước",
        ),
        p(
          "A narrow aggregate often centers on currency held outside banks and deposits usable for transactions. A broader aggregate includes some less immediately spendable balances. Exact definitions vary across countries and can change over time. When an authority reclassifies a balance, a published series can jump without a corresponding jump in new purchasing power. Confirm the statistical definition and whether earlier values were revised before comparing growth.",
          "Khối tiền hẹp thường tập trung vào tiền mặt ngoài ngân hàng và tiền gửi dùng trong giao dịch. Khối tiền rộng gồm thêm một số khoản chưa chi ngay được. Định nghĩa chính xác khác giữa các nước và có thể đổi theo thời gian. Khi cơ quan thống kê phân loại lại một khoản, chuỗi công bố có thể nhảy dù sức mua mới không tăng tương ứng. Hãy xác nhận định nghĩa và xem số liệu cũ có được tính lại không trước khi so tăng trưởng.",
        ),
      ],
      [
        p(
          "Do not add the payment instrument as another balance",
          "Không cộng công cụ thanh toán như một số dư khác",
        ),
        p(
          "A debit card moves claims on an existing deposit; it is not an additional stock of money. A credit card can initiate borrowing; an unused credit line is borrowing capacity, not cash already held. A mobile wallet may hold a claim on an institution or simply route a bank payment depending on design. Follow the underlying liability to avoid double counting balances and instruments that access them.",
          "Thẻ ghi nợ chuyển quyền trên khoản tiền gửi sẵn có, không tạo thêm một lượng tiền riêng. Thẻ tín dụng có thể khởi tạo khoản vay; hạn mức chưa dùng là khả năng vay, không phải tiền đang có. Ví điện tử có thể giữ quyền đòi tiền hoặc chỉ chuyển lệnh từ tài khoản ngân hàng tùy thiết kế. Theo dõi khoản nghĩa vụ gốc để không đếm trùng số dư và công cụ dùng để truy cập số dư đó.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Separate balances from the ways they are accessed",
        "Phân biệt số dư với cách truy cập",
      ),
      p("Item", "Khoản"),
      [
        p("What it represents", "Bản chất"),
        p("Treatment in this example", "Cách tính trong ví dụ"),
      ],
      [
        row(
          p("Currency held", "Tiền mặt đang giữ"),
          p("Means of payment", "Phương tiện thanh toán"),
          n("30"),
        ),
        row(
          p("Transaction deposit", "Tiền gửi giao dịch"),
          p(
            "Bank liability usable for payment",
            "Nghĩa vụ ngân hàng dùng thanh toán được",
          ),
          n("70"),
        ),
        row(
          p("Debit card", "Thẻ ghi nợ"),
          p("Access to the same deposit", "Công cụ dùng chính số dư đó"),
          n("0 additional"),
        ),
      ],
      p(
        "The illustrative narrow balance is 100. A real release must use the issuing authority's definition.",
        "Số dư tiền hẹp theo ví dụ là 100. Khi đọc số liệu thật, dùng định nghĩa của cơ quan công bố.",
      ),
    ),
    worked: p(
      "A household holds 30 in currency and 70 in a transaction account. Its debit card can spend the 70 but does not turn 100 of money balances into 170. A separate term deposit may count in a broader aggregate under the assumed statistical definition.",
      "Hộ giữ 30 tiền mặt và 70 trong tài khoản giao dịch. Thẻ ghi nợ dùng được 70 đó nhưng không biến số dư tiền 100 thành 170. Một tiền gửi kỳ hạn riêng có thể thuộc khối tiền rộng theo định nghĩa thống kê đã giả định.",
    ),
    practice: [
      p(
        "A regulator moves unchanged savings balances into its narrow aggregate. Is the jump in the published series evidence that households received additional deposits?",
        "Cơ quan thống kê chuyển số dư tiết kiệm không đổi vào khối tiền hẹp. Chuỗi số liệu tăng có chứng minh hộ nhận thêm tiền gửi không?",
      ),
      p(
        "No. It can be a classification change. Compare data on a consistent definition or consult the series notes.",
        "Không. Đây có thể chỉ là thay đổi phân loại. Cần so chuỗi trên cùng định nghĩa hoặc xem ghi chú phương pháp.",
      ),
    ],
    excerpt: "macro-money",
  },
  "money-textbook-deposits-and-reserves-v1": {
    sections: [
      [
        p(
          "One balance can be an asset for one party and a liability for another",
          "Một số dư là tài sản của bên này và khoản nợ của bên kia",
        ),
        p(
          "A household deposit is a claim on its bank, so it is the household's asset and the bank's liability. A commercial bank's reserve balance at the central bank is the commercial bank's asset and a central-bank liability. Household deposits are not reserve balances. A bank loan is an asset of the bank and a liability of the borrower. Read whose balance sheet is being described before deciding which entries increase.",
          "Tiền gửi của hộ là quyền đòi tiền ngân hàng, nên là tài sản của hộ và nghĩa vụ nợ của ngân hàng. Dự trữ của ngân hàng thương mại tại ngân hàng trung ương là tài sản của ngân hàng thương mại và khoản nợ của ngân hàng trung ương. Tiền gửi của hộ không phải dự trữ. Khoản cho vay là tài sản của ngân hàng và là nợ của người vay. Trước khi xác định khoản nào tăng, hãy xem đang đọc bảng cân đối của bên nào.",
        ),
      ],
      [
        p(
          "Origination and settlement are separate events",
          "Giải ngân và quyết toán là hai nghiệp vụ riêng",
        ),
        p(
          "When a loan is credited to a deposit account, the lender records a loan asset and a matching deposit liability. This first entry does not directly increase equity or require a reserve transfer. If the borrower pays an account at another bank, the deposit is reduced at the sending bank and rises at the receiving bank; reserve settlement shifts assets between banks. Settlement can require the sender to arrange funding, even though the initial deposit was created by lending.",
          "Khi giải ngân vào tài khoản, ngân hàng ghi tăng tài sản cho vay và tăng nghĩa vụ tiền gửi tương ứng. Nghiệp vụ đầu không trực tiếp tăng vốn chủ và chưa cần chuyển dự trữ. Nếu người vay trả vào tài khoản ở ngân hàng khác, tiền gửi giảm tại ngân hàng gửi và tăng tại ngân hàng nhận; quyết toán chuyển dự trữ giữa hai bên. Ngân hàng gửi có thể phải thu xếp nguồn để quyết toán dù khoản tiền gửi ban đầu được tạo khi cho vay.",
        ),
      ],
      [
        p(
          "Why a classroom multiplier is conditional",
          "Vì sao số nhân trong giáo trình có điều kiện",
        ),
        p(
          "Lending decisions depend on credit risk, expected returns, funding, regulatory capital and willingness to borrow. A simplified deposit expansion story can illustrate balance-sheet entries under fixed ratios and no leakages; it does not show that one unit of reserves forces banks to lend a fixed multiple. Central-bank policy and payment arrangements affect settlement conditions without making private lending mechanical.",
          "Quyết định cho vay phụ thuộc rủi ro tín dụng, lợi tức kỳ vọng, nguồn tài trợ, vốn theo quy định và nhu cầu vay. Mô hình mở rộng tiền gửi giản lược có thể minh họa bút toán dưới tỷ lệ cố định và không có rò rỉ; nó không cho thấy một đơn vị dự trữ buộc ngân hàng cho vay một bội số cố định. Chính sách ngân hàng trung ương và cách tổ chức thanh toán ảnh hưởng việc quyết toán nhưng không biến cho vay tư nhân thành quá trình máy móc.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "A loan of 40 followed by an interbank payment of 30",
        "Khoản vay 40, sau đó thanh toán liên ngân hàng 30",
      ),
      p("Event", "Nghiệp vụ"),
      [
        p("Bank A: assets", "Ngân hàng A: tài sản"),
        p("Bank A: liabilities", "Ngân hàng A: nợ"),
        p("Bank B", "Ngân hàng B"),
      ],
      [
        row(
          p("Loan credited", "Giải ngân vào tài khoản"),
          p("Loans +40", "Cho vay +40"),
          p("Deposits +40", "Tiền gửi +40"),
          p("No entry", "Không ghi"),
        ),
        row(
          p("Payment settled", "Đã quyết toán thanh toán"),
          p("Reserves −30", "Dự trữ −30"),
          p("Deposits −30", "Tiền gửi −30"),
          p("Reserves +30; deposits +30", "Dự trữ +30; tiền gửi +30"),
        ),
      ],
      p(
        "Total reserves across A and B are unchanged by this interbank transfer.",
        "Tổng dự trữ của A và B không đổi do giao dịch chuyển tiền này.",
      ),
    ),
    worked: p(
      "Bank A credits a borrower with 40. The borrower pays 30 to a supplier at Bank B. Track loan assets, deposit liabilities and reserves separately. After the payment, the originating loan remains 40; moving the deposit is not repayment of the loan.",
      "Ngân hàng A giải ngân 40 cho khách. Khách trả 30 cho nhà cung cấp ở ngân hàng B. Hãy theo dõi riêng tài sản cho vay, nợ tiền gửi và dự trữ. Sau thanh toán, khoản cho vay gốc vẫn là 40; chuyển tiền gửi không phải trả nợ vay.",
    ),
    practice: [
      p(
        "What changes if the recipient holds an account at the same bank, with no external settlement?",
        "Nếu người nhận có tài khoản cùng ngân hàng và không cần quyết toán bên ngoài thì điều gì đổi?",
      ),
      p(
        "The bank debits one customer's deposit and credits the other's. Aggregate deposits at that bank and its reserve balance are unchanged by that payment.",
        "Ngân hàng giảm tiền gửi khách gửi và tăng tiền gửi khách nhận. Tổng tiền gửi tại ngân hàng đó và dự trữ của nó không đổi do giao dịch này.",
      ),
    ],
    excerpt: "macro-banks",
  },
  "money-textbook-policy-rate-to-spending-v1": {
    sections: [
      [
        p(
          "Separate the instrument, intermediate rates, and outcomes",
          "Tách công cụ, lãi suất trung gian và kết quả",
        ),
        p(
          "A policy rate is a rate the central bank sets or targets under its operational framework. It influences short market rates and expectations of future rates. Households and firms normally borrow at different rates that reflect funding conditions, duration, risk and margins. A change in the policy rate is not a promise that all borrowing rates fall by the same amount, or even that existing fixed-rate borrowers immediately pay less.",
          "Lãi suất chính sách là mức ngân hàng trung ương ấn định hay nhắm tới trong khuôn khổ điều hành. Nó ảnh hưởng lãi suất ngắn hạn trên thị trường và kỳ vọng về các lãi suất sau này. Hộ và doanh nghiệp thường vay ở mức khác, tùy chi phí vốn, kỳ hạn, rủi ro và biên lợi nhuận. Lãi suất chính sách đổi không bảo đảm mọi lãi vay giảm cùng mức hay người đang vay lãi cố định được giảm tiền lãi ngay.",
        ),
      ],
      [
        p(
          "Spending responds to real costs and access",
          "Chi tiêu phản ứng với chi phí thực và khả năng vay",
        ),
        p(
          "The expected real borrowing rate is approximately the nominal borrowing rate minus expected inflation over the same horizon. Households and firms compare that cost with expected benefits. Access to credit, balance-sheet conditions and expected sales also matter. Lower nominal rates need not stimulate borrowing if expected inflation falls more, risk spreads widen, or lenders tighten non-price terms. Exchange rates and asset prices can provide additional channels.",
          "Lãi vay thực kỳ vọng xấp xỉ lãi vay danh nghĩa trừ lạm phát kỳ vọng trong cùng thời hạn. Hộ và doanh nghiệp so chi phí đó với lợi ích dự kiến. Khả năng tiếp cận vốn, tình hình tài chính và doanh số kỳ vọng cũng quan trọng. Lãi danh nghĩa giảm chưa chắc kích thích vay nếu kỳ vọng lạm phát giảm mạnh hơn, chênh lệch rủi ro tăng hay bên cho vay siết điều kiện ngoài giá. Tỷ giá và giá tài sản còn có thể tạo kênh khác.",
        ),
      ],
      [
        p(
          "Name the delay and the evidence needed at each link",
          "Nêu độ trễ và bằng chứng cho từng mắt xích",
        ),
        p(
          "Financial markets can adjust before loan contracts are renewed; borrowers may take extra time to change purchases and investment. At slack capacity demand can raise output, whereas at tight capacity more of the adjustment may appear in prices. To diagnose weak transmission, first check whether market and lending rates changed, then whether borrowing and spending changed, then how output and prices responded. Timing and concurrent shocks matter at every step.",
          "Thị trường tài chính có thể phản ứng trước khi hợp đồng vay được điều chỉnh; người vay còn cần thời gian để đổi mua sắm và đầu tư. Khi còn công suất, cầu tăng có thể kéo sản lượng lên; khi công suất căng, điều chỉnh có thể thể hiện nhiều hơn ở giá. Muốn biết truyền dẫn yếu ở đâu, trước hết xem lãi thị trường và lãi vay đã đổi chưa, rồi xem vay và chi tiêu, cuối cùng xem sản lượng và giá phản ứng ra sao. Thời điểm và cú sốc xảy ra đồng thời quan trọng ở mỗi bước.",
        ),
      ],
    ],
    illustration: {
      kind: "flow",
      title: p(
        "Monetary transmission is a sequence of comparisons",
        "Truyền dẫn tiền tệ gồm nhiều bước kiểm tra",
      ),
      steps: [
        node(
          p("Policy instrument", "Công cụ chính sách"),
          p(
            "Identify the change and what the market already expected.",
            "Xác định thay đổi và phần thị trường đã dự đoán.",
          ),
        ),
        node(
          p("Financing conditions", "Điều kiện tài trợ"),
          p(
            "Check lending rates, inflation expectations, spreads, and access.",
            "Kiểm tra lãi vay, kỳ vọng lạm phát, chênh lệch rủi ro và khả năng vay.",
          ),
        ),
        node(
          p("Private spending", "Chi tiêu tư nhân"),
          p(
            "Look for purchases and investment adjusting with delays.",
            "Xem mua sắm và đầu tư điều chỉnh sau bao lâu.",
          ),
        ),
        node(
          p("Output and prices", "Sản lượng và giá"),
          p(
            "Interpret the response against capacity and other shocks.",
            "Đọc phản ứng dựa trên công suất và các cú sốc khác.",
          ),
        ),
      ],
      caption: p(
        "A weak response at one stage does not establish why the preceding stage moved.",
        "Phản ứng yếu ở một bước không tự cho biết vì sao bước trước thay đổi.",
      ),
    },
    worked: p(
      "A lending rate falls from 8% to 7%, while expected inflation falls from 3% to 1%. The approximate real borrowing rate rises from 5% to 6%. An assessment based only on the nominal reduction misses the tightening in expected real cost.",
      "Lãi vay từ 8% xuống 7%, đồng thời lạm phát kỳ vọng từ 3% xuống 1%. Lãi vay thực xấp xỉ tăng từ 5% lên 6%. Nếu chỉ nhìn mức giảm danh nghĩa, sẽ bỏ qua chi phí vay thực kỳ vọng đã tăng.",
    ),
    practice: [
      p(
        "The policy rate falls, but quoted small-business loan rates rise. Which evidence helps locate the break?",
        "Lãi suất chính sách giảm nhưng ngân hàng báo lãi cho doanh nghiệp nhỏ tăng. Cần bằng chứng nào để xác định mắt xích bị yếu?",
      ),
      p(
        "Compare wholesale funding and benchmark rates, borrower risk and lender spreads, then check contract terms and access. The policy rate alone does not identify the change.",
        "So chi phí huy động và lãi tham chiếu, rủi ro người vay và biên lãi của ngân hàng, rồi kiểm tra điều khoản và khả năng tiếp cận. Chỉ lãi suất chính sách không xác định được nguyên nhân.",
      ),
    ],
    excerpt: "macro-monetary",
  },
};
