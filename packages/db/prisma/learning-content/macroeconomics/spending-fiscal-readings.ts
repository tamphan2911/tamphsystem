import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { readingSection } from "../reading-structure";
import { auditedMacroBody } from "./resource-plan";

type Part = readonly [Bilingual, Bilingual];
type Reading = {
  title: Bilingual;
  parts: readonly Part[];
  lab?: string;
  figure?: string;
};

const appendix =
  "https://openstax.org/books/principles-macroeconomics-3e/pages/b-the-expenditure-output-model";
const fiscal =
  "https://openstax.org/books/principles-macroeconomics-3e/pages/17-6-practical-problems-with-discretionary-fiscal-policy";

export const spendingFiscalReadings = {
  "expenditure-consumption": {
    title: [
      "Disposable income and the propensity to consume",
      "Thu nhập khả dụng và khuynh hướng tiêu dùng",
    ],
    parts: [
      [
        [
          "What households can spend or save",
          "Phần thu nhập hộ có thể chi tiêu hoặc tiết kiệm",
        ],
        [
          "Disposable income (Yd) is income after taxes and transfers are accounted for. With no other use of income in this model, saving is the amount left after consumption: S = Yd − C. Saving can be negative when households borrow or draw down past savings. A simple consumption function, C = a + cYd, separates baseline consumption a from the part that changes with disposable income.",
          "Thu nhập khả dụng (Yd) là thu nhập còn lại sau khi trừ thuế và cộng các khoản chuyển giao nhận được. Trong mô hình chỉ có hai cách sử dụng thu nhập, phần chưa tiêu dùng là tiết kiệm: S = Yd − C. Tiết kiệm có thể âm nếu hộ vay hoặc dùng tiền đã tích lũy. Hàm tiêu dùng C = a + cYd tách mức tiêu dùng cơ sở a khỏi phần thay đổi theo thu nhập khả dụng.",
        ],
      ],
      [
        [
          "Average share and marginal response",
          "Tỷ phần bình quân và phản ứng khi thu nhập tăng thêm",
        ],
        [
          "The average propensity to consume is C ÷ Yd. The marginal propensity to consume (MPC) is ΔC ÷ ΔYd when the other determinants of consumption are fixed. In C = a + cYd, MPC equals c; the marginal propensity to save (MPS) is 1 − c because an extra unit of income is either spent or saved. With C = 40 + 0.75Yd, a household at Yd = 200 consumes 190, or 95% of income, but spends 75% of the next unit and saves the remaining 25%. The 95% share is not the slope.\n\nCompare the intercept and slope in [OpenStax Appendix B](" +
            appendix +
            ").",
          "Khuynh hướng tiêu dùng bình quân là C ÷ Yd. Khuynh hướng tiêu dùng cận biên (MPC) là ΔC ÷ ΔYd khi các yếu tố khác ảnh hưởng đến tiêu dùng giữ nguyên. Với C = a + cYd, MPC bằng c; khuynh hướng tiết kiệm cận biên (MPS) bằng 1 − c vì mỗi đồng thu nhập tăng thêm hoặc được chi, hoặc được để dành. Nếu C = 40 + 0,75Yd và Yd = 200, hộ chi 190, tức 95% thu nhập hiện có, nhưng chỉ chi 75% của khoản thu nhập tăng thêm và để dành 25% còn lại. Tỷ lệ 95% không phải độ dốc của hàm.\n\nĐối chiếu tung độ gốc và độ dốc trong [phụ lục B của OpenStax](" +
            appendix +
            ") (tiếng Anh).",
        ],
      ],
    ],
  },
  "expenditure-inventories": {
    title: [
      "Planned spending and unintended inventory changes",
      "Chi tiêu dự kiến và thay đổi tồn kho ngoài dự kiến",
    ],
    parts: [
      [
        [
          "An accounting identity is not an equilibrium condition",
          "Đồng nhất thức kế toán khác với điều kiện cân bằng",
        ],
        [
          "Recorded expenditure equals recorded output after inventory investment is included. Planned expenditure E is what households, firms and other buyers intended to spend at that output. It need not equal Y. In the Keynesian cross, Y is on the horizontal axis and E is on the vertical axis, both measured in real terms per period. The 45-degree line marks E = Y; only its intersection with the spending schedule gives the model's equilibrium.",
          "Chi tiêu ghi nhận bằng sản lượng ghi nhận khi đã tính phần đầu tư vào hàng tồn kho. Chi tiêu dự kiến E là khoản hộ, doanh nghiệp và các bên mua định chi ở mức sản lượng đó. E không nhất thiết bằng Y. Trên đồ thị Keynes, trục ngang là Y, trục dọc là E; cả hai tính theo giá so sánh trong một kỳ. Đường 45 độ biểu diễn E = Y; chỉ giao điểm với đường chi tiêu dự kiến mới là cân bằng của mô hình.",
        ],
      ],
      [
        [
          "What the gap tells firms",
          "Chênh lệch cho doanh nghiệp biết điều gì?",
        ],
        [
          "Suppose firms produce 500 and planned spending is 475 in the same units. Goods worth 25 remain in stock beyond what firms planned, so recorded expenditure still totals 500. If the difference persists, firms tend to reduce production. If spending exceeds production and firms can supply buyers from stock, inventories instead fall below plan. An intentional stock build is not evidence of weak demand. This adjustment mechanism assumes prices are fixed in the short run and firms can change output.",
          "Giả sử doanh nghiệp sản xuất 500 còn chi tiêu dự kiến là 475, tính cùng đơn vị. Hàng trị giá 25 tồn lại ngoài kế hoạch, nên chi tiêu ghi nhận vẫn là 500. Nếu tình trạng kéo dài, doanh nghiệp có xu hướng giảm sản lượng. Ngược lại, nếu chi tiêu vượt sản lượng và doanh nghiệp có thể lấy hàng trong kho để bán, tồn kho thấp hơn kế hoạch. Chủ động nhập kho không phải dấu hiệu cầu yếu. Cơ chế này giả định mức giá cố định trong ngắn hạn và doanh nghiệp có thể điều chỉnh sản lượng.",
        ],
      ],
    ],
  },
  "expenditure-multiplier": {
    title: [
      "Why the spending multiplier is conditional",
      "Số nhân chi tiêu phụ thuộc vào những điều kiện nào?",
    ],
    parts: [
      [
        [
          "From additional spending to additional income",
          "Từ khoản chi tăng thêm đến thu nhập tăng thêm",
        ],
        [
          "The spending multiplier is the change in equilibrium output per unit change in autonomous spending. With fixed prices, idle capacity, no government or trade, and purchases that become domestic income, one person's extra spending is another's additional income. If a fraction c of each additional unit is spent again, there are successively smaller rounds. The total change is ΔA ÷ (1 − c) when 0 ≤ c < 1. The multiplier is not the size of the first purchase or a prediction about how many periods the adjustment takes.",
          "Số nhân chi tiêu cho biết sản lượng cân bằng thay đổi bao nhiêu khi chi tiêu tự định thay đổi một đơn vị. Giả sử giá cố định, còn công suất chưa sử dụng, không có chính phủ hay ngoại thương, và khoản chi trở thành thu nhập trong nước. Khoản chi tăng thêm của người này là thu nhập tăng thêm của người khác. Nếu người nhận tiếp tục chi tỷ lệ c của khoản tăng thêm, mỗi vòng sau sẽ nhỏ hơn vòng trước. Tổng mức thay đổi bằng ΔA ÷ (1 − c) khi 0 ≤ c < 1. Số nhân không phải là khoản chi ban đầu, cũng không cho biết phải mất bao nhiêu kỳ để điều chỉnh.",
        ],
      ],
      [
        [
          "A shift is not a change in slope",
          "Dịch chuyển cả đường khác với đổi độ dốc",
        ],
        [
          "The graph holds c = 0.75 fixed. Planned spending rises from E = 100 + 0.75Y to E = 120 + 0.75Y, in millions of VND per period. Both intersections satisfy E = Y: output goes from 400 to 480. The vertical shift is 20; the horizontal change is 80. The multiplier is 4. If households instead spend less of each extra unit, the slope and multiplier fall. Near capacity, prices and other responses can break the simple fixed-price prediction.",
          "Đồ thị giữ c = 0,75. Chi tiêu dự kiến tăng từ E = 100 + 0,75Y lên E = 120 + 0,75Y, tính bằng triệu đồng mỗi kỳ. Cả hai giao điểm đều thỏa E = Y: sản lượng tăng từ 400 lên 480. Đường chi tiêu dịch lên 20 đơn vị, còn sản lượng cân bằng tăng 80 đơn vị. Số nhân bằng 4. Nếu hộ chi ít hơn trên mỗi đồng thu nhập tăng thêm, độ dốc và số nhân sẽ giảm. Khi nền kinh tế gần hết công suất, giá cả và các phản ứng khác có thể làm kết quả khác dự đoán của mô hình.",
        ],
      ],
    ],
    figure: "macro-multiplier-crossings",
    lab: "expenditure-lab-keynesian-cross",
  },
  "expenditure-thrift": {
    title: [
      "When higher planned saving lowers output",
      "Khi dự định tiết kiệm nhiều hơn làm sản lượng giảm",
    ],
    parts: [
      [
        [
          "A household decision and an economy-wide result",
          "Quyết định của một hộ và kết quả của cả nền kinh tế",
        ],
        [
          "A household can save more by spending less if its income does not change. When many households reduce consumption at a given income, businesses lose sales, and income across the economy may fall. The former result holds income fixed; the latter lets income respond. The paradox of thrift is that the attempt to save more can lower short-run income without increasing aggregate saving.",
          "Một hộ có thể tiết kiệm nhiều hơn nếu giảm chi mà thu nhập không đổi. Khi nhiều hộ cùng giảm tiêu dùng tại mức thu nhập ban đầu, doanh nghiệp bán được ít hàng hơn và thu nhập trong toàn nền kinh tế có thể giảm. Kết quả thứ nhất giữ thu nhập cố định; kết quả thứ hai cho phép thu nhập thay đổi. Nghịch lý tiết kiệm là việc muốn tiết kiệm nhiều hơn có thể làm thu nhập ngắn hạn giảm mà tổng tiết kiệm không tăng.",
        ],
      ],
      [
        [
          "Which assumption pins down total saving?",
          "Giả định nào giữ tổng tiết kiệm không đổi?",
        ],
        [
          "In the closed fixed-price model without government, equilibrium requires Y = C + I. Saving is Y − C, so it equals planned investment at equilibrium. If planned investment stays fixed, a lower consumption schedule leads to a lower Y, but equilibrium saving is still pinned to I. If investment rises enough to replace lost spending, lower output no longer follows. This is not a claim that long-run saving is harmful.",
          "Trong mô hình giá cố định, không có chính phủ và ngoại thương, cân bằng đòi hỏi Y = C + I. Tiết kiệm bằng Y − C nên tại cân bằng, nó bằng đầu tư dự kiến. Nếu đầu tư dự kiến giữ nguyên, đường tiêu dùng hạ xuống làm Y giảm, nhưng tiết kiệm cân bằng vẫn bằng I. Nếu đầu tư tăng đủ để bù phần tiêu dùng giảm, không còn cơ sở để kết luận sản lượng sẽ giảm. Kết quả ngắn hạn này không có nghĩa tiết kiệm dài hạn có hại.",
        ],
      ],
    ],
  },
  "fiscal-instruments": {
    title: [
      "Direct purchases and indirect fiscal effects",
      "Tác động trực tiếp của chi mua và tác động gián tiếp của chính sách tài khóa",
    ],
    parts: [
      [
        [
          "Three instruments, two paths into demand",
          "Ba công cụ tác động đến tổng cầu qua hai con đường",
        ],
        [
          "Government purchases buy current goods or services and enter planned expenditure directly. Taxes reduce disposable income; transfers increase it but are not themselves purchases of current output. Those two instruments affect demand through what recipients or taxpayers do with the change in disposable income. A purchase of newly produced domestic school equipment enters spending immediately; a transfer to families does not enter until families spend it.",
          "Chi mua của chính phủ trả tiền cho hàng hóa hoặc dịch vụ được sản xuất trong kỳ và đi thẳng vào chi tiêu dự kiến. Thuế làm giảm thu nhập khả dụng; chuyển giao làm tăng thu nhập khả dụng nhưng bản thân khoản chuyển giao không phải là mua sản phẩm mới. Hai công cụ này ảnh hưởng đến cầu thông qua cách người nộp thuế hoặc người nhận trợ cấp sử dụng phần thu nhập thay đổi. Mua thiết bị trường học mới sản xuất trong nước được tính trực tiếp; trợ cấp cho hộ chỉ làm cầu tăng khi hộ chi khoản tiền đó.",
        ],
      ],
      [
        [
          "Why equal budget costs need not mean equal stimulus",
          "Vì sao ngân sách chi bằng nhau nhưng tác động có thể khác?",
        ],
        [
          "If households spend 0.8 of an extra unit of disposable income, a tax cut of 20 generates 16 of first-round consumption; a domestic purchase of 20 adds 20 directly in the same model. The remaining rounds depend on prices, capacity, saving, taxes and imports. Compare instruments by their effect on demand and their intended recipients, not only by their first-year budget cost.",
          "Nếu hộ chi 0,8 của mỗi đồng thu nhập khả dụng tăng thêm, giảm thuế 20 làm tiêu dùng vòng đầu tăng 16; chi mua trong nước 20 làm chi tiêu vòng đầu tăng 20 trong cùng mô hình. Những vòng sau còn phụ thuộc vào giá, công suất, tiết kiệm, thuế và nhập khẩu. Khi so sánh công cụ, hãy xem tác động đến cầu và ai được hưởng, không chỉ nhìn vào chi phí ngân sách năm đầu.",
        ],
      ],
    ],
    lab: "fiscal-lab-fiscal-cross",
  },
  "fiscal-stabilizers": {
    title: [
      "How automatic stabilizers cushion a downturn",
      "Cơ chế ổn định tự động giảm tác động của suy thoái như thế nào?",
    ],
    parts: [
      [
        [
          "An automatic response leaves the rules in place",
          "Phản ứng tự động không cần đổi quy định",
        ],
        [
          "An automatic stabilizer is an existing tax or benefit rule whose payments respond to economic conditions without a new policy decision. When taxable income falls, tax receipts can decline at unchanged rates. More people may qualify for unemployment benefits under unchanged eligibility rules. Disposable income then falls by less than it otherwise would, cushioning the drop in consumption. The response is partial; it does not promise that output returns to potential.",
          "Cơ chế ổn định tự động là một quy định thuế hoặc trợ cấp đang có hiệu lực khiến số tiền thu, chi thay đổi theo tình hình kinh tế mà không cần quyết định chính sách mới. Khi thu nhập chịu thuế giảm, số thu thuế có thể giảm dù thuế suất không đổi. Nhiều người có thể đủ điều kiện nhận trợ cấp thất nghiệp hơn dù tiêu chí không đổi. Thu nhập khả dụng vì thế giảm ít hơn so với khi không có cơ chế này, giúp hạn chế mức giảm tiêu dùng. Tác động chỉ bù một phần chứ không bảo đảm sản lượng quay lại mức tiềm năng.",
        ],
      ],
      [
        [
          "A larger deficit can have more than one source",
          "Thâm hụt tăng có thể do nhiều nguyên nhân",
        ],
        [
          "A deficit can widen because receipts fall and transfers rise under rules already in force. Extending eligibility or changing a tax rate is instead a discretionary policy change. The observed budget balance combines those effects with other items such as interest costs. Check the rules, tax base and eligibility before calling a change in the deficit a new stimulus. A cyclically adjusted balance can aid the comparison, but it depends on estimates of potential output and of how receipts and payments respond.",
          "Thâm hụt có thể tăng vì thu thuế giảm và trợ cấp tăng theo quy định hiện hành. Mở rộng đối tượng được hưởng trợ cấp hoặc thay thuế suất mới là điều chỉnh chính sách chủ động. Số dư ngân sách thực tế phản ánh cả hai tác động này và những khoản khác như chi phí trả lãi. Trước khi coi thâm hụt tăng là một gói kích thích mới, hãy kiểm tra quy định, cơ sở tính thuế và điều kiện nhận trợ cấp. Số dư đã điều chỉnh theo chu kỳ có ích khi so sánh, nhưng vẫn phụ thuộc vào ước tính GDP tiềm năng và độ nhạy của các khoản thu, chi.",
        ],
      ],
    ],
  },
  "fiscal-leakages": {
    title: [
      "How taxes and imports change the multiplier",
      "Thuế và nhập khẩu làm số nhân thay đổi ra sao?",
    ],
    parts: [
      [
        [
          "What comes back as demand for domestic output?",
          "Bao nhiêu thu nhập quay lại thành cầu đối với sản phẩm trong nước?",
        ],
        [
          "In the fixed-price open-economy model let c be the fraction of extra disposable income consumed, t the marginal tax rate, and m the extra imports per extra unit of total income Y. An extra unit of Y generates 1 − t of disposable income, then c(1 − t) of added consumption. Imports add m to spending on foreign production. With other components fixed, the slope of planned expenditure on domestic output is b = c(1 − t) − m.",
          "Trong mô hình kinh tế mở với giá cố định, c là phần thu nhập khả dụng tăng thêm được dùng để tiêu dùng, t là thuế suất cận biên, còn m là mức nhập khẩu tăng thêm khi tổng thu nhập Y tăng một đơn vị. Khi Y tăng một đơn vị, thu nhập khả dụng tăng 1 − t, làm tiêu dùng tăng c(1 − t). Nhập khẩu tăng m là phần chi dành cho sản phẩm nước ngoài. Nếu các thành phần khác giữ nguyên, độ dốc của đường chi tiêu dự kiến cho sản phẩm trong nước là b = c(1 − t) − m.",
        ],
      ],
      [
        [
          "Keep the instrument separate from the slope",
          "Phân biệt công cụ tác động với độ dốc",
        ],
        [
          "With E = A + bY and equilibrium Y = E, a unit rise in autonomous domestic government purchases raises equilibrium output by 1 ÷ (1 − b), provided b < 1. At b = 0.5 the multiplier is 2. A lump-sum tax cut works first through consumption; changing a proportional tax rate instead changes the slope. Neither multiplier is a reliable forecast if prices, imports, interest rates, or other spending plans react differently from the assumptions.\n\nFollow the treatment of taxes, imports and the spending schedule in [OpenStax Appendix B](" +
            appendix +
            ").",
          "Với E = A + bY và điều kiện cân bằng Y = E, chi mua tự định của chính phủ cho sản phẩm trong nước tăng một đơn vị thì sản lượng cân bằng tăng 1 ÷ (1 − b), với điều kiện b < 1. Khi b = 0,5, số nhân bằng 2. Giảm một khoản thuế cố định trước hết tác động qua tiêu dùng; thay đổi thuế suất tỷ lệ lại làm đổi độ dốc. Các số nhân này không còn là dự báo đáng tin nếu giá, nhập khẩu, lãi suất hoặc kế hoạch chi tiêu phản ứng khác với giả định.\n\nXem cách đưa thuế và nhập khẩu vào đường chi tiêu trong [phụ lục B của OpenStax](" +
            appendix +
            ") (tiếng Anh).",
        ],
      ],
    ],
  },
  "fiscal-target": {
    title: [
      "A fiscal target is conditional on the model",
      "Mức điều chỉnh tài khóa phụ thuộc vào giả định nào?",
    ],
    parts: [
      [
        [
          "Work backward from the output gap",
          "Tính ngược từ khoảng cách sản lượng",
        ],
        [
          "An output target expresses the desired change in real GDP, not the cost of the policy. To work backward, divide the desired change by the multiplier for the chosen instrument. A purchases increase and a lump-sum tax change do not generally have the same multiplier. For example, if the model's tax multiplier is −1.6, raising output by 60 requires ΔT = 60 ÷ (−1.6) = −37.5; the negative sign means a tax cut. All amounts must use the same real-price basis and time unit.",
          "Mục tiêu sản lượng là mức GDP thực cần thay đổi, không phải chi phí của chính sách. Để tính ngược, lấy mức thay đổi mong muốn chia cho số nhân của công cụ đã chọn. Tăng chi mua và thay đổi một khoản thuế cố định thường có số nhân khác nhau. Ví dụ, nếu số nhân thuế trong mô hình là −1,6, muốn sản lượng tăng 60 thì cần ΔT = 60 ÷ (−1,6) = −37,5; dấu âm nghĩa là giảm thuế. Mọi khoản phải tính theo cùng mặt bằng giá và cùng đơn vị thời gian.",
        ],
      ],
      [
        [
          "Why a model result is not a recommendation",
          "Vì sao kết quả tính chưa phải là đề xuất chính sách?",
        ],
        [
          "The calculation assumes a known gap, fixed prices and a stable multiplier. In practice, potential GDP is estimated and revised; prices or interest rates may respond; imports may absorb part of demand. A policy can also take effect after the gap changes. State which assumption matters most and what evidence would justify changing course before treating a model-sized measure as a recommendation.\n\nUse [OpenStax §17.6](" +
            fiscal +
            ") to distinguish recognizing the problem from passing and implementing a measure.",
          "Phép tính giả định biết đúng khoảng cách sản lượng, giá không đổi và số nhân ổn định. Trên thực tế, GDP tiềm năng là số ước tính có thể được điều chỉnh; giá hay lãi suất có thể thay đổi; một phần cầu có thể chuyển sang hàng nhập khẩu. Chính sách cũng có thể phát huy tác dụng sau khi khoảng cách đã đổi. Trước khi dùng kết quả mô hình làm đề xuất, hãy nêu giả định quan trọng nhất và bằng chứng nào sẽ khiến bạn điều chỉnh đề xuất.\n\nĐọc [OpenStax, mục 17.6](" +
            fiscal +
            ") (tiếng Anh) để phân biệt thời gian nhận ra vấn đề, thông qua chính sách và thực hiện chính sách.",
        ],
      ],
    ],
  },
} satisfies Record<string, Reading>;

export type SpendingFiscalKey = keyof typeof spendingFiscalReadings;

export function spendingFiscalReading(key: SpendingFiscalKey) {
  const [section, ...tail] = key.split("-");
  const row: Reading = spendingFiscalReadings[key];
  const render = (lang: 0 | 1) =>
    auditedMacroBody(
      [
        ...row.parts.map(([heading, text]) =>
          readingSection(heading, text[lang], lang),
        ),
        row.figure && `::reading-figure ${row.figure}`,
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
