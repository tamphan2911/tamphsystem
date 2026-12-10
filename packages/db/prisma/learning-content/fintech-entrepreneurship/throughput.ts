import { fintechLesson, source, sources, t } from "./model";

export const throughput = fintechLesson({
  key: "replace-lost-subscribers-before-counting-growth",
  title: t(
    "Estimate the new buyers needed to offset churn",
    "Ước số khách mới cần có để bù số khách rời đi",
  ),
  concept: t(
    "Customer throughput counts who enters and exits a defined stage per period. Retention measures who stays from a starting eligible group. Churn is the share that leaves that group during the period. For a paid-account target, track new paid starts, retained starting accounts and reactivations separately; the increase in total accounts is not the number of first-time buyers. A rough throughput estimate helps expose an unrealistic target before a detailed forecast.",
    "Dòng khách theo dõi ai vào và rời một bước xác định trong mỗi kỳ. Tỷ lệ giữ chân đo số còn lại từ nhóm đủ điều kiện đầu kỳ; tỷ lệ rời đi đo số rời nhóm trong kỳ. Với mục tiêu số tài khoản trả phí, tách khách lần đầu trả tiền, khách đầu kỳ còn dùng và khách cũ quay lại. Mức tăng tổng tài khoản không phải số khách mới. Ước lượng dòng khách giúp phát hiện sớm mục tiêu khó đạt trước khi lập dự báo chi tiết.",
  ),
  method: t(
    "Write an account bridge: beginning eligible paid accounts minus exits plus first paid starts plus reactivated accounts equals ending paid accounts in this simplified exercise. Do not count reactivations twice. To meet an end-of-period target, subtract retained and reactivated accounts to find the new-paid requirement. Use comparable recent conversion evidence to estimate the eligible reach needed and test a range instead of assuming that one rate applies indefinitely.",
    "Nối số đầu kỳ với cuối kỳ: tài khoản trả phí đủ điều kiện đầu kỳ trừ số rời đi, cộng số trả phí lần đầu và số quay lại. Không đếm khách quay lại hai lần. Muốn đạt mục tiêu cuối kỳ, lấy mục tiêu trừ số giữ được và số quay lại để biết cần bao nhiêu khách mới trả phí. Dùng tỷ lệ chuyển đổi gần đây của nhóm tương đương để ước số cần tiếp cận, thử nhiều mức thay vì cho rằng một tỷ lệ đúng mãi.",
  ),
  worked: t(
    "Sổ Quầy starts with 120 paid shops. Fifteen leave, four previously lapsed shops reactivate, and the target is 135 at month end. Without new buyers it would have 109, so it needs 26 first paid starts, not 15. At a trial conversion rate of one paid start per five distinct eligible shops reached, it would need to reach roughly 130 shops if the rate held. If the channel can only reach 90 like-for-like shops, the plan requires another validated route or a revised target.",
    "Đầu tháng Sổ Quầy có 120 quầy trả phí. Mười lăm quầy rời đi, bốn quầy đã ngừng từ trước quay lại. Mục tiêu cuối tháng là 135. Chưa có khách mới thì cuối tháng còn 109, nên cần 26 quầy trả lần đầu chứ không phải 15. Nếu tỷ lệ thử nghiệm một khách trả lần đầu trên năm quầy đủ điều kiện đã tiếp cận giữ nguyên, cần tiếp cận khoảng 130 quầy. Nếu kênh chỉ tới được 90 quầy tương tự, phải kiểm kênh khác hoặc sửa mục tiêu.",
  ),
  variation: t(
    "A new sign-up that never pays does not contribute to the paid-account bridge. If the newest cohort has not reached its first renewal, do not count its members as retained or churned. Compare like-aged groups before assigning a churn rate.",
    "Đăng ký mới nhưng chưa trả tiền không vào bảng nối tài khoản trả phí. Nếu nhóm mới nhất chưa đến kỳ gia hạn đầu, không tính họ là giữ được hay rời đi. So các nhóm đã qua cùng thời gian sử dụng trước khi gán tỷ lệ rời đi.",
  ),
  practice: [
    t(
      "The beginning group has 96 paying shops; 12 leave and 3 previously lapsed accounts reactivate. The target is 110 at month end. Calculate the first paid starts needed. At conversion rates of 25% and 15% among unique eligible shops reached, how many shops must be reached in each case? Round up and name one thing the simple estimate cannot establish.",
      "Nhóm đầu kỳ có 96 quầy trả phí; 12 quầy rời đi và 3 tài khoản đã ngừng từ trước quay lại. Mục tiêu cuối tháng là 110. Tính số cần trả phí lần đầu. Nếu tỷ lệ chuyển đổi trong số quầy đủ điều kiện không trùng đã tiếp cận là 25% hoặc 15%, mỗi trường hợp cần tiếp cận bao nhiêu quầy? Làm tròn lên và nêu một điều phép tính đơn giản chưa chứng minh.",
    ),
    t(
      "The non-new total is 96 − 12 + 3 = 87; 23 first payers are needed. At 25%, plan for 92 shops; at 15%, 23 ÷ 0.15 ≈ 153.33, so plan for 154. These figures do not prove either conversion rate will hold at a larger scale, that the channel can reach that many distinct shops, or that support can absorb the load.",
      "Chưa tính khách mới thì có 96 − 12 + 3 = 87; cần 23 quầy trả lần đầu. Với 25% cần tiếp cận 92 quầy; với 15%, 23 ÷ 0,15 ≈ 153,33, nên dự kiến 154 quầy. Các số này chưa chứng minh tỷ lệ giữ nguyên ở quy mô lớn, kênh tiếp cận đủ số quầy không trùng, hay bộ phận hỗ trợ đủ sức.",
    ),
  ],
  reading: source(
    sources.viability,
    "Running Lean, chapter 3: Customer Factory and target throughput",
    t(
      "Use the chapter to distinguish new paid starts from the net increase in accounts.",
      "Dựa vào chương để phân biệt số khách mới trả tiền với mức tăng ròng của số tài khoản.",
    ),
  ),
  check: [
    t(
      "A month starts with 80 paying shops, loses 10, and ends with 90. There are no reactivations. How many first-time paying shops were added?",
      "Đầu tháng có 80 quầy trả phí, mất 10 và cuối tháng có 90. Không có quầy cũ quay lại. Đã thêm bao nhiêu quầy trả phí lần đầu?",
    ),
    t(
      "20, because 70 stayed and 20 had to join to reach 90.",
      "20, vì 70 quầy ở lại và cần thêm 20 để đạt 90.",
    ),
    t(
      "10, because the ending total is only 10 higher.",
      "10, vì số cuối kỳ chỉ cao hơn 10.",
    ),
    t(
      "90, because all ending accounts must be new.",
      "90, vì mọi tài khoản cuối kỳ đều phải là mới.",
    ),
  ],
  explanation: t(
    "Use the fixed starting group: 80 − 10 + new = 90. Net growth conceals the replacements needed for churn.",
    "Dùng nhóm đầu kỳ cố định: 80 − 10 + số mới = 90. Tăng ròng che mất số khách mới dùng để bù khách rời đi.",
  ),
  minutes: 21,
});
