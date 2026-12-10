import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export const macroTwoModelLimits: Partial<Record<string, Bilingual>> = {
  "wage-price-lab": [
    "This is not the intersection of labor supply and labor demand. WS is the wage firms need to pay for effort; PS is the real wage consistent with the assumed productivity and markup. First check that the intersection is inside the fixed labor force. If it falls outside, do not report the nearest endpoint as a solution: the two equations do not agree there.",
    "Đây không phải giao điểm của cung và cầu lao động. WS cho biết mức lương doanh nghiệp cần trả để người lao động nỗ lực; PS cho biết mức lương thực phù hợp với năng suất và tỷ lệ cộng trên chi phí đã giả định. Trước hết, hãy kiểm tra xem số người có việc tại giao điểm có nằm trong lực lượng lao động hay không. Nếu nằm ngoài, không thể lấy điểm biên gần nhất làm nghiệm vì tại đó hai phương trình vẫn không bằng nhau.",
  ],
  "borrowing-lab": [
    "Compare the limit with how much this household would borrow without it. Raising the limit changes spending only if the old limit forced the household to borrow less than it wanted. At zero interest, borrowing moves spending between periods without creating additional resources. A household that does not aim to spend the same amount each period may choose a different split.",
    "Hãy so trần vay với số tiền hộ muốn vay nếu không bị giới hạn. Nới trần chỉ làm thay đổi mức chi khi trần cũ buộc hộ vay ít hơn mong muốn. Với lãi suất bằng 0, khoản vay chỉ chuyển sức mua từ kỳ sau sang kỳ này, không làm tăng tổng nguồn lực. Nếu hộ không muốn chi đều giữa hai kỳ, họ có thể chọn cách phân bổ khác.",
  ],
  "monetary-response-lag": [
    "The target is fixed at 2%; expected inflation can stay above it even after the cost shock ends. Compare the paths with the same initial shock, demand path and expectations rule so the difference comes from the response in the model. A negative output gap means output is below potential that quarter; it does not necessarily mean output fell from the previous quarter.",
    "Mục tiêu được giữ ở 2%, nhưng lạm phát kỳ vọng vẫn có thể cao hơn mức đó ngay cả khi cú sốc chi phí đã qua. Hãy giữ nguyên cú sốc ban đầu, diễn biến cầu và cách hình thành kỳ vọng để thấy riêng tác động của phản ứng chính sách trong mô hình. Chênh lệch sản lượng âm nghĩa là sản lượng quý này thấp hơn mức tiềm năng, không nhất thiết thấp hơn quý trước.",
  ],
  "debt-ratio-reconciliation": [
    "An adjustment is needed if an event changes outstanding debt without going through the primary budget balance. For example, recognizing an old liability may raise reported debt without new purchases this year. A change in the exchange rate can also revalue foreign-currency debt; the domestic-currency formula in this lesson does not calculate that effect.",
    "Cần thêm khoản điều chỉnh nếu có sự kiện làm thay đổi số dư nợ mà không đi qua cán cân sơ cấp. Chẳng hạn, ghi nhận một nghĩa vụ nợ cũ có thể làm nợ được báo cáo tăng dù năm nay không phát sinh khoản mua sắm mới. Tỷ giá thay đổi cũng có thể làm đổi giá trị quy đổi của nợ ngoại tệ; công thức chỉ xét nợ nội tệ ở đây không tính tác động đó.",
  ],
  "liquidity-capital": [
    "To judge liquidity, you need the dates of payments and the funds available on those dates. To judge whether equity can absorb losses, you need credible asset values. Compare a loan to an equity injection: both can add cash, but only the loan creates an equal repayment obligation. A reserve balance alone cannot settle either diagnosis.",
    "Muốn biết ngân hàng có đủ thanh khoản, cần biết khi nào các khoản phải trả đến hạn và lúc đó có sẵn bao nhiêu tiền. Muốn biết vốn chủ có đủ sức chịu lỗ, cần định giá tài sản đáng tin cậy. Cả đi vay lẫn nhận thêm vốn góp đều có thể làm tăng tiền sẵn có, nhưng chỉ đi vay mới phát sinh nghĩa vụ hoàn trả tương ứng. Chỉ nhìn vào số dư dự trữ thì chưa thể kết luận về hai vấn đề này.",
  ],
  "float-or-defend": [
    "The return comparison assumes investors can move funds freely and treats the two assets as equally risky. If investors expect the peg to move or demand a risk premium, a fixed spot rate does not imply equal interest rates. The calculation gives a direction of pressure, not the volume of reserves needed to intervene.",
    "Phép so lợi tức giả định nhà đầu tư có thể chuyển vốn tự do và coi hai tài sản có cùng mức rủi ro. Nếu họ dự đoán mức neo sẽ đổi hoặc đòi thêm phần bù rủi ro, việc giữ tỷ giá giao ngay cố định không có nghĩa là hai lãi suất phải bằng nhau. Phép tính cho biết áp lực tỷ giá theo chiều nào, không cho biết phải bán bao nhiêu dự trữ để can thiệp.",
  ],
  "fire-sale-feedback": [
    "The loop requires a funding constraint that forces sales and a market where those sales can depress prices. Other holders are affected only to the extent that they hold exposed assets or depend on them as collateral. The exercise supplies a sale price so you can trace losses; it does not estimate how far prices would fall in a real market.",
    "Vòng khuếch đại này cần hai điều kiện: bên thiếu tiền buộc phải bán và lượng bán đủ sức kéo giá thị trường xuống. Các bên khác chỉ chịu ảnh hưởng nếu đang nắm giữ tài sản bị giảm giá hoặc dùng chúng làm tài sản bảo đảm. Bài tập cho sẵn giá bán để tính khoản lỗ, chứ không ước lượng giá thị trường thực tế sẽ giảm bao nhiêu.",
  ],
  "steady-state-level-growth": [
    "The positive solution assumes positive saving, productivity and depreciation and holds labor and productivity fixed over time. A steady state is a point the model can stay at under those conditions, not necessarily the point that maximizes consumption. To assess a proposed rise in saving, compare consumption both on impact and at the new steady state.",
    "Nghiệm dương đòi hỏi tỷ lệ tiết kiệm, năng suất và tỷ lệ khấu hao đều dương; mô hình cũng giữ nguyên số lao động và năng suất qua các kỳ. Trạng thái dừng là mức mô hình có thể duy trì với các điều kiện đó, không nhất thiết là mức cho tiêu dùng cao nhất. Muốn đánh giá việc tăng tiết kiệm, hãy so mức tiêu dùng ngay khi tỷ lệ tiết kiệm đổi và tại trạng thái dừng mới.",
  ],
};
