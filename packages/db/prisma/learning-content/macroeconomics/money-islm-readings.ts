import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { readingSection } from "../reading-structure";
import { auditedMacroBody } from "./resource-plan";

type Reading = {
  title: Bilingual;
  theory: readonly (readonly [Bilingual, Bilingual])[];
  figure?: string;
  lab?: string;
};

const boe =
  "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy";
const mit =
  "https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/";
const lecture = mit + "resources/1402-sp23-lecture-5-v2_mp4/";

export const moneyIslmReadings = {
  "money-definitions": {
    title: [
      "Money, payment instruments, and the monetary base",
      "Tiền, phương tiện thanh toán và tiền cơ sở",
    ],
    theory: [
      [
        ["What makes an asset money?", "Khi nào một tài sản được coi là tiền?"],
        [
          "Money serves as a medium of exchange, a unit of account, and a store of value. Textbooks also distinguish its use as a standard for deferred payment: a debt due later can be stated in the same unit. A stock or a house can store value without being accepted to settle everyday payments. A card or an app is usually an instruction to pay using a deposit or credit, not a separate balance that should be added to the money stock.",
          "Tiền dùng để trao đổi, ghi giá và giữ giá trị để chi tiêu về sau. Giáo trình còn nêu một chức năng liên quan: ta có thể ghi khoản nợ phải trả trong tương lai bằng cùng đơn vị tiền tệ. Cổ phiếu hay nhà ở có thể giữ giá trị nhưng thường không dùng để thanh toán hằng ngày. Thẻ hoặc ứng dụng thường chỉ là cách ra lệnh thanh toán từ tiền gửi hoặc từ một khoản vay, không phải số dư riêng để cộng vào lượng tiền.",
        ],
      ],
      [
        ["Who holds each stock?", "Ai nắm giữ từng loại số dư?"],
        [
          "In the simplified accounts here, the monetary base is currency held by the public plus bank reserves. Bank reserves include balances held by commercial banks at the central bank. Public deposits belong to broader money measures, not to the base. M1 and M2 are published aggregates with different coverage; check the statistical authority and date before comparing them. A transfer between deposit accounts changes who holds the deposits, not their total in an ordinary payment with no fee or borrowing.",
          "Trong hệ thống tài khoản đơn giản của bài, tiền cơ sở gồm tiền mặt công chúng nắm giữ và dự trữ của ngân hàng. Dự trữ bao gồm số dư ngân hàng thương mại giữ tại ngân hàng trung ương. Tiền gửi của công chúng thuộc các thước đo tiền rộng hơn, không thuộc tiền cơ sở. M1 và M2 là các chỉ tiêu có phạm vi khác nhau; trước khi so sánh, hãy kiểm tra cơ quan công bố và thời điểm áp dụng định nghĩa. Khi chỉ chuyển tiền giữa hai tài khoản, không thu phí và không vay thêm, người nắm giữ tiền gửi thay đổi nhưng tổng tiền gửi không đổi.",
        ],
      ],
    ],
  },
  "money-banks": {
    title: [
      "What changes when a bank lends and settles a payment",
      "Khi ngân hàng cho vay và thanh toán, bảng cân đối đổi ra sao?",
    ],
    theory: [
      [
        [
          "Read the accounts from the bank's side",
          "Đọc bảng cân đối từ phía ngân hàng",
        ],
        [
          "A loan receivable is the bank's asset; a customer deposit is the bank's liability. Equity is assets less liabilities and absorbs losses. Reserves are liquid assets that can be used for settlement. A bank can have assets worth more than its liabilities and still lack liquid funds for today's payments. That is the difference between being solvent and being liquid.",
          "Khoản cho vay là tài sản của ngân hàng; tiền gửi của khách là khoản ngân hàng phải trả. Vốn chủ sở hữu bằng tài sản trừ nợ phải trả và là phần chịu tổn thất trước. Dự trữ là tài sản có tính thanh khoản, có thể dùng để thanh toán. Ngân hàng có thể có tài sản lớn hơn nợ nhưng vẫn thiếu tiền để trả các khoản đến hạn hôm nay. Đó là sự khác nhau giữa tài sản đủ bù nợ và có đủ thanh khoản để trả đúng hạn.",
        ],
      ],
      [
        [
          "Origination, settlement, and repayment are separate",
          "Giải ngân, thanh toán và trả nợ là ba bước khác nhau",
        ],
        [
          "When a bank credits a new loan of 80 to the borrower's account, its loan asset and its deposit liability each rise by 80; reserves and equity do not change at that instant, ignoring fees and provisions. If the borrower pays a customer of another bank, the payer's deposit falls, the recipient's rises, and reserves move between the banks. The first bank needs settlement funds; the transfer alone does not destroy system deposits or reserves. When principal is repaid from a deposit, the loan balance and total deposits fall by the principal paid, other things equal. Interest and fees are not repayment of principal.",
          "Khi ngân hàng giải ngân 80 vào tài khoản người vay, tài sản là khoản cho vay và nợ phải trả là tiền gửi đều tăng 80. Tại thời điểm ghi sổ, dự trữ và vốn chủ sở hữu chưa đổi nếu bỏ qua phí và dự phòng. Nếu người vay trả cho khách ở ngân hàng khác, tiền gửi bên trả giảm, tiền gửi bên nhận tăng, còn dự trữ chuyển giữa hai ngân hàng. Ngân hàng bên trả cần có nguồn để thanh toán; riêng giao dịch chuyển tiền không làm giảm tổng tiền gửi hoặc tổng dự trữ của hệ thống. Khi khách dùng tiền gửi để trả gốc, dư nợ và tổng tiền gửi giảm theo số gốc đã trả nếu các yếu tố khác không đổi. Tiền lãi và phí không phải tiền trả gốc.",
        ],
      ],
    ],
    figure: "::reading-figure macro-bank-origination",
  },
  "money-multiplier": {
    title: [
      "The money-to-base ratio is not a lending rule",
      "Tỷ số tiền trên tiền cơ sở không phải quy tắc cho vay",
    ],
    theory: [
      [
        [
          "A ratio derived from two balances",
          "Tỷ số được suy ra từ hai tổng số dư",
        ],
        [
          "In this model M = C + D is public currency plus deposits, while B = C + R is public currency plus bank reserves. With positive deposits, write c = C/D and r = R/D; r includes any excess reserves. Dividing both sums by D gives M/B = (1 + c)/(c + r). When c = 0.2 and r = 0.1, the ratio is 4. The textbook deposit multiplier 1/r is the special case with no public currency holding and a fixed reserve-to-deposit ratio.",
          "Trong mô hình, M = C + D là tiền mặt công chúng nắm giữ cộng tiền gửi. B = C + R là tiền mặt công chúng nắm giữ cộng dự trữ ngân hàng. Khi tiền gửi dương, đặt c = C/D và r = R/D; r tính cả dự trữ vượt mức. Chia cả hai tổng cho D thì được M/B = (1 + c)/(c + r). Khi c = 0,2 và r = 0,1, tỷ số bằng 4. Số nhân tiền gửi 1/r là trường hợp đặc biệt không có tiền mặt do công chúng nắm giữ và tỷ lệ dự trữ trên tiền gửi giữ nguyên.",
        ],
      ],
      [
        [
          "Why it cannot predict lending on its own",
          "Vì sao không thể chỉ dùng tỷ số này để dự báo cho vay?",
        ],
        [
          "The equation describes the stock ratio at observed or assumed c and r. It predicts a proportional change in M after a change in B only if those ratios are held fixed. Banks can hold additional reserves, and borrowers and banks make decisions based on credit risk, funding cost, capital, and demand. Extra reserves by themselves cannot guarantee a fixed increase in loans. Read the classroom case in [OpenStax §14.4](https://openstax.org/books/principles-macroeconomics-3e/pages/14-4-how-banks-create-money), then compare the actual constraints in the [Bank of England note](" +
            boe +
            ").",
          "Phương trình mô tả tỷ số tại các mức c và r quan sát được hoặc giả định. Chỉ khi giữ nguyên hai tỷ lệ này mới suy ra M thay đổi cùng tỷ lệ với B. Ngân hàng có thể giữ thêm dự trữ; việc đi vay và cho vay còn phụ thuộc vào rủi ro tín dụng, chi phí vốn, vốn chủ sở hữu và nhu cầu vay. Chỉ riêng dự trữ tăng không bảo đảm khoản vay tăng theo một tỷ lệ cố định. Đọc trường hợp đơn giản trong [OpenStax, mục 14.4](https://openstax.org/books/principles-macroeconomics-3e/pages/14-4-how-banks-create-money), rồi đối chiếu các ràng buộc thực tế trong [bài của Ngân hàng Trung ương Anh](" +
            boe +
            ") (tiếng Anh).",
        ],
      ],
    ],
  },
  "money-transmission": {
    title: [
      "From the policy instrument to actual borrowing costs",
      "Từ công cụ tiền tệ đến chi phí vay thực tế",
    ],
    theory: [
      [
        [
          "What the fixed-output diagram shows",
          "Đồ thị cho biết gì khi giữ sản lượng cố định?",
        ],
        [
          "In the textbook money market, a higher interest rate raises the opportunity cost of holding money. At fixed real output and prices, a rise in real balances M/P lowers the rate needed to clear the market. In the diagram below, money demand is L = 160 − 10i and i is measured in percentage points. When M/P rises from 100 to 120, i moves from 6% to 4%. With I = 100 − 5i, planned investment rises from 70 to 80. These are two stages of a model that holds income fixed initially; later changes in output can feed back into money demand.",
          "Trong mô hình thị trường tiền tệ của giáo trình, lãi suất cao hơn làm tăng chi phí cơ hội của việc giữ tiền. Khi giữ sản lượng thực và mức giá cố định, cung tiền thực M/P tăng làm giảm lãi suất cần thiết để cân bằng thị trường. Trong hình dưới đây, cầu tiền là L = 160 − 10i, với i được nhập bằng số điểm phần trăm. Khi M/P tăng từ 100 lên 120, lãi suất giảm từ 6% xuống 4%. Với I = 100 − 5i, đầu tư dự kiến tăng từ 70 lên 80. Đây là hai bước của mô hình giữ thu nhập cố định lúc đầu; nếu sản lượng thay đổi sau đó, cầu tiền có thể đổi theo.",
        ],
      ],
      [
        [
          "Check the chain instead of assuming it worked",
          "Kiểm tra từng khâu trước khi kết luận chính sách có tác dụng",
        ],
        [
          "A central bank can instead set a policy rate and use operating tools to implement it. That rate is not the rate every applicant pays. If a reference rate falls by one percentage point but the bank's lending spread rises by two, the offered rate rises by one point, all else equal. Even a lower offered rate need not raise spending if approvals tighten or firms expect weak sales. Track the policy rate, actual borrowing costs and approvals, then spending and prices; these can move on different schedules.",
          "Ngân hàng trung ương cũng có thể chọn điều hành bằng lãi suất chính sách và dùng các công cụ để duy trì mức đó. Người đi vay không nhất thiết được vay ở mức lãi suất này. Nếu lãi suất tham chiếu giảm một điểm phần trăm nhưng phần chênh lệch ngân hàng cộng vào lãi vay tăng hai điểm, lãi vay chào cho khách tăng một điểm khi các yếu tố khác không đổi. Ngay cả khi lãi vay chào giảm, chi tiêu vẫn có thể không tăng nếu ngân hàng siết xét duyệt hoặc doanh nghiệp dự báo bán chậm. Hãy theo dõi lãi suất chính sách, chi phí vay thực tế và hồ sơ được duyệt, rồi mới xét chi tiêu và giá cả; các khâu có thể thay đổi ở những thời điểm khác nhau.",
        ],
      ],
    ],
    figure: "::reading-figure macro-money-transmission",
    lab: "money-lab-money-market",
  },
  "islm-is": {
    title: [
      "IS: Goods-market equilibrium at each interest rate",
      "Đường IS: Cân bằng thị trường hàng hóa ở mỗi mức lãi suất",
    ],
    theory: [
      [
        [
          "From the expenditure schedule to the IS curve",
          "Từ đường chi tiêu dự kiến đến đường IS",
        ],
        [
          "Each point on the IS curve equates planned expenditure and real output at a given interest rate and price level. On IS, output Y is the horizontal coordinate and the interest rate i is vertical. Planned expenditure is not an axis. A higher rate reduces planned investment if borrowing costs matter to firms. At unchanged fiscal policy and other conditions, the equilibrium output consistent with that higher rate is lower: move up and left along IS.",
          "Mỗi điểm trên đường IS thỏa điều kiện chi tiêu dự kiến bằng sản lượng thực tại một mức lãi suất và mặt bằng giá nhất định. Trục ngang là sản lượng Y; trục dọc là lãi suất i, không phải chi tiêu dự kiến. Lãi suất cao hơn làm đầu tư dự kiến giảm nếu chi phí vay ảnh hưởng đến quyết định của doanh nghiệp. Khi chính sách tài khóa và các điều kiện khác không đổi, lãi suất cao hơn đi cùng sản lượng cân bằng thấp hơn: ta di chuyển lên trên và sang trái dọc đường IS.",
        ],
      ],
      [
        [
          "What shifts the entire curve?",
          "Điều gì làm cả đường IS dịch chuyển?",
        ],
        [
          "If E = 80 + 0.75Y − 5i, setting Y = E gives Y = 320 − 20i. At i = 4, output is 240. Raising autonomous purchases by 10 gives Y = 360 − 20i; holding i at 4, output is now 280. That is a shift, not a move along the old curve. The extra 40 measures the goods-market response at the same rate. It is not yet a prediction of the outcome after the money market adjusts. Compare with [MIT 14.02, lecture 5](" +
            lecture +
            ").",
          "Nếu E = 80 + 0,75Y − 5i, đặt Y = E thì được Y = 320 − 20i. Với i = 4, sản lượng là 240. Tăng chi mua tự định 10 đơn vị thì được Y = 360 − 20i; nếu vẫn giữ i = 4, sản lượng là 280. Cả đường IS dịch chuyển, chứ không phải di chuyển dọc đường cũ. Mức tăng 40 chỉ là phản ứng của thị trường hàng hóa khi lãi suất giữ nguyên, chưa phải kết quả sau khi thị trường tiền tệ điều chỉnh. Đối chiếu với [bài giảng 5 của MIT 14.02](" +
            lecture +
            ") (tiếng Anh).",
        ],
      ],
    ],
    figure: "::economics-lab goods-market-is",
  },
  "islm-lm": {
    title: [
      "LM: Fixed real balances versus an interest-rate target",
      "Đường LM: Giữ cung tiền thực hay giữ lãi suất mục tiêu?",
    ],
    theory: [
      [
        [
          "Why LM slopes up when real balances are fixed",
          "Vì sao LM dốc lên khi giữ cung tiền thực?",
        ],
        [
          "Each point on the fixed-balances LM curve equates real money demand to M/P. Higher Y raises transaction demand; at fixed M/P, a higher interest rate offsets that increase by raising the cost of holding money. That is a movement along one LM curve. Raising M/P instead lowers the clearing rate at each Y, so the curve shifts down. With money demand L = 0.5Y − 10i, at Y = 240, balances of 80 imply i = 4%, while balances of 100 imply i = 2%.",
          "Mỗi điểm trên đường LM trong mô hình cung tiền thực cố định thỏa cầu tiền thực bằng M/P. Y cao hơn làm cầu tiền để giao dịch tăng. Khi M/P không đổi, lãi suất phải tăng để việc giữ tiền trở nên tốn kém hơn và bù phần cầu tăng. Đây là di chuyển dọc một đường LM. Ngược lại, tăng M/P làm lãi suất cân bằng giảm tại mỗi mức Y, nên đường LM dịch xuống. Với L = 0,5Y − 10i và Y = 240, cung tiền thực bằng 80 cho i = 4%, còn cung bằng 100 cho i = 2%.",
        ],
      ],
      [
        [
          "A rate target is a different closure",
          "Giữ lãi suất là một giả định khác",
        ],
        [
          "If the central bank holds i at its target in this model, the policy line is horizontal. At a higher Y the bank supplies the real balances demanded at that same rate. It generally cannot keep both the old quantity of balances and the old interest rate when demand changes. The lab below shows the fixed-balances experiment. For the fixed-rate version, see [MIT Problem Set 3, Question 2](" +
            mit +
            "mit14_02_s23_pset3.pdf#page=2).",
          "Nếu ngân hàng trung ương giữ i ở mức mục tiêu trong mô hình này, đường biểu diễn chính sách nằm ngang. Khi Y tăng, ngân hàng cung ứng lượng tiền thực mà thị trường cần tại chính lãi suất đó. Khi cầu tiền đổi, ngân hàng thường không thể đồng thời giữ cả lượng tiền lẫn lãi suất ở mức cũ. Bài thực hành dưới đây dùng giả định giữ cung tiền thực. Để xem trường hợp giữ lãi suất, đọc [bộ bài tập 3 của MIT, câu 2](" +
            mit +
            "mit14_02_s23_pset3.pdf#page=2) (tiếng Anh).",
        ],
      ],
    ],
    lab: "money-lab-money-market",
  },
  "islm-joint": {
    title: [
      "What the IS–LM intersection establishes",
      "Giao điểm IS–LM cho biết điều gì?",
    ],
    theory: [
      [
        [
          "Two conditions for the same output and interest rate",
          "Hai điều kiện cho cùng một cặp sản lượng và lãi suất",
        ],
        [
          "A point on IS balances planned spending and output; a point on LM satisfies the money-market condition. If a pair lies on only one curve, the other condition may fail. With fixed real balances and fixed prices, take IS: Y = 320 − 20i and LM: i = 0.05Y − 8, with i in percentage-point units. Substitution gives Y = 480 − Y, so Y = 240 and i = 4%. Check each original condition: 320 − 80 = 240 and 0.05 × 240 − 8 = 4.",
          "Điểm trên IS thỏa chi tiêu dự kiến bằng sản lượng; điểm trên LM thỏa điều kiện cân bằng thị trường tiền tệ. Nếu cặp giá trị chỉ nằm trên một đường thì chưa chắc thỏa điều kiện còn lại. Khi giữ giá và cung tiền thực cố định, xét IS: Y = 320 − 20i và LM: i = 0,05Y − 8; i tính theo số điểm phần trăm. Thay vào được Y = 480 − Y, nên Y = 240 và i = 4%. Kiểm tra lại từng phương trình: 320 − 80 = 240 và 0,05 × 240 − 8 = 4.",
        ],
      ],
      [
        [
          "What the model does not solve for",
          "Mô hình không xác định được điều gì?",
        ],
        [
          "The intersection does not say the economy is at potential output. The price level is held fixed here, not determined by the intersection. The model also gives no timing for the move between equilibria. Use the expenditure cross for spending at a given rate, IS–LM when the interest-rate response matters, and an aggregate-demand and supply model if the question depends on the price response.",
          "Giao điểm không nhất thiết nằm ở mức sản lượng tiềm năng. Mức giá được giữ cố định trong mô hình, không được xác định từ giao điểm. Mô hình cũng không cho biết mất bao lâu để chuyển từ cân bằng này sang cân bằng khác. Dùng đồ thị chi tiêu khi lãi suất cho trước, dùng IS–LM khi cần xét phản ứng của lãi suất, và dùng mô hình tổng cầu – tổng cung khi cần xét phản ứng của mức giá.",
        ],
      ],
    ],
    lab: "islm-lab-is-lm",
  },
  "islm-crowding": {
    title: [
      "Fiscal expansion under two monetary rules",
      "Mở rộng tài khóa dưới hai cách điều hành tiền tệ",
    ],
    theory: [
      [
        [
          "Compare the same fiscal change from the same starting point",
          "So sánh cùng biện pháp tài khóa từ cùng điểm xuất phát",
        ],
        [
          "Start from IS: Y = 320 − 20i and LM: i = 0.05Y − 8. Initially Y = 240 and i = 4%. Higher purchases shift IS to Y = 360 − 20i. If real balances stay fixed, the old LM gives Y = 260 and i = 5%. If the policy rate instead stays at 4%, the new IS gives Y = 280. Under real money demand 0.5Y − 10i, maintaining that rate at higher output requires 100 of real balances rather than 80.",
          "Bắt đầu với IS: Y = 320 − 20i và LM: i = 0,05Y − 8. Ban đầu Y = 240 và i = 4%. Chi mua tăng làm IS dịch thành Y = 360 − 20i. Nếu giữ cung tiền thực, đường LM cũ cho Y = 260 và i = 5%. Nếu thay vào đó giữ lãi suất ở 4%, đường IS mới cho Y = 280. Với cầu tiền thực 0,5Y − 10i, muốn giữ lãi suất cũ tại sản lượng cao hơn thì cần cung 100 đơn vị tiền thực thay vì 80.",
        ],
      ],
      [
        [
          "Use the right comparison for crowding out",
          "Chọn đúng mốc so sánh khi xét hiệu ứng lấn át",
        ],
        [
          "With the same fiscal shift, higher interest restrains rate-sensitive spending relative to the fixed-rate case. That is the interest-rate crowding-out channel; it is not proof that all private investment fell relative to last quarter. Holding the policy rate fixed removes this one mechanism, not capacity, credit, or financing constraints. The model compares equilibria at unchanged prices; it does not forecast timing or inflation. See the [fixed-rate exercise in MIT 14.02](" +
            mit +
            "mit14_02_s23_pset3.pdf#page=2) for the alternative monetary rule.",
          "Với cùng biện pháp tài khóa, lãi suất cao hơn làm phần chi tiêu nhạy với lãi suất thấp hơn so với trường hợp giữ lãi suất cố định. Đó là hiệu ứng lấn át qua kênh lãi suất, không phải bằng chứng cho thấy toàn bộ đầu tư tư nhân giảm so với quý trước. Giữ lãi suất chính sách chỉ loại bỏ cơ chế này, không loại bỏ giới hạn công suất, tín dụng hay tài trợ. Mô hình so sánh các điểm cân bằng khi giá không đổi; không dự báo thời điểm điều chỉnh hay lạm phát. Xem [bài tập giữ lãi suất của MIT 14.02](" +
            mit +
            "mit14_02_s23_pset3.pdf#page=2) để hiểu giả định tiền tệ thay thế.",
        ],
      ],
    ],
  },
} satisfies Record<string, Reading>;

export type MoneyIslmKey = keyof typeof moneyIslmReadings;

export function moneyIslmReading(key: MoneyIslmKey) {
  const row: Reading = moneyIslmReadings[key];
  const [section, ...tail] = key.split("-");
  const render = (lang: 0 | 1) =>
    auditedMacroBody(
      [
        ...row.theory.map(([heading, body]) =>
          readingSection(heading, body[lang], lang),
        ),
        row.figure,
        row.lab &&
          `[${lang ? "Thử thay đổi số liệu trong bài thực hành" : "Change the inputs in the interactive lab"}](/courses/macroeconomics-1/sessions/macroeconomics-1-${row.lab})`,
      ]
        .filter(Boolean)
        .join("\n\n"),
      section!,
      tail.join("-"),
      lang,
    );
  return {
    title: row.title[0],
    titleVi: row.title[1],
    content: render(0),
    contentVi: render(1),
  };
}
