import type { MacroChapter } from "./types";

export const macroPolicy = [
  {
    key: "fiscal",
    title: [
      "Fiscal policy and the public budget",
      "Chính sách tài khóa và ngân sách",
    ],
    chapters: [
      [
        "instruments",
        ["Purchases, taxes, and transfers", "Chi mua, thuế và chuyển giao"],
        [
          "Government purchases buy current goods and services directly. A transfer increases recipients' income without the government buying current output. A tax cut or a transfer therefore affects planned spending first through households' propensity to consume. A discretionary policy is an explicit change in taxes or outlays; it takes time to decide and implement.",
          "Chi mua chính phủ trực tiếp mua hàng hóa và dịch vụ hiện tại. Khoản chuyển giao làm tăng thu nhập người nhận mà chính phủ không mua sản lượng hiện tại. Vì vậy, giảm thuế hay tăng chuyển giao trước hết tác động đến chi tiêu dự kiến qua xu hướng tiêu dùng. Chính sách chủ động đòi hỏi thay đổi rõ ràng về thuế hoặc chi, cần thời gian quyết định và thực hiện.",
        ],
        [
          "At MPC = 0.8, 20 of extra purchases increases first-round demand by 20. A 20 lump-sum tax cut raises the first-round demand by 16. In the simplified closed, fixed-price model their total effects are 100 and 80. Tax and spending effects are not interchangeable, and actual multipliers also depend on financing, prices, and import leakages.",
          "Với MPC = 0,8, chi mua tăng 20 làm cầu vòng đầu tăng 20. Giảm thuế khoán 20 làm cầu vòng đầu tăng 16. Trong mô hình đóng, giá cố định, tác động sau các vòng lần lượt là 100 và 80. Tác động thuế và chi không giống nhau; số nhân thực tế còn tùy cách tài trợ, giá và rò rỉ nhập khẩu.",
        ],
        [
          "Which enters E directly in the first round?",
          "Khoản nào vào E trực tiếp ngay vòng đầu?",
        ],
        [
          "A purchase of newly produced school equipment",
          "Chi mua thiết bị trường học mới sản xuất",
        ],
        ["A transfer to households", "Chuyển giao cho hộ"],
        ["A tax refund of the same size", "Hoàn thuế cùng quy mô"],
      ],
      [
        "leakages",
        [
          "Open-economy leakages and the spending multiplier",
          "Rò rỉ và số nhân chi tiêu trong nền kinh tế mở",
        ],
        [
          "If T = T₀ + tY and M = M₀ + mY, disposable income rises by only (1 − t) per unit of Y and imports rise by m. In E = C + I + G + X − M, the slope becomes c(1 − t) − m. The spending multiplier is 1/[1 − c(1 − t) + m], under the usual fixed-price assumptions. Tax changes affect the intercept through consumption.",
          "Nếu T = T₀ + tY và M = M₀ + mY, mỗi đơn vị Y tăng chỉ làm thu nhập khả dụng tăng (1 − t), còn nhập khẩu tăng m. Trong E = C + I + G + X − M, độ dốc là c(1 − t) − m. Với các giả định giá cố định, số nhân chi tiêu là 1/[1 − c(1 − t) + m]. Thuế khoán tác động hệ số chặn qua tiêu dùng.",
        ],
        [
          "Take c = 0.8, t = 0.25, m = 0.10. The slope is 0.8 × 0.75 − 0.10 = 0.50; the multiplier is 2. An export increase of 30 raises equilibrium output by 60, and induced imports rise by 0.10 × 60 = 6. Count the induced imports in the new trade balance, not twice in the output equation.",
          "Lấy c = 0,8, t = 0,25, m = 0,10. Độ dốc bằng 0,8 × 0,75 − 0,10 = 0,50; số nhân bằng 2. Xuất khẩu tăng 30 nâng sản lượng cân bằng 60, kéo nhập khẩu tăng 0,10 × 60 = 6. Hãy tính nhập khẩu phát sinh trong cán cân mới, không trừ hai lần trong phương trình sản lượng.",
        ],
        [
          "If the planned-expenditure slope is 0.5, what is the purchases multiplier?",
          "Nếu độ dốc chi tiêu dự kiến là 0,5, số nhân chi mua bằng bao nhiêu?",
        ],
        ["2", "2"],
        ["0.5", "0,5"],
        ["5", "5"],
      ],
      [
        "stabilizers",
        [
          "Automatic stabilizers and budget balances",
          "Ổn định tự động và số dư ngân sách",
        ],
        [
          "An automatic stabilizer responds to activity without a new law. In a slump, tax receipts often fall and eligible transfers may rise, cushioning disposable income. The budget balance B = T − G − TR is a flow per period. Debt is a stock; a deficit generally adds to borrowing requirements, but debt changes can also reflect non-budget adjustments.",
          "Công cụ ổn định tự động phản ứng với hoạt động kinh tế mà không cần luật mới. Khi suy giảm, thu thuế thường giảm và chuyển giao đủ điều kiện có thể tăng, đỡ thu nhập khả dụng. Số dư ngân sách B = T − G − TR là luồng trong một kỳ. Nợ là tồn lượng; thâm hụt thường làm tăng nhu cầu vay, nhưng nợ còn thay đổi do các điều chỉnh ngoài ngân sách.",
        ],
        [
          "At Y = 500, T = 0.2Y, G = 85 and TR = 20, B = −5. When Y falls to 450, taxes fall to 90 and the balance becomes −15 even if purchases and transfers do not change. A bigger deficit alone does not prove the government passed a stimulus bill.",
          "Khi Y = 500, T = 0,2Y, G = 85, TR = 20 thì B = −5. Khi Y xuống 450, thuế giảm còn 90 và số dư thành −15 dù chi mua và chuyển giao không đổi. Thâm hụt lớn hơn không tự chứng minh chính phủ đã thông qua kích thích.",
        ],
        [
          "Why can a deficit widen during a recession without a new policy?",
          "Vì sao thâm hụt có thể tăng trong suy thoái mà không đổi chính sách?",
        ],
        [
          "Taxable income falls and some transfers can rise",
          "Thu nhập chịu thuế giảm và một số chuyển giao có thể tăng",
        ],
        [
          "Debt automatically becomes a flow",
          "Nợ tự động trở thành biến luồng",
        ],
        [
          "Government purchases must always double",
          "Chi mua chính phủ luôn phải tăng gấp đôi",
        ],
      ],
      [
        "target",
        [
          "Close a gap, then audit assumptions",
          "Thu hẹp chênh lệch và kiểm tra giả định",
        ],
        [
          "To set a policy in the simplified model, compute the output gap first, choose an instrument, and divide the desired output change by that instrument's multiplier. Compare the same period and units. The result is not a forecast: rising interest rates, supply bottlenecks, imports, and delayed implementation can reduce or reshape the effect.",
          "Để đặt chính sách trong mô hình đơn giản, trước hết tính chênh lệch sản lượng, chọn công cụ, rồi chia thay đổi sản lượng mong muốn cho số nhân của công cụ đó. So sánh cùng kỳ và cùng đơn vị. Kết quả không phải dự báo: lãi suất tăng, nghẽn cung, nhập khẩu và chậm triển khai có thể làm giảm hoặc đổi tác động.",
        ],
        [
          "If Y = 440 and potential is 500, the desired change is +60. A purchases multiplier of 2 implies ΔG = +30. If a lump-sum tax multiplier is −1.6, ΔT = −37.5 instead. Next ask whether construction capacity, the existing deficit, or inflation expectations limit either choice.",
          "Nếu Y = 440 và tiềm năng 500, cần tăng 60. Số nhân chi mua 2 cho ΔG = +30. Nếu số nhân thuế khoán −1,6 thì ΔT = −37,5. Sau đó xét khả năng thi công, thâm hụt hiện tại và kỳ vọng lạm phát có hạn chế phương án nào hay không.",
        ],
        [
          "To raise Y by 60 with a tax multiplier of −1.6, what is ΔT?",
          "Muốn tăng Y 60 với số nhân thuế −1,6, ΔT bằng bao nhiêu?",
        ],
        ["−37.5", "−37,5"],
        ["+37.5", "+37,5"],
        ["−96", "−96"],
      ],
    ],
  },
  {
    key: "money",
    title: [
      "Money, banks, and monetary policy",
      "Tiền tệ, ngân hàng và chính sách tiền tệ",
    ],
    chapters: [
      [
        "definitions",
        [
          "What distinguishes money from other assets?",
          "Điều gì phân biệt tiền với tài sản khác?",
        ],
        [
          "Money is ordinarily used as a medium of exchange, unit of account, and store of value. A payment app may transfer bank deposits without creating a separate type of money. The monetary base is currency in circulation plus bank reserves at the central bank. Broader measures include deposits held by the public. Definitions of named aggregates vary across statistical authorities.",
          "Tiền thường làm phương tiện trao đổi, đơn vị tính toán và phương tiện lưu giữ giá trị. Ứng dụng thanh toán có thể chuyển tiền gửi mà không tạo loại tiền riêng. Cơ số tiền gồm tiền mặt lưu hành và dự trữ ngân hàng tại NHTW. Các thước đo rộng hơn bao gồm tiền gửi công chúng. Định nghĩa các khối tiền khác nhau giữa cơ quan thống kê.",
        ],
        [
          "A customer transfers 100 from a checking account to a merchant at another bank. The payer's deposit falls and the merchant's rises. Settlement reallocates reserves across banks, but it need not change total deposits or the monetary base. Do not confuse a flow of payments with the amount of money outstanding.",
          "Khách chuyển 100 từ tài khoản thanh toán sang người bán ở ngân hàng khác. Tiền gửi người trả giảm và người bán tăng. Thanh toán liên ngân hàng phân bổ lại dự trữ, nhưng không nhất thiết đổi tổng tiền gửi hay cơ số. Đừng nhầm luồng thanh toán với lượng tiền đang tồn tại.",
        ],
        ["Which item is in the monetary base?", "Khoản nào thuộc cơ số tiền?"],
        [
          "A commercial bank's reserve balance at the central bank",
          "Số dư dự trữ của ngân hàng thương mại tại NHTW",
        ],
        ["A firm's share capital", "Vốn cổ phần của công ty"],
        [
          "The value of payments made last week",
          "Giá trị thanh toán tuần trước",
        ],
      ],
      [
        "banks",
        [
          "Loans, deposits, capital, and reserves",
          "Cho vay, tiền gửi, vốn và dự trữ",
        ],
        [
          "For a bank, a loan is an asset and a customer deposit is a liability. A new loan credited to a deposit increases both sides of the balance sheet. Bank capital absorbs losses; reserves support payments and liquidity. Solvency and liquidity are different: a solvent bank may still struggle to make payments due today.",
          "Đối với ngân hàng, khoản vay là tài sản và tiền gửi khách hàng là nợ phải trả. Khoản vay mới ghi có tài khoản làm tăng hai bên bảng cân đối. Vốn ngân hàng hấp thụ lỗ; dự trữ phục vụ thanh toán và thanh khoản. Khả năng thanh toán dài hạn khác thanh khoản: ngân hàng có giá trị tài sản đủ nhưng vẫn có thể thiếu tiền đến hạn hôm nay.",
        ],
        [
          "A bank books a new loan of 80 and credits the borrower's account 80. Deposits are now higher by 80 until later transactions. If the borrower pays someone at another bank, reserves move between banks. The first bank must manage that settlement alongside capital, funding cost, demand for loans, and credit risk.",
          "Ngân hàng ghi khoản vay mới 80 và ghi có tài khoản người vay 80. Tiền gửi tăng 80 cho đến các giao dịch sau. Nếu người vay trả người ở ngân hàng khác, dự trữ chuyển giữa hai ngân hàng. Ngân hàng đầu phải quản lý thanh toán cùng với vốn, chi phí huy động, cầu vay và rủi ro tín dụng.",
        ],
        [
          "When a loan is first credited to a deposit, what grows?",
          "Khi khoản vay được ghi có tiền gửi lần đầu, khoản nào tăng?",
        ],
        ["Loans and deposits both rise", "Cả khoản vay lẫn tiền gửi tăng"],
        ["Only bank equity rises", "Chỉ vốn chủ sở hữu tăng"],
        [
          "Reserves must fall immediately by the full loan",
          "Dự trữ phải giảm ngay bằng toàn bộ khoản vay",
        ],
      ],
      [
        "multiplier",
        [
          "A multiplier with cash and excess reserves",
          "Số nhân khi có tiền mặt và dự trữ vượt mức",
        ],
        [
          "The benchmark deposit multiplier 1/r assumes no cash drain, banks hold only required reserves, and borrowers redeposit all funds. Let c = currency/deposits and r = total reserves/deposits (including excess). With M = C + D and B = C + R, M/B = (1 + c)/(c + r). This is an accounting relation for given ratios, not a guarantee that lending expands mechanically.",
          "Số nhân tiền gửi chuẩn 1/r giả định không rò rỉ tiền mặt, ngân hàng chỉ giữ dự trữ yêu cầu và mọi khoản vay được gửi lại. Gọi c = tiền mặt/tiền gửi, r = tổng dự trữ/tiền gửi (kể cả vượt mức). Với M = C + D và B = C + R, M/B = (1 + c)/(c + r). Đây là quan hệ kế toán tại các tỷ lệ đã cho, không đảm bảo tín dụng tự động mở rộng.",
        ],
        [
          "If c = 0.2 and r = 0.1, M/B = 1.2/0.3 = 4. If people prefer more cash and c rises to 0.3, the ratio becomes 1.3/0.4 = 3.25. A reserve increase may have a different effect if banks choose to hold more excess reserves or few borrowers qualify for credit.",
          "Nếu c = 0,2 và r = 0,1, M/B = 1,2/0,3 = 4. Khi công chúng thích giữ tiền mặt hơn và c tăng lên 0,3, tỷ lệ còn 1,3/0,4 = 3,25. Dự trữ tăng có thể cho kết quả khác nếu ngân hàng giữ dự trữ vượt mức hoặc ít người đủ điều kiện vay.",
        ],
        [
          "With c = 0.2 and r = 0.1, what is M/B?",
          "Với c = 0,2 và r = 0,1, M/B bằng bao nhiêu?",
        ],
        ["4", "4"],
        ["10", "10"],
        ["3.33", "3,33"],
      ],
      [
        "transmission",
        ["From central-bank tools to spending", "Từ công cụ NHTW đến chi tiêu"],
        [
          "Money demand increases with income and generally falls as the return on less liquid assets rises. In the fixed-price money-market diagram, higher real balances reduce the equilibrium interest rate at given income. Central banks can influence rates through administered rates and market operations; actual implementation depends on the monetary framework. Lower borrowing costs may support investment and durable consumption, with delays.",
          "Cầu tiền tăng theo thu nhập và thường giảm khi lợi tức tài sản kém thanh khoản tăng. Trong sơ đồ thị trường tiền giá cố định, tăng số dư thực làm giảm lãi suất cân bằng tại thu nhập cho trước. NHTW có thể tác động lãi suất qua lãi suất điều hành và nghiệp vụ thị trường; việc thực thi phụ thuộc khuôn khổ. Chi phí vay thấp hơn có thể hỗ trợ đầu tư và tiêu dùng lâu bền, với độ trễ.",
        ],
        [
          "With L = 160 − 10i, at M/P = 100 the rate is 6%. Increasing real supply to 120 yields 4%, with income fixed. If investment I = 100 − 5i, planned investment increases from 70 to 80. Later, higher output can itself raise money demand; IS–LM handles that feedback.",
          "Với L = 160 − 10i, khi M/P = 100 thì lãi suất 6%. Tăng cung thực lên 120 cho lãi suất 4%, với thu nhập không đổi. Nếu I = 100 − 5i, đầu tư dự kiến tăng từ 70 lên 80. Sau đó sản lượng cao hơn có thể làm cầu tiền tăng; IS–LM xử lý phản hồi này.",
        ],
        [
          "In this textbook diagram, what happens when M/P rises at fixed Y?",
          "Trong sơ đồ giáo trình, khi M/P tăng và Y cố định, điều gì xảy ra?",
        ],
        ["The equilibrium interest rate falls", "Lãi suất cân bằng giảm"],
        ["Money demand vanishes", "Cầu tiền biến mất"],
        ["Investment is forced to fall", "Đầu tư bắt buộc giảm"],
      ],
    ],
  },
  {
    key: "islm",
    title: ["IS–LM and stabilization", "IS–LM và chính sách ổn định"],
    chapters: [
      [
        "is",
        ["Build IS from the goods market", "Dựng IS từ thị trường hàng hóa"],
        [
          "IS collects all (Y, i) combinations that clear the goods market at fixed prices. At a higher interest rate investment typically falls, lowering planned expenditure and the equilibrium output on the Keynesian cross. That is a movement along IS. Higher autonomous purchases at every interest rate shift IS; they are not a movement along the original curve.",
          "IS tập hợp mọi cặp (Y, i) cân bằng thị trường hàng hóa với giá cố định. Lãi suất cao thường làm đầu tư giảm, khiến chi tiêu dự kiến và sản lượng cân bằng trên giao điểm Keynes giảm. Đó là di chuyển dọc IS. Chi mua tự định tăng ở mọi mức lãi suất làm IS dịch chuyển, không phải di chuyển dọc đường cũ.",
        ],
        [
          "Let E = 80 + 0.75Y − 5i. Solve Y = E: 0.25Y = 80 − 5i, so Y = 320 − 20i. An extra 10 of purchases changes this to Y = 360 − 20i. The horizontal difference of 40 holds at a fixed interest rate, not necessarily after money-market adjustment.",
          "Cho E = 80 + 0,75Y − 5i. Giải Y = E được 0,25Y = 80 − 5i, hay Y = 320 − 20i. Chi mua tăng 10 cho Y = 360 − 20i. Chênh lệch ngang 40 đúng tại lãi suất cố định, không nhất thiết đúng sau khi thị trường tiền tệ điều chỉnh.",
        ],
        [
          "If market interest rises but autonomous spending is unchanged, what happens on IS?",
          "Nếu lãi suất tăng nhưng chi tiêu tự định không đổi, điều gì xảy ra trên IS?",
        ],
        ["Move up along IS to lower Y", "Di chuyển lên dọc IS đến Y thấp hơn"],
        ["IS shifts right", "IS dịch phải"],
        ["LM must become vertical", "LM buộc thẳng đứng"],
      ],
      [
        "lm",
        [
          "Build LM from liquidity preference",
          "Dựng LM từ ưa thích thanh khoản",
        ],
        [
          "LM collects (Y, i) pairs where real money supply equals real money demand. Given M/P, higher output raises transaction demand, and a higher interest rate is needed to clear the market. Higher M/P means a lower clearing interest rate for each Y. Keep Y fixed when describing the shift, then let both variables adjust at the intersection.",
          "LM tập hợp các cặp (Y, i) mà cung tiền thực bằng cầu tiền thực. Với M/P cho trước, sản lượng cao làm tăng cầu giao dịch nên cần lãi suất cao hơn để cân bằng. M/P tăng làm lãi suất cân bằng thấp hơn tại từng Y. Khi mô tả dịch chuyển hãy giữ Y cố định, sau đó để cả hai biến điều chỉnh tại giao điểm.",
        ],
        [
          "If L = 0.5Y − 10i and M/P = 80, then i = 0.05Y − 8. Raise real balances to 100 and i = 0.05Y − 10. For example, at Y = 240 the rate falls from 4% to 2% before allowing Y to respond.",
          "Nếu L = 0,5Y − 10i và M/P = 80, thì i = 0,05Y − 8. Tăng số dư thực lên 100 cho i = 0,05Y − 10. Ví dụ tại Y = 240, lãi suất giảm từ 4% xuống 2% trước khi cho Y phản ứng.",
        ],
        [
          "At fixed Y, how does higher real money supply shift LM?",
          "Tại Y cố định, cung tiền thực lớn hơn làm LM dịch thế nào?",
        ],
        ["Down, toward a lower interest rate", "Xuống, về lãi suất thấp hơn"],
        ["Up, toward a higher interest rate", "Lên, về lãi suất cao hơn"],
        ["It only rotates IS", "Chỉ làm xoay IS"],
      ],
      [
        "joint",
        [
          "Solve both markets, then check both",
          "Giải hai thị trường rồi kiểm tra lại",
        ],
        [
          "A single output level from the Keynesian cross is conditional on an interest rate. In IS–LM the interest rate is solved too. Gather equations in consistent units, substitute one into the other, and evaluate the resulting Y and i in both markets. A solution helps identify opposing channels, but it is conditional on the price level and the behavioral functions.",
          "Sản lượng tìm từ giao điểm Keynes phụ thuộc lãi suất được cho trước. Trong IS–LM, lãi suất cũng được giải. Hãy dùng đơn vị nhất quán, thế phương trình này vào phương trình kia rồi kiểm tra Y và i trong cả hai thị trường. Nghiệm giúp nhận diện các kênh trái chiều nhưng phụ thuộc mức giá và hàm hành vi.",
        ],
        [
          "IS: Y = 320 − 20i and LM: i = 0.05Y − 8. Substitute to get Y = 480 − Y, so Y = 240 and i = 4%. Checking IS gives 320 − 80 = 240; LM gives 12 − 8 = 4. The same method works when both equations are written with Y on the left.",
          "IS: Y = 320 − 20i và LM: i = 0,05Y − 8. Thế vào được Y = 480 − Y, suy ra Y = 240 và i = 4%. Thử IS được 320 − 80 = 240; thử LM được 12 − 8 = 4. Cách này vẫn dùng được khi cả hai phương trình viết Y ở vế trái.",
        ],
        [
          "Which pair clears both example markets?",
          "Cặp nào cân bằng cả hai thị trường trong ví dụ?",
        ],
        ["Y = 240, i = 4%", "Y = 240, i = 4%"],
        ["Y = 320, i = 4%", "Y = 320, i = 4%"],
        ["Y = 240, i = 8%", "Y = 240, i = 8%"],
      ],
      [
        "crowding",
        [
          "Crowding out, accommodation, and limits",
          "Lấn át, hỗ trợ tiền tệ và giới hạn mô hình",
        ],
        [
          "With an upward-sloping LM, expansionary fiscal policy moves IS right and can raise both Y and i. Higher i partly offsets demand by restraining interest-sensitive investment. Monetary accommodation can offset that rate increase by shifting LM. These results are comparative statics: they compare two equilibria, not a date-by-date transition.",
          "Khi LM dốc lên, tài khóa mở rộng làm IS dịch phải và có thể tăng cả Y và i. i cao bù trừ một phần tác động cầu vì đầu tư nhạy lãi suất giảm. Tiền tệ hỗ trợ có thể bù mức tăng lãi suất bằng cách dịch LM. Đây là so sánh tĩnh: so hai cân bằng chứ không mô tả hành trình từng ngày.",
        ],
        [
          "Shift the preceding IS to Y = 360 − 20i. With LM unchanged, the new equilibrium is Y = 260 and i = 5%. Output rises 20, less than the fixed-rate effect of 40. Steeper or flatter curves change this split; with prices changing, the fixed-price result alone is not sufficient.",
          "Dịch IS trước đó đến Y = 360 − 20i. Nếu LM không đổi, cân bằng mới Y = 260, i = 5%. Sản lượng tăng 20, nhỏ hơn tác động 40 khi lãi suất cố định. Độ dốc khác làm thay đổi tỷ lệ này; nếu mức giá đổi thì kết quả giá cố định chưa đủ.",
        ],
        [
          "Which channel explains the smaller fiscal effect?",
          "Kênh nào giải thích tác động tài khóa nhỏ hơn?",
        ],
        [
          "Interest rose and some private investment was displaced",
          "Lãi suất tăng và một phần đầu tư tư nhân bị lấn át",
        ],
        [
          "Prices are modelled to double immediately",
          "Mô hình cho giá tăng gấp đôi ngay",
        ],
        [
          "Government spending was counted as imports",
          "Chi chính phủ được tính thành nhập khẩu",
        ],
      ],
    ],
  },
] satisfies MacroChapter[];
