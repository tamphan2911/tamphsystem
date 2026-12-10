import { crowdLesson, t } from "./model";

export const readingLendingConcentration = crowdLesson({
  key: "find-shared-exposures-behind-different-borrower-names",
  title: t(
    "Measure concentration beyond the number of loans",
    "Đo mức tập trung rủi ro, không chỉ đếm khoản vay",
  ),
  concept: t(
    "Splitting money across loans reduces the impact of a single isolated failure if the amounts are smaller. It does not necessarily reduce losses from a shock that affects several borrowers at once. Record shared exposures such as a key customer, location or supplier before calling a portfolio diversified.",
    "Chia tiền thành nhiều khoản nhỏ giúp giảm tác động nếu chỉ riêng một bên vay gặp khó khăn. Nhưng cách đó chưa chắc giảm lỗ khi nhiều bên cùng chịu một cú sốc. Hãy ghi các mối phụ thuộc chung như khách hàng lớn, địa bàn hay nhà cung cấp trước khi gọi danh mục là đa dạng.",
  ),
  method: t(
    "Both fictional portfolios lend 100 million VND in four equal loans. In A, three workshops depend on the same key customer. In B, only one depends on that customer. Stress a scenario where all exposed workshops default together. On each affected loan, only 40% of original principal is recovered. The remaining loans repay principal fully. Ignore interest, fees and timing for this principal-loss comparison.",
    "Cả hai danh mục giả định cho vay 100 triệu đồng, chia đều thành bốn khoản. Ở A, ba xưởng cùng phụ thuộc một khách hàng lớn. Ở B, chỉ một xưởng phụ thuộc khách hàng đó. Thử tình huống mọi xưởng chịu tác động đều vỡ nợ. Mỗi khoản bị ảnh hưởng chỉ thu lại 40% tiền gốc, các khoản khác trả đủ gốc. Để so tổn thất gốc, chưa tính lãi, phí hay thời gian thu.",
  ),
  worked: t(
    "| Portfolio | Principal exposed, million VND | Loss on exposed principal | Portfolio principal loss |\n| --- | ---: | ---: | ---: |\n| A | 75 | 60% | 45 million (45%) |\n| B | 25 | 60% | 15 million (15%) |\n\nThe shared customer drives the stress difference, not the count of borrowers. If instead a single 25 million borrower defaults in either portfolio under this same recovery assumption, that single loss is 15 million. Neither calculation estimates how likely a default is.",
    "| Danh mục | Gốc chịu tác động, triệu đồng | Tỷ lệ mất trên gốc chịu tác động | Tổn thất gốc toàn danh mục |\n| --- | ---: | ---: | ---: |\n| A | 75 | 60% | 45 triệu (45%) |\n| B | 25 | 60% | 15 triệu (15%) |\n\nMức lỗ khác nhau do cùng phụ thuộc một khách hàng, không do số bên vay khác nhau. Nếu chỉ một bên vay 25 triệu vỡ nợ ở mỗi danh mục và giữ giả định thu hồi đó, mỗi nơi mất 15 triệu. Hai phép tính không cho biết xác suất xảy ra.",
  ),
  variationTitle: t(
    "Use weights when principal amounts differ",
    "Dùng tỷ trọng khi số tiền gốc không bằng nhau",
  ),
  variation: t(
    "In another four-loan portfolio, the one exposed borrower holds 60 million and the other three together hold 40 million. Even though only one of four loans is exposed, 60% of principal is exposed. At 40% recovery the stress loss is 36 million. Count amounts, not just names.",
    "Ở danh mục bốn khoản khác, bên vay duy nhất chịu tác động nắm 60 triệu, ba khoản còn lại cộng 40 triệu. Dù chỉ một trong bốn khoản bị ảnh hưởng, phần gốc chịu tác động chiếm 60%. Nếu thu hồi 40%, lỗ trong tình huống thử là 36 triệu. Đếm theo số tiền, không chỉ đếm tên.",
  ),
  practice: [
    t(
      "Keep A and B as in the table and increase principal recovery from 40% to 60%. Recalculate both losses and name the key assumption the stress has not tested.",
      "Giữ A và B như bảng, tăng tỷ lệ thu hồi gốc từ 40% lên 60%. Tính lại hai khoản lỗ và nêu giả định quan trọng chưa được kiểm chứng.",
    ),
    t(
      "Losses become 30 and 10 million. The exercise still assumes which borrowers default together; it has not estimated that probability or independently verified their dependence.",
      "Lỗ lần lượt còn 30 và 10 triệu. Bài vẫn giả định những bên nào cùng vỡ nợ; chưa ước tính xác suất hay xác minh độc lập mối phụ thuộc.",
    ),
  ],
  check: [
    t(
      "Why can two portfolios with four borrowers have different joint-stress losses?",
      "Vì sao hai danh mục cùng có bốn bên vay vẫn có thể lỗ khác nhau khi chịu chung cú sốc?",
    ),
    t(
      "The amount that depends on the same source of risk can differ.",
      "Tổng gốc cùng phụ thuộc một nguồn rủi ro có thể khác nhau.",
    ),
    t(
      "A different borrower name always eliminates shared risk.",
      "Tên bên vay khác nhau luôn loại được rủi ro chung.",
    ),
    t(
      "Principal recovery does not affect the loss.",
      "Thu hồi gốc không ảnh hưởng số lỗ.",
    ),
  ],
  minutes: 32,
});
