import {
  chapterExercises as exercises,
  openStax,
  p,
  type TextbookSection,
} from "./model";

const introKey = "policy-introduction-v1";
const mit =
  "https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/";
const appendix = openStax(
  "macro",
  "b-the-expenditure-output-model",
  "OpenStax, Appendix B",
);

export const macroPolicy: readonly TextbookSection[] = [
  {
    moduleId: "macroeconomics-1-expenditure",
    introKey,
    coreKeys: ["consumption", "inventories", "multiplier", "thrift"],
    bookRange: p(
      "OpenStax, *Principles of Macroeconomics 3e*, Appendix B: the expenditure–output model.",
      "OpenStax, *Principles of Macroeconomics 3e*, phụ lục B: mô hình chi tiêu – sản lượng.",
    ),
    map: p(
      "Read in order: consumption and saving; planned spending and inventories; adjustment toward equilibrium; the multiplier and the paradox of thrift. The model holds the price level fixed.",
      "Đọc lần lượt: tiêu dùng và tiết kiệm; chi tiêu dự kiến và hàng tồn kho; quá trình điều chỉnh về cân bằng; số nhân và nghịch lý tiết kiệm. Mô hình giả định mức giá không đổi.",
    ),
    concepts: [
      {
        key: "planned-vs-recorded",
        after: "inventories",
        title: p(
          "Planned spending, recorded expenditure, and equilibrium",
          "Chi tiêu dự kiến, chi tiêu ghi nhận và cân bằng sản lượng",
        ),
        passage: appendix,
        focus: p(
          "Look for the difference between the planned-spending line and the 45-degree line.",
          "Phân biệt đường chi tiêu dự kiến với đường 45 độ.",
        ),
        theory: [
          [
            p(
              "An identity is not an equilibrium condition",
              "Đồng nhất thức khác điều kiện cân bằng",
            ),
            p(
              "Recorded expenditure equals recorded output by accounting identity. Output that firms produced but did not sell increases inventory investment, including unwanted stock. Planned spending is what households, firms and government intend to buy, with firms' intended inventory investment included. It can differ from current output.",
              "Chi tiêu ghi nhận bằng sản lượng ghi nhận theo đồng nhất thức kế toán. Hàng đã sản xuất mà chưa bán làm tăng đầu tư vào tồn kho, kể cả phần doanh nghiệp không muốn giữ. Chi tiêu dự kiến là khoản các hộ gia đình, doanh nghiệp và chính phủ định chi, gồm cả phần doanh nghiệp chủ động dự trữ thêm. Khoản dự kiến này có thể khác sản lượng hiện tại.",
            ),
          ],
          [
            p("The adjustment mechanism", "Sản lượng điều chỉnh như thế nào?"),
            p(
              "If planned spending falls short of output, firms accumulate more inventory than intended and may cut production. If spending exceeds output, inventories fall relative to plans and firms may increase production. The 45-degree line marks equality, not a behavioral rule; the spending schedule represents behavior. At their intersection there is no unplanned inventory change in the model.",
              "Nếu chi tiêu dự kiến thấp hơn sản lượng, tồn kho tăng ngoài dự kiến và doanh nghiệp có thể giảm sản xuất. Nếu chi tiêu vượt sản lượng, tồn kho thấp hơn kế hoạch và doanh nghiệp có thể tăng sản xuất. Đường 45 độ chỉ biểu thị hai đại lượng bằng nhau; đường chi tiêu mới phản ánh hành vi. Tại giao điểm, mô hình không còn phát sinh biến động tồn kho ngoài dự kiến.",
            ),
          ],
          [
            p("Scope of the model", "Phạm vi của mô hình"),
            p(
              "This short-run model assumes fixed prices and room to adjust production. It does not show that output can expand indefinitely or that equilibrium output equals potential. To study price changes or binding capacity, use a model that allows those conditions to matter.",
              "Đây là mô hình ngắn hạn với mức giá cố định và doanh nghiệp còn khả năng điều chỉnh sản lượng. Mô hình không nói sản lượng có thể tăng mãi hay sản lượng cân bằng bằng mức tiềm năng. Muốn xét giá thay đổi hoặc giới hạn công suất, cần dùng mô hình thể hiện được những yếu tố đó.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Why can recorded spending equal production when planned spending is lower?",
          "Vì sao chi tiêu ghi nhận vẫn bằng sản lượng khi chi tiêu dự kiến thấp hơn?",
        ),
        p(
          "Unsold production is recorded as inventory investment, even when firms did not plan to hold it.",
          "Hàng chưa bán được tính vào đầu tư tồn kho, dù doanh nghiệp không dự định giữ lượng hàng đó.",
        ),
      ],
      [
        p(
          "At the current output, firms are selling less than they produced. Which way does output adjust in the model?",
          "Ở mức sản lượng hiện tại, doanh nghiệp bán được ít hơn số đã sản xuất. Theo mô hình, sản lượng điều chỉnh theo hướng nào?",
        ),
        p(
          "Unplanned inventories rise. Firms respond by reducing output if prices and other conditions stay fixed.",
          "Tồn kho tăng ngoài dự kiến. Doanh nghiệp giảm sản lượng khi giá và các điều kiện khác không đổi.",
        ),
      ],
      [
        p(
          "What weakens the spending multiplier when households buy more imports out of extra income?",
          "Vì sao số nhân chi tiêu nhỏ đi nếu hộ gia đình dùng thêm thu nhập để mua nhiều hàng nhập khẩu hơn?",
        ),
        p(
          "Less of the next round of spending buys domestic output, so subsequent rounds add less to domestic income.",
          "Phần chi tiêu ở vòng sau dành cho sản phẩm trong nước ít đi, nên thu nhập trong nước tăng ít hơn ở các vòng tiếp theo.",
        ),
      ],
    ],
    reviewLinks: [appendix],
  },
  {
    moduleId: "macroeconomics-1-fiscal",
    introKey,
    coreKeys: ["instruments", "stabilizers", "leakages", "target"],
    bookRange: p(
      "OpenStax, *Principles of Macroeconomics 3e*, Ch. 17; use Appendix B for fixed-price calculations.",
      "OpenStax, *Principles of Macroeconomics 3e*, chương 17; dùng phụ lục B cho bài tính với giá cố định.",
    ),
    map: p(
      "Read in order: government purchases, revenue and transfers; deficit versus debt; automatic stabilizers; discretionary policy and constraints.",
      "Đọc lần lượt: chi mua, thu và chuyển giao; phân biệt bội chi với dư nợ; cơ chế ổn định tự động; chính sách chủ động và các giới hạn.",
    ),
    concepts: [
      {
        key: "budget-balance-and-debt",
        after: "instruments",
        title: p(
          "Budget balance, deficit, and public debt",
          "Cán cân ngân sách, bội chi và nợ công",
        ),
        passage: openStax(
          "macro",
          "17-3-federal-deficits-and-the-national-debt",
          "OpenStax §17.3",
        ),
        focus: p(
          "Identify why annual deficits and outstanding debt are different quantities.",
          "Xác định vì sao bội chi trong năm khác với dư nợ hiện tại.",
        ),
        theory: [
          [
            p("Definitions", "Định nghĩa"),
            p(
              "A budget balance compares government receipts with government outlays over a period. A deficit occurs when outlays exceed receipts; a surplus is the reverse. Public debt is the stock of borrowing outstanding at a date. A smaller deficit means the shortfall narrowed, not that the debt stock fell.",
              "Cán cân ngân sách so sánh các khoản thu và chi của chính phủ trong một kỳ. Chi lớn hơn thu thì bội chi; thu lớn hơn chi thì thặng dư. Nợ công là số nợ còn phải trả tại một thời điểm. Bội chi giảm nghĩa là phần chi vượt thu nhỏ lại, không có nghĩa dư nợ đã giảm.",
            ),
          ],
          [
            p(
              "Primary and overall balances",
              "Cán cân cơ bản và cán cân tổng thể",
            ),
            p(
              "The primary balance excludes interest payments. The overall balance includes them. Keeping the two separate helps distinguish today's spending and revenue choices from the interest cost of existing liabilities. Deficit financing may raise debt, but changes in assets or the value of liabilities can also affect recorded debt.",
              "Cán cân cơ bản không tính chi trả lãi; cán cân tổng thể có tính. Tách hai chỉ tiêu giúp phân biệt quyết định thu, chi hiện tại với chi phí lãi phát sinh từ nghĩa vụ nợ đã có. Vay để tài trợ bội chi có thể làm nợ tăng, nhưng biến động tài sản hoặc giá trị khoản nợ cũng có thể làm số dư nợ thay đổi.",
            ),
          ],
          [
            p("Interpreting a widening deficit", "Nhận định khi bội chi tăng"),
            p(
              "A downturn can lower tax receipts and raise benefit payments even without changing policy. To infer a discretionary expansion, look for changes in rates, eligibility or spending plans, or compare a balance adjusted for the business cycle. Do not treat the observed deficit alone as a policy decision.",
              "Suy giảm kinh tế có thể làm thu thuế giảm và chi trợ cấp tăng dù chính sách không đổi. Muốn biết chính phủ có chủ động nới lỏng hay không, hãy xem thuế suất, điều kiện hưởng trợ cấp, kế hoạch chi hoặc chỉ tiêu ngân sách đã điều chỉnh theo chu kỳ. Không thể suy thẳng từ mức bội chi quan sát được sang một quyết định chính sách.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Is a cash transfer a government purchase in GDP accounting?",
          "Khoản trợ cấp bằng tiền có phải là chi mua của chính phủ trong GDP không?",
        ),
        p(
          "No. It redistributes income without buying production directly. Later purchases funded by the transfer may enter household consumption.",
          "Không. Trợ cấp phân phối lại thu nhập chứ không trực tiếp mua sản phẩm. Hàng hộ gia đình mua sau đó bằng tiền trợ cấp có thể được tính vào tiêu dùng.",
        ),
      ],
      [
        p(
          "The deficit falls but is still positive. Must the debt stock shrink?",
          "Bội chi giảm nhưng ngân sách vẫn thâm hụt. Dư nợ có nhất thiết giảm không?",
        ),
        p(
          "No. With no other debt adjustments, financing this smaller deficit still adds to outstanding debt.",
          "Không. Nếu không có điều chỉnh nợ nào khác, tài trợ phần bội chi còn lại vẫn làm tăng dư nợ.",
        ),
      ],
      [
        p(
          "How does an existing unemployment benefit stabilize demand without a new law?",
          "Trợ cấp thất nghiệp hiện hành hỗ trợ tổng cầu thế nào mà không cần luật mới?",
        ),
        p(
          "More people qualify during a downturn, cushioning disposable income and spending. That is an automatic stabilizer rather than newly authorized spending.",
          "Khi kinh tế suy giảm, nhiều người đủ điều kiện nhận trợ cấp hơn. Khoản hỗ trợ giúp thu nhập khả dụng và chi tiêu giảm ít hơn. Đây là cơ chế tự động, không phải khoản chi mới được phê duyệt.",
        ),
      ],
    ],
    reviewLinks: exercises("macro", 17),
  },
  {
    moduleId: "macroeconomics-1-money",
    introKey,
    coreKeys: ["definitions", "banks", "multiplier", "transmission"],
    bookRange: p(
      "OpenStax, *Principles of Macroeconomics 3e*, Ch. 14 (money and banking) and Ch. 15 (monetary policy).",
      "OpenStax, *Principles of Macroeconomics 3e*, chương 14 (tiền và ngân hàng) và chương 15 (chính sách tiền tệ).",
    ),
    map: p(
      "Read in order: functions and measures of money; deposits, bank loans and reserves; the limits of the deposit multiplier; central-bank tools and transmission.",
      "Đọc lần lượt: chức năng và cách đo lượng tiền; tiền gửi, khoản vay và dự trữ; giới hạn của số nhân tiền gửi; công cụ và quá trình truyền dẫn chính sách tiền tệ.",
    ),
    concepts: [
      {
        key: "deposits-and-reserves",
        after: "banks",
        title: p(
          "Bank deposits, reserves, and settlement",
          "Tiền gửi, dự trữ và thanh toán giữa các ngân hàng",
        ),
        passage: openStax(
          "macro",
          "14-4-how-banks-create-money",
          "OpenStax §14.4",
        ),
        focus: p(
          "Follow the asset and liability entries and identify which balances are held by banks instead of households.",
          "Theo dõi các khoản tài sản và nợ phải trả, rồi xác định số dư nào thuộc ngân hàng chứ không phải hộ gia đình.",
        ),
        theory: [
          [
            p("Two kinds of balances", "Hai loại số dư"),
            p(
              "A household deposit is an asset of the household and a liability of the commercial bank. A reserve balance held at the central bank is an asset of the commercial bank and a liability of the central bank. Households spend deposits; banks can settle payments between themselves using reserves.",
              "Tiền gửi là tài sản của hộ gia đình và là khoản nợ của ngân hàng thương mại. Số dư dự trữ tại ngân hàng trung ương là tài sản của ngân hàng thương mại và là khoản nợ của ngân hàng trung ương. Hộ gia đình chi tiêu bằng tiền gửi; các ngân hàng có thể dùng dự trữ để hoàn tất thanh toán với nhau.",
            ),
          ],
          [
            p("From lending to payment", "Từ cấp khoản vay đến thanh toán"),
            p(
              "When a bank credits a borrower's deposit account with a new loan, its loan asset and deposit liability rise together. Granting the loan does not itself transfer reserves. If the borrower pays a customer at another bank, settlement shifts reserves between the banks. That can lower the originating bank's reserve balance even though the reserves still exist elsewhere in the system.",
              "Khi ngân hàng giải ngân bằng cách ghi có vào tài khoản người vay, khoản cho vay bên tài sản và tiền gửi bên nợ phải trả tăng cùng lúc. Việc giải ngân chưa chuyển dự trữ sang ngân hàng khác. Nếu người vay trả tiền cho khách ở ngân hàng khác, dự trữ dịch chuyển giữa hai ngân hàng khi thanh toán. Dự trữ của ngân hàng cho vay có thể giảm dù khoản đó vẫn còn trong hệ thống.",
            ),
          ],
          [
            p(
              "Why there is no automatic lending ratio",
              "Vì sao không thể suy ra một tỷ lệ cho vay cố định?",
            ),
            p(
              "Bank lending depends on capital, liquidity, expected losses and borrower demand. A simple multiplier illustrates a special case with fixed reserve and cash behavior; additional reserves do not guarantee a fixed increase in loans.",
              "Hoạt động cho vay còn phụ thuộc vào vốn, khả năng thanh toán, tổn thất dự kiến và nhu cầu vay. Số nhân đơn giản chỉ minh họa trường hợp đặc biệt với giả định cố định về dự trữ và nắm giữ tiền mặt; dự trữ tăng không bảo đảm khoản vay tăng theo một tỷ lệ nhất định.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Whose liability is a household's bank deposit? Whose liability is a reserve balance?",
          "Tiền gửi của hộ gia đình là khoản nợ của ai? Số dư dự trữ là khoản nợ của ai?",
        ),
        p(
          "The bank owes the deposit to the household. The central bank owes the reserve balance to the bank.",
          "Ngân hàng thương mại nợ khoản tiền gửi của hộ gia đình. Ngân hàng trung ương nợ số dư dự trữ của ngân hàng thương mại.",
        ),
      ],
      [
        p(
          "Does a payment to another bank destroy the reserves used to settle it?",
          "Thanh toán sang ngân hàng khác có làm lượng dự trữ dùng để thanh toán biến mất không?",
        ),
        p(
          "No. In the simplified transfer, the payer's bank loses reserves and the receiving bank gains them.",
          "Không. Trong giao dịch đơn giản này, dự trữ của ngân hàng bên trả giảm còn dự trữ của ngân hàng bên nhận tăng.",
        ),
      ],
      [
        p(
          "Why does a policy-rate cut not guarantee higher investment?",
          "Vì sao hạ lãi suất chính sách không bảo đảm đầu tư sẽ tăng?",
        ),
        p(
          "Borrowing costs depend on transmission through market and bank rates. Risk, credit conditions and expectations of demand can still discourage investment.",
          "Chi phí vay còn tùy lãi suất thị trường và lãi suất ngân hàng phản ứng ra sao. Rủi ro, điều kiện tín dụng và triển vọng tiêu thụ vẫn có thể làm doanh nghiệp ngại đầu tư.",
        ),
      ],
    ],
    reviewLinks: exercises("macro", 14, 15),
  },
  {
    moduleId: "macroeconomics-1-islm",
    introKey,
    coreKeys: ["is", "lm", "joint", "crowding"],
    bookRange: p(
      "This section extends OpenStax's expenditure model and monetary-policy chapters with the IS–LM sequence in MIT 14.02.",
      "Phần này mở rộng mô hình chi tiêu và chính sách tiền tệ trong OpenStax bằng trình tự IS–LM của học phần MIT 14.02.",
    ),
    map: p(
      "Read in order: equilibrium in the goods market; equilibrium in the money market; joint equilibrium; shifts, policy effects and model limits.",
      "Đọc lần lượt: cân bằng thị trường hàng hóa; cân bằng thị trường tiền tệ; cân bằng đồng thời; dịch chuyển đường, tác động chính sách và giới hạn của mô hình.",
    ),
    concepts: [
      {
        key: "model-assumptions",
        after: "lm",
        title: p(
          "What a point on an IS or LM curve means",
          "Ý nghĩa của một điểm trên đường IS hoặc LM",
        ),
        passage: [
          "MIT 14.02, Chapters 5–6",
          mit + "pages/topics-and-readings/",
        ],
        focus: p(
          "Find short-run fluctuations and IS–LM and distinguish the goods-market sequence from the financial-market sequence.",
          "Tìm phần biến động ngắn hạn và IS–LM; phân biệt phần giải thích thị trường hàng hóa với phần thị trường tài chính.",
        ),
        theory: [
          [
            p("Two equilibrium conditions", "Hai điều kiện cân bằng"),
            p(
              "An IS point satisfies goods-market equilibrium at its particular output and interest rate. An LM point satisfies money-market equilibrium at its particular output and rate under the fixed real-money-supply specification used here. Neither statement alone implies that the other market clears. Their intersection satisfies both conditions.",
              "Một điểm trên IS thỏa điều kiện cân bằng thị trường hàng hóa tại mức sản lượng và lãi suất tương ứng. Một điểm trên LM thỏa điều kiện cân bằng thị trường tiền tệ tại mức sản lượng và lãi suất tương ứng, với cung tiền thực cố định như trong bài này. Cân bằng ở một thị trường không bảo đảm thị trường kia cũng cân bằng. Chỉ tại giao điểm, cả hai điều kiện mới cùng được thỏa mãn.",
            ),
          ],
          [
            p(
              "Movement versus shift",
              "Di chuyển dọc đường và dịch chuyển cả đường",
            ),
            p(
              "Higher or lower interest rates at unchanged spending parameters trace different IS points. A rise in autonomous spending changes planned spending at the same rate and therefore shifts IS. For LM, a change in income moves along a fixed money-market schedule; a change in real money supply shifts that schedule. In policy comparisons, name what has been held fixed before predicting a new intersection.",
              "Khi các yếu tố chi tiêu khác giữ nguyên, các mức lãi suất khác nhau tương ứng với những điểm khác nhau trên IS. Chi tiêu tự định tăng làm chi tiêu dự kiến cao hơn ngay tại cùng lãi suất, nên IS dịch chuyển. Với LM, thu nhập đổi làm ta di chuyển dọc đường khi cung tiền thực không đổi; cung tiền thực đổi làm LM dịch chuyển. Khi phân tích chính sách, hãy nêu yếu tố nào được giữ nguyên trước khi dự đoán giao điểm mới.",
            ),
          ],
          [
            p("Model choice", "Khi nào dùng mô hình này?"),
            p(
              "Treat this as a short-run, fixed-price model. The fixed-money-supply LM is not the only specification: a central bank that directly holds a policy rate steady changes the money-market description. Do not equate the slope of the classroom LM with an institutional rule used by every central bank.",
              "Đây là mô hình ngắn hạn với mức giá cố định. Cách dựng LM với cung tiền cố định không phải cách duy nhất: nếu ngân hàng trung ương giữ lãi suất chính sách ở một mức nhất định, cần mô tả thị trường tiền tệ theo cách khác. Không nên coi độ dốc của LM trong bài là quy tắc điều hành của mọi ngân hàng trung ương.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "What does a point on IS but not on LM establish?",
          "Một điểm nằm trên IS nhưng không nằm trên LM cho biết điều gì?",
        ),
        p(
          "The goods market is in equilibrium, but the money-market condition is not satisfied at those coordinates.",
          "Thị trường hàng hóa cân bằng, nhưng điều kiện cân bằng thị trường tiền tệ chưa được thỏa mãn tại đó.",
        ),
      ],
      [
        p(
          "Which curve shifts first when government purchases rise at the same interest rate?",
          "Khi chính phủ tăng chi mua tại cùng lãi suất, đường nào dịch chuyển trước?",
        ),
        p(
          "IS shifts toward higher output. With real money balances unchanged, LM does not shift; the equilibrium moves along it.",
          "IS dịch về phía sản lượng cao hơn. Nếu cung tiền thực không đổi thì LM không dịch; điểm cân bằng di chuyển dọc LM.",
        ),
      ],
      [
        p(
          "Why might a fiscal expansion have a smaller effect here than in the expenditure-only model?",
          "Vì sao mở rộng tài khóa có thể tác động ít hơn so với mô hình chỉ xét chi tiêu?",
        ),
        p(
          "The interest rate can rise and reduce interest-sensitive investment. The strength depends on the slopes and monetary-policy assumption.",
          "Lãi suất có thể tăng, làm giảm đầu tư nhạy với lãi suất. Mức giảm tùy độ dốc của hai đường và giả định về chính sách tiền tệ.",
        ),
      ],
    ],
    reviewLinks: [
      ["MIT 14.02: problem sets and solutions", mit + "pages/problem-sets/"],
      appendix,
    ],
  },
];
