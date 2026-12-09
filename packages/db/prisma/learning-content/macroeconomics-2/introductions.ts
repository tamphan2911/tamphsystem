import { t } from "./model";
import type { MacroTwoKey } from "./review";

export const macroTwoBriefs = {
  labor: [
    t(
      "A labor analyst sees rising productivity and a falling wage bill. Use two schedules to explain why the changes may coexist.",
      "Nhà phân tích thấy năng suất tăng nhưng quỹ lương giảm. Dùng hai đường xác lập lương và định giá để giải thích vì sao hai thay đổi có thể cùng xảy ra.",
    ),
    t(
      "Compute real wages and employment at the point where the schedules agree. Separate the wage per worker from the total wage bill and say what it cannot tell you about households.",
      "Tính lương thực và việc làm tại giao điểm. Phân biệt lương mỗi người với tổng quỹ lương và nêu vì sao tổng này chưa cho biết thu nhập phân bố giữa các hộ.",
    ),
  ],
  demand: [
    t(
      "Two households with the same income path receive the same-sized transfer in different scenarios. They can have different responses if one cannot borrow as much as it wants.",
      "Hai hộ có cùng thu nhập qua các kỳ; trong hai kịch bản, cùng một khoản trợ cấp được trả cho hộ này hoặc hộ kia. Phản ứng có thể khác nếu một hộ không vay được như mong muốn.",
    ),
    t(
      "Compare spending now and later under alternative loan caps, evaluate an investment threshold, then report the change in first-round demand without calling it a full multiplier.",
      "So mức chi hiện tại và kỳ sau dưới các trần vay khác nhau, tính ngưỡng đầu tư, rồi báo mức thay đổi cầu vòng đầu mà không gọi đó là toàn bộ số nhân.",
    ),
  ],
  inflation: [
    t(
      "A temporary fuel shortage and a rise in orders can produce the same headline inflation. Track the output gap and expected inflation before deciding how to respond.",
      "Thiếu nhiên liệu tạm thời và đơn hàng tăng có thể cho cùng một mức lạm phát. Theo dõi chênh lệch sản lượng và kỳ vọng trước khi chọn cách phản ứng.",
    ),
    t(
      "Decompose the first release, update expectations over successive quarters, and compare the inflation path with the output cost of responding faster.",
      "Tách các thành phần của số lạm phát đầu tiên, cập nhật kỳ vọng qua các quý, rồi đối chiếu tốc độ giảm lạm phát với phần sản lượng hụt thêm.",
    ),
  ],
  fiscal: [
    t(
      "The budget deteriorates during a slowdown while the debt ratio moves in a different direction from nominal debt. Identify which changes reflect fiscal choices and which follow from the economy.",
      "Ngân sách xấu đi trong suy thoái, còn tỷ lệ nợ có thể đi khác chiều số nợ danh nghĩa. Phân biệt thay đổi do quyết định tài khóa với thay đổi tự phát sinh từ tình hình kinh tế.",
    ),
    t(
      "Separate the primary balance from interest, compare purchases delivered at different dates, and reconcile debt-to-GDP paths with explicit nominal growth assumptions.",
      "Tách cán cân sơ cấp với chi lãi, so chi mua sắm thực hiện ở các thời điểm khác nhau, rồi đối chiếu tỷ lệ nợ trên GDP theo từng giả định tăng trưởng danh nghĩa.",
    ),
  ],
  banking: [
    t(
      "A bank grants a loan, the borrower pays another bank, and a loss is recognized later. Each event changes a different part of the ledger.",
      "Ngân hàng cấp vay, khách chuyển tiền sang ngân hàng khác, rồi một khoản lỗ mới được ghi nhận. Mỗi nghiệp vụ đổi những dòng khác nhau trên bảng cân đối.",
    ),
    t(
      "Trace deposit liabilities and reserve balances across banks. Reconcile assets, liabilities and equity before distinguishing settlement funding from an asset loss.",
      "Theo dõi nợ tiền gửi và số dư dự trữ giữa các ngân hàng. Đối chiếu tài sản, nợ và vốn chủ trước khi tách thiếu vốn thanh toán khỏi lỗ tài sản.",
    ),
  ],
  "open-economy": [
    t(
      "A foreign interest-rate rise puts pressure on the same fictional economy under a float and a peg. State the quote as domestic currency per unit of foreign currency.",
      "Lãi suất nước ngoài tăng, gây áp lực cho cùng một nền kinh tế giả định dưới chế độ thả nổi và neo tỷ giá. Ghi rõ cách yết theo số đơn vị nội tệ trên một đơn vị ngoại tệ.",
    ),
    t(
      "Compare returns over the same horizon, then calculate how the market quote or reserve stock adjusts. Explain what the reserve floor rules out and what it does not predict.",
      "So lợi tức cùng kỳ hạn rồi tính tỷ giá hay dự trữ điều chỉnh ra sao. Nêu sàn dự trữ loại bỏ phương án nào và chưa dự báo được điều gì.",
    ),
  ],
  crisis: [
    t(
      "A dealer cannot refinance all of its maturing debt after a collateral haircut. The private lender is paid only after the dealer finds cash or sells assets.",
      "Công ty chứng khoán không gia hạn được toàn bộ nợ đến hạn sau khi tỷ lệ khấu trừ tài sản thế chấp tăng. Bên cho vay tư nhân chỉ nhận đủ khi công ty huy động được tiền hoặc bán tài sản.",
    ),
    t(
      "Reconcile each balance sheet through the sale, then compare a backstop with cash equity. Distinguish a haircut, a recognized loss, and a cash payment.",
      "Đối chiếu từng bảng cân đối qua giao dịch bán rồi so vay dự phòng với vốn góp bằng tiền. Phân biệt tỷ lệ khấu trừ, khoản lỗ đã ghi và khoản tiền thanh toán.",
    ),
  ],
  growth: [
    t(
      "Two economies start at different capital stocks, and a third has different productivity. Use a ten-year comparison to check what actually converges.",
      "Hai nền kinh tế có vốn ban đầu khác nhau; nền kinh tế thứ ba khác về năng suất. So mười năm để kiểm tra đại lượng nào thực sự hội tụ.",
    ),
    t(
      "Separate the contribution of inputs from the residual. Calculate steady levels and interpret transition growth without treating a higher level as a permanent growth rate.",
      "Tách phần đóng góp của đầu vào với phần dư. Tính các mức ở trạng thái dừng và giải thích tăng trưởng chuyển tiếp mà không nhầm mức cao hơn với tốc độ tăng mãi mãi.",
    ),
  ],
} satisfies Record<MacroTwoKey, ReturnType<typeof t>[]>;
