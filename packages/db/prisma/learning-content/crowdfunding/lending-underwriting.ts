import { crowdLesson, crowdPractice, t } from "./model";

export const underwritingFile =
  crowdPractice + "/underwriting-payment-calendar.csv";
const cashFigure = "\n\n::reading-figure crowd-underwriting-cash-timing";

export const readingLendingUnderwriting = crowdLesson({
  key: "stress-test-an-underwriting-payment-calendar",
  title: t(
    "Test a revised repayment schedule against a late customer",
    "Thử lịch trả nợ sửa đổi khi khách trả tiền chậm",
  ),
  concept: t(
    "Underwriting is not just ranking a borrower. Check whether the contract's dated installments fit operating cash and a verified reserve. A cash stress moves a receipt when timing changes; it does not remove the sale unless the scenario assumes the customer never pays.",
    "Thẩm định tín dụng không chỉ là xếp hạng người vay. Kiểm tra gốc và lãi đến hạn từng kỳ có phù hợp với tiền hoạt động và dự phòng đã xác minh không. Khi thử khách trả chậm, chuyển khoản thu sang đúng kỳ mới; chỉ bỏ khoản thu nếu giả định khách không trả.",
  ),
  method: t(
    "Open the [underwriting payment calendar](" +
      underwritingFile +
      "). Each row is one month; cash amounts are in million VND and available before the month's debt due date. The fixed 1 million opening reserve is unrestricted. Compare the original and revised schedules, and stress the revised one by moving 4 million of month-2 receipts to month 3. The proposed installments sum to the same amount and the classroom case ignores extra interest. Do not add any new loan proceeds.",
    "Mở [CSV lịch thu chi để thẩm định](" +
      underwritingFile +
      "). Mỗi dòng là một tháng, tiền tính bằng triệu đồng và các dòng tiền ghi nhận trước hạn trả nợ của tháng. Đầu kỳ có 1 triệu dự phòng dùng tự do. So lịch trả gốc và lịch sửa đổi, rồi thử lịch sửa đổi khi khách dời 4 triệu khoản thu từ tháng 2 sang tháng 3. Hai lịch có cùng tổng tiền phải trả; bài bỏ qua lãi phát sinh thêm. Không cộng tiền vay mới.",
  ),
  worked: t(
    "Columns A–F contain month, cash receipts, essential costs, original debt, revised debt and receipts moved to the next month.\n\n1. In G2 compute cash available with =B2-C2, in H2 original closing cash with =1+G2-D2 and in I2 revised closing cash with =1+G2-E2. From row 3 use the previous closing cash, for example H3 = H2+G3-D3 and I3 = I2+G3-E3. Fill through row 5.\n2. For the stress, use J2 = G2-F2 and J3 = G3-F3+F2, filling J3 down. Accumulate with revised debt: K2 = 1+J2-E2, K3 = K2+J3-E3, and fill K3 down.\n3. Original closes are 4, −1, 0 and 4; revised closes are 4, 2, 0 and 4; stressed closes are 4, −2, 0 and 4. Delaying the receipt leaves the final balance unchanged but makes the revised terms fail in month 2. Operating coverage over four months is 52 / 49; the opening reserve is not in that ratio." +
      cashFigure,
    "Cột A–F là tháng, tiền thực thu, chi thiết yếu, nợ đến hạn theo lịch gốc, nợ đến hạn theo lịch sửa và tiền thu dời sang tháng kế tiếp.\n\n1. Ở G2 tính tiền dùng trả nợ bằng =B2-C2; ở H2 tính số dư cuối tháng theo lịch gốc bằng =1+G2-D2; ở I2 theo lịch sửa bằng =1+G2-E2. Từ dòng 3 dùng số dư cuối tháng trước, chẳng hạn H3 = H2+G3-D3 và I3 = I2+G3-E3. Kéo tới dòng 5.\n2. Với kịch bản chậm thu, dùng J2 = G2-F2 và J3 = G3-F3+F2, rồi kéo J3 xuống. Cộng lũy kế theo lịch sửa: K2 = 1+J2-E2, K3 = K2+J3-E3, rồi kéo K3 xuống.\n3. Số cuối tháng theo lịch gốc là 4, −1, 0, 4; lịch sửa là 4, 2, 0, 4; khi chậm thu là 4, −2, 0, 4. Dời tiền thu không đổi số cuối cùng nhưng lịch sửa vẫn thiếu tiền tháng 2. Hệ số dòng tiền hoạt động cả bốn tháng là 52 / 49; không tính dự phòng đầu kỳ vào tử số." +
      cashFigure,
  ),
  variationTitle: t(
    "Size the extra reserve before recommending conditions",
    "Tính phần dự phòng cần thêm trước khi đề xuất điều kiện",
  ),
  variation: t(
    "The stressed balance reaches −2 with a 1 million reserve already included. An extra 2 million on top of the original reserve would avoid a negative close under these inputs. It does not protect against the receipt never arriving. Verify new funds can legally and practically be used by the second due date under the actual agreement.",
    "Khi chậm thu, số dư xuống −2 dù đã tính 1 triệu dự phòng. Thêm 2 triệu ngoài khoản ban đầu thì tránh số dư âm theo các đầu vào này. Điều đó không bảo vệ nếu khoản thu mất hẳn. Theo thỏa thuận thực tế, phải kiểm tra nguồn tiền mới được phép dùng và sẵn sàng trước hạn thứ hai.",
  ),
  practice: [
    t(
      "In a separate sensitivity check, assume the same 4 million arrives in month 4 instead of month 3. Keep the revised schedule and reserve. Submit the new balances, the minimum required extra reserve and the practical condition you would put in a decision memo.",
      "Thử riêng tình huống 4 triệu về tháng 4 thay vì tháng 3. Giữ lịch sửa và dự phòng. Nộp số dư mới, phần dự phòng cần thêm tối thiểu và điều kiện thực tế bạn muốn ghi trong đề xuất.",
    ),
    t(
      "Balances become 4, −2, −4 and 4. Extra reserve must be at least 4 million and available early enough to cover both month 2 and month 3. The month-4 receipt is still only an assumption; request evidence of date and payment reliability.",
      "Số dư thành 4, −2, −4 và 4. Cần thêm ít nhất 4 triệu và có đủ sớm để bù cả tháng 2 lẫn tháng 3. Khoản thu tháng 4 vẫn chỉ là giả định; cần chứng từ về thời điểm và khả năng thu.",
    ),
  ],
  check: [
    t(
      "What distinguishes the revised schedule from a robust lending recommendation here?",
      "Điều gì còn thiếu để từ lịch sửa thành đề xuất cho vay có căn cứ?",
    ),
    t(
      "Verification that payment timing and reserve can withstand the identified stress.",
      "Xác minh lịch thu tiền và dự phòng có chịu được tình huống bất lợi đã nêu.",
    ),
    t(
      "A statement that all four months have equal cash available.",
      "Khẳng định cả bốn tháng có tiền dùng như nhau.",
    ),
    t(
      "A higher quoted interest rate without changing dates or funding.",
      "Lãi suất công bố cao hơn dù không đổi ngày và nguồn tiền.",
    ),
  ],
  minutes: 48,
  workshop: true,
});
