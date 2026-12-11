import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { replicationWorkshop, stoppingPractice } from "./binomial-workshops";
import {
  derivativeBinomialId,
  derivativeBinomialReadings as r,
} from "./textbook";

const introKey = "introduction";
const concept = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  title,
  passage,
  focus,
  theory,
  after: introKey,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});

const section: TextbookSection = {
  moduleId: derivativeBinomialId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Hull, 11th Global Edition: §13.1 (p. 288), §13.2 (p. 292), §§13.3–13.4 (pp. 294 and 297), §13.5 (p. 298), §13.6 (p. 299), §§13.7–13.9 (pp. 300–302). Use Chapter 11 for payoff and exercise rights. These are section start pages.",
    "Hull, ấn bản quốc tế thứ 11: mục 13.1 (tr. 288), mục 13.2 (tr. 292), mục 13.3–13.4 (tr. 294 và 297), mục 13.5 (tr. 298), mục 13.6 (tr. 299), mục 13.7–13.9 (tr. 300–302). Ôn Chương 11 về dòng tiền quyền chọn và điều kiện thực hiện. Số trang là nơi mỗi mục bắt đầu.",
  ),
  map: p(
    "Start from the two terminal cash flows, then compute stock and bank holdings, derive pricing weights and roll an option back through two periods. For an American put, compare exercising now with continuing at each eligible node. The workshops use complete fictional inputs; a calculator or spreadsheet is enough.",
    "Bắt đầu từ hai dòng tiền cuối kỳ, sau đó tìm lượng cổ phiếu và số tiền vay hoặc gửi, suy ra trọng số định giá, rồi tính ngược qua hai kỳ. Với quyền bán kiểu Mỹ, tại mỗi nút được phép thực hiện, so khoản nhận ngay với giá trị chờ. Bài tập có đầy đủ dữ kiện giả định; chỉ cần máy tính hoặc bảng tính.",
  ),
  concepts: [
    concept(
      "one-step-replication",
      p(
        "One-step replication and the no-arbitrage condition",
        "Tái tạo dòng tiền một bước và điều kiện không chênh lệch giá",
      ),
      r.replicate,
      p(
        "Read the stock and bond replication equations. In this course the bank symbol B is its signed amount today; the recitation may label a maturity amount instead.",
        "Đọc hai phương trình tái tạo bằng cổ phiếu và trái phiếu. Trong bài này B là số tiền có dấu hôm nay; tài liệu có thể ký hiệu theo số cuối kỳ.",
      ),
      [
        [
          p(
            "Choose holdings that match both modeled states",
            "Chọn danh mục cho đúng dòng tiền ở cả hai trạng thái",
          ),
          p(
            "At a node, let S be current stock price, Su and Sd its next possible values with u>d>0, and R the gross bank return over exactly one step. A claim pays Vᵤ or V_d next period. In a no-dividend frictionless market, choose Δ shares and bank cash B so ΔSu+BR=Vᵤ and ΔSd+BR=V_d. Subtraction gives Δ=(Vᵤ−V_d)/(Su−Sd). Then B=(V_d−ΔSd)/R. A negative B represents borrowing now; a negative Δ represents short stock. The claim's value matches replication cost ΔS+B when all legs can be traded.",
            "Tại một nút, gọi S là giá cổ phiếu hiện tại, Su và Sd là hai giá có thể có kỳ tới với u>d>0, và R là hệ số tăng của tiền đúng một kỳ. Hợp đồng trả Vᵤ hoặc V_d kỳ tới. Nếu không cổ tức và không có ma sát, chọn Δ cổ phiếu và số tiền B sao cho ΔSu+BR=Vᵤ và ΔSd+BR=V_d. Lấy hai phương trình trừ nhau được Δ=(Vᵤ−V_d)/(Su−Sd); từ đó B=(V_d−ΔSd)/R. B âm nghĩa là vay tiền hôm nay; Δ âm là bán khống cổ phiếu. Nếu thực hiện được mọi vế, giá hợp đồng bằng chi phí tái tạo ΔS+B.",
          ),
        ],
        [
          p(
            "Check the stock-and-bank model before the option",
            "Kiểm tra cổ phiếu và tài khoản tiền trước khi định giá quyền",
          ),
          p(
            "With both branches possible and reversible trading, no-arbitrage requires d<R<u. If R≥u, a short stock position combined with a bank deposit of the proceeds never loses and gains in the lower branch. If R≤d, a financed stock purchase gives the mirror argument. The strict inequalities matter even at equality because one branch still pays strictly more. Do not pass an inconsistent tree into valuation just because its formulas still produce numbers.",
            "Nếu cả hai nhánh có thể xảy ra và giao dịch được theo hai chiều, không có chênh lệch giá khi d<R<u. Nếu R≥u, bán khống cổ phiếu rồi gửi tiền thu được không lỗ ở nhánh nào và lãi ở nhánh thấp. Nếu R≤d, vay tiền mua cổ phiếu cho lập luận ngược lại. Dấu bất đẳng thức phải nghiêm: ngay cả khi bằng ở một nhánh, nhánh còn lại vẫn lãi. Không dùng cây có dữ liệu mâu thuẫn chỉ vì công thức vẫn tính ra số.",
          ),
        ],
      ],
    ),
    concept(
      "risk-neutral-weights",
      p(
        "Risk-neutral weights and discounted valuation",
        "Trọng số trung lập rủi ro và công thức chiết khấu",
      ),
      r.weights,
      p(
        "Find the slide labeled risk-neutral probability. Identify the equation for stock growth that fixes the weights before the option payoff is used.",
        "Tìm trang về xác suất trung lập rủi ro. Xác định phương trình tăng trưởng cổ phiếu dùng để tìm trọng số trước khi đưa dòng tiền quyền chọn vào.",
      ),
      [
        [
          p(
            "Derive the weight from an already priced asset",
            "Suy ra trọng số từ tài sản đã có giá",
          ),
          p(
            "Require the same pricing rule to price the stock: S=[qSu+(1−q)Sd]/R. For S>0 this gives q=(R−d)/(u−d). The option value is [qVᵤ+(1−q)V_d]/R. Substituting the two hedge equations recovers ΔS+B, since qSu+(1−q)Sd=RS. This equivalence is a useful audit: one method uses traded holdings and the other uses discounted weighted cash flows.",
            "Yêu cầu quy tắc định giá áp dụng đúng cả cho cổ phiếu: S=[qSu+(1−q)Sd]/R. Nếu S>0 thì q=(R−d)/(u−d). Giá quyền chọn bằng [qVᵤ+(1−q)V_d]/R. Thay hai phương trình tái tạo vào biểu thức sẽ được ΔS+B vì qSu+(1−q)Sd=RS. Có thể kiểm tra chéo: một cách dựa vào danh mục giao dịch, cách kia chiết khấu dòng tiền theo trọng số.",
          ),
        ],
        [
          p(
            "Do not interpret q as a trading forecast",
            "Không diễn giải q như một dự báo thị trường",
          ),
          p(
            "The risk-neutral weight makes discounted prices consistent with the stock and bank account in the model. It need not equal a historical up frequency, a manager's view or a physical probability. For the no-dividend two-state model, d<R<u ensures 0<q<1. Changing the strike changes the claim's cash flows, not the weight. The step rate must match the interval; treating a quoted annual percentage as the growth of a shorter step changes both discounting and q.",
            "Trọng số trung lập rủi ro giúp giá sau chiết khấu phù hợp với giá cổ phiếu và tài khoản tiền trong mô hình. Nó không nhất thiết bằng tần suất tăng trong quá khứ, quan điểm của nhà quản lý hay xác suất thực tế. Với mô hình hai trạng thái không cổ tức, d<R<u bảo đảm 0<q<1. Đổi giá thực hiện làm đổi tiền quyền chọn, không đổi trọng số. Dùng đúng hệ số lãi cho độ dài của bước; lấy thẳng lãi suất năm cho kỳ ngắn làm sai cả chiết khấu lẫn q.",
          ),
        ],
      ],
    ),
    concept(
      "recombining-tree",
      p(
        "Recombining trees and backward induction",
        "Cây có nút hội tụ và cách tính ngược",
      ),
      r.rollback,
      p(
        "Read the section on replication and why pricing starts at expiry. Use the article's discussion as reasoning, not as market data.",
        "Đọc phần tái tạo danh mục và lý do phải tính từ ngày hết hạn. Dùng lập luận của bài, không dùng số minh họa làm dữ liệu thị trường.",
      ),
      [
        [
          p(
            "Build the stock states before the option nodes",
            "Lập các nút giá cổ phiếu trước khi tính quyền chọn",
          ),
          p(
            "With fixed multipliers, S₀u², S₀ud and S₀d² are the second-date prices. An up then down move and a down then up move reach the same stock price because ud=du. This is a recombining price tree, not a claim that the histories were identical. A vanilla European put depends only on terminal price, so its middle-node payment is shared. A payoff based on an earlier barrier or average may need separate states even when stock prices coincide.",
            "Nếu các hệ số giữ nguyên, ngày thứ hai có S₀u², S₀ud và S₀d². Tăng rồi giảm và giảm rồi tăng cho cùng giá vì ud=du. Đây là cây giá có các nhánh hội tụ, không phải hai đường đi giống nhau. Quyền bán châu Âu thông thường chỉ phụ thuộc giá cuối kỳ, nên hai đường đi dùng chung khoản trả ở nút giữa. Quyền có điều kiện chạm ngưỡng hay giá bình quân có thể cần tách hai trạng thái dù giá cổ phiếu trùng.",
          ),
        ],
        [
          p("Move backward one layer at a time", "Tính lùi từng lớp nút"),
          p(
            "At expiry insert the payoff. For each prior European node, discount the weighted values from its two children by one step. Repeat until the root. The two-period European value can also be summed directly with weights q², 2q(1−q) and (1−q)², all discounted twice, when steps are identical and the payoff needs only the final state. Do not use those terminal weights for an American option whose exercise may end the claim earlier.",
            "Tại ngày hết hạn, điền dòng tiền thực hiện. Với mỗi nút châu Âu trước đó, lấy trung bình có trọng số của hai nút kế tiếp rồi chiết khấu một kỳ. Lặp đến gốc. Nếu hai bước giống nhau và quyền châu Âu chỉ cần biết trạng thái cuối, cũng có thể dùng q², 2q(1−q) và (1−q)², rồi chiết khấu hai kỳ. Không áp cách cộng đến cuối này cho quyền kiểu Mỹ có thể chấm dứt sớm khi thực hiện.",
          ),
        ],
      ],
    ),
    concept(
      "exercise-decision",
      p(
        "American exercise as a node-by-node decision",
        "Quyết định thực hiện quyền kiểu Mỹ ở từng nút",
      ),
      r.exercise,
      p(
        "Read the American pricing recursion in the lecture. Explain what is compared at a node where exercise is allowed.",
        "Đọc công thức tính lùi quyền kiểu Mỹ trong bài giảng. Giải thích cần so hai đại lượng nào ở nút được thực hiện.",
      ),
      [
        [
          p(
            "Compare exercise now with the value of continued rights",
            "So khoản nhận ngay với giá trị của việc giữ quyền",
          ),
          p(
            "At each eligible American node compute H, the cash from immediate exercise, and C, the discounted weighted values of the two American child nodes. The value is max(H,C). If H>C exercise, if H<C continue, and equality is indifference in the model. At a date when exercise is prohibited, use continuation even if immediate intrinsic would be larger. Always roll back the American children after they have been evaluated, not the European values.",
            "Tại mỗi nút được thực hiện quyền kiểu Mỹ, tính H là khoản nhận khi thực hiện ngay và C là hiện giá của hai nút kiểu Mỹ kế tiếp theo trọng số. Giá trị bằng max(H,C). Nếu H>C thì thực hiện; nếu H<C thì chờ; nếu bằng nhau thì hai cách cho cùng giá trị theo mô hình. Nếu ngày đó không được thực hiện, dùng giá trị chờ dù giá trị nội tại lớn hơn. Khi tính lùi, dùng các nút kiểu Mỹ đã tính xong, không lấy giá trị kiểu châu Âu.",
          ),
        ],
        [
          p(
            "Explain a decision without using future information",
            "Giải thích quyết định mà không nhìn trước kết quả",
          ),
          p(
            "A put can be in the money and still worth more alive than exercised. It can also be optimal to take K early when continuing offers little additional protection and money has a positive time value. A decision at date 1 must be based on its date-1 node, not on knowing whether the next move is up or down. A tree allows exercise at its grid dates; finer grids change the opportunities and can change a computed early-exercise boundary.",
            "Quyền bán có thể đang có lợi khi thực hiện nhưng giữ quyền vẫn đáng giá hơn. Cũng có thể nên nhận K sớm nếu chờ không bổ sung nhiều bảo vệ và tiền có giá trị thời gian dương. Quyết định ở ngày 1 phải dựa vào nút ngày 1, không giả sử đã biết bước sau tăng hay giảm. Cây chỉ cho thực hiện ở các mốc trên lưới; chia nhỏ bước có thể đổi cơ hội thực hiện và vị trí ranh giới tính được.",
          ),
        ],
      ],
    ),
    concept(
      "conditional-delta",
      p(
        "Conditional delta and rebalancing after a move",
        "Delta tại từng nút và điều chỉnh danh mục khi giá đổi",
      ),
      r.hedge,
      p(
        "Use the one-period hedging diagram to identify the share position and the two stock states. The next lesson uses those holdings locally in a multi-period tree.",
        "Dùng sơ đồ phòng hộ một kỳ để xác định số cổ phiếu và hai trạng thái giá. Bài áp dụng danh mục đó riêng tại từng nút của cây nhiều kỳ.",
      ),
      [
        [
          p(
            "Distinguish the claim's delta from the portfolio's side",
            "Phân biệt delta của quyền với chiều của cả vị thế",
          ),
          p(
            "The binomial delta at a continuation node is the difference in child claim values divided by the difference in child stock prices, in shares per one unit of the claim. A writer of one option needs the replicating portfolio to offset the liability, so uses +Δ shares with its bank leg. A holder can offset local stock sensitivity with −Δ shares. A long put often has negative delta, so its writer's replicating stock leg can be short. Convert the number of claims using each contract's multiplier.",
            "Delta tại nút còn giữ quyền bằng chênh giá trị quyền ở hai nút sau chia cho chênh giá cổ phiếu, đơn vị là số cổ phiếu trên một đơn vị quyền. Bên bán một quyền cần danh mục tái tạo để bù nghĩa vụ, nên giữ +Δ cổ phiếu cùng vế tiền. Bên mua có thể dùng −Δ cổ phiếu để bù độ nhạy theo giá. Quyền bán mua vào thường có delta âm, nên vế cổ phiếu để bên bán quyền tái tạo có thể là bán khống. Quy đổi tổng số quyền từ số đơn vị mỗi hợp đồng.",
          ),
        ],
        [
          p(
            "Rebalance conditionally, not on a static schedule of holdings",
            "Điều chỉnh theo nút thực tế, không giữ nguyên lượng ban đầu",
          ),
          p(
            "At the next trade date solve for the new stock-and-bank holdings using the node actually reached. In the ideal tree the value delivered by the old portfolio supports the new one, or meets exercise settlement. Outside that model, discrete moves, limited trading, hedge costs, uncertain volatility and early assignment can cause tracking errors and funding needs. If the claim is exercised, settle or unwind its positions; the option is no longer an open exposure.",
            "Đến ngày giao dịch tiếp theo, tính lại lượng cổ phiếu và tiền theo nút thực tế đã đến. Trong cây lý tưởng, giá trị danh mục cũ đủ để chuyển sang danh mục mới hoặc thanh toán khi thực hiện quyền. Ngoài mô hình, giá nhảy, hạn chế giao dịch, phí, độ biến động chưa biết và phân bổ nghĩa vụ sớm có thể gây sai lệch và cần thêm vốn. Khi quyền đã thực hiện, thanh toán hay đóng các vế liên quan; quyền đó không còn là vị thế đang mở.",
          ),
        ],
      ],
    ),
    concept(
      "volatility-and-grid",
      p(
        "Volatility, step size and model validation",
        "Độ biến động, độ dài bước và kiểm tra mô hình",
      ),
      r.grid,
      p(
        "Read the vignette's comparison of American and European tree outputs. The software illustration is optional; identify the model input and exercise setting that differ from the original workshops.",
        "Đọc phần so giá quyền kiểu Mỹ và châu Âu trên cây. Không cần chạy phần mềm; xác định các thông số mô hình và cách chọn quyền thực hiện khác với hai bài trên site.",
      ),
      [
        [
          p(
            "Convert annual inputs to a step before pricing",
            "Quy đổi thông số năm ra mỗi bước trước khi tính",
          ),
          p(
            "One standard choice is the Cox–Ross–Rubinstein tree. With time to expiry T in years split into n equal steps h=T/n, annual volatility σ and continuous annual risk-free rate r, choose u=exp(σ√h), d=1/u and R=exp(rh) in the non-dividend model. Check d<R<u and keep σ, r and h on matching units. A stock paying dividends or an underlying other than stock requires its own carry and cash-flow treatment; do not copy the no-income stock rule unchanged.",
            "Một cách phổ biến là cây Cox–Ross–Rubinstein. Nếu T tính bằng năm, chia n bước đều h=T/n, với độ biến động năm σ và lãi suất phi rủi ro năm ghép liên tục r, đặt u=exp(σ√h), d=1/u và R=exp(rh) cho cổ phiếu không cổ tức. Kiểm tra d<R<u và dùng đơn vị nhất quán cho σ, r, h. Cổ phiếu có cổ tức hoặc tài sản cơ sở khác cần xử lý thu nhập và chi phí nắm giữ riêng, không áp nguyên quy tắc cho cổ phiếu không thu nhập.",
          ),
        ],
        [
          p(
            "A finer grid is a numerical check, not proof of accuracy",
            "Lưới mịn hơn để kiểm tra số, không chứng minh mô hình đúng",
          ),
          p(
            "Increase the step count while keeping maturity and annual inputs fixed. Report price changes and any shift in the exercise boundary; small up/down differences can oscillate as strike placement changes on a tree. Validate basic bounds, the European replication identity and American value no lower than European for matched terms. Then test volatility, funding, dates and exercise assumptions separately. A convergent tree can still be wrong about the market if its inputs or assumptions are wrong.",
            "Tăng số bước nhưng giữ nguyên kỳ hạn và thông số năm. Ghi giá đổi ra sao và ranh giới thực hiện có dịch chuyển không; kết quả có thể dao động khi vị trí giá thực hiện so với các nút thay đổi. Kiểm tra cận giá, điều kiện tái tạo quyền châu Âu và giá kiểu Mỹ không thấp hơn kiểu châu Âu khi điều khoản khớp. Sau đó thử riêng độ biến động, nguồn vốn, ngày và quyền thực hiện. Cây hội tụ vẫn có thể lệch thị trường nếu thông số hoặc giả định sai.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "What is one negative bank holding in replication?",
        "Vế tiền âm trong danh mục tái tạo có nghĩa gì?",
      ),
      p(
        "Borrow that amount today and repay its one-step future value.",
        "Vay số tiền đó hôm nay và trả khoản tăng theo lãi sau một kỳ.",
      ),
    ],
    [
      p(
        "Must the growth factor be strictly between d and u?",
        "Hệ số tăng của tiền có phải nằm hẳn giữa d và u không?",
      ),
      p(
        "Yes with both states possible and reversible frictionless trades; equality still permits a gain in one branch.",
        "Có nếu hai trạng thái đều có thể và giao dịch được hai chiều không ma sát; bằng ở một nhánh vẫn có thể lãi nhánh kia.",
      ),
    ],
    [
      p(
        "Does changing K change q in this no-dividend tree?",
        "Trong cây không cổ tức, đổi K có làm đổi q không?",
      ),
      p(
        "No; q prices the stock and bank. The strike determines terminal claim cash.",
        "Không; q dựa vào giá cổ phiếu và tiền. K quyết định dòng tiền quyền chọn cuối kỳ.",
      ),
    ],
    [
      p(
        "Why does the middle node have two paths?",
        "Vì sao nút giữa có hai đường đi tới?",
      ),
      p(
        "Up then down and down then up produce the same value with fixed multipliers.",
        "Tăng rồi giảm và giảm rồi tăng cho cùng giá khi hai hệ số cố định.",
      ),
    ],
    [
      p(
        "At an eligible node where exercise pays 18 and continuation is 15, what value is rolled back?",
        "Tại nút được thực hiện, nhận ngay 18 còn chờ đáng 15. Tính lùi dùng giá trị nào?",
      ),
      p(
        "18 for American; use continuation for a European claim with time left.",
        "Dùng 18 với kiểu Mỹ; quyền châu Âu còn hạn dùng giá trị chờ.",
      ),
    ],
    [
      p(
        "If put delta is −0.4 per share, what stock leg hedges a writer of one option on 50 shares?",
        "Delta quyền bán là −0,4 mỗi cổ phiếu. Bên bán một hợp đồng ứng với 50 cổ phiếu dùng vế cổ phiếu nào?",
      ),
      p(
        "Short 20 shares as part of the replicating portfolio, with its bank leg.",
        "Bán khống 20 cổ phiếu trong danh mục tái tạo, kèm vế tiền.",
      ),
    ],
    [
      p(
        "What stays fixed when checking more time steps?",
        "Khi kiểm tra bằng nhiều bước hơn, giữ nguyên gì?",
      ),
      p(
        "Calendar expiry and annual market inputs. Rebuild u, d and R at the finer step.",
        "Giữ ngày hết hạn và thông số thị trường theo năm. Tính lại u, d và R theo bước nhỏ hơn.",
      ),
    ],
    [
      p(
        "Does numerical convergence remove hedge liquidity risk?",
        "Kết quả cây hội tụ có xóa rủi ro thanh khoản phòng hộ không?",
      ),
      p(
        "No; trade sizes, funding deadlines, costs and model assumptions still need validation.",
        "Không; vẫn phải kiểm tra khối lượng giao dịch, hạn cần tiền, phí và giả định mô hình.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "Hull Chapter 13 practice covers one-step replication, two-step puts, American exercise and delta. The workshops on this site provide all inputs separately.",
    "Bài cuối Chương 13 của Hull ôn tái tạo một bước, quyền bán hai bước, thực hiện sớm và delta. Các bài ở đây đã cho đủ dữ kiện để làm riêng.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Binomial valuation and dynamic replication",
  "Định giá cây nhị phân và điều chỉnh danh mục tái tạo",
);
export const derivativeBinomial = {
  id: derivativeBinomialId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introKey,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "replication-and-weights-workshop",
      title: "Workshop: Reconcile stock-and-bank and risk-neutral prices",
      titleVi:
        "Ví dụ có hướng dẫn: Đối chiếu giá tái tạo và giá trung lập rủi ro",
      content: replicationWorkshop[0],
      contentVi: replicationWorkshop[1],
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "early-exercise-practice",
      title: "Independent practice: Decide when to exercise the put",
      titleVi: "Tự luyện: Quyết định khi nào thực hiện quyền bán",
      content: stoppingPractice[0],
      contentVi: stoppingPractice[1],
      estimatedMinutes: 35,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
