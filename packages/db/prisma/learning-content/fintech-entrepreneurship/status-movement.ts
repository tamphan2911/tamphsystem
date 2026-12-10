import { fintechLesson, source, sources, t } from "./model";

export const statusMovement = fintechLesson({
  key: "measure-loan-status-movement-with-a-fixed-starting-group",
  title: t(
    "Track which loans recover, worsen, or become unresolved",
    "Theo dõi khoản vay đã hết chậm, xấu đi hay chuyển sang chưa rõ",
  ),
  concept: t(
    "A transition table follows the same accounts from one date to another. Each row is a starting state, and each column is a destination state. The transition rate divides the number moving to a destination by the count in its starting state. A cure here means a loan previously late is verified current at the second date. It is not proof of long-term recovery, and a paid-off, sold, or unresolved loan should not be silently counted as cured.",
    "Bảng chuyển trạng thái theo dõi cùng các khoản vay ở hai ngày. Mỗi hàng là trạng thái ban đầu, mỗi cột là trạng thái sau. Tỷ lệ chuyển lấy số khoản đi đến trạng thái mới chia cho số khoản ở trạng thái ban đầu. Trong bài này, thoát quá hạn nghĩa là khoản từng chậm đã được xác minh không còn quá hạn ở ngày thứ hai. Kết quả đó chưa chứng minh khoản vay đã ổn định lâu dài. Không tự tính khoản đã tất toán, đã chuyển nhượng hoặc chưa rõ là thoát quá hạn.",
  ),
  method: t(
    "Keep the starting IDs and the two cutoff dates. Record confirmed states, missing observations, and exits separately. Check every row adds up to the number present in that starting state. Report movements into lateness and confirmed cures as separate rates. Compare loan counts for transition rates; if you also report money at risk, state the exposure date and use amounts, not counts, for that separate metric.",
    "Giữ danh sách mã ban đầu và hai ngày chốt. Ghi riêng trạng thái đã xác minh, lượt thiếu thông tin và khoản đã ra khỏi nhóm. Kiểm tổng mỗi hàng phải bằng số khoản ở trạng thái ban đầu. Báo riêng tỷ lệ chuyển sang chậm và tỷ lệ đã xác minh hết chậm. Khi tính tỷ lệ chuyển, đếm số khoản. Nếu báo thêm số tiền chịu rủi ro, nêu ngày đo dư nợ và dùng số tiền cho chỉ số riêng đó.",
  ),
  worked: t(
    "On day 30 there are five late loans. On day 60, two are verified current, two still late, and one has unknown status. The confirmed cure rate is 2/5 = 40%; the unknown cannot be silently dropped to report 50%. At the same time, among eight loans initially current, four become late. A positive cure rate can therefore coexist with a rising number of verified late loans: 2 continuing + 4 new = 6, with one old late account still unresolved.",
    "Ngày 30 có năm khoản trả chậm. Ngày 60, hai khoản đã xác minh hết chậm, hai vẫn chậm và một chưa rõ. Tỷ lệ đã xác minh hết chậm là 2/5 = 40%; không được âm thầm bỏ khoản chưa rõ để báo 50%. Đồng thời, trong tám khoản ban đầu không chậm có bốn khoản chuyển sang chậm. Có khoản hết chậm nhưng số khoản chậm đã xác minh vẫn có thể tăng: hai khoản còn chậm cộng bốn khoản mới thành sáu, chưa kể một khoản chậm cũ chưa rõ.",
  ),
  variation: t(
    "If a payment is verified later but received before the second cutoff, correct the relevant report with dates and the reason. If it actually arrived afterward, leave the earlier status intact. Do not change the first row's source population when correcting one destination.",
    "Nếu sau đó mới xác minh được khoản tiền thực ra đã về trước mốc thứ hai, sửa đúng báo cáo và ghi ngày, lý do. Nếu tiền thật sự về sau mốc, giữ nguyên trạng thái cũ. Sửa trạng thái sau của một khoản không làm đổi danh sách ban đầu.",
  ),
  practice: [
    t(
      "On day 30, six loans were late and ten were current. On day 60, late-starting loans split into two current, three late, and one unresolved. Current-starting loans split into seven current, two late, and one repaid in full and closed. Make a two-row transition table. Report the confirmed cure rate, the new-into-late rate among loans originally current, and the number verified late on day 60. Say why fewer verified late loans at day 60 does not prove fewer actual late loans.",
      "Ngày 30 có sáu khoản chậm và mười khoản không chậm. Đến ngày 60, nhóm từng chậm có hai khoản hết chậm, ba vẫn chậm, một chưa rõ. Nhóm từng không chậm có bảy khoản vẫn không chậm, hai chuyển sang chậm, một đã trả hết và đóng khoản vay. Lập bảng chuyển hai hàng. Báo tỷ lệ đã xác minh hết chậm, tỷ lệ mới chuyển sang chậm trong nhóm ban đầu không chậm và số khoản xác minh chậm ngày 60. Giải thích vì sao ít khoản chậm đã xác minh hơn không chứng minh số thực sự chậm đã giảm.",
    ),
    t(
      "Rows Late and Current, with columns Current, Late, Unresolved and Paid/closed: (2, 3, 1, 0) and (7, 2, 0, 1). Confirmed cure is 2/6 ≈ 33.3%; entry into lateness is 2/10 = 20%. Five loans are verified late on day 60. The unresolved loan could also still be late, bringing the count back to six. Do not use the closed loan as a new cure because it did not start in the late group.",
      "Hàng Chậm và Không chậm, các cột Không chậm, Chậm, Chưa rõ, Đã trả hết và đóng: (2, 3, 1, 0) và (7, 2, 0, 1). Đã xác minh hết chậm là 2/6 ≈ 33,3%; mới chuyển sang chậm là 2/10 = 20%. Xác minh năm khoản chậm ngày 60. Khoản chưa rõ có thể vẫn chậm, khi đó cả nhóm có sáu khoản chậm. Không tính khoản đóng là một lượt thoát quá hạn mới vì ban đầu nó không thuộc nhóm chậm.",
    ),
  ],
  reading: source(
    sources.credit,
    "Basel CRI10, paragraphs 10.53–10.56: monitoring changes in credit condition",
    t(
      "Describe how a transition table can reveal which cases need review, without treating the exercise labels as regulatory classifications.",
      "Nêu bảng chuyển có thể chỉ ra hồ sơ nào cần rà thế nào, không coi nhãn trong bài là phân loại pháp lý.",
    ),
  ),
  check: [
    t(
      "Two out of four initially late loans are now verified current; one remains late and one is unresolved. What is the confirmed cure rate?",
      "Hai trong bốn khoản chậm ban đầu đã xác minh hết chậm; một vẫn chậm và một chưa rõ. Tỷ lệ đã xác minh hết chậm là bao nhiêu?",
    ),
    t(
      "2/4 = 50% using all initially late loans.",
      "2/4 = 50%, tính tất cả khoản chậm ban đầu.",
    ),
    t(
      "2/3 because missing outcomes are always removed.",
      "2/3 vì luôn bỏ kết quả chưa rõ.",
    ),
    t(
      "3/4 because an unknown observation counts as cured.",
      "3/4 vì khoản chưa rõ được tính là hết chậm.",
    ),
  ],
  explanation: t(
    "The denominator is the original late group. Unresolved loans stay in that group but cannot add to the confirmed cures.",
    "Mẫu số là nhóm chậm ban đầu. Khoản chưa rõ vẫn ở trong nhóm đó nhưng không được cộng vào số đã xác minh hết chậm.",
  ),
  minutes: 22,
});
