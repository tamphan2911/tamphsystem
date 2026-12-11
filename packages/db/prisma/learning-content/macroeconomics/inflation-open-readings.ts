import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { readingSection } from "../reading-structure";
import { auditedMacroBody } from "./resource-plan";

type Reading = {
  title: Bilingual;
  theory: readonly (readonly [Bilingual, Bilingual])[];
  lab?: string;
};
const book = "https://openstax.org/books/principles-macroeconomics-3e/pages/";
const bop = "https://www.elibrary.imf.org/display/book/9781589068124/ch02.xml";

export const inflationOpenReadings = {
  "inflation-inflation-types": {
    title: [
      "Relative prices, the price level, and inflation",
      "Giá tương đối, mức giá chung và lạm phát",
    ],
    theory: [
      [
        [
          "What changes, and relative to what?",
          "Giá nào thay đổi, và thay đổi so với mốc nào?",
        ],
        [
          "A relative price compares one good with another. An overall price index combines prices using weights. Inflation is the rate of increase in the index over a stated period. In a fixed basket with fuel accounting for 10% of the starting cost, a 20% fuel price increase with all other prices unchanged raises the index by 2%. If the same prices hold in the following period, the index stays at its new level but inflation over that next period is zero. A one-time jump can raise measured inflation for one comparison without producing ongoing inflation.",
          "Giá tương đối cho biết giá một mặt hàng so với mặt hàng khác. Chỉ số giá chung tổng hợp nhiều mức giá theo quyền số. Lạm phát là tốc độ tăng của chỉ số qua một kỳ xác định. Nếu nhiên liệu chiếm 10% chi phí ban đầu của giỏ hàng cố định, giá nhiên liệu tăng 20% và mọi giá khác giữ nguyên thì chỉ số tăng 2%. Nếu các mức giá đó giữ đến kỳ sau, chỉ số vẫn ở mức mới nhưng lạm phát trong kỳ sau bằng không. Một lần tăng giá có thể làm tỷ lệ lạm phát của một kỳ tăng mà không tạo ra lạm phát kéo dài.",
        ],
      ],
      [
        [
          "An inflation mechanism needs evidence",
          "Cần bằng chứng để giải thích lạm phát",
        ],
        [
          "Demand-pull inflation is pressure from total spending rising relative to productive capacity. Cost-push inflation comes from adverse supply conditions, for example when higher energy costs reduce supply at a given price. A fuel price rise has a direct basket effect; whether it spreads depends on input costs, contracts, pricing decisions and expectations. To diagnose the cause, compare the timing and breadth of prices with evidence on output, demand and costs. A single price series cannot separate the mechanisms. Use [OpenStax §9.1](" +
            book +
            "9-1-tracking-inflation) for the construction and interpretation of the price index.",
          "Lạm phát do cầu kéo xuất hiện khi tổng chi tiêu tăng so với năng lực sản xuất. Lạm phát do chi phí đẩy bắt nguồn từ điều kiện cung bất lợi, chẳng hạn chi phí năng lượng tăng khiến doanh nghiệp cung ứng ít hơn ở cùng mức giá. Giá nhiên liệu tăng tác động trực tiếp đến giỏ hàng; tác động có lan rộng không còn tùy chi phí đầu vào, hợp đồng, cách định giá và kỳ vọng. Muốn giải thích nguyên nhân, hãy đối chiếu thời điểm và phạm vi tăng giá với số liệu sản lượng, cầu và chi phí. Chỉ nhìn giá một mặt hàng thì không phân biệt được hai cơ chế. Xem [OpenStax, mục 9.1](" +
            book +
            "9-1-tracking-inflation) (tiếng Anh) về cách lập và đọc chỉ số giá.",
        ],
      ],
    ],
  },
  "inflation-redistribution": {
    title: [
      "Purchasing power and unexpected inflation",
      "Sức mua và lạm phát ngoài dự kiến",
    ],
    theory: [
      [
        [
          "Convert nominal growth to real growth",
          "Từ tăng danh nghĩa đến tăng sức mua",
        ],
        [
          "Nominal income is measured in money; real income measures what it can buy. Compare pay and prices over the same period: real growth = (1 + nominal growth) ÷ (1 + inflation) − 1, using decimal rates. If pay rises 8% and the relevant price index rises 5%, purchasing power rises about 2.86%. Subtracting the two growth rates gives a useful approximation for small rates but is not the exact formula.",
          "Thu nhập danh nghĩa được tính bằng tiền; thu nhập thực cho biết khoản tiền đó mua được bao nhiêu. Hãy so lương và giá trong cùng kỳ: tăng trưởng thực = (1 + tăng trưởng danh nghĩa) ÷ (1 + lạm phát) − 1, với các tỷ lệ viết dưới dạng số thập phân. Nếu lương tăng 8% và chỉ số giá phù hợp tăng 5%, sức mua tăng khoảng 2,86%. Lấy hai tỷ lệ trừ nhau là cách tính gần đúng khi chúng nhỏ, không phải công thức chính xác.",
        ],
      ],
      [
        [
          "Compare expected and realized returns",
          "Phân biệt lợi suất dự kiến và lợi suất thực tế",
        ],
        [
          "The expected real return on a fixed nominal loan uses expected inflation. The realized real return uses actual inflation. If actual inflation exceeds expectations and the nominal repayment cannot adjust, the lender receives less purchasing power than expected, and the borrower's real repayment is lower than expected. This comparison holds the contract and payment fixed; it says nothing about whether the borrower's wage kept up with inflation. Index-linked amounts respond to the contract's stated index, subject to its reset dates and terms. See [OpenStax §9.4](" +
            book +
            "9-4-the-confusion-over-inflation) for purchasing power and redistribution.",
          "Lợi suất thực dự kiến của khoản vay danh nghĩa cố định được tính theo lạm phát kỳ vọng. Lợi suất thực tế dùng lạm phát đã xảy ra. Nếu lạm phát cao hơn dự kiến và số tiền trả theo hợp đồng không đổi, người cho vay nhận được sức mua thấp hơn dự kiến, còn khoản trả nợ tính theo sức mua của người vay thấp hơn dự kiến. So sánh này giữ nguyên hợp đồng và số tiền trả, không cho biết lương người vay có theo kịp giá hay không. Khoản tiền được điều chỉnh theo chỉ số còn phụ thuộc vào chỉ số, ngày điều chỉnh và điều khoản hợp đồng. Xem [OpenStax, mục 9.4](" +
            book +
            "9-4-the-confusion-over-inflation) (tiếng Anh) về sức mua và phân phối lại.",
        ],
      ],
    ],
  },
  "inflation-unemployment-types": {
    title: [
      "Diagnosing why workers are unemployed",
      "Phân biệt nguyên nhân thất nghiệp",
    ],
    theory: [
      [
        [
          "Three mechanisms, not three survey categories",
          "Ba cơ chế giải thích, không phải ba nhóm khảo sát riêng",
        ],
        [
          "Frictional unemployment reflects the time needed to search and find a suitable match. Structural unemployment reflects a persistent mismatch of jobs and workers, including skills or location. Cyclical unemployment rises when weak aggregate activity reduces hiring or increases layoffs across the economy. These are explanations, not boxes directly observed in the labor-force survey. Different mechanisms can operate at the same time. The natural rate is the unemployment rate consistent with normal turnover and matching conditions in the model; it is not zero and can change.",
          "Thất nghiệp tạm thời phát sinh vì cần thời gian tìm được công việc phù hợp. Thất nghiệp cơ cấu xuất hiện khi vị trí cần tuyển và người tìm việc không khớp trong thời gian dài, chẳng hạn do kỹ năng hoặc địa điểm. Thất nghiệp chu kỳ tăng khi kinh tế suy yếu, tuyển dụng giảm hoặc sa thải tăng trên diện rộng. Đây là các cách giải thích, không phải các nhóm được ghi trực tiếp trong phiếu khảo sát. Nhiều cơ chế có thể xảy ra cùng lúc. Trong mô hình, tỷ lệ thất nghiệp tự nhiên là mức phù hợp với điều kiện luân chuyển và tìm việc bình thường; nó không bằng không và có thể thay đổi.",
        ],
      ],
      [
        [
          "Use evidence that distinguishes the causes",
          "Tìm dữ kiện giúp phân biệt nguyên nhân",
        ],
        [
          "Falling spending and hiring across many unrelated industries support a cyclical explanation. Vacancies that remain hard to fill alongside long unemployment, concentrated in different occupations or places, point toward a mismatch. A short spell while changing jobs can reflect normal search. Demand support, search assistance and retraining address different mechanisms. Read [OpenStax §8.4](" +
            book +
            "8-4-what-causes-changes-in-unemployment-over-the-long-run) to compare cyclical unemployment with search and mismatch.",
          "Khi chi tiêu và tuyển dụng cùng giảm ở nhiều ngành không liên quan, nguyên nhân theo chu kỳ có cơ sở hơn. Nếu vị trí tuyển mãi không có người, trong khi người thất nghiệp dài hạn tập trung ở ngành hoặc vùng khác, có dấu hiệu lệch cơ cấu. Khoảng nghỉ ngắn khi đổi việc có thể chỉ là thời gian tìm việc bình thường. Hỗ trợ tổng cầu, kết nối việc làm và đào tạo lại tác động vào những nguyên nhân khác nhau. Xem [OpenStax, mục 8.4](" +
            book +
            "8-4-what-causes-changes-in-unemployment-over-the-long-run) (tiếng Anh) để phân biệt thất nghiệp chu kỳ với thời gian tìm việc và lệch cơ cấu.",
        ],
      ],
    ],
  },
  "inflation-expectations": {
    title: [
      "Reading a shift in the Phillips curve",
      "Cách nhận biết đường Phillips dịch chuyển",
    ],
    theory: [
      [
        [
          "Keep inflation and unemployment on the right axes",
          "Đọc đúng hai trục lạm phát và thất nghiệp",
        ],
        [
          "The horizontal axis is unemployment u and the vertical axis is inflation π, not the price level. In π = πᵉ − α(u − uₙ) + s, πᵉ is expected inflation, uₙ is benchmark unemployment, α > 0 is the sensitivity to the unemployment gap, and s is a cost shock in inflation percentage points. At fixed πᵉ, uₙ, and s, varying u moves along the curve. Higher πᵉ or a higher s shifts predicted inflation up at the same u.",
          "Trục ngang là tỷ lệ thất nghiệp u; trục dọc là tỷ lệ lạm phát π, không phải mức giá. Trong π = πᵉ − α(u − uₙ) + s, πᵉ là lạm phát kỳ vọng, uₙ là tỷ lệ thất nghiệp tham chiếu, α > 0 cho biết lạm phát nhạy đến đâu với khoảng cách thất nghiệp, còn s là cú sốc chi phí tính theo điểm phần trăm lạm phát. Khi giữ nguyên πᵉ, uₙ và s, thay đổi u làm điểm di chuyển dọc đường. Tăng πᵉ hoặc s làm lạm phát dự đoán cao hơn tại cùng u, tức làm cả đường dịch lên.",
        ],
      ],
      [
        [
          "A comparison is not a diagnosis",
          "Kết quả đối chiếu chưa xác định được nguyên nhân",
        ],
        [
          "With expected inflation 4%, uₙ = 5%, u = 7% and α = 0.5, inflation is 3% at s = 0. A cost shock of 2 percentage points raises modeled inflation to 5% without changing unemployment in this comparison. In data, higher observed inflation at the same unemployment does not tell you whether expectations or costs changed; check both. In the long-run textbook model, expectations adjust and permanently higher inflation does not hold unemployment below its benchmark. See [OpenStax §12.3](" +
            book +
            "12-3-the-phillips-curve) for movements and shifts.",
          "Nếu lạm phát kỳ vọng là 4%, uₙ = 5%, u = 7% và α = 0,5, mô hình cho lạm phát 3% khi s = 0. Cú sốc chi phí 2 điểm phần trăm làm lạm phát dự đoán tăng lên 5% mà thất nghiệp không đổi trong phép so sánh này. Trong số liệu thực tế, lạm phát cao hơn tại cùng tỷ lệ thất nghiệp chưa cho biết kỳ vọng hay chi phí đã đổi; phải kiểm tra cả hai. Trong mô hình dài hạn của giáo trình, kỳ vọng điều chỉnh nên lạm phát cao hơn không giữ thất nghiệp dưới mức tham chiếu mãi được. Xem [OpenStax, mục 12.3](" +
            book +
            "12-3-the-phillips-curve) (tiếng Anh) về di chuyển dọc đường và dịch chuyển cả đường.",
        ],
      ],
    ],
    lab: "inflation-lab-phillips",
  },
  "open-trade": {
    title: [
      "Comparative advantage and the trade balance",
      "Lợi thế so sánh và cán cân thương mại",
    ],
    theory: [
      [
        [
          "Specialization rests on opportunity cost",
          "Chuyên môn hóa dựa vào chi phí cơ hội",
        ],
        [
          "Absolute advantage means producing more with the same inputs, or using fewer inputs for the same output. Comparative advantage means giving up less of another good to produce one more unit. A country can have an absolute advantage in both goods while the other country has a comparative advantage in one. In the two-good model, trade at a relative price between the two opportunity costs creates room for both countries to gain; it does not guarantee that every worker or firm gains.",
          "Có lợi thế tuyệt đối khi cùng đầu vào mà sản xuất được nhiều hơn, hoặc cùng sản lượng mà cần ít đầu vào hơn. Có lợi thế so sánh khi làm thêm một đơn vị sản phẩm phải từ bỏ ít sản phẩm kia hơn. Một nước có thể có lợi thế tuyệt đối ở cả hai mặt hàng, trong khi nước còn lại có lợi thế so sánh ở một mặt hàng. Trong mô hình hai hàng hóa, nếu giá trao đổi nằm giữa hai mức chi phí cơ hội thì cả hai nước có thể hưởng lợi, nhưng không phải mọi người lao động hoặc doanh nghiệp đều được lợi.",
        ],
      ],
      [
        [
          "The balance is an accounting measure, not a verdict",
          "Cán cân là số liệu kế toán, không phải kết luận tốt hay xấu",
        ],
        [
          "Here net exports X − M include trade in goods and services. If exports stay at 120 while imports rise from 140 to 155, net exports fall by 15 from −20 to −35. That alone says neither that real output fell nor that the current account is −35: domestic demand and other current-account entries can change. Tariffs can protect some producers and collect revenue while raising prices for households and import-using firms. The total effects also depend on substitutions, exchange rates, and possible retaliation. For the trade balance, see [OpenStax Chapter 10 review](" +
            book +
            "10-review-questions).",
          "Trong bài này, xuất khẩu ròng X − M tính cả hàng hóa và dịch vụ. Nếu xuất khẩu giữ ở 120 còn nhập khẩu tăng từ 140 lên 155, xuất khẩu ròng giảm 15, từ −20 xuống −35. Chỉ riêng dữ kiện đó không cho thấy GDP thực giảm hay cán cân vãng lai bằng −35: cầu trong nước và các khoản khác trong tài khoản vãng lai có thể thay đổi. Thuế nhập khẩu có thể bảo vệ một số nhà sản xuất và tạo nguồn thu, đồng thời làm giá tăng đối với hộ và doanh nghiệp dùng hàng nhập. Tác động chung còn tùy khả năng thay thế, tỷ giá và phản ứng của đối tác. Xem [câu ôn tập chương 10 của OpenStax](" +
            book +
            "10-review-questions) (tiếng Anh) về cán cân thương mại.",
        ],
      ],
    ],
  },
  "open-exchange-rates": {
    title: [
      "Exchange-rate quotes and what depreciation changes",
      "Cách yết tỷ giá và tác động khi nội tệ mất giá",
    ],
    theory: [
      [
        ["Start with currency units", "Bắt đầu từ đơn vị tiền tệ"],
        [
          "In VND per USD, the quote is the number of dong needed for one dollar. A rise from 25,000 to 26,000 therefore means the VND depreciates against the USD. Multiplying a USD 100 invoice by the quote gives 2.5 million VND initially and 2.6 million VND afterward, an increase of 4% in the VND cost. The reciprocal USD-per-VND quote falls. Market depreciation differs from devaluation, an official reduction of the domestic currency's value under a fixed-rate arrangement.",
          "Khi yết theo VND trên mỗi USD, tỷ giá cho biết cần bao nhiêu đồng để mua một đô la. Tỷ giá tăng từ 25.000 lên 26.000 nghĩa là VND mất giá so với USD. Nhân hóa đơn 100 USD với tỷ giá cho chi phí lần lượt 2,5 triệu và 2,6 triệu đồng, tức tăng 4% tính bằng VND. Nếu yết ngược theo USD trên mỗi VND, con số sẽ giảm. Nội tệ mất giá trên thị trường khác với phá giá: cơ quan điều hành hạ giá trị chính thức của nội tệ trong cơ chế tỷ giá cố định.",
        ],
      ],
      [
        [
          "Do not infer trade quantities from the invoice",
          "Không dùng giá hóa đơn để suy ra lượng xuất nhập khẩu",
        ],
        [
          "A real exchange rate adjusts for relative price levels. With the quote E in VND per USD, E × foreign price level ÷ domestic price level measures the foreign basket relative to the domestic basket. A higher nominal quote need not make domestic goods cheaper in real terms if domestic prices also rise enough. Even when the relative price changes, orders may be fixed by contracts. Foreign-currency debt can become more burdensome for someone earning VND before trade quantities respond.",
          "Tỷ giá thực điều chỉnh theo chênh lệch mức giá. Nếu E tính bằng VND trên mỗi USD, E × mức giá nước ngoài ÷ mức giá trong nước so giá giỏ hàng nước ngoài với giỏ trong nước. Tỷ giá danh nghĩa tăng chưa chắc làm hàng trong nước rẻ tương đối nếu giá trong nước cũng tăng đủ mạnh. Ngay cả khi giá tương đối đổi, lượng hàng đặt mua có thể đã ghi trong hợp đồng. Nợ ngoại tệ có thể khó trả hơn đối với bên thu bằng VND trước khi lượng xuất nhập khẩu kịp điều chỉnh.",
        ],
      ],
    ],
    lab: "open-lab-forex",
  },
  "open-balance-of-payments": {
    title: [
      "Current, capital, and financial accounts",
      "Tài khoản vãng lai, tài khoản vốn và tài khoản tài chính",
    ],
    theory: [
      [
        [
          "Classify the transaction before adding it",
          "Phân loại giao dịch trước khi cộng",
        ],
        [
          "The balance of payments records transactions between residents and nonresidents during a period. The current account (CA) combines net goods and services, net primary income, and net secondary income. A resident employee's wage from a nonresident employer is primary income; a household transfer with no return is usually secondary income. Capital transfers and transactions in certain nonproduced nonfinancial assets belong in the separate capital account (KA). Bond purchases, new loans, and reserve-asset transactions belong in the financial account, not the capital account.",
          "Cán cân thanh toán ghi các giao dịch giữa người cư trú và người không cư trú trong một kỳ. Tài khoản vãng lai (CA) gồm cán cân hàng hóa, dịch vụ, thu nhập sơ cấp ròng và thu nhập thứ cấp ròng. Tiền lương một lao động cư trú nhận từ bên sử dụng lao động không cư trú là thu nhập sơ cấp. Khoản chuyển tiền giữa các hộ không có đối ứng thường là thu nhập thứ cấp. Chuyển giao vốn và giao dịch một số tài sản phi tài chính không do sản xuất tạo ra nằm trong tài khoản vốn (KA) riêng. Mua trái phiếu, cấp khoản vay mới và giao dịch tài sản dự trữ thuộc tài khoản tài chính, không thuộc tài khoản vốn.",
        ],
      ],
      [
        [
          "Reconcile the signs without counting reserves twice",
          "Đối chiếu dấu mà không tính dự trữ hai lần",
        ],
        [
          "Suppose net exports are −30, net primary income −10 and net secondary income +8. CA is −32, not −30. Ignore the capital account and statistical discrepancy for this example. Under the official net-acquisition-of-assets minus net-incurrence-of-liabilities convention, the financial balance is −32. If the deficit is financed wholly by new foreign claims on the economy and no assets change, that is a net inflow of +32 under the opposite classroom convention. Reserves already belong in the financial account. Show a reserve transaction separately only if the other financial balance excludes it. A current-account deficit does not by itself prove reserves fell. See the [IMF accounting framework](" +
            bop +
            ") for definitions and sign conventions.",
          "Giả sử xuất khẩu ròng là −30, thu nhập sơ cấp ròng là −10 và thu nhập thứ cấp ròng là +8. CA bằng −32, không phải −30. Trong ví dụ này, bỏ qua tài khoản vốn và sai số thống kê. Theo quy ước chính thức, lấy phần mua ròng tài sản tài chính trừ phần phát sinh ròng nghĩa vụ nợ thì số dư tài chính bằng −32. Nếu toàn bộ thâm hụt được tài trợ bằng nghĩa vụ mới với nước ngoài và tài sản không đổi, theo quy ước lớp học ngược dấu thì vốn vào ròng bằng +32. Dự trữ đã nằm trong tài khoản tài chính. Chỉ tách giao dịch dự trữ ra nếu phần số dư tài chính còn lại chưa tính khoản đó. Thâm hụt vãng lai tự nó không chứng minh dự trữ giảm. Xem [khung hạch toán của IMF](" +
            bop +
            ") (tiếng Anh) để kiểm tra cách phân loại và quy ước dấu.",
        ],
      ],
      [
        [
          "What national saving adds",
          "Tiết kiệm quốc gia giúp giải thích điều gì?",
        ],
        [
          "With consistent national disposable-income definitions, national saving minus domestic investment equals the current-account balance. Net exports alone equal that gap only when the other current-account entries sum to zero. The identity reconciles recorded flows. It does not decide whether a policy changes saving, investment, or income first.",
          "Khi dùng nhất quán định nghĩa thu nhập khả dụng quốc gia, tiết kiệm quốc gia trừ đầu tư trong nước bằng cán cân vãng lai. Chỉ khi các khoản vãng lai khác cộng lại bằng không thì xuất khẩu ròng mới bằng chênh lệch đó. Đồng nhất thức dùng để đối chiếu các luồng đã ghi nhận. Nó không cho biết một chính sách sẽ tác động trước hết đến tiết kiệm, đầu tư hay thu nhập.",
        ],
      ],
    ],
  },
  "open-regimes": {
    title: [
      "What changes when a central bank defends a peg",
      "Điều gì thay đổi khi ngân hàng trung ương giữ tỷ giá neo?",
    ],
    theory: [
      [
        [
          "A commitment to a price constrains the response",
          "Cam kết về tỷ giá giới hạn cách ứng phó",
        ],
        [
          "A floating rate can move when foreign-currency demand or supply changes; a managed float can still involve intervention without a fixed parity. A peg commits to a rate or band. If demand for dollars rises at the announced rate, a central bank defending the peg can sell dollars from reserves and receive domestic currency. Without an offsetting operation, that withdraws domestic liquidity. Sterilization means offsetting that domestic-liquidity effect; it does not restore the foreign reserves sold.",
          "Tỷ giá thả nổi có thể thay đổi khi cung hoặc cầu ngoại tệ đổi. Thả nổi có quản lý vẫn có thể can thiệp mà không cam kết một mức cố định. Neo tỷ giá là cam kết một mức hoặc biên độ. Nếu cầu USD tăng tại mức công bố, ngân hàng trung ương có thể bán USD từ dự trữ và thu nội tệ về để giữ tỷ giá. Nếu không có nghiệp vụ bù lại, việc này rút thanh khoản nội tệ. Trung hòa can thiệp là bù tác động lên thanh khoản nội tệ; nó không lấy lại lượng ngoại tệ đã bán.",
        ],
      ],
      [
        [
          "Compare policies under the stated assumptions",
          "So sánh chính sách trong đúng các giả định",
        ],
        [
          "In the short-run small-open-economy benchmark with fixed prices and high capital mobility, a monetary expansion under a peg can be offset by the intervention needed to defend the rate. Under a float the exchange rate can adjust, allowing a trade channel. A fiscal expansion under a float can put upward pressure on the currency and offset part of the demand gain through net exports; defending a peg instead changes monetary conditions. These are model mechanisms, not universal policy rankings. Capital controls, limited reserves or weak trade responses can change the result. Compare the regimes in [OpenStax §16.4](" +
            book +
            "16-4-exchange-rate-policies).",
          "Trong mô hình ngắn hạn của một nền kinh tế nhỏ và mở, với giá cố định và vốn lưu chuyển mạnh, khi neo tỷ giá, can thiệp để giữ mức neo có thể triệt tiêu tác động của mở rộng tiền tệ. Khi thả nổi, tỷ giá có thể đổi và truyền tác động qua ngoại thương. Mở rộng tài khóa dưới cơ chế thả nổi có thể tạo áp lực làm nội tệ lên giá, khiến xuất khẩu ròng giảm và bù bớt phần cầu tăng. Nếu giữ tỷ giá neo, việc can thiệp lại làm điều kiện tiền tệ thay đổi. Đây là cơ chế của mô hình, không phải thứ tự hiệu quả đúng trong mọi trường hợp. Kiểm soát vốn, dự trữ hạn chế hay phản ứng ngoại thương yếu đều có thể đổi kết quả. So sánh các cơ chế trong [OpenStax, mục 16.4](" +
            book +
            "16-4-exchange-rate-policies) (tiếng Anh).",
        ],
      ],
    ],
  },
} satisfies Record<string, Reading>;

export type InflationOpenKey = keyof typeof inflationOpenReadings;
export function inflationOpenReading(key: InflationOpenKey) {
  const reading: Reading = inflationOpenReadings[key];
  const [section, ...suffix] = key.split("-");
  const render = (lang: 0 | 1) =>
    auditedMacroBody(
      [
        ...reading.theory.map(([heading, body]) =>
          readingSection(heading, body[lang], lang),
        ),
        reading.lab &&
          `[${lang ? "Thử thay đổi số liệu trong bài thực hành" : "Change the inputs in the interactive lab"}](/courses/macroeconomics-1/sessions/macroeconomics-1-${reading.lab})`,
      ]
        .filter(Boolean)
        .join("\n\n"),
      section!,
      suffix.join("-"),
      lang,
    );
  return {
    title: reading.title[0],
    titleVi: reading.title[1],
    content: render(0),
    contentVi: render(1),
  };
}
