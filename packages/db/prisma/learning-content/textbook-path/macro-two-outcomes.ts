import { afterIntro, chapter, macroTwoSection } from "./macro-two-foundations";
import { p } from "./model";

export const macroTwoOutcomes = [
  macroTwoSection("open-economy", {
    coreKeys: ["exchange-rate-quote", "comparing-currency-returns"],
    bookRange: p(
      "CORE Econ Unit 7: §§7.2–7.6, then §§7.8–7.9.",
      "CORE Econ, chương 7: mục 7.2–7.6, sau đó đến mục 7.8–7.9.",
    ),
    map: p(
      "Learn the exchange-rate quote and the commitment behind each regime before comparing returns. Apply both ideas to the policy and reserve cases. Recall exchange-rate and trade basics from Macroeconomics I.",
      "Học cách đọc tỷ giá và hiểu cam kết của từng chế độ trước khi so sánh lợi suất. Sau đó, dùng cả hai kiến thức để phân tích chính sách và dự trữ ngoại hối. Ôn lại kiến thức cơ bản về tỷ giá và ngoại thương ở Kinh tế vĩ mô I.",
    ),
    concepts: [
      {
        key: "exchange-rate-regimes",
        after: "exchange-rate-quote",
        title: p(
          "Exchange-rate regimes and monetary autonomy",
          "Chế độ tỷ giá và quyền chủ động về tiền tệ",
        ),
        passage: chapter(
          "§7.6",
          "07-macroeconomic-policy-global-economy-06-fixed-and-flexible-exchange-rate-regimes.html",
        ),
        focus: p(
          "Separate the exchange rate a central bank promises to defend from the rate a market is free to adjust.",
          "Phân biệt tỷ giá ngân hàng trung ương cam kết bảo vệ với tỷ giá được phép điều chỉnh theo thị trường.",
        ),
        theory: [
          [
            p("Peg versus float", "Neo tỷ giá và thả nổi tỷ giá"),
            p(
              "A peg commits the authorities to a rate or band against an anchor. Under a float there is no comparable fixed-rate commitment; the exchange rate can adjust to news and capital flows. Intervention can occur under a managed float without creating a binding peg.",
              "Khi neo tỷ giá, cơ quan điều hành cam kết giữ một mức hoặc một biên độ so với đồng tiền làm mốc. Khi thả nổi, không có cam kết cố định tương tự; tỷ giá có thể thay đổi theo thông tin và dòng vốn. Trong chế độ thả nổi có quản lý, cơ quan điều hành vẫn có thể can thiệp mà không nhất thiết cam kết neo tỷ giá.",
            ),
          ],
          [
            p("What defending the peg requires", "Bảo vệ tỷ giá neo cần gì?"),
            p(
              "If there is excess demand for foreign currency at the peg, selling foreign reserves supplies that currency and absorbs domestic money. Higher domestic interest rates may also change the incentive to hold domestic assets. With high capital mobility and a credible peg, policy rates cannot generally diverge persistently while yields and risks stay otherwise comparable.",
              "Nếu ở mức tỷ giá neo, cầu ngoại tệ lớn hơn lượng cung, bán dự trữ ngoại hối sẽ đưa ngoại tệ ra thị trường và hút nội tệ về. Tăng lãi suất trong nước cũng có thể làm tài sản nội tệ hấp dẫn hơn. Khi vốn di chuyển dễ dàng và cam kết neo được tin tưởng, lãi suất điều hành khó chênh lệch kéo dài nếu những yếu tố khác chi phối lợi suất và rủi ro tương đương.",
            ),
          ],
          [
            p(
              "Autonomy does not remove exposure",
              "Chủ động về tiền tệ không có nghĩa là hết rủi ro",
            ),
            p(
              "A floating rate gives more room to choose a domestic interest rate, not immunity from currency movements. Depreciation can raise import costs and increase the domestic-currency burden of foreign debt. When comparing regimes, state who holds that debt, how prices adjust, and whether capital can move freely.",
              "Thả nổi cho phép chủ động hơn khi chọn lãi suất trong nước, nhưng không bảo vệ nền kinh tế khỏi biến động tỷ giá. Đồng nội tệ mất giá có thể làm hàng nhập khẩu đắt hơn và tăng gánh nợ ngoại tệ tính bằng nội tệ. Khi so sánh các chế độ, cần nêu ai đang vay ngoại tệ, giá điều chỉnh ra sao và vốn có di chuyển tự do không.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Does any central-bank intervention imply a fixed exchange rate?",
          "Ngân hàng trung ương cứ can thiệp là đang áp dụng tỷ giá cố định, đúng không?",
        ),
        p(
          "No. What distinguishes the peg is a commitment to a rate or band. A managed float may involve intervention without such a promise.",
          "Không. Đặc điểm của chế độ neo là cam kết giữ một mức hoặc biên độ. Chế độ thả nổi có quản lý có thể can thiệp mà không có cam kết đó.",
        ),
      ],
      [
        p(
          "Under pressure for depreciation at a peg, why might reserves fall?",
          "Khi nội tệ chịu áp lực mất giá trong chế độ neo, vì sao dự trữ ngoại hối có thể giảm?",
        ),
        p(
          "The authorities sell foreign currency to meet excess demand at the announced rate. A continuing drain cannot be sustained indefinitely with finite reserves.",
          "Cơ quan điều hành bán ngoại tệ để đáp ứng phần cầu vượt cung ở tỷ giá công bố. Với dự trữ hữu hạn, không thể tiếp tục bán mãi.",
        ),
      ],
      [
        p(
          "A domestic deposit has a higher quoted interest rate. Is it clearly better for a foreign investor?",
          "Tiền gửi bằng nội tệ có lãi suất niêm yết cao hơn. Nhà đầu tư nước ngoài có thể kết luận gửi bằng nội tệ có lợi hơn không?",
        ),
        p(
          "Not from the quote alone. Compare returns in one currency after expected exchange-rate changes and allow for relevant risks and transaction costs.",
          "Không thể kết luận chỉ từ lãi suất niêm yết. Cần quy lợi suất về cùng một đồng tiền sau khi xét tỷ giá dự kiến, rồi tính đến rủi ro và chi phí giao dịch.",
        ),
      ],
    ],
    reviewLinks: [
      chapter(
        "Exercise 7.3: Exchange-rate regimes",
        "07-macroeconomic-policy-global-economy-06-fixed-and-flexible-exchange-rate-regimes.html#exercise-73-exchange-rate-regimes",
      ),
      chapter(
        "Question 7.16: Capital mobility and interest rates",
        "07-macroeconomic-policy-global-economy-09-global-capital-mobility-interest-rates.html#question-716-choose-the-correct-answers",
      ),
    ],
  }),
  macroTwoSection("crisis", {
    coreKeys: ["collateral-and-haircut"],
    bookRange: p(
      "CORE Econ Unit 8: §§8.2, 8.5 and 8.9–8.10 (financial crises).",
      "CORE Econ, chương 8: mục 8.2, 8.5 và 8.9–8.10 (khủng hoảng tài chính).",
    ),
    map: p(
      "Start with equilibrium and stability, then study collateral and haircuts. Apply the theory to forced asset sales and distinguish payment pressure from losses that require more capital.",
      "Bắt đầu từ cân bằng và tính ổn định, rồi học về tài sản bảo đảm và tỷ lệ khấu trừ giá trị. Vận dụng lý thuyết vào việc bán tài sản bắt buộc; phân biệt áp lực thanh toán với tổn thất làm thiếu vốn.",
    ),
    concepts: [
      {
        key: "stability-and-feedback",
        after: afterIntro,
        title: p(
          "Equilibrium, stability and financial feedback",
          "Cân bằng, tính ổn định và vòng phản hồi tài chính",
        ),
        passage: chapter(
          "§8.2",
          "08-financial-environmental-crises-02-tipping-points-instability-lock-in.html",
        ),
        focus: p(
          "Study what a small disturbance does after an equilibrium has been reached.",
          "Xem hệ thống phản ứng thế nào trước một nhiễu động nhỏ khi đang ở trạng thái cân bằng.",
        ),
        theory: [
          [
            p(
              "Equilibrium is a location; stability is a property",
              "Cân bằng là một trạng thái, ổn định là một tính chất",
            ),
            p(
              "At equilibrium the model has no tendency to move if its conditions remain unchanged. Stability asks whether the system tends to return after a small disturbance. An equilibrium can be unstable if the adjustment moves the system farther from the starting point.",
              "Ở trạng thái cân bằng, mô hình không có xu hướng tự thay đổi nếu các điều kiện giữ nguyên. Tính ổn định trả lời câu hỏi khác: sau một nhiễu động nhỏ, hệ thống có xu hướng quay lại hay không? Một trạng thái cân bằng có thể không ổn định nếu quá trình điều chỉnh đưa hệ thống ra xa điểm ban đầu hơn.",
            ),
          ],
          [
            p("Amplifying feedback", "Vòng phản hồi khuếch đại"),
            p(
              "A price fall can weaken borrowers' collateral or lenders' measured equity. If that triggers forced sales and buyers are too scarce to absorb them without a discount, the price falls further. With more price declines, other actors can hit the same constraints. A price drop is the trigger; repeated sales and repricing are the amplification.",
              "Giá giảm có thể làm tài sản bảo đảm của bên vay hoặc vốn chủ sở hữu ghi nhận của bên cho vay giảm. Nếu điều đó buộc họ bán tài sản trong lúc ít người mua, giá có thể phải giảm thêm mới bán được. Giá tiếp tục giảm khiến các đơn vị khác cũng chạm ngưỡng ràng buộc. Đợt giảm giá ban đầu chỉ là tác nhân khởi phát; các lượt bán và hạ giá tiếp theo mới khuếch đại biến động.",
            ),
          ],
          [
            p(
              "When the mechanism need not run",
              "Khi nào vòng phản hồi có thể không xảy ra?",
            ),
            p(
              "A loss need not cause urgent sales if institutions have buffers or stable funding. Deep markets can absorb additional supply with little price effect. Trace the constraint, response and price effect separately before concluding that a small shock can become systemic.",
              "Tổn thất chưa chắc buộc các tổ chức bán gấp nếu họ có nguồn dự phòng hoặc nguồn vốn ổn định. Thị trường có nhiều người mua có thể hấp thụ lượng bán tăng thêm mà giá chỉ thay đổi ít. Cần kiểm tra riêng ràng buộc, phản ứng và tác động lên giá trước khi kết luận một cú sốc nhỏ có thể lan ra cả hệ thống.",
            ),
          ],
        ],
      },
      {
        key: "bank-funding-and-fragility",
        after: "collateral-and-haircut",
        title: p(
          "Maturity mismatch and the risk of a bank run",
          "Chênh lệch kỳ hạn và nguy cơ rút tiền hàng loạt",
        ),
        passage: chapter(
          "§8.9",
          "08-financial-environmental-crises-09-vulnerabilities-of-banks.html",
        ),
        focus: p(
          "Identify which obligations can be called before the bank's assets pay out.",
          "Xác định những khoản phải trả có thể đến hạn trước khi tài sản của ngân hàng tạo dòng tiền.",
        ),
        theory: [
          [
            p("Maturity transformation", "Chuyển đổi kỳ hạn"),
            p(
              "Banks may fund long-term loans with liabilities that can be withdrawn or fall due much sooner. That arrangement allows savers to hold readily available balances and borrowers to repay gradually. It creates a liquidity mismatch even if the loans are expected to repay in full.",
              "Ngân hàng có thể tài trợ khoản vay dài hạn bằng tiền gửi rút được ngay hoặc bằng khoản vay ngắn hạn. Nhờ vậy, người gửi có tiền dùng khi cần, còn người vay có thể trả dần. Cơ chế đó tạo chênh lệch thanh khoản ngay cả khi các khoản cho vay dự kiến sẽ được trả đầy đủ.",
            ),
          ],
          [
            p(
              "Why withdrawals reinforce one another",
              "Vì sao người này rút tiền có thể khiến người khác làm theo?",
            ),
            p(
              "If depositors expect other depositors to withdraw, they may prefer to withdraw early. A bank short of liquid assets might have to sell loans or securities early at a discount. That can turn a funding problem into a loss of equity. The link depends on how obligations are funded and what the assets would sell for.",
              "Nếu dự đoán người khác sẽ rút tiền, mỗi người gửi cũng có thể muốn rút sớm. Ngân hàng thiếu tài sản thanh khoản có thể phải bán sớm khoản cho vay hoặc chứng khoán với giá thấp. Khi đó, vấn đề thiếu nguồn thanh toán có thể dẫn đến mất vốn. Mối liên hệ này phụ thuộc vào nguồn tài trợ và giá thực tế khi bán tài sản.",
            ),
          ],
          [
            p(
              "Separate prevention from recapitalization",
              "Phân biệt ngăn rút tiền hàng loạt với bổ sung vốn",
            ),
            p(
              "Liquid buffers and credible liquidity support may reduce the need to sell immediately. Deposit insurance can reduce the incentive to run for covered deposits. Neither makes a loan loss disappear. If realistic asset values fall below liabilities, an intervention that only adds equal assets and debt does not restore equity.",
              "Tài sản thanh khoản dự phòng và hỗ trợ thanh khoản đáng tin cậy có thể giảm nhu cầu bán ngay. Bảo hiểm tiền gửi có thể giảm động cơ rút sớm đối với phần được bảo hiểm. Các biện pháp này không xóa lỗ cho vay. Nếu tài sản theo mức định giá thực tế thấp hơn nợ phải trả, biện pháp chỉ làm tài sản và nợ tăng như nhau không khôi phục vốn chủ sở hữu.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Why is a point where prices stop changing not necessarily stable?",
          "Vì sao một mức giá đang không thay đổi chưa chắc là mức cân bằng ổn định?",
        ),
        p(
          "No movement at the point describes equilibrium. Stability requires the adjustment after a disturbance to bring prices back rather than push them farther away.",
          "Giá không đổi tại điểm đó chỉ mô tả cân bằng. Muốn ổn định, phản ứng sau nhiễu động phải đưa giá về gần điểm cũ, chứ không đẩy giá ra xa hơn.",
        ),
      ],
      [
        p(
          "Distinguish a collateral haircut from a fall in the market price.",
          "Phân biệt tăng tỷ lệ khấu trừ giá trị tài sản bảo đảm với giảm giá thị trường của tài sản.",
        ),
        p(
          "A larger haircut reduces the share of a given market value that a lender will advance. A price fall reduces the value to which that share applies. Both can reduce funding, but the channels differ.",
          "Tỷ lệ khấu trừ cao hơn làm bên cho vay chỉ chấp nhận cho vay trên một phần nhỏ hơn của giá trị thị trường hiện tại. Giá thị trường giảm làm cơ sở tính khoản vay nhỏ đi. Cả hai đều có thể làm giảm khoản vay, nhưng qua hai cơ chế khác nhau.",
        ),
      ],
      [
        p(
          "Name two conditions needed for a forced sale to propagate beyond the first seller.",
          "Nêu hai điều kiện để việc bán bắt buộc lan tác động sang các đơn vị khác.",
        ),
        p(
          "The sale must affect the market price, and another holder must face a constraint or loss sensitive to that price. Without either link, the feedback can stop.",
          "Việc bán phải ảnh hưởng đến giá thị trường, và ít nhất một đơn vị khác phải chịu tổn thất hoặc bị ràng buộc khi giá đó thay đổi. Nếu thiếu một trong hai mắt xích, vòng phản hồi có thể dừng.",
        ),
      ],
    ],
    reviewLinks: [
      chapter(
        "Exercise 8.3: Equilibrium versus stability",
        "08-financial-environmental-crises-05-model-house-price-bubble.html#exercise-83-differences-between-equilibrium-and-stability",
      ),
      chapter(
        "Question 8.8: Financial-system instability",
        "08-financial-environmental-crises-10-instability-of-financial-system.html#question-88-choose-the-correct-answers",
      ),
    ],
  }),
  macroTwoSection("growth", {
    coreKeys: ["growth-accounting", "capital-replacement"],
    bookRange: p(
      "CORE Econ Unit 9: §§9.3–9.7. MIT 14.05 extends the growth model in the later exercise.",
      "CORE Econ, chương 9: mục 9.3–9.7. Bài vận dụng sau dùng thêm mô hình tăng trưởng của MIT 14.05.",
    ),
    map: p(
      "Distinguish accumulation from technological change before attributing growth. Then learn capital replacement, apply the steady-state extension and interpret evidence on catch-up.",
      "Phân biệt tích lũy vốn với tiến bộ công nghệ trước khi phân tích nguồn gốc tăng trưởng. Sau đó học về bù đắp vốn hao mòn, vận dụng trạng thái dừng trong mô hình mở rộng và đọc bằng chứng về tăng trưởng đuổi kịp.",
    ),
    concepts: [
      {
        key: "capital-deepening-and-technology",
        after: afterIntro,
        title: p(
          "Capital per worker, diminishing returns and technology",
          "Vốn trên mỗi lao động, năng suất cận biên giảm dần và công nghệ",
        ),
        passage: chapter(
          "§9.3",
          "09-uneven-development-03-capital-goods-and-technology.html",
        ),
        focus: p(
          "Distinguish changing capital per worker from changing the production relationship.",
          "Phân biệt tăng vốn trên mỗi lao động với thay đổi quan hệ giữa đầu vào và sản lượng.",
        ),
        theory: [
          [
            p("A production relationship", "Quan hệ giữa đầu vào và sản lượng"),
            p(
              "A production function describes how output depends on inputs for a given technology. Capital deepening means increasing capital per worker. It can increase output per worker even with unchanged technology. A technological improvement instead allows more output from the same inputs.",
              "Hàm sản xuất mô tả sản lượng phụ thuộc vào đầu vào thế nào với một trình độ công nghệ nhất định. Tăng mức trang bị vốn nghĩa là tăng lượng vốn trên mỗi lao động. Sản lượng trên mỗi lao động có thể tăng dù công nghệ không đổi. Tiến bộ công nghệ thì cho phép tạo ra nhiều sản lượng hơn từ cùng lượng đầu vào.",
            ),
          ],
          [
            p(
              "Diminishing marginal product",
              "Sản phẩm cận biên của vốn giảm dần",
            ),
            p(
              "Hold labor and technology fixed. With diminishing marginal product, each additional unit of capital still raises output, but by less than the preceding unit. This is not a fall in total output. Nor is it a claim about returns to scale, which change all inputs together.",
              "Giữ lao động và công nghệ không đổi. Khi sản phẩm cận biên giảm dần, thêm một đơn vị vốn vẫn làm sản lượng tăng nhưng tăng ít hơn so với đơn vị vốn trước. Tổng sản lượng không vì thế mà giảm. Đây cũng không phải là kết luận về hiệu suất theo quy mô, vì hiệu suất theo quy mô xét khi các đầu vào cùng thay đổi.",
            ),
          ],
          [
            p("From levels to growth", "Từ mức sản lượng đến tốc độ tăng"),
            p(
              "Additional capital can raise the level of output per worker. Sustained growth in a standard diminishing-returns model needs a continuing source such as productivity improvement; merely moving to a higher saving rate can raise growth during the transition without changing its long-run rate. The result depends on the model's technology and population assumptions.",
              "Thêm vốn có thể nâng mức sản lượng trên mỗi lao động. Trong mô hình chuẩn có năng suất cận biên giảm dần, để duy trì tăng trưởng cần một nguồn tác động liên tục, chẳng hạn năng suất tiếp tục cải thiện. Tăng tỷ lệ tiết kiệm có thể làm tăng trưởng nhanh hơn trong giai đoạn chuyển tiếp mà không đổi tốc độ dài hạn. Kết luận phụ thuộc vào giả định về công nghệ và dân số.",
            ),
          ],
        ],
      },
      {
        key: "barriers-to-catch-up",
        after: "capital-replacement",
        title: p(
          "Why low capital does not guarantee catch-up",
          "Vì sao ít vốn không bảo đảm tăng trưởng đuổi kịp?",
        ),
        passage: chapter(
          "§9.6",
          "09-uneven-development-06-barriers-to-growth.html",
        ),
        focus: p(
          "Find a barrier that changes the feasible investment set rather than the initial capital stock.",
          "Tìm một trở ngại làm thay đổi những phương án đầu tư khả thi chứ không chỉ làm thay đổi lượng vốn ban đầu.",
        ),
        theory: [
          [
            p("The conditional comparison", "So sánh với điều kiện cụ thể"),
            p(
              "With the same technology and other structural conditions, diminishing returns can give the economy with less capital a higher marginal product of capital. This motivates a catch-up prediction toward a shared long-run position. A comparison of initial capital alone does not establish that the long-run positions are shared.",
              "Nếu công nghệ và các điều kiện cơ bản khác giống nhau, quy luật sản phẩm cận biên giảm dần có thể làm một đơn vị vốn bổ sung tạo ra nhiều sản lượng hơn ở nền kinh tế ít vốn. Từ đó mô hình dự báo nền kinh tế này có thể đuổi kịp về cùng mức dài hạn. Chỉ so sánh lượng vốn ban đầu không chứng minh được hai nền kinh tế hướng đến cùng mức dài hạn.",
            ),
          ],
          [
            p(
              "Complementary inputs and coordination",
              "Đầu vào bổ trợ và phối hợp đầu tư",
            ),
            p(
              "Equipment may pay off only when firms can hire trained staff, obtain reliable energy or ship output affordably. No single investor may be able to provide all those complementary inputs. A high physical return in a model with the complements already in place does not imply a high private return when they are absent.",
              "Thiết bị mới có thể chỉ sinh lời khi doanh nghiệp tuyển được lao động có tay nghề, có nguồn điện ổn định hoặc vận chuyển hàng với chi phí hợp lý. Một nhà đầu tư riêng lẻ có thể không cung cấp được tất cả các đầu vào bổ trợ này. Năng suất cao khi giả định đã đủ đầu vào không có nghĩa là doanh nghiệp cũng thu được lợi suất cao khi các đầu vào đó còn thiếu.",
            ),
          ],
          [
            p("What the data must show", "Cần đọc số liệu thế nào?"),
            p(
              "Separate differences in starting capital from differences in technology, skills, saving, investment conditions and depreciation. Faster growth from a lower initial level is consistent with catch-up, but does not by itself identify which barrier changed or prove that the gaps will disappear.",
              "Hãy tách khác biệt về lượng vốn ban đầu khỏi khác biệt về công nghệ, kỹ năng, tiết kiệm, điều kiện đầu tư và khấu hao. Tăng trưởng nhanh hơn từ mức ban đầu thấp phù hợp với khả năng đuổi kịp, nhưng chưa cho biết trở ngại nào đã thay đổi hay chênh lệch có biến mất hay không.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Output per worker rose. Does that prove the production technology improved?",
          "Sản lượng trên mỗi lao động tăng. Có thể kết luận công nghệ đã tiến bộ không?",
        ),
        p(
          "No. Workers may have more capital or other inputs, or measured utilization may have changed. Compare output at the same inputs to isolate the model's technology channel.",
          "Không. Mỗi lao động có thể có thêm vốn hoặc đầu vào khác, hoặc mức độ sử dụng nguồn lực đã thay đổi. Trong mô hình, cần so sánh sản lượng với cùng lượng đầu vào để tách tác động của công nghệ.",
        ),
      ],
      [
        p(
          "Can positive but diminishing marginal product coexist with rising output?",
          "Sản phẩm cận biên dương nhưng giảm dần có thể đi cùng tổng sản lượng tăng không?",
        ),
        p(
          "Yes. Each extra unit adds output, just less than the previous one. Diminishing refers to the increment, not the level.",
          "Có. Mỗi đơn vị bổ sung vẫn làm tổng sản lượng tăng, chỉ là tăng ít hơn đơn vị trước. Phần giảm là mức tăng thêm chứ không phải tổng sản lượng.",
        ),
      ],
      [
        p(
          "At unchanged productivity and labor, does a permanent rise in saving ensure faster growth forever in the standard model?",
          "Nếu năng suất và lao động không đổi, tỷ lệ tiết kiệm tăng lâu dài có bảo đảm tăng trưởng nhanh hơn mãi trong mô hình chuẩn không?",
        ),
        p(
          "No. Capital and output rise during adjustment. At the new steady state investment again covers depreciation; the output level is higher, but it no longer grows in this fixed-labor, fixed-technology model.",
          "Không. Vốn và sản lượng tăng trong giai đoạn điều chỉnh. Ở trạng thái dừng mới, đầu tư lại vừa đủ bù khấu hao. Mức sản lượng cao hơn, nhưng trong mô hình giữ lao động và công nghệ không đổi, sản lượng không còn tăng.",
        ),
      ],
    ],
    reviewLinks: [
      chapter(
        "Question 9.2: Capital and technology",
        "09-uneven-development-03-capital-goods-and-technology.html#question-92-choose-the-correct-answers",
      ),
      chapter(
        "Exercise E9.1: Marginal product and returns to scale",
        "09-uneven-development-03-capital-goods-and-technology.html#exercise-e91-returns-to-scale-average-product-marginal-product",
      ),
      chapter(
        "Exercise 9.6: Saving and investment",
        "09-uneven-development-05-investment-and-saving.html#exercise-96-a-one-off-increase-in-saving-and-investment",
      ),
    ],
  }),
];
