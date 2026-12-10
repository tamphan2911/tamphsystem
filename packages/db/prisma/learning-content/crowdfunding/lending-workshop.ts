import { crowdLesson, crowdPractice, t } from "./model";

export const lendingFile = crowdPractice + "/one-year-loan-cases.csv";

export const readingLendingWorkshop = crowdLesson({
  key: "build-a-credit-return-and-shared-customer-stress-worksheet",
  title: t(
    "Build a one-year credit portfolio worksheet",
    "Lập bảng tính danh mục cho vay một năm",
  ),
  concept: t(
    "The baseline uses a separate default probability for each loan. You can sum the expected receipts without assuming defaults are independent. A stress scenario does something else: fix a shared shock and set the affected loans to their default recoveries without assigning a probability to that joint event.",
    "Kịch bản cơ sở dùng xác suất vỡ nợ riêng cho mỗi khoản. Có thể cộng các khoản thu kỳ vọng mà không cần giả định các khoản vỡ nợ độc lập. Kịch bản căng thẳng làm việc khác: giả định một cú sốc chung và đưa các khoản chịu tác động về mức thu hồi khi vỡ nợ, không gán xác suất cho việc chúng cùng xảy ra.",
  ),
  method: t(
    "Open the [loan scenario CSV](" +
      lendingFile +
      ") in a spreadsheet. Amounts are in million VND; 5 in the probability column means 5%; both possible net receipts arrive at year-end. Treat dots as decimal markers. Assume all loans are funded at time zero and held to year-end. The inputs are fictional teaching scenarios, not estimates for real loans.",
    "Mở [CSV kịch bản cho vay](" +
      lendingFile +
      ") trong bảng tính. Đơn vị tiền là triệu đồng; số 5 trong cột xác suất nghĩa là 5%; cả hai khoản thu ròng có thể xảy ra đều tính ở cuối năm. Dấu chấm là dấu thập phân. Giả sử cấp vốn tất cả khoản vay đầu kỳ và giữ tới cuối năm. Số liệu là giả định để học, không phải ước tính cho khoản vay thật.",
  ),
  worked: t(
    'Columns A–F contain ID, principal, full net receipt, default net recovery, default percentage and customer group. Add expected receipt in G with `=(1-E2/100)*C2+(E2/100)*D2`; add shared-customer stress receipt in H with `=IF(F2="shared",D2,C2)`. Fill down through row 5. Use your locale\'s function separator if needed. Total expected receipts round to 106.66 on 100 invested, for 6.66% expected return. Stress receipts are 16 + 21 + 21.80 + 11.60 = 70.40. This is a 29.60 million loss relative to invested principal, not the expected loss.',
    'Cột A–F lần lượt là mã, tiền gốc, thu ròng nếu trả đủ, thu hồi ròng nếu vỡ nợ, xác suất theo phần trăm và nhóm khách hàng. Tính tiền kỳ vọng ở G: `=(1-E2/100)*C2+(E2/100)*D2`; ở H tính tiền thu khi nhóm khách hàng chung gặp sự cố: `=IF(F2="shared",D2,C2)`. Kéo xuống tới dòng 5. Đổi dấu phân cách đối số theo ứng dụng nếu cần. Tổng tiền kỳ vọng làm tròn là 106,66 trên 100 đã bỏ ra, tương ứng 6,66%. Trong tình huống căng thẳng, thu 16 + 21 + 21,80 + 11,60 = 70,40. Đây là lỗ 29,60 triệu so với vốn ban đầu, không phải mức lỗ kỳ vọng.',
  ),
  variationTitle: t(
    "Recompute using amounts, not average yields",
    "Tính lại từ số tiền, không lấy trung bình tỷ suất",
  ),
  variation: t(
    "The expected portfolio result uses the sum of receipts relative to the sum invested. An equal-weight average of loan yields answers a different question because principal differs. For the stress, the shared group is only two names but holds 70% of original principal. The remaining two pay as promised in this scenario.",
    "Tỷ suất kỳ vọng của danh mục dùng tổng tiền thu so với tổng vốn bỏ ra. Lấy trung bình đều các tỷ suất khoản vay là câu hỏi khác vì số gốc không bằng nhau. Trong tình huống căng thẳng, nhóm chung chỉ có hai bên vay nhưng chiếm 70% vốn ban đầu. Hai khoản còn lại vẫn trả đúng như cam kết trong kịch bản này.",
  ),
  practice: [
    t(
      "Increase L01's default probability from 5% to 10%, then compare columns G and H. Explain why one moves and the other does not.",
      "Tăng xác suất vỡ nợ của L01 từ 5% lên 10%, rồi so cột G và H. Vì sao một cột đổi còn cột kia giữ nguyên?",
    ),
    t(
      "L01's expected receipt falls from 42.60 to 41.20. The total falls from 106.66 to 105.26 after rounding, for 5.26% expected return. The stress stays at 70.40 because the shared group is already assumed to default in that scenario.",
      "Tiền kỳ vọng của L01 giảm từ 42,60 xuống 41,20. Tổng sau làm tròn giảm từ 106,66 còn 105,26; tỷ suất kỳ vọng còn 5,26%. Kịch bản căng thẳng vẫn là 70,40 vì đã giả định nhóm chung vỡ nợ.",
    ),
  ],
  check: [
    t(
      "How should the portfolio expected return be calculated from the worksheet?",
      "Từ bảng tính, nên tính tỷ suất kỳ vọng của danh mục thế nào?",
    ),
    t(
      "Subtract total principal from total expected receipts, then divide by total principal.",
      "Lấy tổng tiền kỳ vọng trừ tổng gốc, rồi chia cho tổng gốc.",
    ),
    t(
      "Average loan rates without regard to amounts invested.",
      "Lấy trung bình tỷ suất từng khoản, không xét vốn bỏ ra.",
    ),
    t(
      "Use the stress receipt as if it were the expected receipt.",
      "Coi tiền thu trong tình huống căng thẳng là tiền thu kỳ vọng.",
    ),
  ],
  minutes: 43,
  workshop: true,
});
