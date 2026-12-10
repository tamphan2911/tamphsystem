import { crowdLesson, t } from "./model";

export const marketplaceExperimentSource =
  "https://business.columbia.edu/sites/default/files-efs/citation_file_upload/holtz-et-al-2024-reducing-interference-bias-in-online-marketplace-experiments-using-cluster-randomization-evidence-from%20%282%29.pdf#page=2";

export const readingPlatformExperiments = crowdLesson({
  key: "design-a-pilot-when-two-groups-share-marketplace-capacity",
  title: t(
    "Could one pilot group take the other group's available slots?",
    "Nhóm thử nghiệm có thể lấy mất suất của nhóm đối chiếu không?",
  ),
  concept: t(
    "An intervention in a marketplace may affect people who were not offered it. If both arms compete for the same stock, the comparison rate can change because of the treatment. This is interference: assigning users at random does not, by itself, guarantee the two arms remain operationally independent.",
    "Can thiệp ở nền tảng có thể ảnh hưởng cả người không được áp dụng. Nếu hai nhóm tranh cùng lượng suất, kết quả nhóm đối chiếu có thể đổi vì can thiệp ở nhóm kia. Đó là ảnh hưởng lan sang nhóm khác: chia người dùng ngẫu nhiên chưa bảo đảm hai nhóm hoạt động độc lập.",
  ),
  method: t(
    "Foundry has 60 kit slots for 120 eligible users in a week. It randomly assigns 60 users to a faster booking flow and 60 to the old flow. Every user wants at most one slot, the same pool serves both arms, and all 60 slots eventually fill. The goal is to know whether the faster flow would improve platform-wide throughput if used by everyone.",
    "Foundry có 60 suất bộ dụng cụ cho 120 người đủ điều kiện trong một tuần. Chia ngẫu nhiên 60 người dùng luồng đặt nhanh và 60 dùng luồng cũ. Mỗi người muốn tối đa một suất, cả hai lấy từ cùng một kho suất và cả 60 suất đều được dùng. Cần biết nếu áp luồng nhanh cho tất cả thì tổng số đơn có ghép được nhiều hơn không.",
  ),
  worked: t(
    "The faster arm gets 42 of its 60 users matched (70%); old flow gets 18 of 60 (30%). The difference is 40 percentage points inside this shared pool, while marketplace throughput remains 60 / 120 = 50%. Because total capacity is binding in the example, this contrast is consistent with faster users taking slots from the old group, not creating any new matches. Do not project 70% to all 120 when the demonstrated cap is 60.",
    "Nhóm luồng nhanh ghép được 42 trên 60 người (70%); luồng cũ 18 trên 60 (30%). Chênh 40 điểm phần trăm trong kho dùng chung, còn tổng ghép của nền tảng vẫn là 60 / 120 = 50%. Vì đã chạm giới hạn năng lực, kết quả có thể chỉ do nhóm đặt nhanh lấy suất trước nhóm cũ, không tạo thêm lượt ghép. Không nhân 70% với cả 120 người khi biết tối đa chỉ có 60 suất.",
  ),
  variationTitle: t(
    "Choose a comparison that matches the rollout question",
    "Chọn thiết kế thử phù hợp câu hỏi triển khai",
  ),
  variation: t(
    "When markets and inventory are operationally distinct, randomize whole local markets or non-overlapping periods rather than individuals sharing slots. Check participants cannot simply switch between markets. Compare market-level matched volume, queue time and access; start with multiple comparable markets, not just one per arm. Clustering can reduce interference but does not guarantee it is absent.",
    "Nếu các khu vực có nguồn suất độc lập, có thể phân bổ ngẫu nhiên theo cả khu hoặc theo các kỳ không chồng lấn thay vì tách cá nhân dùng chung suất. Kiểm tra người tham gia có dễ chuyển qua khu khác không. So tổng ghép, thời gian chờ và khả năng tiếp cận theo từng khu; cần nhiều khu có thể so, không chỉ một khu mỗi nhóm. Chia theo cụm có thể giảm ảnh hưởng lan sang nhóm khác, không bảo đảm xóa hết.",
  ),
  practice: [
    t(
      "In a different test there are 80 slots and two groups of 50. Fast gets 46 matches and old gets 34. Report both group rates and the system rate. State a second measure worth collecting if throughput is capped.",
      "Ở lần thử khác có 80 suất, mỗi nhóm 50 người. Luồng nhanh ghép 46 và luồng cũ ghép 34. Báo tỷ lệ hai nhóm và tỷ lệ toàn hệ thống. Nếu tổng ghép đã chạm giới hạn, nên thu thêm chỉ tiêu nào?",
    ),
    t(
      "Fast is 92%, old is 68%, overall is 80%. Compare waiting time or the share of restricted schedules served under the assigned flows. More speed may still matter for service without increasing the number of matched users.",
      "Luồng nhanh 92%, luồng cũ 68%, chung 80%. Có thể so thời gian chờ hoặc tỷ lệ phục vụ những người có khung giờ hạn chế. Tốc độ vẫn có giá trị phục vụ dù không tăng số người được ghép.",
    ),
  ],
  check: [
    t(
      "Which fact most directly threatens an interpretation as new capacity or new overall matches?",
      "Thông tin nào trực tiếp làm yếu cách hiểu rằng quy trình tạo thêm năng lực hoặc thêm lượt ghép chung?",
    ),
    t(
      "The two groups draw from the same capped stock that was fully allocated.",
      "Hai nhóm dùng chung lượng suất có giới hạn và đã cấp hết.",
    ),
    t("Each user has a stable identifier.", "Mỗi người có mã ổn định."),
    t(
      "The platform records the test start time.",
      "Nền tảng ghi thời điểm bắt đầu thử.",
    ),
  ],
  further: t(
    "Read the abstract and introduction of Holtz et al. on marketplace interference ([Source](" +
      marketplaceExperimentSource +
      ")). Explain how a fee change for some competing listings might affect others, then compare that mechanism to Foundry's fixed supply of slots. Do not copy an effect size between the examples.",
    "Đọc tóm tắt và phần mở đầu nghiên cứu của Holtz và cộng sự về ảnh hưởng giữa các nhóm (tiếng Anh, [Source](" +
      marketplaceExperimentSource +
      ")). Giải thích vì sao đổi phí với một số tin cạnh tranh có thể ảnh hưởng tin khác, rồi so cơ chế đó với số suất cố định của Foundry. Không lấy mức tác động ở nơi này áp cho nơi kia.",
  ),
  minutes: 39,
});
