import { afterIntro, chapter, macroTwoSection } from "./macro-two-foundations";
import { p } from "./model";

export const macroTwoPolicy = [
  macroTwoSection("inflation", {
    coreKeys: ["phillips-decomposition", "expectations-after-shock"],
    bookRange: p(
      "CORE Econ §§4.4–4.6, followed by Unit 5 policy.",
      "CORE Econ, mục 4.4–4.6, rồi đến chính sách ở chương 5.",
    ),
    map: p(
      "Start with competing claims on output, then connect wage and price adjustments to the Phillips curve and its shifts. Only then compare policy paths.",
      "Bắt đầu từ sự xung đột giữa mức lương người lao động muốn nhận và phần lợi nhuận doanh nghiệp muốn giữ. Sau đó, dùng quá trình điều chỉnh lương và giá để giải thích đường Phillips trước khi so sánh các hướng điều hành.",
    ),
    concepts: [
      {
        key: "claims-on-output",
        after: afterIntro,
        title: p(
          "Conflicting claims on output and inflation",
          "Xung đột phân chia sản lượng và lạm phát",
        ),
        passage: chapter(
          "§4.4",
          "04-inflation-and-employment-04-inflation-unemployment-conflicting-claims.html",
        ),
        focus: p(
          "Track the real wage implied by workers' wage demands and by firms' prices.",
          "Đối chiếu lương thực tế mà người lao động muốn nhận với lương thực tế hàm ý từ mức giá doanh nghiệp đặt.",
        ),
        theory: [
          [
            p(
              "Real claims, nominal adjustments",
              "Mục tiêu tính theo sức mua, điều chỉnh bằng tiền",
            ),
            p(
              "A real wage measures purchasing power. In the model, workers bargain over wages in money but care about the real wage. Firms set money prices to preserve a markup over costs. The wage and pricing decisions can imply different divisions of the same real output.",
              "Lương thực tế đo sức mua. Trong mô hình, người lao động thương lượng lương bằng tiền nhưng quan tâm mua được bao nhiêu. Doanh nghiệp đặt giá bán để giữ mức cộng giá trên chi phí. Quyết định về lương và quyết định về giá có thể hàm ý hai cách phân chia khác nhau đối với cùng một lượng sản phẩm.",
            ),
          ],
          [
            p("The bargaining gap", "Chênh lệch giữa hai mức lương thực tế"),
            p(
              "When employment is high, job loss is less costly and wage pressure can rise. If the real wage workers seek exceeds the real wage compatible with firms' markup, wage settlements raise costs. Firms raising prices to restore the markup erode the purchasing power those settlements sought to secure. If wage demands respond again, the price rise may recur.",
              "Khi việc làm dồi dào, mất việc ít gây thiệt hại hơn và sức ép đòi tăng lương có thể mạnh lên. Nếu lương thực tế người lao động muốn nhận vượt mức tương thích với phần cộng giá, thỏa thuận tăng lương làm chi phí tăng. Doanh nghiệp tăng giá để khôi phục mức cộng giá, làm hao hụt sức mua mà người lao động muốn giữ. Nếu lương lại được điều chỉnh để bù giá, quá trình tăng giá có thể lặp lại.",
            ),
          ],
          [
            p(
              "Level versus ongoing inflation",
              "Giá tăng một lần khác lạm phát kéo dài",
            ),
            p(
              "A one-off increase in input costs can lift the price level once. Persistent inflation requires continuing price increases; expectations, repeated cost pressures or continued excess demand can sustain them. A negative supply shock can lift prices even when output falls, so do not infer high demand from inflation alone.",
              "Chi phí đầu vào tăng một lần có thể làm mặt bằng giá nhích lên một lần. Lạm phát kéo dài đòi hỏi giá tiếp tục tăng; kỳ vọng, chi phí liên tục tăng hoặc cầu tiếp tục vượt khả năng cung ứng có thể duy trì quá trình đó. Cú sốc cung bất lợi có thể làm giá tăng dù sản lượng giảm, nên chỉ thấy lạm phát chưa đủ để kết luận cầu đang cao.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "If money wages and prices rise in the same proportion, did real wages rise?",
          "Nếu lương bằng tiền và giá tăng cùng tỷ lệ, lương thực tế có tăng không?",
        ),
        p(
          "No. Their ratio is unchanged; the same wage still buys the same bundle at the new prices.",
          "Không. Tỷ lệ giữa lương bằng tiền và mức giá không đổi, nên sức mua của lương vẫn như trước.",
        ),
      ],
      [
        p(
          "Why can a supply shock raise inflation while activity weakens?",
          "Vì sao một cú sốc cung có thể làm lạm phát tăng trong khi sản xuất suy yếu?",
        ),
        p(
          "Higher unit costs raise prices independently of demand pressure. Lower activity does not cancel that cost channel.",
          "Chi phí trên mỗi đơn vị sản phẩm tăng đẩy giá lên mà không cần cầu tăng. Sản xuất suy yếu không tự triệt tiêu tác động của chi phí.",
        ),
      ],
      [
        p(
          "What moves the short-run Phillips curve rather than moving the economy along it?",
          "Yếu tố nào làm dịch chuyển đường Phillips ngắn hạn thay vì làm nền kinh tế di chuyển dọc đường?",
        ),
        p(
          "Holding the activity gap fixed, a change in expected inflation or a supply-cost shock changes inflation at that same gap. Changing the gap alone at fixed expectations and costs is a movement along the curve.",
          "Với cùng khoảng cách giữa sản lượng thực tế và tiềm năng, kỳ vọng lạm phát hoặc chi phí cung ứng thay đổi làm mức lạm phát thay đổi. Nếu chỉ khoảng cách sản lượng thay đổi, còn kỳ vọng và chi phí giữ nguyên, nền kinh tế di chuyển dọc đường.",
        ),
      ],
    ],
    reviewLinks: [
      chapter(
        "Question 4.4: Claims and inflation",
        "04-inflation-and-employment-04-inflation-unemployment-conflicting-claims.html#question-44-choose-the-correct-answers",
      ),
      chapter(
        "Exercise 4.9: Supply and demand shocks",
        "04-inflation-and-employment-08-business-cycle-model-shocks-inflation-expectations.html#exercise-49-modelling-supply-side-and-demand-side-shocks",
      ),
    ],
  }),
  macroTwoSection("fiscal", {
    coreKeys: ["automatic-stabilizers", "timing-and-multiplier"],
    bookRange: p(
      "CORE Econ Unit 5: §§5.2, 5.6–5.8. Debt accounting uses the supplemental reading in the workshop sequence.",
      "CORE Econ, chương 5: mục 5.2, 5.6–5.8. Phần kế toán nợ công dùng tài liệu bổ sung trong nhóm bài vận dụng.",
    ),
    map: p(
      "Distinguish instruments before studying automatic stabilization and explaining why fiscal multipliers vary. Then apply the public debt identity. Recall the multiplier from Unit 3.",
      "Phân biệt các công cụ chính sách trước khi học cơ chế tự ổn định và lý do số nhân tài khóa thay đổi. Sau đó, vận dụng đẳng thức nợ công. Ôn cơ chế số nhân đã học ở chương 3.",
    ),
    concepts: [
      {
        key: "policy-instruments-and-targets",
        after: afterIntro,
        title: p(
          "Fiscal instruments and monetary instruments",
          "Công cụ tài khóa và công cụ tiền tệ",
        ),
        passage: chapter(
          "§5.2",
          "05-macroeconomic-policy-02-government-fiscal-monetary-policy.html",
        ),
        focus: p(
          "Label each tool, its decision-maker, and the first component of spending it affects.",
          "Với mỗi công cụ, xác định ai quyết định và thành phần chi tiêu nào chịu tác động đầu tiên.",
        ),
        theory: [
          [
            p("Different tools", "Hai nhóm công cụ"),
            p(
              "Fiscal policy uses government purchases, taxes and transfers. A purchase adds directly to demand; a change in taxes or transfers first changes disposable income and need not be spent in full. Monetary policy in this model works through the policy interest rate and its effects on borrowing costs and spending.",
              "Chính sách tài khóa dùng mua sắm công, thuế và các khoản chuyển giao. Mua sắm công làm cầu tăng trực tiếp. Thay đổi thuế hoặc chuyển giao trước hết làm thu nhập khả dụng thay đổi; hộ gia đình không nhất thiết chi hết phần thu nhập tăng thêm. Trong mô hình này, chính sách tiền tệ tác động qua lãi suất điều hành, rồi qua chi phí đi vay và chi tiêu.",
            ),
          ],
          [
            p("Countercyclical policy", "Chính sách ngược chu kỳ"),
            p(
              "When private demand contracts and spare capacity rises, policy can support demand. Tax receipts can fall and benefits rise even with no new legislation; that is automatic. A newly enacted purchase program is discretionary. Stabilizing output does not mean keeping the budget balance fixed every quarter.",
              "Khi cầu tư nhân suy giảm và còn nhiều công suất chưa sử dụng, chính sách có thể hỗ trợ cầu. Thu thuế có thể giảm và chi trợ cấp có thể tăng dù không có quy định mới; đó là cơ chế tự động. Một chương trình mua sắm mới được thông qua là biện pháp chủ động. Ổn định sản lượng không có nghĩa là giữ cán cân ngân sách cố định mỗi quý.",
            ),
          ],
          [
            p(
              "Why timing and policy mix matter",
              "Vì sao thời điểm và phối hợp chính sách quan trọng",
            ),
            p(
              "A fiscal expansion can have a smaller impact if the central bank raises rates in response. Monetary easing may have limited room near an effective lower bound. Supply constraints can also turn additional demand into higher prices. Compare policies under the same capacity and monetary assumptions before attributing differences to the fiscal tool.",
              "Mở rộng tài khóa có thể tác động ít hơn nếu ngân hàng trung ương đáp lại bằng cách tăng lãi suất. Khi lãi suất đã gần mức sàn hiệu dụng, dư địa nới lỏng tiền tệ có thể hạn chế. Nếu sản xuất khó mở rộng, cầu tăng còn có thể đẩy giá lên. Hãy so sánh các biện pháp với cùng giả định về công suất và phản ứng tiền tệ trước khi quy khác biệt cho công cụ tài khóa.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Is the widening deficit in a recession proof of a new stimulus package?",
          "Thâm hụt tăng khi suy thoái có chứng minh rằng chính phủ vừa ban hành gói kích thích không?",
        ),
        p(
          "No. Under unchanged rules, lower incomes reduce tax receipts and eligible benefits can rise. Compare policy rules before attributing the change to discretionary action.",
          "Không. Với quy định không đổi, thu nhập giảm làm thu thuế giảm, còn số người đủ điều kiện nhận trợ cấp có thể tăng. Cần đối chiếu quy định ở hai thời điểm trước khi kết luận có biện pháp mới.",
        ),
      ],
      [
        p(
          "Why is a transfer not equivalent to a government purchase of the same amount?",
          "Vì sao một khoản chuyển giao không tương đương khoản mua sắm công cùng giá trị?",
        ),
        p(
          "Only the purchase directly buys current output. A transfer changes recipients' resources; their decisions determine when, where, and how much is spent.",
          "Chỉ khoản mua sắm công trực tiếp mua sản phẩm hiện tại. Khoản chuyển giao làm thay đổi nguồn lực của người nhận; họ quyết định khi nào chi, chi ở đâu và chi bao nhiêu.",
        ),
      ],
      [
        p(
          "Can nominal debt rise while the debt-to-GDP ratio falls?",
          "Nợ danh nghĩa có thể tăng trong khi tỷ lệ nợ trên GDP giảm không?",
        ),
        p(
          "Yes. If nominal GDP grows faster than nominal debt, the denominator increases by a larger percentage. That fact alone says little about the debt's maturity or currency risk.",
          "Có. Nếu GDP danh nghĩa tăng nhanh hơn nợ danh nghĩa, mẫu số tăng theo tỷ lệ lớn hơn. Riêng điều này không cho biết nợ đến hạn khi nào hay có rủi ro ngoại tệ không.",
        ),
      ],
    ],
    reviewLinks: [
      chapter(
        "Question 5.3: Governments and fluctuations",
        "05-macroeconomic-policy-06-governments-and-fluctuations.html#question-53-choose-the-correct-answers",
      ),
      chapter(
        "Exercise 5.5: Fiscal stimulus",
        "05-macroeconomic-policy-07-multiplier-and-fiscal-policy.html#exercise-55-stimulus-without-more-debt",
      ),
    ],
  }),
  macroTwoSection("banking", {
    coreKeys: [
      "payments-and-reserves",
      "loan-deposit-settlement",
      "liquidity-capital",
    ],
    bookRange: p(
      "CORE Econ Unit 6: §§6.4 and 6.6–6.8, then §6.10.",
      "CORE Econ, chương 6: mục 6.4 và 6.6–6.8, sau đó là mục 6.10.",
    ),
    map: p(
      "Read bank balance sheets, identify settlement assets, then distinguish deposit creation from funding and liquidity from solvency. Use those ideas in the ledger workshop.",
      "Đọc bảng cân đối ngân hàng, xác định tài sản dùng để thanh toán giữa các ngân hàng, rồi phân biệt tạo tiền gửi với tìm nguồn vốn, thanh khoản với khả năng trả nợ. Dùng các khái niệm này trong bài thực hành sổ sách.",
    ),
    concepts: [
      {
        key: "bank-balance-sheet-equity",
        after: afterIntro,
        title: p(
          "Bank assets, liabilities and equity",
          "Tài sản, nợ phải trả và vốn chủ sở hữu của ngân hàng",
        ),
        passage: chapter(
          "§6.4",
          "06-financial-sector-04-introducing-a-bank.html",
        ),
        focus: p(
          "Read the same loan and deposit from the bank's and customer's perspectives.",
          "Đọc cùng một khoản vay và khoản tiền gửi từ góc nhìn của ngân hàng và của khách hàng.",
        ),
        theory: [
          [
            p(
              "Record whose claim it is",
              "Xác định khoản phải thu và khoản phải trả của ai",
            ),
            p(
              "A customer's loan is a claim held by the bank, so it is an asset of the bank and a liability of the borrower. A deposit is the reverse: the customer has a claim on the bank. Reserves the bank holds at the central bank are assets of the commercial bank. Do not classify an entry by whether its everyday name sounds like cash.",
              "Khoản cho vay là khoản ngân hàng có quyền thu lại, nên là tài sản của ngân hàng và là khoản nợ của người vay. Với tiền gửi thì ngược lại: khách hàng có quyền yêu cầu ngân hàng trả tiền. Dự trữ của ngân hàng thương mại tại ngân hàng trung ương là tài sản của ngân hàng thương mại. Muốn phân loại, hãy hỏi ai có quyền đòi ai trả tiền, đừng chỉ dựa vào tên khoản mục.",
            ),
          ],
          [
            p("Equity is residual", "Vốn chủ sở hữu là phần còn lại"),
            p(
              "Equity equals assets minus liabilities at the valuation used. A recognized loss on a loan reduces assets and equity, with liabilities fixed. An equal increase in assets and liabilities leaves equity unchanged. Neither measured equity nor the balance-sheet total tells you how much the bank can pay today.",
              "Vốn chủ sở hữu bằng tài sản trừ nợ phải trả, theo mức định giá đang dùng. Khi ghi nhận tổn thất cho vay mà nợ phải trả không đổi, tài sản và vốn chủ sở hữu cùng giảm. Nếu tài sản và nợ phải trả tăng cùng một lượng, vốn chủ sở hữu không đổi. Cả vốn chủ sở hữu lẫn tổng tài sản đều không cho biết ngân hàng có thể chi ngay bao nhiêu hôm nay.",
            ),
          ],
          [
            p("Stocks versus transactions", "Số dư khác giao dịch"),
            p(
              "A balance sheet measures stocks at a date; a payment or borrowing event changes the stocks. Compare entries before and after the event and note which are due now. This separates accounting solvency from the ability to settle a payment as it falls due.",
              "Bảng cân đối ghi số dư tại một thời điểm. Một giao dịch thanh toán hoặc đi vay làm các số dư thay đổi. Hãy đối chiếu trước và sau giao dịch, đồng thời xác định khoản nào đến hạn ngay. Làm vậy giúp phân biệt khả năng trả nợ xét theo giá trị tài sản với khả năng thanh toán đúng hạn.",
            ),
          ],
        ],
      },
      {
        key: "central-bank-balance-sheet",
        after: "payments-and-reserves",
        title: p(
          "Central-bank reserves as a balance-sheet liability",
          "Dự trữ ngân hàng là nợ phải trả của ngân hàng trung ương",
        ),
        passage: chapter(
          "§6.7",
          "06-financial-sector-07-central-bank-balance-sheet-and-government.html",
        ),
        focus: p(
          "Trace a reserve balance from the commercial bank's balance sheet to the central bank's.",
          "Tìm cùng một số dư dự trữ trên bảng cân đối của ngân hàng thương mại và của ngân hàng trung ương.",
        ),
        theory: [
          [
            p("One balance, two sides", "Một số dư, hai góc nhìn"),
            p(
              "Commercial banks hold reserve balances at the central bank. The same balance is the commercial bank's asset and the central bank's liability. Customer deposits at commercial banks are separate claims; customers do not generally transfer central-bank reserves themselves.",
              "Ngân hàng thương mại giữ số dư dự trữ tại ngân hàng trung ương. Cùng một số dư là tài sản của ngân hàng thương mại và nợ phải trả của ngân hàng trung ương. Tiền gửi của khách hàng tại ngân hàng thương mại là một khoản khác; thông thường khách hàng không tự chuyển dự trữ tại ngân hàng trung ương.",
            ),
          ],
          [
            p(
              "Redistribution versus creation",
              "Chuyển dự trữ khác tạo thêm dự trữ",
            ),
            p(
              "When one commercial bank pays another through the central bank, the sending bank loses reserves and the receiving bank gains the same amount. Total reserves are unchanged by that transfer. If the central bank instead lends and credits a reserve account, it records a new loan asset and a new reserve liability. The receiving bank records reserves and a borrowing liability.",
              "Khi một ngân hàng thương mại thanh toán cho ngân hàng khác qua ngân hàng trung ương, dự trữ của bên chuyển giảm và dự trữ của bên nhận tăng đúng bằng số đó. Tổng dự trữ không đổi chỉ vì giao dịch này. Nếu ngân hàng trung ương cho vay và ghi có tài khoản dự trữ, họ ghi thêm tài sản cho vay và nợ dự trữ. Ngân hàng nhận ghi tăng dự trữ và nợ vay.",
            ),
          ],
          [
            p(
              "Settlement need not increase capital",
              "Có thêm tiền thanh toán không đồng nghĩa với tăng vốn",
            ),
            p(
              "A reserve loan gives the recipient funds for settlement but does not directly increase its equity: assets and liabilities rise together. To assess whether a bank can absorb loan losses, examine capital separately from reserves and identify the applicable valuation and obligations.",
              "Vay thêm dự trữ giúp ngân hàng có tiền thanh toán nhưng không trực tiếp làm vốn chủ sở hữu tăng, vì tài sản và nợ phải trả tăng cùng nhau. Muốn biết ngân hàng có chịu được lỗ cho vay không, phải xét vốn riêng với dự trữ và kiểm tra cách định giá tài sản cùng các nghĩa vụ nợ.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Who owes whom when a customer holds a bank deposit?",
          "Khi khách hàng có tiền gửi tại ngân hàng, ai nợ ai?",
        ),
        p(
          "The bank owes the customer. The deposit is a bank liability and a customer asset. Bank reserves at the central bank are a different claim.",
          "Ngân hàng nợ khách hàng. Tiền gửi là nợ phải trả của ngân hàng và tài sản của khách hàng. Dự trữ của ngân hàng tại ngân hàng trung ương là một quyền đòi tiền khác.",
        ),
      ],
      [
        p(
          "Can a bank initially create a deposit by lending and still need settlement funds later?",
          "Ngân hàng có thể tạo tiền gửi khi cho vay nhưng vẫn thiếu tiền để thanh toán sau đó không?",
        ),
        p(
          "Yes. Booking a loan creates a loan asset and deposit liability. If the borrower pays a customer of another bank, the first bank needs a settlement asset to transfer.",
          "Có. Khi hạch toán khoản vay, ngân hàng ghi tăng tài sản cho vay và nợ tiền gửi. Nếu người vay chuyển tiền cho khách ở ngân hàng khác, ngân hàng đầu tiên cần có tài sản dùng để quyết toán khoản chuyển đó.",
        ),
      ],
      [
        p(
          "A bank with positive equity cannot make a payment due today. What has and has not been shown?",
          "Ngân hàng có vốn chủ sở hữu dương nhưng không trả được khoản đến hạn hôm nay. Có thể kết luận điều gì, và chưa thể kết luận điều gì?",
        ),
        p(
          "It has a liquidity shortfall. Given reliable asset values, positive equity means assets still exceed liabilities; the missed payment does not alone establish insolvency.",
          "Ngân hàng đang thiếu thanh khoản. Nếu tài sản được định giá đáng tin cậy, vốn chủ sở hữu dương nghĩa là tài sản vẫn lớn hơn nợ phải trả. Việc không trả đúng hạn chưa đủ để kết luận toàn bộ tài sản không đủ trả nợ.",
        ),
      ],
    ],
    reviewLinks: [
      chapter(
        "Question 6.6: Bank balance sheets",
        "06-financial-sector-04-introducing-a-bank.html#question-66-choose-the-correct-answers",
      ),
      chapter(
        "Exercise 6.3: Net worth and equity",
        "06-financial-sector-04-introducing-a-bank.html#exercise-63-calculating-net-worth-and-equity",
      ),
    ],
  }),
];
