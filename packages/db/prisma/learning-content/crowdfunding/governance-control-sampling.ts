import { crowdLesson, t } from "./model";

export const readingGovernanceControlSampling = crowdLesson({
  key: "interpret-control-audit-samples-with-their-selection-weights",
  title: t(
    "A targeted audit finds failures, not necessarily the platform-wide rate",
    "Rà soát có chủ đích tìm ra lỗi nhưng không tự cho tỷ lệ lỗi toàn nền tảng",
  ),
  concept: t(
    "Sampling unusually risky files can help find defects, but the raw sample rate reflects how the files were selected. If a random sample is drawn separately within each group, combine group rates using their population sizes. If reviewers choose the worst cases within each group, even those rates need not represent the group.",
    "Chọn nhiều hồ sơ rủi ro cao giúp tìm sai sót, nhưng tỷ lệ lỗi thô của mẫu chịu ảnh hưởng cách chọn. Nếu lấy mẫu ngẫu nhiên riêng trong mỗi nhóm, gộp các tỷ lệ theo số hồ sơ thật của từng nhóm. Nếu người xét chỉ chọn trường hợp nghiêm trọng nhất trong từng nhóm, tỷ lệ trong mẫu cũng chưa chắc đại diện cho nhóm đó.",
  ),
  method: t(
    "For a fictional week, 40 payouts changed destination and 160 kept their destination. An auditor randomly picks 20 from each group at the same cutoff, using a stated requirement: the record must name the reviewer and contain a valid account confirmation. A failed case has at least one missing required item.",
    "Trong một tuần giả định, có 40 khoản đổi tài khoản nhận và 160 khoản giữ nguyên. Kiểm tra viên lấy ngẫu nhiên 20 khoản mỗi nhóm ở cùng mốc. Hồ sơ phải ghi người xác minh và có xác nhận tài khoản còn hiệu lực. Thiếu ít nhất một mục bắt buộc thì tính là một hồ sơ không đạt.",
  ),
  worked: t(
    "| Group | Population | Reviewed | Failed | Reviewed failure share |\n| --- | ---: | ---: | ---: | ---: |\n| Changed | 40 | 20 | 6 | 30% |\n| Unchanged | 160 | 20 | 2 | 10% |\n\nThe raw sample shows 8 / 40 = 20%. Changed destinations are half the sample but only 40 / 200 = 20% of the population. With random sampling within groups, estimate 40 × 0.30 + 160 × 0.10 = 28 failing files, or 14% overall. This is an estimate, not a census result. Investigate the six confirmed failures regardless of the population estimate.",
    "| Nhóm | Tổng hồ sơ | Đã xét | Không đạt | Tỷ lệ không đạt trong mẫu nhóm |\n| --- | ---: | ---: | ---: | ---: |\n| Đổi tài khoản | 40 | 20 | 6 | 30% |\n| Không đổi | 160 | 20 | 2 | 10% |\n\nTính thô trên mẫu là 8 / 40 = 20%. Nhóm đổi tài khoản chiếm nửa mẫu nhưng chỉ 40 / 200 = 20% số hồ sơ thật. Nhờ lấy ngẫu nhiên trong từng nhóm, có thể ước tính 40 × 0,30 + 160 × 0,10 = 28 hồ sơ không đạt, tức 14% chung. Đây là ước lượng chứ không phải đếm toàn bộ. Sáu trường hợp không đạt đã xác nhận vẫn phải được xử lý, bất kể tỷ lệ chung ước tính là bao nhiêu.",
  ),
  variationTitle: t(
    "An audit estimate cannot fix selection that was not recorded",
    "Không thể sửa việc chọn lệch nếu không biết đã chọn thế nào",
  ),
  variation: t(
    "If a supervisor selected the most suspicious 20 cases rather than sampling randomly in each group, keep the counts as findings for those reviewed. Do not call 14% a probability-based estimate for all payouts. Draw a new random sample or audit all records if the platform needs a defensible overall measurement.",
    "Nếu quản lý chọn 20 ca đáng ngờ nhất thay vì lấy ngẫu nhiên trong mỗi nhóm, chỉ báo số lỗi của các ca đã xem. Không gọi 14% là ước lượng theo xác suất cho mọi khoản chuyển. Muốn đo chung có căn cứ thì lấy mẫu ngẫu nhiên mới hoặc kiểm tra toàn bộ.",
  ),
  practice: [
    t(
      "Next week has 30 changed and 90 unchanged payouts. Random samples of 10 per group show 4 and 1 failing respectively. Calculate the raw and population-weighted estimates, then explain the difference.",
      "Tuần sau có 30 khoản đổi và 90 khoản không đổi. Lấy ngẫu nhiên 10 hồ sơ mỗi nhóm, lần lượt thấy 4 và 1 không đạt. Tính tỷ lệ thô và tỷ lệ ước tính có trọng số, rồi giải thích chênh.",
    ),
    t(
      "The raw sample rate is 5 / 20 = 25%. Weighting gives (30 × 0.40 + 90 × 0.10) / 120 = 17.5%. The audit overrepresented the higher-failure group.",
      "Tỷ lệ thô là 5 / 20 = 25%. Có trọng số: (30 × 0,40 + 90 × 0,10) / 120 = 17,5%. Mẫu có tỷ trọng nhóm nhiều lỗi cao hơn ngoài thực tế.",
    ),
  ],
  check: [
    t(
      "When is a raw sample failure share particularly misleading?",
      "Khi nào tỷ lệ lỗi thô trong mẫu dễ gây hiểu sai nhất?",
    ),
    t(
      "When a high-risk group is deliberately sampled more often than its share of the population.",
      "Khi cố ý lấy nhóm rủi ro cao nhiều hơn tỷ trọng của nhóm trong toàn bộ hồ sơ.",
    ),
    t(
      "When the numerator and denominator refer to the same group.",
      "Khi tử và mẫu cùng thuộc một nhóm.",
    ),
    t(
      "When a verified failure is corrected separately from the estimate.",
      "Khi sửa hồ sơ lỗi đã xác nhận riêng với việc ước lượng.",
    ),
  ],
  minutes: 38,
});
