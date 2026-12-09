import type { LocalText } from "../microeconomics/types";
import type { MacroChapterKey } from "./calculations";
import { localizedNumber, macroPolicyCases } from "./policy-bank-cases";

const p = (en: string, vi: string): LocalText => [en, vi];
const vi = (n: number) => localizedNumber(n, 1);

export type ReasoningCase = {
  prompt: LocalText;
  options: readonly [correct: LocalText, wrong: LocalText, wrong: LocalText];
};

const extraCases = {
  overview: [
    (n) => {
      const potential = 400 + 2 * n;
      const loss = 12 + (n % 5);
      const actual = potential - loss;
      return {
        prompt: p(
          `The first estimate of this quarter's real GDP was ${actual}, with potential output estimated at ${potential}. The statistics office revises actual GDP up by ${loss + 4}, while potential is unchanged. All levels are trillion VND per quarter. What can the revision establish about this quarter?`,
          `Ước tính lần đầu cho biết GDP thực quý này là ${actual}, còn sản lượng tiềm năng là ${potential}. Cơ quan thống kê điều chỉnh GDP thực lên thêm ${loss + 4}, giữ nguyên ước tính tiềm năng. Đơn vị là nghìn tỷ đồng mỗi quý. Sau điều chỉnh, có thể kết luận gì về quý này?`,
        ),
        options: [
          p(
            "The estimated gap switches from negative to positive. This is a revision about the same quarter, not a new quarter of growth.",
            "Khoảng cách giữa sản lượng thực tế và tiềm năng đổi từ âm sang dương. Đây là cập nhật số liệu của cùng một quý, không phải tăng trưởng sang quý mới.",
          ),
          p(
            "The gap remains negative because the office did not raise potential output.",
            "Khoảng cách vẫn âm vì cơ quan thống kê không nâng ước tính sản lượng tiềm năng.",
          ),
          p(
            "The economy grew by the size of the revision from one quarter to the next.",
            "Nền kinh tế tăng trưởng qua hai quý đúng bằng phần số liệu điều chỉnh.",
          ),
        ],
      };
    },
    (n) => {
      const before = 410 + n;
      return {
        prompt: p(
          `An economy starts at real output ${before} and price index 100. Confidence rises, but shipping capacity also expands. After both events, output is ${before + 16} and the index is 100. In a short-run AD–AS model with upward-sloping supply, which explanation fits all observations?`,
          `Sản lượng thực ban đầu là ${before}, chỉ số giá là 100. Niềm tin của người tiêu dùng tăng, đồng thời năng lực vận chuyển được cải thiện. Sau hai sự kiện, sản lượng lên ${before + 16}, chỉ số giá vẫn là 100. Với đường tổng cung ngắn hạn dốc lên, cách giải thích nào phù hợp với cả hai số liệu?`,
        ),
        options: [
          p(
            "AD and short-run supply can both shift right, reinforcing the output increase while offsetting each other's effects on prices.",
            "Tổng cầu và tổng cung ngắn hạn có thể cùng dịch sang phải. Cả hai làm sản lượng tăng nhưng tác động lên mức giá theo hai chiều ngược nhau.",
          ),
          p(
            "AD shifted right on its own, raising output while prices were unaffected along the upward-sloping supply curve.",
            "Chỉ tổng cầu dịch sang phải: sản lượng tăng mà giá không đổi dọc đường tổng cung dốc lên.",
          ),
          p(
            "The unchanged price index rules out any shift of either curve.",
            "Chỉ số giá không đổi chứng tỏ không đường nào dịch chuyển.",
          ),
        ],
      };
    },
    (n) => {
      const potential = 400 + 3 * n;
      const initialGap = 10 + (n % 7);
      const gain = 4 + (n % 5);
      return {
        prompt: p(
          `Output was ${potential - initialGap} and potential was ${potential}. This quarter output rose by ${gain}, but an updated capacity estimate raises potential by ${gain + 6}. All levels are trillion VND per quarter. What happened to the output shortfall in trillion VND?`,
          `Sản lượng kỳ trước là ${potential - initialGap}, còn sản lượng tiềm năng là ${potential}. Quý này sản lượng tăng ${gain}, nhưng ước tính tiềm năng tăng ${gain + 6} vì năng lực sản xuất được đánh giá lại. Tất cả tính bằng nghìn tỷ đồng mỗi quý. Khoảng thiếu hụt sản lượng đổi thế nào?`,
        ),
        options: [
          p(
            `It widened from ${initialGap} to ${initialGap + 6} even though output rose.`,
            `Khoảng thiếu tăng từ ${initialGap} lên ${initialGap + 6} dù sản lượng thực tế đã tăng.`,
          ),
          p(
            `It narrowed from ${initialGap} to ${initialGap - gain} because output rose and potential should remain at the old estimate.`,
            `Khoảng thiếu giảm từ ${initialGap} xuống ${initialGap - gain} vì sản lượng tăng, còn tiềm năng phải tính theo mức cũ.`,
          ),
          p(
            `It widened to ${initialGap + gain + 6} because only the revised potential affects the comparison.`,
            `Khoảng thiếu tăng lên ${initialGap + gain + 6} vì chỉ thay đổi của tiềm năng ảnh hưởng đến phép so sánh.`,
          ),
        ],
      };
    },
  ],
  measurement: [
    (n) => {
      const workers = 80 + n;
      const looking = 8 + (n % 5);
      const join = 3 + (n % 4);
      return {
        prompt: p(
          `A survey starts with ${workers} employed, ${looking} unemployed and ${join + 20} outside the labor force. Then ${join} of the people outside start actively looking and become available for work. No jobs or population counts change. What happens to the participation and unemployment rates?`,
          `Khảo sát ban đầu có ${workers} người có việc, ${looking} người thất nghiệp và ${join + 20} người ngoài lực lượng lao động. Sau đó, ${join} người thuộc nhóm cuối bắt đầu tìm việc và sẵn sàng đi làm. Số người có việc và dân số không đổi. Tỷ lệ tham gia và tỷ lệ thất nghiệp thay đổi thế nào?`,
        ),
        options: [
          p(
            "Participation and unemployment both rise. The labor force grows, and every entrant is unemployed.",
            "Cả tỷ lệ tham gia và tỷ lệ thất nghiệp đều tăng. Lực lượng lao động đông hơn, và toàn bộ người mới tham gia đều chưa có việc.",
          ),
          p(
            "Participation rises, but the unemployment rate must fall because its denominator increases.",
            "Tỷ lệ tham gia tăng, nhưng tỷ lệ thất nghiệp phải giảm vì mẫu số lớn hơn.",
          ),
          p(
            "Participation is unchanged because the total population is unchanged.",
            "Tỷ lệ tham gia không đổi vì dân số không đổi.",
          ),
        ],
      };
    },
    (n) => {
      const flour = 30 + n;
      const retail = flour + 55;
      const fee = 7 + (n % 6);
      return {
        prompt: p(
          `This quarter a domestic mill sells flour for ${flour} million VND to a bakery, which uses all of it to make final bread worth ${retail} million. Separately, a household buys a used oven for 20 million and pays a local broker ${fee} million for arranging that sale. There are no other purchases or inputs. What total contribution do the listed transactions make to GDP this quarter?`,
          `Trong quý, xưởng xay trong nước bán bột cho tiệm bánh với giá ${flour} triệu đồng. Tiệm dùng hết bột để làm bánh thành phẩm trị giá ${retail} triệu. Trong một giao dịch riêng, hộ gia đình mua lò cũ giá 20 triệu và trả ${fee} triệu cho bên môi giới trong nước. Không có khoản mua hay đầu vào nào khác. Các giao dịch trên đóng góp tổng cộng bao nhiêu vào GDP quý này?`,
        ),
        options: [
          p(
            `${retail + fee} million VND: count the final bread and the newly provided brokerage service.`,
            `${retail + fee} triệu đồng: tính bánh thành phẩm và dịch vụ môi giới mới cung cấp.`,
          ),
          p(
            `${retail + flour + fee} million VND: add the flour sale to the bread and brokerage service.`,
            `${retail + flour + fee} triệu đồng: cộng tiền bán bột vào giá trị bánh và dịch vụ môi giới.`,
          ),
          p(
            `${retail + 20 + fee} million VND: add both the old oven's selling price and the brokerage fee.`,
            `${retail + 20 + fee} triệu đồng: tính cả giá bán lò cũ lẫn phí môi giới.`,
          ),
        ],
      };
    },
    (n) => {
      const importPrice = 2 + n / 10;
      return {
        prompt: p(
          `A household price index includes imported cooking oil. Imported oil becomes ${localizedNumber(importPrice, 0)}% more expensive this year, while quantities and prices of all domestically produced final goods and services are unchanged. Holding the consumer basket fixed, what do the two price measures show?`,
          `Chỉ số giá tiêu dùng tính cả dầu ăn nhập khẩu. Năm nay dầu nhập khẩu tăng giá ${vi(importPrice)}%, còn giá và lượng của mọi hàng hóa, dịch vụ cuối cùng sản xuất trong nước đều không đổi. Nếu giữ nguyên giỏ hàng tiêu dùng, hai chỉ số giá thay đổi thế nào?`,
        ),
        options: [
          p(
            "CPI rises because the basket contains imported oil. The GDP deflator does not rise because it prices domestic output.",
            "CPI tăng vì giỏ hàng có dầu nhập khẩu. Chỉ số điều chỉnh GDP không tăng vì chỉ số này dựa trên sản phẩm làm ra trong nước.",
          ),
          p(
            "Both indices rise at the same rate because every household purchase is domestic output.",
            "Hai chỉ số tăng cùng tỷ lệ vì mọi khoản hộ gia đình mua đều là sản lượng trong nước.",
          ),
          p(
            "Only the GDP deflator rises because CPI excludes imports.",
            "Chỉ chỉ số điều chỉnh GDP tăng vì CPI không tính hàng nhập khẩu.",
          ),
        ],
      };
    },
  ],
  expenditure: [
    (n) => {
      const output = 300 + 4 * n;
      const short = 8 + (n % 5);
      return {
        prompt: p(
          `At current output of ${output}, planned spending is ${output + short}. Firms can fill current orders by drawing down previously produced goods. Prices are fixed. How can measured total expenditure equal output even before planned spending returns to equilibrium?`,
          `Sản lượng kỳ này là ${output}, còn chi tiêu dự kiến là ${output + short}. Doanh nghiệp có thể lấy hàng làm từ kỳ trước để giao đủ đơn. Giá không đổi. Vì sao tổng chi tiêu theo hạch toán vẫn bằng sản lượng dù chi tiêu dự kiến chưa về cân bằng?`,
        ),
        options: [
          p(
            `Unplanned inventory investment is −${short}; combining it with planned spending gives current output.`,
            `Đầu tư tồn kho ngoài dự kiến bằng −${short}; cộng khoản này với chi tiêu dự kiến sẽ ra đúng sản lượng kỳ này.`,
          ),
          p(
            `Unplanned inventory investment is +${short} because buyers take goods from the warehouse.`,
            `Đầu tư tồn kho ngoài dự kiến bằng +${short} vì người mua lấy hàng từ kho.`,
          ),
          p(
            "Realized spending excludes all goods drawn from inventory, so inventories never enter expenditure GDP.",
            "Chi tiêu thực tế loại bỏ toàn bộ hàng lấy từ kho, nên tồn kho không bao giờ được tính vào GDP theo chi tiêu.",
          ),
        ],
      };
    },
    (n) => {
      const current = 180 + 4 * n;
      return {
        prompt: p(
          `Households follow C = 40 + 0.75Yd, with current disposable income ${current}. A program increases disposable income by 20, and the same consumption rule still applies. What fraction of the extra income is saved, and which rate should you use?`,
          `Hộ gia đình có hàm tiêu dùng C = 40 + 0,75Yd và thu nhập khả dụng hiện tại là ${current}. Một chương trình giúp thu nhập khả dụng tăng thêm 20; hàm tiêu dùng không đổi. Hộ để dành bao nhiêu phần thu nhập tăng thêm? Cần dùng tỷ lệ nào?`,
        ),
        options: [
          p(
            "They save 5 out of 20. Apply the marginal saving rate to the income change.",
            "Hộ để dành 5 trên 20. Lấy khuynh hướng tiết kiệm cận biên nhân với phần thu nhập tăng thêm.",
          ),
          p(
            "They save 15 out of 20 because 0.75 is the marginal saving rate.",
            "Hộ để dành 15 trên 20 vì 0,75 là khuynh hướng tiết kiệm cận biên.",
          ),
          p(
            "Multiply 20 by the initial average share of income saved; the slope describes total, not extra, spending.",
            "Lấy 20 nhân với tỷ lệ tiết kiệm bình quân ban đầu vì độ dốc nói về tổng chi tiêu, không phải phần tăng thêm.",
          ),
        ],
      };
    },
    (n) => {
      const plan = 48 + 4 * n;
      return {
        prompt: p(
          `Two fixed-price economies both start in equilibrium. The first has planned spending E = ${plan} + 0.75Y. The second has E = ${plan} + 0.50Y. In each, autonomous spending falls by 12 and the slope stays fixed. Compare the changes in equilibrium output, not their starting levels.`,
          `Hai nền kinh tế ban đầu đều cân bằng và giá không đổi. Nền kinh tế thứ nhất có chi tiêu dự kiến E = ${plan} + 0,75Y; nền kinh tế thứ hai có E = ${plan} + 0,50Y. Phần chi tiêu không phụ thuộc vào thu nhập ở mỗi nơi đều giảm 12, còn độ dốc giữ nguyên. Hãy so mức giảm sản lượng cân bằng, không so mức xuất phát.`,
        ),
        options: [
          p(
            "Output falls 48 in the first and 24 in the second. The steeper spending line creates a stronger feedback from income to spending.",
            "Sản lượng giảm 48 ở nơi thứ nhất và 24 ở nơi thứ hai. Đường chi tiêu dốc hơn làm mỗi vòng thu nhập giảm kéo chi tiêu xuống mạnh hơn.",
          ),
          p(
            "Output falls 24 in the first and 48 in the second because the smaller slope creates a larger spending multiplier.",
            "Sản lượng giảm 24 ở nơi thứ nhất và 48 ở nơi thứ hai vì độ dốc nhỏ hơn cho số nhân lớn hơn.",
          ),
          p(
            "Output falls 12 in both because the two autonomous changes are the same.",
            "Sản lượng đều giảm 12 vì khoản chi ban đầu ở mỗi nơi giảm bằng nhau.",
          ),
        ],
      };
    },
  ],
  fiscal: [
    (n) => {
      const taxes = 6 + (n % 8);
      const benefits = 4 + (n % 5);
      return {
        prompt: p(
          `During a downturn, receipts fall by ${taxes} and benefit payments rise by ${benefits} billion VND under existing rules. Purchases and interest payments are unchanged and there is no new law. What happens to the budget balance (revenue minus spending), and how should you classify the change?`,
          `Khi kinh tế suy giảm, thu ngân sách giảm ${taxes} tỷ đồng và chi trợ cấp tăng ${benefits} tỷ theo quy định hiện hành. Chi mua và chi trả lãi không đổi, không có luật mới. Cán cân ngân sách (thu trừ chi) đổi thế nào và đây là loại thay đổi gì?`,
        ),
        options: [
          p(
            `It worsens by ${taxes + benefits} billion VND through automatic stabilizers.`,
            `Cán cân xấu đi ${taxes + benefits} tỷ đồng do cơ chế ổn định tự động.`,
          ),
          p(
            `It worsens by ${taxes + benefits} billion VND, proving that the legislature passed a stimulus.`,
            `Cán cân xấu đi ${taxes + benefits} tỷ đồng, chứng tỏ cơ quan lập pháp đã thông qua gói kích thích.`,
          ),
          p(
            `Only the ${taxes}-billion revenue fall matters because transfers do not enter GDP as purchases.`,
            `Chỉ tính phần thu giảm ${taxes} tỷ vì trợ cấp không được hạch toán là chi mua trong GDP.`,
          ),
        ],
      };
    },
    (n) => {
      const increase = 12 + n;
      return {
        prompt: p(
          `In a fixed-price model with no imports or proportional taxes, MPC is 0.75. Compare an extra ${increase} billion VND of government purchases with an equal lump-sum transfer to households. No other policies move. Which statement explains the difference in output effects?`,
          `Trong mô hình giữ giá cố định, không có nhập khẩu hay thuế theo tỷ lệ thu nhập, khuynh hướng tiêu dùng cận biên là 0,75. So sánh hai cách: chính phủ tăng chi mua ${increase} tỷ đồng hoặc tăng trợ cấp một lần đúng bằng số đó. Các chính sách khác giữ nguyên. Vì sao tác động lên sản lượng khác nhau?`,
        ),
        options: [
          p(
            `Purchases add ${4 * increase} and the transfer adds ${3 * increase} billion VND to equilibrium output. Only 75% of the transfer enters the first round of spending.`,
            `Chi mua làm sản lượng cân bằng tăng ${4 * increase} tỷ, còn trợ cấp làm sản lượng tăng ${3 * increase} tỷ. Ở vòng đầu, hộ chỉ chi tiêu 75% khoản trợ cấp.`,
          ),
          p(
            `Both add ${4 * increase} billion VND because each enters the first round in full.`,
            `Cả hai làm sản lượng tăng ${4 * increase} tỷ vì toàn bộ số tiền đều đi vào chi tiêu vòng đầu.`,
          ),
          p(
            "The transfer has no effect because it is not itself a government purchase.",
            "Trợ cấp không ảnh hưởng đến sản lượng vì bản thân nó không phải khoản chi mua của chính phủ.",
          ),
        ],
      };
    },
    (n) => {
      const revenue = 85 + n;
      const expense = revenue - 6;
      const interest = 11 + (n % 6);
      return {
        prompt: p(
          `Annual revenue is ${revenue} billion VND, non-interest spending is ${expense} billion, and interest is ${interest} billion. Ignore asset sales and valuation changes. Why can the government have a primary surplus but still need to borrow?`,
          `Thu ngân sách cả năm là ${revenue} tỷ đồng, chi chưa kể lãi là ${expense} tỷ và tiền lãi là ${interest} tỷ. Bỏ qua bán tài sản và thay đổi do định giá. Vì sao ngân sách có thặng dư sơ cấp nhưng chính phủ vẫn phải vay?`,
        ),
        options: [
          p(
            `The primary surplus is 6 billion, but interest exceeds it; the overall deficit is ${interest - 6} billion VND.`,
            `Thặng dư sơ cấp là 6 tỷ nhưng không đủ trả lãi; tính cả lãi, ngân sách thâm hụt ${interest - 6} tỷ đồng.`,
          ),
          p(
            "The primary surplus guarantees an overall surplus because interest is never part of government spending.",
            "Có thặng dư sơ cấp thì ngân sách chắc chắn thặng dư vì không bao giờ tính tiền lãi vào chi ngân sách.",
          ),
          p(
            `The primary deficit is ${interest - 6} billion because the primary balance includes interest.`,
            `Ngân sách thâm hụt sơ cấp ${interest - 6} tỷ vì cán cân sơ cấp tính cả tiền lãi.`,
          ),
        ],
      };
    },
  ],
  money: [
    (n) => {
      const amount = 12 + n;
      return {
        prompt: p(
          `A borrower uses ${amount} billion VND from their own deposit at the lending bank to repay loan principal. Ignore interest, fees, and other transactions. Which balance sheet change distinguishes repayment from a transfer to another bank?`,
          `Người vay dùng ${amount} tỷ đồng trong tài khoản tại chính ngân hàng cho vay để trả nợ gốc. Bỏ qua lãi, phí và giao dịch khác. Bảng cân đối thay đổi thế nào, khác gì so với chuyển tiền sang ngân hàng khác?`,
        ),
        options: [
          p(
            "The loan asset and deposit liability both fall. Bank reserves do not have to move for this same-bank repayment.",
            "Khoản cho vay bên tài sản và tiền gửi bên nợ phải trả cùng giảm. Trả nợ trong cùng ngân hàng không cần chuyển dự trữ.",
          ),
          p(
            "The loan asset falls but the deposit liability is unchanged because all principal payments are transfers.",
            "Khoản cho vay giảm nhưng tiền gửi giữ nguyên vì mọi khoản trả gốc đều là chuyển tiền.",
          ),
          p(
            "The bank loses reserves instead of reducing the customer's deposit balance.",
            "Ngân hàng mất dự trữ thay vì trừ tiền gửi của khách hàng.",
          ),
        ],
      };
    },
    (n) => {
      const initial = 80 + 4 * n;
      return {
        prompt: p(
          `In a fixed-real-balances model, Y rises and people want to hold more money at any given interest rate. The price level and real supply (${initial}) are fixed. What changes in the graph, and why is this not the effect of expanding real supply?`,
          `Trong mô hình giữ cung tiền thực cố định, Y tăng khiến người dân muốn giữ nhiều tiền hơn tại mọi mức lãi suất. Mức giá và cung tiền thực (${initial}) giữ nguyên. Đồ thị thay đổi thế nào và vì sao không thể gọi đây là tác động của tăng cung tiền?`,
        ),
        options: [
          p(
            "Money demand shifts right; the rate rises to bring desired balances back in line with the unchanged supply.",
            "Cầu tiền dịch sang phải. Lãi suất tăng để lượng tiền người dân muốn giữ bằng mức cung cũ.",
          ),
          p(
            "Money supply moves right because income is higher, lowering the rate on the original demand curve.",
            "Cung tiền dịch sang phải do thu nhập cao hơn, kéo lãi suất giảm dọc đường cầu cũ.",
          ),
          p(
            "There is only movement down the old demand curve because income and the rate always change together.",
            "Điểm cân bằng chỉ đi xuống dọc đường cầu cũ vì thu nhập và lãi suất luôn thay đổi cùng nhau.",
          ),
        ],
      };
    },
    (n) => {
      const rate = 5 + n / 10;
      const old = rate - 3;
      const next = rate + 1;
      return {
        prompt: p(
          `A one-year loan has a fixed nominal rate of ${localizedNumber(rate, 0)}%. Expected inflation over the same year is revised from ${localizedNumber(old, 0)}% to ${localizedNumber(next, 0)}%. No contract terms change. Using the usual interest-minus-inflation approximation, what happens to the expected real borrowing cost?`,
          `Khoản vay một năm có lãi suất danh nghĩa cố định ${vi(rate)}%. Kỳ vọng lạm phát cho đúng năm đó được điều chỉnh từ ${vi(old)}% lên ${vi(next)}%. Điều khoản vay không đổi. Dùng cách tính gần đúng bằng lãi suất danh nghĩa trừ lạm phát, chi phí vay thực dự kiến đổi thế nào?`,
        ),
        options: [
          p(
            "It moves from about 3% to −1%. The nominal payment schedule is unchanged.",
            "Chi phí vay thực dự kiến giảm từ khoảng 3% xuống −1%. Số tiền phải trả theo hợp đồng không đổi.",
          ),
          p(
            "It rises by four percentage points because lenders always pass expected inflation into existing loan rates.",
            "Chi phí vay thực tăng bốn điểm phần trăm vì ngân hàng luôn nâng lãi suất khoản vay cũ theo kỳ vọng lạm phát.",
          ),
          p(
            "It stays at 3% because a fixed nominal rate is also a fixed real rate.",
            "Chi phí vay thực vẫn là 3% vì lãi suất danh nghĩa cố định thì lãi suất thực cũng cố định.",
          ),
        ],
      };
    },
  ],
  islm: [
    (n) => {
      const initial = 300 + 2 * n;
      const decline = 20 + 2 * (n % 6);
      return {
        prompt: p(
          `At fixed prices, autonomous spending weakens and IS shifts left by ${decline} output units at every rate. Output started at ${initial}. Compare a central bank that holds the interest rate fixed with an upward-sloping unchanged LM. What offsets the spending fall under the second rule?`,
          `Khi giá không đổi, phần chi tiêu không phụ thuộc vào thu nhập giảm làm đường IS dịch sang trái ${decline} đơn vị sản lượng ở mọi mức lãi suất. Sản lượng ban đầu là ${initial}. So sánh hai trường hợp: ngân hàng trung ương giữ lãi suất, hoặc nền kinh tế nằm trên đường LM dốc lên không đổi. Điều gì bù một phần chi tiêu giảm trong trường hợp thứ hai?`,
        ),
        options: [
          p(
            "With upward-sloping LM, output and the interest rate both fall. The lower rate dampens the output loss compared with a fixed rate.",
            "Với LM dốc lên, cả sản lượng lẫn lãi suất cùng giảm. Lãi suất thấp hơn làm sản lượng giảm ít hơn so với trường hợp giữ lãi suất.",
          ),
          p(
            "With unchanged LM the rate rises, so interest-sensitive spending weakens further.",
            "Với LM không đổi, lãi suất tăng, nên các khoản chi nhạy với lãi suất giảm thêm.",
          ),
          p(
            "Holding the rate fixed prevents output from falling because there is no movement along LM.",
            "Giữ lãi suất khiến sản lượng không thể giảm vì không có di chuyển dọc đường LM.",
          ),
        ],
      };
    },
    (n) => {
      const a = 350 + 2 * n;
      const shift = 2 + (n % 4);
      const output = 10 * shift;
      return {
        prompt: p(
          `IS is Y = ${a} − 20i. LM starts at i = 0.05Y − 8. An increase in real balances lowers its intercept by ${shift} percentage points; IS does not move. Compare the two intersections. Which answer gets both the direction and size of the output change right?`,
          `Đường IS là Y = ${a} − 20i, còn LM ban đầu là i = 0,05Y − 8. Cung tiền thực tăng làm tung độ gốc của LM giảm ${shift} điểm phần trăm; đường IS không dịch. So hai giao điểm. Phương án nào nêu đúng cả chiều lẫn mức thay đổi của sản lượng?`,
        ),
        options: [
          p(
            `Output rises by ${output} and i falls by ${shift / 2} percentage points along the unchanged IS.`,
            `Sản lượng tăng ${output} và i giảm ${vi(shift / 2)} điểm phần trăm dọc đường IS cũ.`,
          ),
          p(
            `Output rises by ${2 * output} because the equilibrium rate must fall by the full intercept change.`,
            `Sản lượng tăng ${2 * output} vì lãi suất cân bằng phải giảm đúng bằng mức giảm của tung độ gốc.`,
          ),
          p(
            "Output cannot change because the goods-market equation did not shift.",
            "Sản lượng không thể đổi vì phương trình thị trường hàng hóa không đổi.",
          ),
        ],
      };
    },
    (n) => {
      const current = 250 + 3 * n;
      const extra = 12 + (n % 9);
      return {
        prompt: p(
          `At the current output ${current}, a new public spending program would raise goods-market equilibrium output by ${extra} if the rate were fixed. The central bank instead wants to keep output at ${current} in the short run. IS slopes down; what rate response would bring the new IS back to that same output?`,
          `Tại mức sản lượng ${current}, một chương trình chi tiêu công mới sẽ làm sản lượng cân bằng trên thị trường hàng hóa tăng ${extra} nếu giữ nguyên lãi suất. Ngân hàng trung ương lại muốn giữ sản lượng ở ${current} trong ngắn hạn. Đường IS dốc xuống. Phải điều chỉnh lãi suất theo hướng nào để cân bằng trên đường IS mới vẫn cho mức sản lượng cũ?`,
        ),
        options: [
          p(
            "Raise the rate. Lower interest-sensitive spending can offset the program while IS remains shifted.",
            "Tăng lãi suất. Các khoản chi nhạy với lãi suất giảm có thể bù phần tăng chi công, dù đường IS vẫn ở vị trí mới.",
          ),
          p(
            "Lower the rate to reverse the increase in investment along the new IS.",
            "Giảm lãi suất để đảo ngược phần đầu tư tăng dọc đường IS mới.",
          ),
          p(
            "Leave the rate fixed because government purchases do not enter planned spending.",
            "Giữ nguyên lãi suất vì chi mua của chính phủ không tính vào chi tiêu dự kiến.",
          ),
        ],
      };
    },
  ],
  inflation: [
    (n) => {
      const expected = 2 + n / 10;
      const shock = 2 + (n % 3);
      return {
        prompt: p(
          `The economy is at its natural unemployment rate. Expected inflation is ${localizedNumber(expected, 0)}%, but an input cost shock adds ${shock} percentage points to actual inflation. In the expectations-augmented Phillips model, what happens if the shock ends next period and both unemployment and expectations stay fixed?`,
          `Tỷ lệ thất nghiệp đang đúng bằng mức tự nhiên. Lạm phát kỳ vọng là ${vi(expected)}%, nhưng chi phí đầu vào tăng làm lạm phát thực tế cao thêm ${shock} điểm phần trăm. Theo mô hình Phillips có kỳ vọng, nếu cú sốc chấm dứt kỳ tới và cả thất nghiệp lẫn kỳ vọng không đổi, kết quả thế nào?`,
        ),
        options: [
          p(
            `Inflation falls from ${localizedNumber(expected + shock, 0)}% to ${localizedNumber(expected, 0)}%, but the price level still rises. The short-run curve shifts down.`,
            `Lạm phát giảm từ ${vi(expected + shock)}% xuống ${vi(expected)}%, nhưng mặt bằng giá vẫn tăng. Đường Phillips ngắn hạn dịch xuống.`,
          ),
          p(
            `Inflation becomes −${shock}% because prices must undo the effect of the earlier shock.`,
            `Lạm phát thành −${shock}% vì giá phải giảm để bù lại phần đã tăng do cú sốc trước đó.`,
          ),
          p(
            "The economy moves along the same short-run Phillips curve because unemployment is unchanged.",
            "Nền kinh tế di chuyển dọc đường Phillips ngắn hạn cũ vì thất nghiệp không đổi.",
          ),
        ],
      };
    },
    (n) => {
      const base = 122 + n;
      return {
        prompt: p(
          `A household's nominal wage rises by 3% over the year. Its cost-of-living index rises from ${base} to ${localizedNumber(base * 1.05, 0)} on the same base. Does purchasing power rise, and how do you compare the two series?`,
          `Lương danh nghĩa của một hộ tăng 3% trong năm. Chỉ số chi phí sinh hoạt của hộ tăng từ ${base} lên ${vi(base * 1.05)} trên cùng kỳ gốc. Sức mua của lương có tăng không? Phải so hai chỉ tiêu thế nào?`,
        ),
        options: [
          p(
            "It falls by about 1.9%. Divide the wage growth factor 1.03 by the price growth factor 1.05.",
            "Sức mua giảm khoảng 1,9%. Lấy hệ số tăng lương 1,03 chia cho hệ số tăng giá 1,05.",
          ),
          p(
            "It rises by 3% because the cost-of-living index does not affect the real value of a fixed wage contract.",
            "Sức mua tăng 3% vì chỉ số chi phí sinh hoạt không ảnh hưởng đến giá trị thực của lương theo hợp đồng.",
          ),
          p(
            "It falls by 5% because the entire price increase passes through and no part is offset by wages.",
            "Sức mua giảm 5% vì giá tăng bao nhiêu thì sức mua giảm bấy nhiêu, không cần tính phần lương tăng.",
          ),
        ],
      };
    },
    (n) => {
      const older = 108 + n;
      return {
        prompt: p(
          `On a consistent CPI base, the index was ${older}, then ${older - 4}, then ${older - 6} in three successive years. A commentator says the second fall was smaller, so the economy returned to positive inflation. Which reading is correct?`,
          `CPI của ba năm liên tiếp, tính trên cùng kỳ gốc, lần lượt là ${older}, ${older - 4}, ${older - 6}. Một người nhận xét lần giảm sau nhỏ hơn, vậy lạm phát đã dương trở lại. Nên đọc số liệu thế nào?`,
        ),
        options: [
          p(
            "Prices fell in both intervals. The latest inflation rate is closer to zero but still negative.",
            "Mặt bằng giá giảm trong cả hai giai đoạn. Tỷ lệ lạm phát mới nhất gần 0 hơn nhưng vẫn âm.",
          ),
          p(
            "Inflation became positive when the index fell by two points rather than four.",
            "Lạm phát đã dương vì chỉ số chỉ giảm hai điểm thay vì bốn điểm.",
          ),
          p(
            "Inflation is positive in both intervals because every index value exceeds 100.",
            "Lạm phát dương ở cả hai giai đoạn vì mọi chỉ số đều lớn hơn 100.",
          ),
        ],
      };
    },
  ],
  open: [
    (n) => {
      const demand = 75 + n;
      const supply = demand - 12 - (n % 5);
      return {
        prompt: p(
          `At the announced peg, buyers want ${demand} million USD and private sellers offer ${supply} million USD. Assume the central bank fills the gap immediately, settling against local currency with no offsetting operation. What happens to its reserves and to domestic reserve liquidity?`,
          `Tại tỷ giá neo công bố, bên mua cần ${demand} triệu USD nhưng bên bán tư nhân chỉ cung ứng ${supply} triệu USD. Giả sử ngân hàng trung ương bù ngay phần thiếu và thanh toán bằng nội tệ, không thực hiện giao dịch bù thanh khoản. Dự trữ ngoại hối và lượng dự trữ bằng nội tệ của các ngân hàng thay đổi thế nào?`,
        ),
        options: [
          p(
            `It sells ${demand - supply} million USD. Foreign reserves fall and the sale withdraws domestic reserve liquidity.`,
            `Ngân hàng trung ương bán ${demand - supply} triệu USD. Dự trữ ngoại hối giảm và giao dịch hút bớt dự trữ bằng nội tệ.`,
          ),
          p(
            `It buys ${demand - supply} million USD, adding foreign reserves and domestic liquidity.`,
            `Ngân hàng trung ương mua ${demand - supply} triệu USD, làm tăng dự trữ ngoại hối và thanh khoản nội tệ.`,
          ),
          p(
            "No reserves move because a fixed exchange rate automatically matches private demand and supply.",
            "Không cần giao dịch dự trữ vì tỷ giá cố định tự làm cung và cầu tư nhân bằng nhau.",
          ),
        ],
      };
    },
    (n) => {
      const saving = 95 + n;
      const before = saving - 7;
      const after = saving + 8;
      return {
        prompt: p(
          `National saving stays at ${saving} billion VND and domestic investment rises from ${before} to ${after}. Ignore net primary income and transfers with the rest of the world. What does the national-accounting identity imply about the current account after the investment change?`,
          `Tiết kiệm quốc gia vẫn là ${saving} tỷ đồng, đầu tư trong nước tăng từ ${before} lên ${after}. Bỏ qua thu nhập sơ cấp ròng và chuyển giao ròng với nước ngoài. Sau thay đổi, đồng nhất thức tài khoản quốc gia cho biết gì về cán cân vãng lai?`,
        ),
        options: [
          p(
            "It switches from a 7-billion surplus to an 8-billion deficit. The identity alone does not establish why investment rose.",
            "Cán cân chuyển từ thặng dư 7 tỷ sang thâm hụt 8 tỷ. Chỉ dựa vào đồng nhất thức không biết vì sao đầu tư tăng.",
          ),
          p(
            "It stays in surplus because national saving did not fall.",
            "Cán cân vẫn thặng dư vì tiết kiệm quốc gia không giảm.",
          ),
          p(
            "It moves to a 15-billion deficit because the entire investment change becomes the new deficit level.",
            "Cán cân chuyển sang thâm hụt 15 tỷ vì toàn bộ mức đầu tư tăng thêm bằng mức thâm hụt mới.",
          ),
        ],
      };
    },
    (n) => {
      const cost = 3 + n;
      return {
        prompt: p(
          `With the same labor, A can make ${cost * 6} bags of coffee or ${cost * 3} shirts; B can make ${cost * 2} bags or ${cost * 2} shirts. Each has a straight-line production frontier. Which direction of specialization follows from the opportunity costs, and why?`,
          `Với cùng một lượng lao động, A có thể làm ${cost * 6} túi cà phê hoặc ${cost * 3} áo; B làm được ${cost * 2} túi hoặc ${cost * 2} áo. Đường giới hạn sản xuất của mỗi bên là đường thẳng. Dựa vào chi phí cơ hội, mỗi bên nên nghiêng về sản xuất mặt hàng nào? Vì sao?`,
        ),
        options: [
          p(
            "A has comparative advantage in coffee: one bag costs half a shirt, versus one shirt in B. B has comparative advantage in shirts.",
            "A có lợi thế so sánh về cà phê: một túi đánh đổi nửa chiếc áo, còn ở B phải đánh đổi một chiếc. B có lợi thế so sánh về áo.",
          ),
          p(
            "A has comparative advantage in both products because A can produce more of each.",
            "A có lợi thế so sánh ở cả hai mặt hàng vì A làm được nhiều hơn ở cả hai.",
          ),
          p(
            "B has comparative advantage in coffee because its production frontier has the smaller coffee intercept.",
            "B có lợi thế so sánh về cà phê vì sản lượng cà phê tối đa của B thấp hơn.",
          ),
        ],
      };
    },
  ],
} satisfies Record<
  MacroChapterKey,
  readonly [
    (seed: number) => ReasoningCase,
    (seed: number) => ReasoningCase,
    (seed: number) => ReasoningCase,
  ]
>;

export function macroReasoningCase(
  section: MacroChapterKey,
  seed: number,
  variant: number,
): ReasoningCase {
  const index = variant % 4;
  if (index) return extraCases[section][index - 1]!(seed);
  const { data, why, reasoning } = macroPolicyCases[section](seed);
  return {
    prompt: p(data[0] + "\n\n" + why[0], data[1] + "\n\n" + why[1]),
    options: reasoning,
  };
}
