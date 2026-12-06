import type { MacroChapter } from "./types";

export const macroOutcomes = [
  {
    key: "inflation",
    title: [
      "Inflation, unemployment, and the Phillips curve",
      "Lạm phát, thất nghiệp và đường Phillips",
    ],
    chapters: [
      [
        "inflation-types",
        [
          "One price is not the price level",
          "Giá một mặt hàng không phải mức giá chung",
        ],
        [
          "Inflation is a sustained rise in the overall price level. A jump in one relative price, such as fuel after a crop or energy shock, directly affects a price index only in proportion to its weight. Broader pass-through depends on production costs, contracts, expectations, and demand. Demand-pull and cost-push are mechanisms, not labels inferred from price growth alone.",
          "Lạm phát là sự tăng kéo dài của mức giá chung. Giá tương đối của một hàng hóa, như nhiên liệu sau cú sốc mùa vụ hoặc năng lượng, trực tiếp ảnh hưởng chỉ số giá theo trọng số. Lan tỏa rộng hơn tùy chi phí sản xuất, hợp đồng, kỳ vọng và cầu. Cầu kéo và chi phí đẩy là cơ chế, không phải nhãn suy ra chỉ từ việc giá tăng.",
        ],
        [
          "With an initial basket weight of 10% for fuel and 90% for everything else, a 20% fuel-price increase and unchanged other prices raise the fixed basket index by 2%. If fuel then remains at that higher level, it contributes zero further growth next period unless other effects follow.",
          "Với trọng số gốc 10% cho nhiên liệu và 90% cho phần còn lại, giá nhiên liệu tăng 20% và giá khác đứng yên làm chỉ số rổ cố định tăng 2%. Nếu sau đó nhiên liệu giữ nguyên mức mới, nó không trực tiếp đóng góp thêm tăng giá kỳ sau trừ khi có tác động khác.",
        ],
        [
          "A 20% rise in a good with 10% basket weight adds how much to the simple fixed basket index growth?",
          "Hàng có trọng số 10% và giá tăng 20% đóng góp bao nhiêu vào tốc độ tăng của rổ cố định?",
        ],
        ["2%", "2%"],
        ["20%", "20%"],
        ["10%", "10%"],
      ],
      [
        "redistribution",
        [
          "Expected inflation, real income, and interest",
          "Lạm phát kỳ vọng, thu nhập thực và lãi suất",
        ],
        [
          "Inflation reduces the purchasing power of a fixed nominal amount. Nominal wage growth above inflation can increase real purchasing power, while unexpectedly high inflation lowers the realized real return on fixed-rate loans. The exact real growth factor is (1 + nominal growth)/(1 + inflation); subtraction is an approximation at low rates. Effects depend on who can reprice contracts or incomes.",
          "Lạm phát làm giảm sức mua của số tiền danh nghĩa cố định. Tăng lương danh nghĩa vượt lạm phát có thể tăng sức mua, còn lạm phát bất ngờ cao làm giảm lợi suất thực của khoản vay lãi cố định. Hệ số tăng thực đúng là (1 + tăng danh nghĩa)/(1 + lạm phát); phép trừ là xấp xỉ khi tỷ lệ nhỏ. Tác động tùy bên nào điều chỉnh được hợp đồng hoặc thu nhập.",
        ],
        [
          "If nominal pay rises 8% and prices grow 5%, real pay grows 1.08/1.05 − 1 ≈ 2.86%, not exactly 3%. If inflation had been expected at 2% in a fixed loan and turned out at 5%, the lender receives less real purchasing power than expected while the borrower’s real repayment burden is lower.",
          "Nếu lương danh nghĩa tăng 8% và giá tăng 5%, lương thực tăng 1,08/1,05 − 1 ≈ 2,86%, không đúng bằng 3%. Nếu khoản vay cố định dự kiến lạm phát 2% nhưng thực tế 5%, người cho vay nhận sức mua thấp hơn kỳ vọng còn gánh trả nợ thực của người vay thấp hơn.",
        ],
        [
          "Who loses purchasing power from unexpectedly high inflation on a fixed nominal loan?",
          "Ai mất sức mua do lạm phát bất ngờ cao với khoản vay danh nghĩa cố định?",
        ],
        [
          "The lender, relative to what they expected",
          "Người cho vay, so với kỳ vọng",
        ],
        ["The borrower always loses more", "Người vay luôn thiệt hơn"],
        [
          "Neither, since nominal repayment is unchanged",
          "Không ai, vì tiền trả danh nghĩa không đổi",
        ],
      ],
      [
        "unemployment-types",
        [
          "Frictional, structural, and cyclical unemployment",
          "Thất nghiệp tạm thời, cơ cấu và chu kỳ",
        ],
        [
          "Frictional unemployment comes from time spent searching and matching. Structural unemployment comes from a persistent mismatch in skills, location, or jobs. Cyclical unemployment reflects weak aggregate activity. The natural rate is consistent with normal labor-market turnover and structure; it is not zero and can change. Diagnose the cause before proposing a remedy.",
          "Thất nghiệp tạm thời phát sinh do cần thời gian tìm và ghép việc. Thất nghiệp cơ cấu do lệch kéo dài về kỹ năng, địa điểm hoặc loại việc. Thất nghiệp chu kỳ do hoạt động kinh tế chung yếu. Tỷ lệ tự nhiên phù hợp với luân chuyển và cơ cấu bình thường; không bằng không và có thể đổi. Hãy chẩn đoán nguyên nhân trước khi đề xuất giải pháp.",
        ],
        [
          "A graduate searching for a few weeks is a frictional example; layoffs in many sectors during a collapse in spending suggest cyclical unemployment; closed mines with new jobs in a different region suggest structural change. Search assistance, stabilization, and retraining are not equivalent tools.",
          "Sinh viên tìm việc vài tuần là ví dụ tạm thời; sa thải ở nhiều ngành khi chi tiêu sụt mạnh gợi ý thất nghiệp chu kỳ; mỏ đóng cửa trong khi việc mới ở vùng khác gợi ý thay đổi cơ cấu. Hỗ trợ tìm việc, ổn định tổng cầu và đào tạo lại không thay thế lẫn nhau.",
        ],
        [
          "What is the closest diagnosis when spending falls across many industries?",
          "Chẩn đoán phù hợp nhất khi chi tiêu giảm đồng loạt nhiều ngành là gì?",
        ],
        ["Cyclical unemployment", "Thất nghiệp chu kỳ"],
        ["Only frictional unemployment", "Chỉ thất nghiệp tạm thời"],
        [
          "No effect on unemployment can occur",
          "Không thể tác động đến thất nghiệp",
        ],
      ],
      [
        "expectations",
        [
          "The short-run Phillips curve can shift",
          "Đường Phillips ngắn hạn có thể dịch chuyển",
        ],
        [
          "In π = πᵉ − α(u − uₙ) + s, unemployment below the natural rate pushes inflation above expected inflation if the shock term is zero. A higher πᵉ or adverse supply shock lifts the whole short-run curve. In the long-run textbook model expectations adjust and unemployment returns to uₙ; sustained inflation cannot buy permanently lower unemployment.",
          "Trong π = πᵉ − α(u − uₙ) + s, thất nghiệp thấp hơn tự nhiên làm lạm phát cao hơn kỳ vọng nếu số hạng cú sốc bằng không. πᵉ cao hơn hoặc cú sốc cung bất lợi nâng cả đường ngắn hạn. Trong mô hình dài hạn, kỳ vọng điều chỉnh và thất nghiệp về uₙ; lạm phát kéo dài không mua được thất nghiệp thấp vĩnh viễn.",
        ],
        [
          "If πᵉ = 4%, uₙ = 5%, α = 0.5 and u = 7%, inflation is 3% with s = 0. If a cost shock adds 2 percentage points, inflation becomes 5% at the same unemployment. A scatter plot for Vietnam over different regimes will mix movements and shifts; a trend alone cannot identify the cause.",
          "Nếu πᵉ = 4%, uₙ = 5%, α = 0,5 và u = 7%, lạm phát bằng 3% khi s = 0. Nếu cú sốc chi phí tăng thêm 2 điểm phần trăm, lạm phát thành 5% tại cùng thất nghiệp. Đồ thị phân tán Việt Nam qua nhiều giai đoạn trộn dịch chuyển với di chuyển; chỉ nhìn xu hướng không xác định được nguyên nhân.",
        ],
        [
          "What happens when expected inflation rises, with u and supply shock held fixed?",
          "Khi lạm phát kỳ vọng tăng, giữ u và cú sốc cung cố định, điều gì xảy ra?",
        ],
        [
          "Inflation rises at the same unemployment",
          "Lạm phát tăng tại cùng tỷ lệ thất nghiệp",
        ],
        [
          "Unemployment must permanently fall",
          "Thất nghiệp buộc giảm vĩnh viễn",
        ],
        ["The short-run curve is unchanged", "Đường ngắn hạn không đổi"],
      ],
    ],
  },
  {
    key: "open",
    title: [
      "Trade, exchange rates, and the open economy",
      "Ngoại thương, tỷ giá và nền kinh tế mở",
    ],
    chapters: [
      [
        "trade",
        [
          "Trade flows and policy trade-offs",
          "Luồng thương mại và đánh đổi chính sách",
        ],
        [
          "Net exports X − M are the net demand for domestic goods from trade. An import may be a household purchase or an input into exports. At a fixed exchange rate and foreign income, imports often rise with domestic activity. Tariffs can support some domestic producers and raise revenue, while increasing costs for consumers and input users. Retaliation and exchange-rate adjustment can change the aggregate result.",
          "Xuất khẩu ròng X − M là cầu ròng đối với hàng nội địa do thương mại. Hàng nhập có thể là tiêu dùng hộ hoặc đầu vào để xuất khẩu. Tại tỷ giá và thu nhập nước ngoài cố định, nhập khẩu thường tăng khi hoạt động trong nước tăng. Thuế quan có thể hỗ trợ một số nhà sản xuất và tăng thu ngân sách nhưng làm chi phí người tiêu dùng và bên dùng đầu vào tăng. Trả đũa và điều chỉnh tỷ giá có thể đổi kết quả tổng thể.",
        ],
        [
          "Exports of 120 and imports of 140 yield net exports of −20. If stronger domestic activity increases only imports to 155, net exports become −35, even though domestic real GDP may have risen. A trade deficit is an accounting result; its significance depends on what is financed and how.",
          "Xuất khẩu 120, nhập khẩu 140 cho xuất khẩu ròng −20. Nếu hoạt động trong nước tăng chỉ làm nhập khẩu lên 155, xuất khẩu ròng thành −35 dù GDP thực có thể đã tăng. Thâm hụt thương mại là kết quả kế toán; ý nghĩa tùy khoản được tài trợ và cách tài trợ.",
        ],
        [
          "If imports rise 15 with exports unchanged, what happens to net exports?",
          "Nếu nhập khẩu tăng 15 và xuất khẩu không đổi, xuất khẩu ròng thay đổi thế nào?",
        ],
        ["They fall by 15", "Giảm 15"],
        ["They rise by 15", "Tăng 15"],
        ["They are necessarily zero", "Nhất thiết bằng không"],
      ],
      [
        "exchange-rates",
        [
          "Read an exchange rate and identify depreciation",
          "Đọc tỷ giá và nhận ra mất giá",
        ],
        [
          "Always state the quote. In VND per USD, an increase means more VND are needed per dollar: the VND depreciates against the USD. Under a peg, an official downward revaluation of the domestic currency is called devaluation. A real exchange rate adjusts the nominal rate for relative prices and is used to discuss competitiveness.",
          "Luôn nêu cách yết giá. Với VND trên mỗi USD, tỷ giá tăng nghĩa là cần nhiều VND hơn cho một USD: VND mất giá so với USD. Dưới neo tỷ giá, hạ giá chính thức đồng nội tệ gọi là phá giá. Tỷ giá thực điều chỉnh tỷ giá danh nghĩa theo mức giá tương đối để bàn về sức cạnh tranh.",
        ],
        [
          "At 25,000 VND/USD, a USD 100 invoice costs 2.5 million VND. At 26,000 it costs 2.6 million VND. The USD price is unchanged; the VND cost rises 4%. Export volumes may adjust slowly while invoice prices change first, so a depreciation does not guarantee an immediate improvement in the trade balance.",
          "Tại 25.000 VND/USD, hóa đơn 100 USD giá 2,5 triệu VND. Tại 26.000, giá là 2,6 triệu VND. Giá theo USD không đổi; chi phí VND tăng 4%. Lượng xuất khẩu có thể điều chỉnh chậm trong khi giá hóa đơn đổi trước, nên mất giá không đảm bảo cán cân thương mại cải thiện ngay.",
        ],
        [
          "If VND/USD rises from 25,000 to 26,000, what happens to VND against USD?",
          "VND/USD tăng từ 25.000 lên 26.000 thì VND so với USD thế nào?",
        ],
        ["VND depreciates", "VND mất giá"],
        ["VND appreciates", "VND lên giá"],
        [
          "Neither currency changes value against the other",
          "Hai đồng tiền không đổi giá tương đối",
        ],
      ],
      [
        "balance-of-payments",
        [
          "Keep the balance of payments accounts separate",
          "Phân biệt các tài khoản cán cân thanh toán",
        ],
        [
          "The current account combines trade in goods and services, primary income, and secondary income. The capital account is a distinct, usually smaller category of capital transfers and certain nonproduced assets. The financial account tracks cross-border claims and liabilities, including reserve assets. Identify the statistical sign convention before summing: net acquisition of assets and net inflows use opposite orientations.",
          "Tài khoản vãng lai gồm hàng hóa và dịch vụ, thu nhập sơ cấp và thứ cấp. Tài khoản vốn là mục riêng, thường nhỏ hơn, gồm chuyển giao vốn và một số tài sản phi sản xuất. Tài khoản tài chính theo dõi tài sản và nợ xuyên biên giới, kể cả dự trữ. Xác định quy ước dấu trước khi cộng: mua tài sản ròng và vốn vào ròng dùng chiều dấu khác nhau.",
        ],
        [
          "Net exports = −30, net primary income = −10, and transfers = +8 give a current account balance of −32. With the classroom convention CA + net financial inflow + reserve financing = 0 and other entries zero, inflows of 32 finance the deficit with no reserve change. A deficit can be financed without necessarily representing a reserve loss.",
          "Xuất khẩu ròng −30, thu nhập sơ cấp ròng −10 và chuyển giao +8 cho tài khoản vãng lai −32. Theo quy ước lớp học CA + vốn tài chính vào ròng + tài trợ dự trữ = 0 và các mục còn lại bằng không, vốn vào 32 tài trợ thâm hụt mà không đổi dự trữ. Thâm hụt không nhất thiết đi kèm mất dự trữ.",
        ],
        [
          "Which item belongs to the current account?",
          "Khoản nào thuộc tài khoản vãng lai?",
        ],
        [
          "A resident's wage income earned abroad",
          "Tiền lương của cư dân kiếm được ở nước ngoài",
        ],
        [
          "A foreign investor's purchase of government bonds",
          "Nhà đầu tư nước ngoài mua trái phiếu chính phủ",
        ],
        [
          "A central bank's purchase of reserve assets",
          "NHTW mua tài sản dự trữ",
        ],
      ],
      [
        "regimes",
        [
          "Policy under floating and fixed exchange rates",
          "Chính sách dưới tỷ giá thả nổi và cố định",
        ],
        [
          "With a floating exchange rate, the currency can absorb part of a shock. Under a credible peg, the central bank intervenes to defend a rate, so domestic monetary policy is constrained when capital is mobile. In the simplified Mundell–Fleming model with high capital mobility, a monetary expansion is more effective on output under floating rates; fiscal expansion is more effective under a peg. These rankings depend on assumptions, not a universal law.",
          "Với tỷ giá thả nổi, đồng tiền có thể hấp thụ một phần cú sốc. Dưới neo đáng tin cậy, NHTW can thiệp bảo vệ tỷ giá nên chính sách tiền tệ độc lập bị hạn chế khi vốn di chuyển mạnh. Trong mô hình Mundell–Fleming đơn giản với vốn lưu động cao, tiền tệ mở rộng tác động sản lượng mạnh hơn khi thả nổi, còn tài khóa mở rộng mạnh hơn dưới neo. Xếp hạng phụ thuộc giả định, không phải quy luật phổ quát.",
        ],
        [
          "Under a peg, pressure for depreciation can require the central bank to sell foreign reserves and buy domestic currency. Unless sterilized, this withdraws domestic liquidity and can undo part of a preceding monetary expansion. Under floating rates, depreciation instead changes relative prices. Test the conclusion if capital controls or reserve limits matter.",
          "Dưới neo, áp lực mất giá có thể buộc NHTW bán dự trữ ngoại tệ và mua nội tệ. Nếu không trung hòa, việc này rút thanh khoản nội tệ và có thể đảo một phần mở rộng tiền tệ trước đó. Với thả nổi, mất giá thay đổi giá tương đối. Hãy xét lại nếu kiểm soát vốn hoặc giới hạn dự trữ quan trọng.",
        ],
        [
          "What can defending a peg against depreciation require?",
          "Bảo vệ tỷ giá neo trước áp lực mất giá có thể đòi hỏi gì?",
        ],
        [
          "Selling foreign reserves and buying domestic currency",
          "Bán dự trữ ngoại tệ và mua nội tệ",
        ],
        ["Stopping all exports", "Ngừng toàn bộ xuất khẩu"],
        [
          "Guaranteeing lower prices of all imports",
          "Đảm bảo mọi giá nhập khẩu giảm",
        ],
      ],
    ],
  },
] satisfies MacroChapter[];
