import {
  comparison as table,
  n,
  p,
  row,
  type Illustration,
} from "./textbook-reading-depth-model";
import {
  independentPractice,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";
import { macroAppliedDepth } from "./inherited-applied-depth";
import { macroStudioDepth } from "./studio-depth";
import { macroPolicyStudioDepth } from "./studio-policy-depth";
import { macroDomesticDepth } from "./remaining-domestic-depth";
import { macroRemainingPolicyDepth } from "./remaining-policy-depth";
import { macroRemainingOverviewOpenDepth } from "./remaining-overview-open-depth";

type Text = ReturnType<typeof p>;
export type Extension = {
  title: Text;
  theory: Text;
  contrast: Text;
  figure: Illustration;
  practice: ReadingPractice;
  theoryMarker?: Text;
};

export const macroInheritedDepth: Readonly<Record<string, Extension>> = {
  ...macroAppliedDepth,
  ...macroStudioDepth,
  ...macroPolicyStudioDepth,
  ...macroDomesticDepth,
  ...macroRemainingPolicyDepth,
  ...macroRemainingOverviewOpenDepth,
  "overview-potential": {
    title: p(
      "Capacity, utilization and uncertainty",
      "Công suất, mức sử dụng và độ bất định",
    ),
    theory: p(
      "Potential output is a benchmark for sustainable production, not an observed ceiling. Actual output uses the available capital, workforce and technology at a particular rate of utilization. Longer hours or extra shifts can raise actual output without immediately increasing sustainable capacity. Investment, labor-force changes or productivity can raise both the future capacity and its estimated path. A short-run supply disruption can lower current output even if productive capacity later recovers.",
      "Sản lượng tiềm năng là mốc sản xuất bền vững, không phải giới hạn quan sát được. Sản lượng thực tế dùng vốn, lao động và công nghệ sẵn có ở một mức cường độ nhất định. Làm thêm giờ hay tăng ca có thể nâng sản lượng nhưng chưa làm công suất bền vững tăng ngay. Đầu tư, lực lượng lao động hay năng suất đổi có thể nâng cả năng lực tương lai lẫn quỹ đạo tiềm năng ước tính. Gián đoạn cung ngắn hạn có thể làm sản lượng giảm dù năng lực sẽ phục hồi về sau.",
    ),
    contrast: p(
      "Two estimates of potential output can produce different signs for the same actual GDP. Treat a small estimated gap near zero as uncertain, and check capacity, hours, vacancies and prices rather than inferring the sign from growth alone.",
      "Cùng GDP thực tế nhưng hai ước lượng tiềm năng có thể cho hai dấu khác nhau. Khi khoảng cách ước tính nhỏ và gần 0, cần lưu ý độ bất định. Hãy xem công suất, giờ làm, vị trí tuyển và giá, không suy chiều của khoảng cách chỉ từ tăng trưởng.",
    ),
    figure: table(
      p(
        "Same real GDP, two estimates of potential",
        "Cùng GDP thực, hai ước lượng về tiềm năng",
      ),
      p("Capacity estimate", "Ước lượng sản lượng tiềm năng"),
      [
        p("Actual", "Thực tế"),
        p("Potential", "Tiềm năng"),
        p("Signed gap", "Khoảng cách có dấu"),
      ],
      [
        row(
          p("Lower estimate", "Ước lượng thấp"),
          n("100"),
          n("98"),
          n("+2.04%"),
        ),
        row(
          p("Higher estimate", "Ước lượng cao"),
          n("100"),
          n("102"),
          n("−1.96%"),
        ),
      ],
      p(
        "Only the estimated benchmark changes. No actual production figure was revised.",
        "Chỉ ước lượng tiềm năng đổi. Số sản lượng thực tế không bị điều chỉnh.",
      ),
    ),
    practice: [
      p(
        "If a statistical revision raises potential while leaving actual GDP unchanged, must actual growth have slowed?",
        "Nếu cơ quan thống kê nâng tiềm năng nhưng không đổi GDP thực tế, tăng trưởng thực tế có bắt buộc chậm lại không?",
      ),
      p(
        "No. The gap changes because one estimate in its comparison changes. Actual growth uses two observed actual output levels.",
        "Không. Khoảng cách đổi vì một mốc ước lượng thay đổi. Tăng trưởng thực tế dùng hai mức sản lượng thực tế.",
      ),
    ],
  },
  "overview-aggregate-curves": {
    title: p(
      "Choose the curve by asking what changes at a fixed price level",
      "Chọn đường bằng cách hỏi yếu tố nào đổi khi giữ nguyên mức giá",
    ),
    theory: p(
      "The short-run AD–AS model separates the price level from the rate at which it changes. Draw the baseline crossing, then hold P fixed to ask whether desired purchases or desired output are different. A change in the price level by itself traces points along curves; a spending policy, foreign demand, or input cost can change the quantity on offer at that same P. An input-cost shift and a lasting shift in productive capacity are different: the first can raise current prices before long-run capacity changes at all.",
      "AD–AS ngắn hạn tách mức giá khỏi tốc độ thay đổi giá. Hãy vẽ giao điểm ban đầu rồi giữ P cố định để hỏi lượng dự kiến mua hay sản xuất có khác không. Chỉ mức giá đổi thì di chuyển dọc đường; chính sách chi tiêu, cầu nước ngoài hoặc chi phí đầu vào có thể làm lượng đổi ngay tại giá cũ. Cú sốc chi phí và thay đổi lâu dài về năng lực sản xuất là hai điều khác: chi phí có thể đẩy giá hiện tại lên dù công suất dài hạn chưa đổi.",
    ),
    contrast: p(
      "To diagnose a chart, compare both coordinates rather than output alone. Two simultaneous shifts can make the price-level sign ambiguous. A higher level in a comparative-static graph alone does not prove permanently higher inflation.",
      "Muốn đọc hình, so cả hai tọa độ thay vì chỉ nhìn sản lượng. Hai đường cùng dịch có thể làm chiều đổi mức giá chưa xác định được. Mức giá cao hơn trên hình so hai cân bằng chưa chứng minh lạm phát cao kéo dài.",
    ),
    figure: table(
      p(
        "Immediate signs in three isolated shocks",
        "Dấu hiệu ngắn hạn của ba cú sốc xét riêng",
      ),
      p("Shock", "Cú sốc"),
      [
        p("Curve shift", "Đường dịch"),
        p("Output", "Sản lượng"),
        p("Price level", "Mức giá"),
      ],
      [
        row(
          p("Higher intended purchases", "Dự kiến mua nhiều hơn"),
          p("AD right", "AD sang phải"),
          p("Higher", "Tăng"),
          p("Higher", "Tăng"),
        ),
        row(
          p(
            "Higher current production costs",
            "Chi phí sản xuất hiện tại tăng",
          ),
          p("SRAS left", "SRAS sang trái"),
          p("Lower", "Giảm"),
          p("Higher", "Tăng"),
        ),
        row(
          p("Both of the above", "Cả hai cú sốc trên"),
          p("Both curves shift", "Cả hai đường dịch"),
          p("Depends on size", "Tùy độ lớn"),
          p("Higher", "Tăng"),
        ),
      ],
      p(
        "The signs assume the usual slopes and no third change. The following graph separately shows an AD shift.",
        "Các dấu giả định độ dốc thông thường và không có biến động thứ ba. Đồ thị bên dưới xét riêng cú dịch AD.",
      ),
    ),
    practice: [
      p(
        "Actual output is unchanged while the price level rises. Can you rule out all demand changes?",
        "Sản lượng thực tế không đổi còn mức giá tăng. Có thể loại trừ mọi biến động của cầu không?",
      ),
      p(
        "No. AD can rise while SRAS falls by enough to offset the output increase; both changes can raise the price level.",
        "Không. AD có thể tăng cùng lúc SRAS giảm đủ để bù phần sản lượng tăng; cả hai đều có thể nâng mức giá.",
      ),
    ],
  },
  "measurement-accounts": {
    title: p(
      "Three approaches describe one production process",
      "Ba cách tính mô tả cùng một quá trình sản xuất",
    ),
    theory: p(
      "The expenditure approach follows final uses, the production approach follows value added, and the income approach follows income generated by that production together with taxes less subsidies where applicable. They reconcile when boundaries and valuations match. A transfer can affect disposable income without entering current production; a loan finances spending but is not spending on output by itself. Distinguish residence, economic territory and the reporting period before moving between GDP and GNI.",
      "Cách chi tiêu theo dõi công dụng cuối cùng, cách sản xuất theo dõi giá trị tăng thêm, còn cách thu nhập theo dõi thu nhập do chính hoạt động đó tạo ra cùng thuế trừ trợ cấp khi phù hợp. Ba cách cho cùng kết quả khi thống nhất phạm vi và định giá. Chuyển giao có thể làm thu nhập khả dụng đổi nhưng chưa làm tăng sản xuất kỳ này; vay chỉ cấp nguồn vốn chứ chưa phải chi mua sản phẩm. Hãy tách nơi cư trú, lãnh thổ kinh tế và kỳ báo cáo trước khi chuyển từ GDP sang GNI.",
    ),
    contrast: p(
      "Treat cross-border primary income and depreciation as independent adjustments: the first changes whose income is counted; the second moves from gross to net. Neither is a subtraction of imports by itself.",
      "Xem thu nhập sơ cấp xuyên biên giới và hao mòn vốn là hai điều chỉnh riêng: khoản đầu đổi phạm vi người nhận thu nhập, khoản sau chuyển từ gộp sang ròng. Không khoản nào riêng nó là trừ nhập khẩu.",
    ),
    figure: table(
      p(
        "Reconcile four national-account aggregates",
        "Đối chiếu bốn chỉ tiêu tài khoản quốc gia",
      ),
      p("Measure", "Chỉ tiêu"),
      [
        p("Territory or residence", "Lãnh thổ hay cư trú"),
        p("Capital treatment", "Xử lý hao mòn vốn"),
        p("Illustrative amount", "Giá trị minh họa"),
      ],
      [
        row(n("GDP"), p("Domestic", "Trong nước"), p("Gross", "Gộp"), n("620")),
        row(
          n("GNI"),
          p("Resident primary income", "Thu nhập sơ cấp của đơn vị cư trú"),
          p("Gross", "Gộp"),
          n("635"),
        ),
        row(
          n("NDP"),
          p("Domestic", "Trong nước"),
          p("Net of fixed capital consumption", "Trừ hao mòn vốn cố định"),
          n("580"),
        ),
        row(
          n("NNI"),
          p("Resident primary income", "Thu nhập sơ cấp của đơn vị cư trú"),
          p("Net of fixed capital consumption", "Trừ hao mòn vốn cố định"),
          n("595"),
        ),
      ],
      p(
        "The example uses net primary income of +15 and fixed capital consumption of 40.",
        "Ví dụ dùng thu nhập sơ cấp ròng +15 và hao mòn vốn cố định 40.",
      ),
    ),
    practice: [
      p(
        "If only primary income paid to nonresidents rises, holding production and fixed capital consumption fixed, which measures above change?",
        "Nếu chỉ thu nhập sơ cấp trả cho người không cư trú tăng, còn sản xuất và hao mòn vốn không đổi, chỉ tiêu nào đổi?",
      ),
      p(
        "GNI and NNI fall. GDP and NDP stay unchanged because the domestic production and fixed capital adjustments have not changed.",
        "GNI và NNI giảm. GDP và NDP giữ nguyên vì sản xuất trong nước và mức hao mòn vốn không đổi.",
      ),
    ],
  },
  "fiscal-leakages": {
    title: p(
      "Follow each marginal unit through the income and spending accounts",
      "Theo dõi mỗi đơn vị tăng thêm qua thu nhập và chi tiêu",
    ),
    theory: p(
      "In this example taxes rise with total output at rate t, households spend share c of additional disposable income, and imports rise by m per additional unit of output. The tax response reduces the income entering the consumption schedule; imports are subtracted from domestic expenditure because the goods or services were produced abroad. Do not subtract savings or taxes again after using c(1 − t): that step already captures the change in household consumption from the extra unit.",
      "Trong ví dụ này, thuế tăng theo sản lượng với tỷ lệ t, hộ dùng tỷ lệ c của thu nhập khả dụng tăng để tiêu dùng, và nhập khẩu tăng m trên một đơn vị sản lượng tăng. Thuế làm giảm phần thu nhập đi vào hàm tiêu dùng; nhập khẩu bị trừ khỏi chi tiêu trong nước vì hàng hay dịch vụ được làm ở nước ngoài. Không trừ tiết kiệm hoặc thuế lần nữa sau khi dùng c(1 − t): bước đó đã phản ánh thay đổi tiêu dùng hộ từ đơn vị tăng thêm.",
    ),
    contrast: p(
      "Compare a lump-sum tax change with a proportional tax-rate change. The former changes disposable income even at a fixed output, shifting spending; the latter changes how much of added output turns into disposable income, changing the slope. If the import propensity is defined out of disposable rather than total income, write its income base explicitly before deriving the slope.",
      "Phân biệt đổi số thuế cố định với đổi thuế suất tỷ lệ. Khoản thuế cố định đổi thu nhập khả dụng ngay cả tại sản lượng cũ nên dịch đường chi. Thuế suất tỷ lệ làm đổi phần sản lượng tăng chuyển thành thu nhập khả dụng nên đổi độ dốc. Nếu khuynh hướng nhập khẩu tính theo thu nhập khả dụng thay vì thu nhập tổng, phải ghi rõ cơ sở trước khi suy độ dốc.",
    ),
    figure: table(
      p(
        "A one-unit increment in total output",
        "Sản lượng tổng tăng một đơn vị",
      ),
      p("Step", "Bước"),
      [p("Increment", "Mức tăng thêm"), p("Reason", "Lý do")],
      [
        row(
          p("Total income", "Thu nhập tổng"),
          n("1"),
          p("Income from the extra output", "Thu nhập do sản lượng tăng"),
        ),
        row(
          p("Disposable income", "Thu nhập khả dụng"),
          n("0.8"),
          p("Marginal tax rate is 0.2", "Thuế suất cận biên 0,2"),
        ),
        row(
          p("Consumption", "Tiêu dùng"),
          n("0.6"),
          p("0.75 × 0.8", "0,75 × 0,8"),
        ),
        row(
          p("Domestic planned spending", "Chi dự kiến cho hàng trong nước"),
          n("0.5"),
          p("Subtract 0.1 in imports", "Trừ nhập khẩu 0,1"),
        ),
      ],
      p(
        "The domestic-spending slope is 0.5, which gives a fixed-price multiplier of 2.",
        "Độ dốc chi tiêu trong nước là 0,5 nên số nhân giá cố định bằng 2.",
      ),
    ),
    practice: [
      p(
        "Holding c and t fixed, marginal imports rise from 0.1 to 0.2. Find the new multiplier.",
        "Giữ c và t không đổi, nhập khẩu cận biên từ 0,1 lên 0,2. Tính số nhân mới.",
      ),
      p(
        "The slope becomes 0.6 − 0.2 = 0.4. The new multiplier is 1/(1 − 0.4) ≈ 1.67, compared with 2 before.",
        "Độ dốc còn 0,6 − 0,2 = 0,4. Số nhân mới là 1/(1 − 0,4) ≈ 1,67, nhỏ hơn mức 2 trước đó.",
      ),
    ],
  },
  "money-multiplier": {
    title: p(
      "Start from stocks, then state a separate behavioral assumption",
      "Bắt đầu từ số dư, rồi nêu riêng giả định hành vi",
    ),
    theory: p(
      "The money-to-base ratio can be computed from recorded balances. Its denominator contains bank reserves while its numerator contains deposit liabilities of banks. Those two entries belong to different sides of banks' balance sheets. The ratio can fall when banks hold more reserves with deposits unchanged, so a larger base does not by itself prove new lending. Comparing before and after requires clarity about which ratios are observed and which are assumed fixed.",
      "Tỷ số tiền trên tiền cơ sở có thể tính từ số dư đã ghi nhận. Mẫu số chứa dự trữ ngân hàng, tử số chứa nghĩa vụ tiền gửi của ngân hàng. Hai khoản thuộc hai phía bảng cân đối của ngân hàng. Tỷ số có thể giảm khi ngân hàng giữ thêm dự trữ mà tiền gửi không đổi; tiền cơ sở tăng chưa chứng minh có khoản vay mới. Khi so trước và sau, cần nói rõ tỷ lệ nào là quan sát và tỷ lệ nào được giả định không đổi.",
    ),
    contrast: p(
      "Treat a fixed-ratio calculation as a counterfactual. Creditworthiness, capital, funding and demand can change reserve or deposit ratios. Use it to test implications of holding the ratios fixed, not as a forecast derived from reserves alone.",
      "Hãy xem phép tính tỷ lệ cố định là phương án giả định. Khả năng trả nợ, vốn, tài trợ và nhu cầu vay có thể làm tỷ lệ dự trữ hay tiền gửi thay đổi. Dùng mô hình để kiểm tra hệ quả nếu tỷ lệ giữ nguyên, không dự báo chỉ từ dự trữ.",
    ),
    figure: table(
      p(
        "More reserves do not require more deposits",
        "Dự trữ tăng không bắt buộc tiền gửi tăng",
      ),
      p("Measure", "Chỉ tiêu"),
      [p("Before", "Trước"), p("After", "Sau")],
      [
        row(
          p("Currency outside banks", "Tiền mặt ngoài ngân hàng"),
          n("20"),
          n("20"),
        ),
        row(p("Deposits", "Tiền gửi"), n("100"), n("100")),
        row(p("Bank reserves", "Dự trữ ngân hàng"), n("10"), n("20")),
        row(
          p("Money/base ratio", "Tỷ số tiền trên tiền cơ sở"),
          n("4"),
          n("3"),
        ),
      ],
      p(
        "Money stays 120 while the base moves from 30 to 40 in this accounting comparison.",
        "Trong đối chiếu số dư này, khối tiền vẫn 120 còn tiền cơ sở từ 30 lên 40.",
      ),
    ),
    practice: [
      p(
        "Does the change from 4 to 3 prove that banks repaid loans?",
        "Tỷ số từ 4 xuống 3 có chứng minh lượng cho vay đã giảm do trả nợ không?",
      ),
      p(
        "No. The two ratios follow from observed currency, deposits and reserves. No loan balance was given or implied by the ratio alone.",
        "Không. Hai tỷ số được tính từ tiền mặt, tiền gửi và dự trữ. Đề không cho dư nợ và chỉ tỷ số không xác định được dư nợ.",
      ),
    ],
  },
  "open-regimes": {
    title: p(
      "Trace intervention before comparing policy outcomes",
      "Theo dõi can thiệp trước khi so kết quả chính sách",
    ),
    theory: p(
      "To defend a peg when the market wants more foreign currency, the central bank can sell foreign assets and accept domestic settlement balances. Without another transaction that tends to reduce the domestic monetary base. Sterilization is a second operation that offsets that domestic liquidity effect, for example buying domestic assets. It does not reverse the foreign asset sale or make a limited foreign-reserve position unlimited.",
      "Khi thị trường muốn mua thêm ngoại tệ, để giữ neo ngân hàng trung ương có thể bán tài sản ngoại tệ và nhận số dư thanh toán nội tệ. Nếu không làm thêm giao dịch, cơ sở tiền trong nước có xu hướng giảm. Trung hòa là nghiệp vụ thứ hai để bù ảnh hưởng thanh khoản nội tệ, chẳng hạn mua tài sản trong nước. Nghiệp vụ này không đảo ngược việc bán ngoại tệ và không biến dự trữ có hạn thành vô hạn.",
    ),
    contrast: p(
      "A peg can move adjustment from the exchange rate to reserves and interest rates. A float can move it back toward the exchange rate, which can affect import costs and foreign-currency balance sheets. Separate the balance-sheet entries, the short-run model result and any judgment about what the central bank should do.",
      "Neo có thể chuyển phần điều chỉnh từ tỷ giá sang dự trữ và lãi suất. Thả nổi có thể để tỷ giá điều chỉnh nhiều hơn, ảnh hưởng giá nhập và bảng cân đối ngoại tệ. Cần tách bút toán, kết quả mô hình ngắn hạn và nhận định ngân hàng trung ương nên làm gì.",
    ),
    figure: table(
      p(
        "Intervention and sterilization are different operations",
        "Can thiệp và trung hòa là hai nghiệp vụ khác nhau",
      ),
      p("Operation", "Nghiệp vụ"),
      [
        p("Foreign assets", "Tài sản ngoại tệ"),
        p("Domestic assets", "Tài sản nội tệ"),
        p("Domestic monetary base", "Tiền cơ sở nội tệ"),
      ],
      [
        row(
          p("Sell foreign assets", "Bán tài sản ngoại tệ"),
          n("−20"),
          n("0"),
          n("−20"),
        ),
        row(
          p("Buy domestic assets", "Mua tài sản nội tệ"),
          n("0"),
          n("+20"),
          n("+20"),
        ),
        row(
          p("Both combined", "Cộng hai nghiệp vụ"),
          n("−20"),
          n("+20"),
          n("0"),
        ),
      ],
      p(
        "Entries are in comparable domestic units and omit other transactions.",
        "Các bút toán theo cùng đơn vị nội tệ và bỏ qua nghiệp vụ khác.",
      ),
    ),
    practice: [
      p(
        "Once the base is sterilized back to its original level, can the bank continue selling the same amount forever with limited reserves?",
        "Sau khi trung hòa để tiền cơ sở về mức cũ, ngân hàng có thể bán mãi cùng lượng ngoại tệ nếu dự trữ hữu hạn không?",
      ),
      p(
        "No. Sterilization replaces domestic liquidity, not the foreign assets. The reserve constraint remains.",
        "Không. Trung hòa khôi phục thanh khoản nội tệ, không khôi phục tài sản ngoại tệ. Giới hạn dự trữ vẫn còn.",
      ),
    ],
  },
};

export function extendInheritedMacroReading(
  key: string,
  body: string,
  lang: 0 | 1,
) {
  const plan = macroInheritedDepth[key];
  if (!plan) return body;
  const divider = plan.theoryMarker && `\n\n${plan.theoryMarker[lang]}\n\n`;
  const split = divider ? body.indexOf(divider) : -1;
  const preserved =
    divider && split >= 0
      ? [body.slice(split + divider.length), body.slice(0, split)]
      : [body];
  return [
    readingSection(
      plan.title,
      `${plan.theory[lang]}\n\n${plan.contrast[lang]}`,
      lang,
    ),
    `::reading-figure macro-inherited-depth-${key}`,
    ...preserved,
    !body.includes("::reading-answer")
      ? independentPractice(plan.practice, lang)
      : null,
  ]
    .filter(Boolean)
    .join("\n\n");
}
