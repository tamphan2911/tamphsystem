import {
  macroTwoLesson as lesson,
  macroTwoPractice,
  t,
  type MacroTwoModule,
} from "./model";

export const macroTwoBanking = {
  key: "banking",
  title: t(
    "Central banks, credit, and leverage",
    "Ngân hàng trung ương, tín dụng và đòn bẩy",
  ),
  lessons: [
    lesson({
      key: "payments-and-reserves",
      title: t(
        "Follow a payment across two banks",
        "Theo dõi một khoản thanh toán giữa hai ngân hàng",
      ),
      minutes: 23,
      concept: t(
        "The balance in a shop's bank account is an asset of the shop and a liability of its bank. The bank's own balance at the central bank is a reserve asset of that bank and a liability of the central bank. A transfer between customers at different banks connects these two layers. In this lesson, assume immediate settlement in reserves, with no cash withdrawals or fees.",
        "Số dư tài khoản của cửa hàng là tài sản của cửa hàng và là khoản nợ của ngân hàng đối với cửa hàng. Số dư mà chính ngân hàng giữ tại ngân hàng trung ương là tài sản dự trữ của ngân hàng đó, đồng thời là khoản nợ của ngân hàng trung ương. Chuyển tiền giữa hai khách hàng ở hai ngân hàng nối hai lớp này với nhau. Bài này giả sử quyết toán ngay bằng dự trữ, không rút tiền mặt và không có phí.",
      ),
      method: t(
        "For a payment of q from A to B, subtract q from A's reserve asset and from A's deposit liability. Add q to the corresponding two lines at B. Read the commercial banks individually first, then add only like items across the two banks. Neither the system's total reserves nor its total customer deposits changes in this operation. The central bank reallocates reserve liabilities between accounts, not its own net assets.",
        "Với khoản thanh toán q từ A sang B, trừ q ở tài sản dự trữ và khoản nợ tiền gửi của A. Cộng q vào hai dòng tương ứng ở B. Đọc từng ngân hàng trước rồi mới cộng các khoản cùng loại của hai ngân hàng. Giao dịch này không làm đổi tổng dự trữ hay tổng tiền gửi khách hàng của hệ thống. Ngân hàng trung ương chỉ chuyển số dư dự trữ giữa hai tài khoản, không làm đổi tài sản ròng của mình.",
      ),
      worked: t(
        "A starts with 20 of reserves and 88 of deposits; B starts at 30 and 90. A customer pays a supplier at B 9. A ends at reserves 11 and deposits 79; B ends at reserves 39 and deposits 99. The system still has reserves of 50 and deposits of 178. A's assets and liabilities each fall by 9, so its equity is unchanged.",
        "A có dự trữ 20 và tiền gửi 88; B có dự trữ 30 và tiền gửi 90. Khách của A trả 9 cho nhà cung cấp có tài khoản ở B. A còn dự trữ 11 và tiền gửi 79; B lên dự trữ 39 và tiền gửi 99. Cả hệ thống vẫn có dự trữ 50 và tiền gửi 178. Tài sản và nợ phải trả của A cùng giảm 9 nên vốn chủ sở hữu không đổi.",
      ),
      variationTitle: t(
        "Both customers use the same bank",
        "Hai khách hàng cùng dùng một ngân hàng",
      ),
      variation: t(
        "If the supplier also banks with A, A debits the buyer's deposit and credits the supplier's deposit without using reserves to settle with B. Total deposits at A remain 88. A liquidity manager cares about the destination of payments, even when the customer's purchase is identical.",
        "Nếu nhà cung cấp cũng dùng A, A trừ số dư của bên mua rồi cộng vào tài khoản nhà cung cấp; không phải dùng dự trữ để quyết toán với B. Tổng tiền gửi ở A vẫn là 88. Với người quản lý thanh khoản, tiền chuyển đến đâu rất quan trọng dù giao dịch mua bán giống hệt.",
      ),
      practice: [
        t(
          "Go back to the opening balances. A sends 7 to B and B later sends 5 to A. Calculate the final reserves and deposits at each bank. Is the system total sufficient to tell if A could make the first payment?",
          "Trở lại số dư ban đầu. A chuyển 7 cho B, rồi B chuyển lại 5 cho A. Tính dự trữ và tiền gửi cuối cùng ở mỗi ngân hàng. Chỉ nhìn tổng hệ thống có đủ để biết A trả được khoản đầu tiên không?",
        ),
        t(
          "The net transfer is 2 out of A. A ends at 18 reserves and 86 deposits; B ends at 32 and 92. System totals alone cannot show A's ability to settle first: you need the opening reserves at A, the sequence, and access to short-term funding if required.",
          "Ròng có 2 đơn vị rời A. A có dự trữ 18, tiền gửi 86; B có dự trữ 32, tiền gửi 92. Tổng hệ thống không cho biết A có thanh toán được giao dịch đầu hay không. Cần biết dự trữ ban đầu của A, thứ tự thanh toán và khả năng vay ngắn hạn nếu thiếu.",
        ),
      ],
      check: [
        t(
          "A pays B using existing customer deposits and reserves. What changes for the banking system as a whole?",
          "A thanh toán cho B bằng tiền gửi và dự trữ đã có. Tổng toàn hệ thống thay đổi thế nào?",
        ),
        1,
        t(
          "System deposits increase by the amount paid.",
          "Tổng tiền gửi hệ thống tăng bằng khoản thanh toán.",
        ),
        t(
          "Reserve and deposit totals stay fixed but their distribution changes.",
          "Tổng dự trữ và tổng tiền gửi không đổi, nhưng phân bổ giữa hai ngân hàng thay đổi.",
        ),
        t(
          "Total reserves and total deposits both fall.",
          "Tổng dự trữ và tổng tiền gửi đều giảm.",
        ),
      ],
      reading: {
        path: "06-financial-sector-06-introducing-central-bank.html",
        label: "§6.6, reserves and base money",
        task: t(
          "Work through the cross-bank purchase and identify who owes each balance.",
          "Theo dõi ví dụ mua hàng khác ngân hàng và xác định ai có nghĩa vụ trả từng số dư.",
        ),
      },
    }),
    lesson({
      key: "loan-deposit-settlement",
      title: t(
        "Separate granting a loan from settling the borrower's payment",
        "Tách lúc cấp khoản vay và lúc thanh toán tiền vay",
      ),
      minutes: 25,
      concept: t(
        "A bank that grants a loan by crediting the customer's account records two entries at once. The new deposit is spendable money for the borrower, but it is a liability of the bank. Originating the loan does not itself move reserves. What the borrower does next can create a funding need at the individual bank.",
        "Khi cấp khoản vay bằng cách ghi có vào tài khoản khách hàng, ngân hàng ghi hai bút toán cùng lúc. Tiền gửi mới là khoản người vay có thể chi, nhưng với ngân hàng đó là nợ phải trả. Riêng việc cấp khoản vay chưa làm dự trữ dịch chuyển. Việc người vay làm tiếp theo có thể khiến ngân hàng phải tìm nguồn vốn thanh toán.",
      ),
      method: t(
        "On origination, increase loan assets and customer deposits equally. If the deposit is paid to another bank, post the payment separately against reserves and deposits. At repayment of principal from an account at the same bank, decrease the loan and the deposit by the same amount. Keep interest income out of this toy transaction; it would require its own entry.",
        "Khi cấp vay, tăng tài sản cho vay và tiền gửi khách hàng cùng một lượng. Nếu khách dùng tiền gửi để trả cho người ở ngân hàng khác, ghi giao dịch thanh toán riêng vào dự trữ và tiền gửi. Khi khách trả nợ gốc từ tài khoản tại chính ngân hàng đó, giảm dư nợ cho vay và tiền gửi cùng một lượng. Bài này chưa tính thu lãi; khoản lãi cần bút toán riêng.",
      ),
      worked: t(
        "Bank A starts at reserves 20, loans 70, securities 10, deposits 88 and equity 12. When it lends 12, loans rise to 82 and deposits to 100; reserves and equity stay 20 and 12. The customer then pays 9 to a supplier at B. A's reserves fall to 11 and deposits to 91; loans still total 82. At B, deposits and reserves each rise by 9. The transfer reallocates the new deposits but does not undo the earlier increase in system deposits.",
        "A bắt đầu với dự trữ 20, cho vay 70, chứng khoán 10, tiền gửi 88 và vốn chủ sở hữu 12. Khi cho vay 12, dư nợ lên 82 và tiền gửi lên 100; dự trữ và vốn chủ vẫn là 20 và 12. Sau đó khách trả 9 cho nhà cung cấp ở B. A còn dự trữ 11, tiền gửi 91; dư nợ vẫn là 82. Tại B, tiền gửi và dự trữ cùng tăng 9. Chuyển khoản phân bổ lại tiền gửi mới chứ không xóa phần tiền gửi hệ thống tăng lúc cấp vay.",
      ),
      variationTitle: t(
        "When the borrower repays principal",
        "Khi khách trả nợ gốc",
      ),
      variation: t(
        "If the borrower later repays 4 from a sufficient deposit at A, A's loans fall to 78 and deposits to 87; reserves stay 11, holding other events fixed. This payment destroys 4 of deposit money in the model. The system can see repayment and new lending in the same period, so a change in deposits is not itself the gross amount of new loans.",
        "Nếu sau đó người vay dùng số dư đủ tại A để trả 4 tiền gốc, dư nợ của A còn 78, tiền gửi còn 87; dự trữ giữ 11 nếu không có giao dịch khác. Lần trả gốc làm tiền gửi giảm 4 trong mô hình. Cả trả nợ và cấp vay mới có thể diễn ra trong cùng kỳ, nên mức thay đổi tiền gửi không phải tổng khoản vay mới.",
      ),
      practice: [
        t(
          "A originates a loan of 5 and the borrower immediately pays all 5 to B. Calculate A's changes in loans, reserves, deposits and equity relative to before origination. Which liability is at B?",
          "A cấp vay 5; khách chuyển ngay cả 5 sang B. Tính thay đổi dư nợ, dự trữ, tiền gửi và vốn chủ sở hữu của A so với trước khi cho vay. Khoản nợ nào nằm ở B?",
        ),
        t(
          "At A, loans rise by 5 and reserves fall by 5. Deposits finish unchanged because the new deposit is then spent, and equity is unchanged. B owes the receiving customer a deposit of 5; the borrower still owes A on the loan. The two balances are not the same claim.",
          "Ở A, dư nợ tăng 5, dự trữ giảm 5. Tiền gửi cuối cùng không đổi vì khoản mới tạo đã được chi; vốn chủ sở hữu cũng không đổi. B nợ khách nhận tiền khoản tiền gửi 5, còn người vay vẫn nợ A. Hai khoản này không phải cùng một quyền đòi nợ.",
        ),
      ],
      check: [
        t(
          "Which entry accompanies a new loan before the borrower spends it?",
          "Khi cấp khoản vay mới và khách chưa chi, bút toán nào đi cùng khoản cho vay?",
        ),
        0,
        t(
          "The bank credits the customer's deposit liability.",
          "Ngân hàng tăng khoản nợ tiền gửi đối với khách.",
        ),
        t(
          "The bank always debits its reserve account at the central bank immediately.",
          "Ngân hàng luôn trừ ngay tài khoản dự trữ tại ngân hàng trung ương.",
        ),
        t(
          "The bank immediately recognizes the full loan as equity.",
          "Ngân hàng ghi toàn bộ khoản vay ngay vào vốn chủ sở hữu.",
        ),
      ],
      reading: {
        path: "06-financial-sector-08-money-creation-in-modern-economy.html",
        label: "§6.8, creation and repayment of deposits",
        task: t(
          "Separate the change at origination from changes due to subsequent settlement or principal repayment.",
          "Tách thay đổi khi cấp vay khỏi thay đổi do quyết toán thanh toán hoặc trả nợ gốc sau đó.",
        ),
      },
    }),
    lesson({
      key: "liquidity-capital",
      title: t(
        "A reserve loan does not recapitalize a bank",
        "Vay thêm dự trữ không làm ngân hàng tăng vốn",
      ),
      minutes: 26,
      concept: t(
        "Liquidity is the ability to meet payments when due. Capital absorbs losses on assets. A bank can have positive equity and still face a settlement shortfall, or have cash on hand while its equity has been wiped out. Before choosing a response, identify which constraint the numbers describe.",
        "Thanh khoản là khả năng đáp ứng khoản phải trả khi đến hạn. Vốn chủ sở hữu là phần đệm chịu lỗ khi tài sản mất giá. Ngân hàng có thể còn vốn dương nhưng thiếu tiền quyết toán, hoặc vẫn có tiền để chi trong khi vốn chủ đã bị lỗ xóa hết. Trước khi chọn cách xử lý, hãy xác định số liệu đang chỉ ra ràng buộc nào.",
      ),
      method: t(
        "Read equity as assets minus liabilities. A central bank loan credits reserves and adds a borrowing liability at the commercial bank. At the central bank it adds a loan asset and a reserve liability. A write-down of a customer loan reduces commercial bank assets and equity, not reserves on impact. For the exercise define leverage as assets/equity when equity is positive. This is not a regulatory risk-weighted capital ratio.",
        "Tính vốn chủ sở hữu bằng tài sản trừ nợ phải trả. Vay ngân hàng trung ương làm ngân hàng thương mại tăng dự trữ và tăng nợ vay. Phía ngân hàng trung ương ghi tăng tài sản cho vay và tăng nghĩa vụ dự trữ. Khi ghi giảm giá trị khoản cho vay khách hàng, tài sản và vốn chủ ngân hàng thương mại giảm, còn dự trữ không đổi ngay. Bài này đo đòn bẩy bằng tài sản chia vốn chủ khi vốn dương; không phải tỷ lệ vốn theo tài sản có trọng số rủi ro.",
      ),
      worked: t(
        "A has reserves 11, other assets 92, deposits 91 and no wholesale borrowing. Equity is 12. A collateralized central-bank loan of 10 raises reserves to 21 and other funding to 10. Assets go from 103 to 113 and equity stays 12. Then a customer loan write-down of 6 brings assets to 107 and equity to 6, while reserves remain 21. Leverage rises from 113/12, or 9.42, just before recognition to 107/6, or 17.83, after it.",
        "A có dự trữ 11, tài sản khác 92, tiền gửi 91 và chưa vay nguồn khác. Vốn chủ là 12. Khoản vay có thế chấp 10 từ ngân hàng trung ương nâng dự trữ lên 21 và nợ vay lên 10. Tổng tài sản từ 103 lên 113, vốn chủ vẫn là 12. Sau đó, ghi giảm giá trị khoản cho vay 6 làm tài sản còn 107, vốn chủ còn 6, dự trữ vẫn 21. Đòn bẩy từ 113/12, khoảng 9,42 lần ngay trước khi ghi lỗ, lên 107/6, khoảng 17,83 lần sau đó.",
      ),
      variationTitle: t(
        "A different counterparty and instrument",
        "Khi đối tác và công cụ khác đi",
      ),
      variation: t(
        "If instead the central bank buys 10 of securities directly from A at their carrying value, A swaps securities for reserves. Total assets and equity stay unchanged, and A does not add a borrowing liability. This comparison tracks a direct purchase from a bank; a purchase from a nonbank through its bank can also raise the seller's deposit.",
        "Nếu ngân hàng trung ương mua trực tiếp 10 chứng khoán từ A theo giá trị sổ sách, A đổi chứng khoán lấy dự trữ. Tổng tài sản và vốn chủ giữ nguyên, A không phát sinh nợ vay. Đây là trường hợp mua trực tiếp từ ngân hàng; nếu mua của một tổ chức ngoài ngân hàng qua ngân hàng phục vụ, tiền gửi của bên bán cũng có thể tăng.",
      ),
      practice: [
        t(
          "At assets of 113, reserves of 21 and equity of 12, compare losses of 8 and 13. In each case calculate equity and explain whether borrowing 5 more can restore it.",
          "Tại tổng tài sản 113, dự trữ 21 và vốn chủ 12, so hai khoản lỗ 8 và 13. Tính vốn chủ ở mỗi trường hợp và giải thích liệu vay thêm 5 có khôi phục được vốn không.",
        ),
        t(
          "Equity is 4 with the loss of 8 and −1 with the loss of 13. With the second loss, a new reserve loan changes assets and liabilities equally and equity remains −1. A positive reserve balance does not settle the solvency question; actual resolution depends on asset values, liabilities and the institutional framework.",
          "Lỗ 8 thì vốn chủ còn 4; lỗ 13 thì còn −1. Trong trường hợp thứ hai, khoản vay dự trữ mới làm tài sản và nợ phải trả tăng bằng nhau nên vốn vẫn −1. Còn dự trữ dương không trả lời được câu hỏi về khả năng đáp ứng toàn bộ nghĩa vụ nợ. Cách xử lý thực tế còn tùy giá trị tài sản, nghĩa vụ và quy định áp dụng.",
        ),
      ],
      check: [
        t(
          "Which operation raises reserves and adds a liability but does not directly raise equity?",
          "Giao dịch nào làm tăng dự trữ và tăng nợ phải trả nhưng không trực tiếp tăng vốn chủ?",
        ),
        2,
        t("A loan loss", "Một khoản lỗ cho vay"),
        t(
          "A cash contribution from new shareholders",
          "Cổ đông mới góp vốn bằng tiền",
        ),
        t(
          "A central-bank loan at par",
          "Khoản vay từ ngân hàng trung ương ghi theo đúng số tiền vay",
        ),
      ],
      reading: {
        path: "06-financial-sector-07-central-bank-balance-sheet-and-government.html",
        label: "§6.7, the central bank balance sheet",
        task: t(
          "Read the asset and liability columns together, then locate where an increase in bank reserves appears.",
          "Đọc hai cột tài sản và nợ phải trả cùng nhau rồi tìm phần dự trữ của ngân hàng tăng ở cột nào.",
        ),
      },
    }),
    lesson({
      key: "banking-ledger-brief",
      title: t(
        "Banking brief: reconcile a payment outflow and a credit loss",
        "Bản phân tích ngân hàng: đối chiếu tiền chuyển đi và khoản lỗ tín dụng",
      ),
      minutes: 34,
      workshop: true,
      concept: t(
        "A report that says a bank 'lost 6' may refer to a reduction in the value of a loan, not a withdrawal of 6 in reserves. Reconcile the sequence before recommending either liquidity support or new capital. The workshop combines events that can change a single bank, the combined banking system, or both.",
        "Báo cáo nói ngân hàng 'mất 6' có thể đang nói giá trị khoản cho vay giảm, không phải dự trữ bị rút 6. Hãy đối chiếu thứ tự giao dịch trước khi đề xuất hỗ trợ thanh khoản hay bổ sung vốn. Bài thực hành có các nghiệp vụ làm đổi một ngân hàng, tổng hệ thống hoặc cả hai.",
      ),
      method: t(
        `[Download the transaction list](${macroTwoPractice}/banking-events.csv). At the start, A holds reserves 20, loans 70 and securities 10 against deposits of 88. B holds reserves 30, loans 50 and securities 20 against deposits of 90. Both have zero other funding. Record each event before doing the next; every row needs A's and B's reserves, loans, securities, deposits, other funding and residual equity. Ignore interest and assume enough deposits for the final principal repayment. Record the two-system totals separately.`,
        `[Tải danh sách giao dịch](${macroTwoPractice}/banking-events.csv). Ban đầu, A có dự trữ 20, cho vay 70, chứng khoán 10 và tiền gửi 88. B có dự trữ 30, cho vay 50, chứng khoán 20 và tiền gửi 90. Cả hai chưa có nợ vay khác. Ghi từng nghiệp vụ xong mới sang dòng kế tiếp; mỗi dòng cần dự trữ, cho vay, chứng khoán, tiền gửi, nợ vay khác và vốn chủ tính theo phần còn lại của A và B. Bỏ qua lãi và giả sử đủ tiền gửi để trả gốc ở dòng cuối. Ghi tổng của hai ngân hàng ở bảng riêng.`,
      ),
      worked: t(
        "Origination lifts system deposits from 178 to 190, while reserves stay 50. The transfer of 9 leaves those totals fixed while A's reserves fall to 11 and B's rise to 39. Central bank lending increases system reserves to 60, not system customer deposits. After the write-down, A has assets of 107, deposits of 91, other funding of 10 and equity of 6. When 4 of principal is repaid, A has assets of 103 and deposits of 87, so equity stays 6. The system finishes with deposits of 186 and reserves of 60.",
        "Khi cấp vay, tổng tiền gửi tăng từ 178 lên 190, tổng dự trữ giữ 50. Khoản chuyển 9 không làm đổi hai tổng này, nhưng dự trữ A giảm còn 11 và B tăng lên 39. Vay ngân hàng trung ương nâng tổng dự trữ lên 60, không làm tăng tổng tiền gửi khách hàng. Sau khi ghi lỗ, A có tài sản 107, tiền gửi 91, nợ vay khác 10 và vốn chủ 6. Khi khách trả 4 tiền gốc, tài sản A còn 103, tiền gửi còn 87, nên vốn chủ vẫn 6. Cuối cùng tổng tiền gửi hệ thống là 186 và dự trữ là 60.",
      ),
      variationTitle: t(
        "A reserve floor changes the funding decision",
        "Mức dự trữ tối thiểu của ngân hàng làm đổi quyết định vay",
      ),
      variation: t(
        "Suppose A's internal reserve floor is 15 after transfer and it has no other immediate inflow. Before the central bank loan, reserves are 11, so its minimum extra funding is 4. The floor is a stipulated planning target, not a legal requirement. If it borrows 4 instead of 10, reserve balances fall by 6 relative to the worksheet but equity after the write-down remains 6.",
        "Giả sử A tự đặt mức dự trữ tối thiểu 15 sau khi chuyển khoản và chưa có tiền vào ngay. Trước khi vay ngân hàng trung ương, dự trữ là 11 nên cần vay ít nhất 4. Đây là mức ngân hàng đặt để lập kế hoạch, không phải quy định pháp lý. Nếu chỉ vay 4 thay vì 10, dự trữ thấp hơn phương án trong bảng 6 đơn vị, nhưng vốn chủ sau khi ghi lỗ vẫn là 6.",
      ),
      practice: [
        t(
          "Keep the original 10 of central bank funding, but replace the write-down of 6 with a loss of 14. Compute A's final reserves, assets and equity after repayment. What would another reserve loan change and not change?",
          "Giữ khoản vay ngân hàng trung ương 10 như ban đầu, nhưng thay khoản ghi lỗ 6 bằng 14. Tính dự trữ, tài sản và vốn chủ cuối cùng của A sau khi khách trả gốc. Vay thêm dự trữ sẽ đổi gì và không đổi gì?",
        ),
        t(
          "Final reserves are still 21, assets are 95, deposits are 87 and other funding is 10. Equity is −2. Another reserve loan would raise reserves and funding together but leave −2 equity. Check asset valuation and compare capital or resolution options rather than diagnosing solely from the reserve ratio.",
          "Cuối cùng dự trữ vẫn 21, tài sản 95, tiền gửi 87 và nợ vay khác 10. Vốn chủ là −2. Vay thêm dự trữ sẽ tăng dự trữ và nợ vay cùng lúc, nhưng vốn vẫn −2. Cần kiểm tra định giá tài sản và cân nhắc phương án bổ sung vốn hoặc xử lý ngân hàng, thay vì chỉ nhìn tỷ lệ dự trữ.",
        ),
      ],
      check: [
        t(
          "Which row directly lowers equity in the original worksheet?",
          "Dòng nào trực tiếp làm giảm vốn chủ trong bảng ban đầu?",
        ),
        0,
        t("The loan write-down", "Ghi giảm giá trị khoản cho vay"),
        t("The cross-bank payment", "Khoản thanh toán khác ngân hàng"),
        t(
          "Repayment of principal from an account at A",
          "Trả nợ gốc từ tài khoản tại A",
        ),
      ],
      reading: {
        path: "06-financial-sector-10-businesses-capital-and-leverage.html",
        label: "§6.10, leverage",
        task: t(
          "Contrast the equity holder's loss after an asset falls in value with the creditor's claim.",
          "So khoản lỗ của người góp vốn khi tài sản mất giá với quyền đòi nợ của chủ nợ.",
        ),
      },
    }),
  ],
} satisfies MacroTwoModule;
