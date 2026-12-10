import { fintechLesson, fintechPractice, t } from "./model";

export const fundingTermsWorkshop = fintechLesson({
  key: "compare-priced-funding-with-ownership-and-decision-rights",
  title: t(
    "Workshop: Compare cash, dilution, and decision rights",
    "Thực hành: So dòng tiền, pha loãng và quyền quyết định",
  ),
  concept: t(
    "A financing comparison has separate columns for spendable cash by date, economic ownership on the same basis, and rights over decisions. A larger total or higher valuation does not make a cash gap disappear. Different ownership percentages also do not tell you which decisions need separate approval.",
    "Bảng so gọi vốn cần các cột riêng cho tiền dùng được theo ngày, tỷ lệ sở hữu trên cùng cơ sở, và quyền với từng quyết định. Tổng vốn lớn hoặc định giá cao không xóa khoản thiếu. Tỷ lệ sở hữu khác nhau cũng chưa cho biết việc nào cần xin chấp thuận riêng.",
  ),
  method: t(
    "Build a confirmed cash schedule first and keep conditional receipts in a separate scenario. Recalculate price per share from the pre-money amount and fully diluted shares counted before pricing. Apply that price to each funded installment under the stated rules. Build one decision row for each right that could affect the pilot.",
    "Lập lịch tiền đã xác nhận trước, để đợt có điều kiện ở kịch bản riêng. Tính lại giá mỗi cổ phần từ định giá trước đầu tư và số cổ phần pha loãng toàn phần được tính trước giá. Theo điều kiện bài, dùng giá đó cho từng đợt đã nhận. Mỗi quyền có thể tác động đợt thử ghi một dòng quyết định.",
  ),
  worked: t(
    "A team has 14 million VND and must keep 8 million. By week one it spends 9 million, while a proposed 10 million installment does not clear until week two. Week one ends at 5 million; it is short of the floor by 3 million even if the installment later clears. Whether the same investor gets 5% or 10% does not fund that gap.",
    "Nhóm có 14 triệu đồng và phải giữ 8 triệu. Tuần một chi 9 triệu, còn đợt vốn 10 triệu dự kiến sang tuần hai mới về. Cuối tuần một còn 5 triệu, thiếu dự phòng 3 triệu dù đợt đó về sau. Nhà đầu tư nắm 5% hay 10% không bù khoản thiếu này.",
  ),
  variation: t(
    "Renegotiating the installment timing can change how many shares are issued by each date. It does not necessarily change the final ownership if the entire unchanged amount closes at the same price with no other instruments.",
    "Đàm phán lại lịch giải ngân có thể đổi số cổ phần đã phát hành ở từng ngày. Tỷ lệ cuối không nhất thiết đổi nếu toàn bộ số tiền giữ nguyên vẫn về, cùng một giá và không có công cụ khác.",
  ),
  practice: [
    t(
      `Open [the fictional priced offers](${fintechPractice}/funding-terms-comparison.csv). Compare A and B as alternatives, each starting with 22 million VND spendable and an end-of-week reserve of 12 million. All money columns are in VND. Rows repeat the deal terms for convenience; do not sum them as cash. Add \`initial_cash_vnd\` at the start of its stated week, before that week's operating cash flow. Include \`conditional_cash_vnd\` only in a separately labeled case where it clears after an accepted milestone, at the start of its listed week. Assume no fees or unrelated instruments. Price equals pre-money divided by founder shares plus the reserve counted before pricing; the price is fixed for both installments, and new shares are issued only for actual new cash. A also requires this investor's separate consent to new debt above 20 million VND; B has no separate investor veto in this classroom case (0 is a marker, not a zero threshold). Compute weekly closings, the first breach and largest gap, and founder, reserve and investor fractions after confirmed receipts and after any conditional installment. Under otherwise authorized terms, which offer adds a consent check to a proposed 26 million VND loan? Write a four-sentence note to an investor: recommend what to pursue, state one milestone that would support a release, and identify one claim the file does not prove.`,
      `Mở [bảng đề nghị đầu tư giả định](${fintechPractice}/funding-terms-comparison.csv). So A và B như hai phương án riêng, mỗi bên có 22 triệu đồng đầu kỳ dùng được và cần giữ 12 triệu cuối tuần. Các cột tiền đều tính bằng đồng. Điều khoản lặp theo dòng để dễ đọc; không cộng chúng như dòng tiền. Khoản \`initial_cash_vnd\` vào đầu tuần ghi trong bảng, trước dòng tiền vận hành tuần đó. Chỉ cộng \`conditional_cash_vnd\` trong kịch bản riêng khi cột mốc đã nghiệm thu và tiền về đầu tuần ghi trong bảng. Giả sử không phí, không công cụ khác. Giá lấy định giá trước đầu tư chia tổng cổ phần nhóm sáng lập và số dành quỹ được tính trước giá. Giữ giá đó cho cả hai đợt, chỉ phát hành khi thực nhận tiền mới. A còn đòi nhà đầu tư chấp thuận riêng nếu vay mới trên 20 triệu đồng; B không có quyền phủ quyết riêng đó trong bài (số 0 chỉ đánh dấu, không phải ngưỡng 0). Tính số dư từng tuần, lần thiếu đầu tiên và số thiếu lớn nhất; tính tỷ lệ sáng lập, quỹ và nhà đầu tư sau số tiền đã xác nhận và sau đợt có điều kiện nếu về. Nếu đã đạt các điều kiện khác, đề nghị nào làm khoản vay mới 26 triệu phải xin chấp thuận thêm? Viết bốn câu cho nhà đầu tư: nên xem xét gì, một cột mốc có thể làm căn cứ giải ngân, và một nhận định mà bảng này chưa chứng minh.`,
    ),
    t(
      "A closes at 46, 32, 13 and 21 million VND; no breach. B confirmed closes at 36, 22, 3 and 11; first miss is week 3, maximum gap 9. With B's conditional 28 arriving in week 4, the last balance becomes 39, but week 3 still misses by 9. A price is 210 VND/share, 200,000 new shares: founders 80%, reserve 0%, investor 20%. B price is 160 VND/share: 200,000 new shares initially and another 175,000 if the second installment clears. B initially has 1,200,000 fully diluted shares: founders 66.67%, reserve 16.67%, investor 16.67%. With both installments they hold about 58.18%, 14.55%, and 27.27% of 1,375,000. Under A, a 26 million loan needs the separate consent too; B lacks this specific condition in the example. Pursue A on verified timing, subject to the actual approvals and a check of daily obligations; to pursue B, first cover at least 9 million at the earlier date and still verify the future installment. Example milestone: by week 4, at least eight of ten eligible shops independently produce a correct matched report from the permitted source, with no critical errors in the verification log. An assumed cash path and case terms do not prove user adoption, actual funding clearance, or legal suitability.",
      "A còn 46, 32, 13 và 21 triệu đồng; không thiếu. B với tiền đã xác nhận còn 36, 22, 3 và 11; thiếu lần đầu tuần 3, nhiều nhất 9 triệu. Nếu B có thêm 28 triệu có điều kiện vào tuần 4, số cuối lên 39 nhưng tuần 3 vẫn thiếu 9. Giá A là 210 đồng/cổ phần, phát hành 200.000: sáng lập 80%, quỹ 0%, nhà đầu tư 20%. Giá B là 160 đồng/cổ phần: phát hành đầu 200.000, thêm 175.000 khi đợt hai về. Ban đầu B có tổng pha loãng 1.200.000: sáng lập 66,67%, quỹ 16,67%, nhà đầu tư 16,67%. Nếu nhận cả hai đợt, trên tổng 1.375.000 các tỷ lệ khoảng 58,18%, 14,55% và 27,27%. Theo A, vay 26 triệu phải có thêm chấp thuận riêng; B không có đúng điều kiện đó trong bài. Xem xét A vì lịch tiền đáp ứng dự phòng, nhưng vẫn cần các phê duyệt và kiểm ngày chi cụ thể. Nếu chọn xem xét B, trước hết bù ít nhất 9 triệu đúng mốc thiếu và vẫn xác minh đợt sau. Cột mốc ví dụ: hết tuần 4, ít nhất tám trong mười quầy đủ điều kiện tự tạo báo cáo khớp đúng từ nguồn được phép, nhật ký kiểm không có lỗi trọng yếu. Lịch tiền và điều khoản giả định chưa chứng minh khách sẽ dùng, tiền thật đã về hay hợp đồng phù hợp quy định.",
    ),
  ],
  check: [
    t(
      "An offer ends with more cash but breaches the reserve before a conditional payment. Which comparison is valid?",
      "Một đề nghị có số dư cuối lớn hơn nhưng thiếu dự phòng trước đợt vốn có điều kiện. Nên so thế nào?",
    ),
    t(
      "Record the earlier breach and verify a timing fix before considering the final balance sufficient.",
      "Ghi khoản thiếu sớm và xác minh cách bù đúng hạn trước khi coi số cuối là đủ.",
    ),
    t(
      "Ignore the breach because the headline raise is larger.",
      "Bỏ khoản thiếu vì tổng vốn trên đề nghị lớn hơn.",
    ),
    t(
      "Use the fully diluted share percentage to classify the earlier cash as received.",
      "Dùng tỷ lệ pha loãng toàn phần để ghi khoản tiền trước đó là đã về.",
    ),
  ],
  explanation: t(
    "A headline amount and an end balance say nothing about the availability of cash at an earlier binding date.",
    "Tổng tiền trên đề nghị và số dư cuối không cho biết tại mốc thiếu sớm có tiền dùng được hay chưa.",
  ),
  minutes: 36,
  workshop: true,
});
