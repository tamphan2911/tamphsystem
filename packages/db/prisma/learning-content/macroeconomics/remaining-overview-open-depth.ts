import { studio as lesson } from "./studio-depth";
import { n, p as t } from "./textbook-reading-depth-model";

export const macroRemainingOverviewOpenDepth = {
  "overview-indicators": lesson(
    t(
      "Read three indicators without inventing a causal link",
      "Đọc ba chỉ tiêu mà không suy diễn nhân quả",
    ),
    t(
      "Real output compares quantities at a coherent price basis. Inflation compares the price index over two dates. Unemployment divides eligible searchers without jobs by the labor force. These measures refer to different populations or activities. A change in one is not a definition of a change in another, even when a model predicts co-movement under certain shocks.",
      "Sản lượng thực so lượng theo cơ sở giá nhất quán. Lạm phát so chỉ số giá giữa hai mốc. Tỷ lệ thất nghiệp lấy người không có việc nhưng đủ điều kiện tìm việc chia lực lượng lao động. Các thước đo xét các nhóm hay hoạt động khác nhau. Một chỉ tiêu đổi không định nghĩa chỉ tiêu kia đổi, dù mô hình dưới một số cú sốc có thể dự đoán chúng cùng biến động.",
    ),
    t(
      "Put all measures on the same geographical and time basis. Identify whether an output release is growth from last quarter or the same quarter last year before comparing with price and employment observations.",
      "Đưa các chỉ tiêu về cùng địa bàn và kỳ so. Khi đọc GDP hãy xác định tăng so quý trước hay cùng quý năm trước rồi mới đặt cạnh số liệu giá và việc làm.",
    ),
    [
      [
        t("Output growth", "Tăng trưởng sản lượng"),
        t(
          "Actual real GDP now versus an earlier period",
          "GDP thực hiện tại so kỳ trước",
        ),
        t("Quantity-side change", "Biến động phía sản lượng"),
      ],
      [
        t("Inflation", "Lạm phát"),
        t("Same price index on two dates", "Cùng chỉ số giá tại hai mốc"),
        t(
          "Price growth, not output growth",
          "Tăng giá, không phải tăng sản lượng",
        ),
      ],
      [
        t("Unemployment", "Thất nghiệp"),
        t(
          "Unemployed divided by the labor force",
          "Thất nghiệp chia lực lượng lao động",
        ),
        t(
          "Labor status under survey rules",
          "Trạng thái lao động theo khảo sát",
        ),
      ],
    ],
    t(
      "Report each observation first, then assess possible mechanisms.",
      "Báo riêng từng quan sát trước, rồi đánh giá cơ chế có thể xảy ra.",
    ),
    [
      t(
        "Real GDP rises and CPI rises more slowly than last quarter. Does this establish that a particular policy caused both?",
        "GDP thực tăng và CPI tăng chậm hơn quý trước. Điều này có xác nhận một chính sách cụ thể gây ra cả hai không?",
      ),
      t(
        "No. These are observations; a causal explanation needs timing, an appropriate comparison, and evidence against competing shocks.",
        "Không. Đây là các quan sát; giải thích nhân quả cần trình tự, phép so phù hợp và bằng chứng loại bớt cú sốc khác.",
      ),
    ],
  ),
  "overview-shocks": lesson(
    t(
      "Isolate the shock at the original price level",
      "Tách cú sốc tại mức giá ban đầu",
    ),
    t(
      "A demand shift changes planned purchases at a given price level. A short-run supply shift changes production that firms are willing to supply at that same price, for example after an input becomes expensive. A change in technology or productive inputs that persists can also alter potential output. Identify the horizon and hold one side fixed for a clean comparison before examining simultaneous changes.",
      "Dịch tổng cầu làm lượng dự định mua đổi tại cùng mức giá. Dịch tổng cung ngắn hạn làm lượng doanh nghiệp sẵn sàng làm đổi tại mức giá đó, chẳng hạn đầu vào trở nên đắt hơn. Công nghệ hoặc đầu vào sản xuất thay đổi lâu dài còn có thể đổi sản lượng tiềm năng. Xác định thời hạn và giữ một phía cố định trước khi xét hai thay đổi đồng thời.",
    ),
    t(
      "A demand contraction and adverse supply shock can both reduce output. They usually move price levels in opposite directions in the isolated textbook comparison. The existing lab lets you isolate a supply movement; a historical economy may experience both.",
      "Cầu co lại và cú sốc cung bất lợi đều có thể làm sản lượng giảm. Trong phép so tách riêng của giáo trình, chúng thường đẩy mức giá theo chiều ngược nhau. Bài tương tác hiện có cho tách cú sốc cung; nền kinh tế thật có thể gặp cả hai.",
    ),
    [
      [
        t("Demand contracts", "Tổng cầu co lại"),
        t("Hold SRAS fixed", "Giữ tổng cung ngắn hạn"),
        t(
          "Real output lower; price level lower",
          "Sản lượng thực và mức giá cùng giảm",
        ),
      ],
      [
        t("Costs rise", "Chi phí tăng"),
        t("Hold AD fixed", "Giữ tổng cầu"),
        t(
          "Real output lower; price level higher",
          "Sản lượng thực giảm, mức giá tăng",
        ),
      ],
    ],
    t(
      "These directions refer to equilibria relative to the same starting point, not to how fast prices change.",
      "Các chiều thay đổi so cân bằng với cùng mốc, không cho biết giá điều chỉnh nhanh thế nào.",
    ),
    [
      t(
        "If both shocks occur, can you sign the price change without their sizes?",
        "Nếu hai cú sốc cùng xảy ra, có biết chiều đổi giá mà không cần độ lớn không?",
      ),
      t(
        "No. Both lower output under standard slopes, but they push the price level in opposite directions.",
        "Không. Theo độ dốc chuẩn, cả hai làm sản lượng giảm nhưng đẩy mức giá theo hai chiều ngược nhau.",
      ),
    ],
  ),
  "open-trade": lesson(
    t(
      "Find comparative advantage from the opportunity cost",
      "Tìm lợi thế so sánh từ chi phí cơ hội",
    ),
    t(
      "Absolute advantage means producing more with the same resources or using fewer resources for the same amount. Comparative advantage asks how much of another good is forgone per extra unit. The two rankings can differ. When relative opportunity costs differ, specialization and exchange at terms between those costs can create gains, abstracting from trade costs and distributional adjustments.",
      "Lợi thế tuyệt đối là làm nhiều hơn bằng cùng nguồn lực hoặc dùng ít nguồn lực hơn cho cùng sản lượng. Lợi thế so sánh hỏi mỗi đơn vị sản lượng tăng phải từ bỏ bao nhiêu hàng khác. Hai cách xếp hạng có thể khác. Nếu chi phí cơ hội tương đối khác nhau, chuyên môn hóa và đổi hàng theo tỷ lệ nằm giữa hai chi phí có thể tạo lợi ích, chưa xét chi phí thương mại và điều chỉnh phân phối.",
    ),
    t(
      "Start from individual production possibilities, not the trade balance. A deficit tracks recorded imports and exports; it does not tell which product a country makes at lower opportunity cost.",
      "Bắt đầu từ khả năng sản xuất của từng nước, không từ cán cân thương mại. Thâm hụt ghi nhập và xuất, không cho biết hàng nào nước đó sản xuất với chi phí cơ hội thấp hơn.",
    ),
    [
      [
        t("Country A", "Nước A"),
        t("Can make 12 cloth or 6 grain", "Có thể làm 12 vải hoặc 6 ngũ cốc"),
        t("One cloth costs 0.5 grain", "Một vải đánh đổi 0,5 ngũ cốc"),
      ],
      [
        t("Country B", "Nước B"),
        t("Can make 8 cloth or 8 grain", "Có thể làm 8 vải hoặc 8 ngũ cốc"),
        t("One cloth costs 1 grain", "Một vải đánh đổi 1 ngũ cốc"),
      ],
    ],
    t(
      "Assume constant opportunity costs along each simplified frontier.",
      "Giả định chi phí cơ hội không đổi dọc mỗi đường giới hạn giản lược.",
    ),
    [
      t(
        "Which country has comparative advantage in cloth?",
        "Nước nào có lợi thế so sánh về vải?",
      ),
      t(
        "A, because it gives up 0.5 rather than 1 grain per cloth.",
        "A, vì mỗi vải chỉ phải bỏ 0,5 thay vì 1 ngũ cốc.",
      ),
    ],
  ),
  "open-balance-of-payments": lesson(
    t(
      "Check transaction categories and signs before reconciling external accounts",
      "Kiểm tra loại giao dịch và dấu trước khi đối chiếu tài khoản đối ngoại",
    ),
    t(
      "The current account tracks trade, primary income and secondary income. The capital account records selected nonfinancial asset and capital-transfer entries, not every cross-border investment. The financial account records changes in external financial assets and liabilities, including reserve assets. A textbook can express net financial flows as net inflows while a statistical release uses net acquisition of assets minus net incurrence of liabilities; these conventions reverse the sign.",
      "Tài khoản vãng lai theo dõi thương mại, thu nhập sơ cấp và thứ cấp. Tài khoản vốn ghi một số giao dịch tài sản phi tài chính và chuyển giao vốn, không phải mọi khoản đầu tư qua biên giới. Tài khoản tài chính ghi biến động tài sản và nợ đối ngoại, gồm tài sản dự trữ. Giáo trình có thể ghi dòng tài chính ròng theo vốn vào, còn số liệu thống kê lấy mua ròng tài sản trừ phát sinh ròng nợ; hai quy ước cho dấu ngược nhau.",
    ),
    t(
      "Match the report's convention before adding balances. If reserve transactions are already included in the financial account, do not add them twice. Allow statistical discrepancies when reconciling actual data sources.",
      "Khớp quy ước của báo cáo trước khi cộng cán cân. Nếu giao dịch dự trữ đã nằm trong tài khoản tài chính, không cộng thêm lần nữa. Khi đối chiếu số liệu thực từ nhiều nguồn, cần để chỗ cho sai số thống kê.",
    ),
    [
      [
        t("Export of new domestic services", "Xuất dịch vụ mới tạo trong nước"),
        t("Trade in services", "Thương mại dịch vụ"),
        t("Current account", "Tài khoản vãng lai"),
      ],
      [
        t(
          "Resident buys a foreign bond",
          "Người cư trú mua trái phiếu nước ngoài",
        ),
        t("Acquisition of an external asset", "Mua tài sản đối ngoại"),
        t("Financial account", "Tài khoản tài chính"),
      ],
      [
        t(
          "Central bank adds reserves by transaction",
          "Ngân hàng trung ương tăng dự trữ qua giao dịch",
        ),
        t("Acquisition of a reserve asset", "Mua tài sản dự trữ"),
        t(
          "Financial account, not an extra account total",
          "Tài khoản tài chính, không cộng thành tổng riêng",
        ),
      ],
    ],
    t(
      "Use the stated transaction sign in the figures that follow.",
      "Khi đọc số liệu bên dưới, dùng dấu giao dịch đã quy định.",
    ),
    [
      t(
        "Does a purchase of foreign shares appear in the goods and services balance?",
        "Mua cổ phiếu nước ngoài có thuộc cán cân hàng hóa và dịch vụ không?",
      ),
      t(
        "No. It changes a financial asset; dividend income subsequently received is a separate current-account entry.",
        "Không. Nghiệp vụ đổi tài sản tài chính; cổ tức nhận sau đó là khoản vãng lai riêng.",
      ),
    ],
  ),
  "open-exchange-rates": lesson(
    t(
      "Translate cash flows before predicting a real-economy response",
      "Quy đổi dòng tiền trước khi dự đoán phản ứng kinh tế thực",
    ),
    t(
      "A domestic-currency-per-foreign-unit quote tells how much domestic money buys one foreign unit. Its reciprocal describes the inverse. Translate contracts by multiplying or dividing so the unwanted currency unit cancels. Then distinguish the immediate domestic invoice effect from movements in quantities, which depend on pass-through, elasticities and time to switch suppliers or buyers.",
      "Tỷ giá yết nội tệ trên ngoại tệ cho biết bao nhiêu nội tệ mua được một ngoại tệ. Nghịch đảo cho cách yết ngược. Quy đổi hợp đồng bằng nhân hay chia để đơn vị ngoại tệ triệt tiêu. Sau đó tách tác động tức thời lên hóa đơn nội tệ khỏi đổi lượng, vốn phụ thuộc truyền dẫn giá, độ co giãn và thời gian chuyển người bán hay người mua.",
    ),
    t(
      "Use the real rate if the question is about relative purchasing power across countries. A higher nominal quote can be offset by domestic inflation.",
      "Nếu hỏi sức mua tương đối giữa các nước, dùng tỷ giá thực. Tỷ giá danh nghĩa tăng có thể bị bù bởi lạm phát trong nước.",
    ),
    [
      [
        t("Before", "Trước"),
        n("1,000 USD × 24,000 VND/USD"),
        n("24,000,000 VND"),
      ],
      [t("After", "Sau"), n("1,000 USD × 25,000 VND/USD"), n("25,000,000 VND")],
    ],
    t(
      "The foreign invoice and its quantity are unchanged in this comparison.",
      "Số tiền ngoại tệ và lượng hàng trên hóa đơn giữ nguyên trong phép so.",
    ),
    [
      t(
        "Does the one-million increase establish that import volumes fell?",
        "Chi phí tăng một triệu có chứng minh lượng nhập khẩu giảm không?",
      ),
      t(
        "No. It only revalues the same foreign invoice; quantity adjustment requires additional evidence.",
        "Không. Phép tính chỉ quy đổi lại cùng hóa đơn; muốn biết lượng đổi phải có bằng chứng khác.",
      ),
    ],
  ),
};
