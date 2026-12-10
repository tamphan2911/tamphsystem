import { baLesson, t } from "./model";

export const changeAdoption = [
  baLesson({
    key: "phase-rollout-using-cohort-specific-readiness",
    title: t(
      "Set readiness criteria for each release group",
      "Đặt điều kiện sẵn sàng riêng cho từng nhóm triển khai",
    ),
    minutes: 27,
    concept: t(
      "A phased rollout applies the new process to selected groups while others continue under an approved baseline. Readiness means the staff, information, rules and recovery path needed by a group are in place. A pass in one group is not automatic evidence for another.",
      "Triển khai từng đợt cho một số nhóm dùng cách mới, các nhóm còn lại vẫn theo bản đã duyệt. Sẵn sàng nghĩa là nhóm có đủ người, thông tin, quy tắc và cách khôi phục cần thiết. Một nhóm đạt chưa chứng minh nhóm khác đã sẵn sàng.",
    ),
    method: t(
      "List each group, its owner, operational inputs, guardrails, readiness evidence and pause trigger. Identify groups that share a queue or staff. Set the scope of the next decision before examining pilot results.",
      "Ghi từng nhóm, người phụ trách, đầu vào vận hành, điều kiện bắt buộc, bằng chứng sẵn sàng và dấu hiệu dừng. Xác định các nhóm dùng chung hàng chờ hay nhân viên. Chốt phạm vi quyết định tiếp theo trước khi xem kết quả thử.",
    ),
    worked: t(
      "River's weekday counter can trial v6: its roster has two trained reviewers and its fallback was rehearsed. The evening channel has only one reviewer; remote intake uses a different evidence source that was not checked. The service owner may authorize the weekday cohort alone. The evening staffing requirement and remote verification remain open, even if the weekday trial is successful.",
      "Quầy ngày thường của River đủ điều kiện thử v6: có hai người xét đã tập huấn và diễn thử phương án dự phòng. Ca tối chỉ có một người xét; kênh từ xa dùng nguồn bằng chứng khác chưa kiểm. Người phụ trách có thể chỉ duyệt đợt thử ngày thường. Yêu cầu nhân sự ca tối và kiểm nguồn từ xa vẫn chưa chốt, kể cả nếu thử ngày thường đạt.",
    ),
    variation: t(
      "If both cohorts use one downstream queue, even a small release can affect the other group. Monitor both, or isolate capacity as an approved precondition.",
      "Nếu hai nhóm dùng chung hàng ở khâu sau, thử phạm vi nhỏ vẫn ảnh hưởng nhóm kia. Theo dõi cả hai hoặc tách công suất làm điều kiện trước khi thử.",
    ),
    practice: [
      t(
        "The weekend team has trained staff but no authority to use the fallback register. Can it join the next phase?",
        "Đội cuối tuần đã tập huấn nhưng chưa có quyền dùng sổ dự phòng. Có đưa vào đợt sau không?",
      ),
      t(
        "No while fallback access is a mandatory condition. Obtain and verify permission or keep that cohort on the existing route.",
        "Chưa, nếu quyền dùng sổ dự phòng là bắt buộc. Xin cấp và kiểm quyền hoặc giữ nhóm này ở luồng hiện tại.",
      ),
    ],
    check: [
      t(
        "What can a readiness pass for one shift justify?",
        "Một ca đạt điều kiện sẵn sàng đủ căn cứ cho việc gì?",
      ),
      t(
        "A decision within the scope of that shift and the evidence checked.",
        "Quyết định trong phạm vi ca đó và phần bằng chứng đã kiểm.",
      ),
      t("Automatic approval for all shifts.", "Tự duyệt cho mọi ca."),
      t("Deleting the older approved process.", "Xóa quy trình cũ đã duyệt."),
    ],
  }),
  baLesson({
    key: "distinguish-available-from-adopted-in-the-release-review",
    title: t(
      "Check whether a released process is actually being used",
      "Kiểm quy trình đã mở có được dùng thật không",
    ),
    minutes: 28,
    concept: t(
      "Availability means a route can be used. Adoption means eligible actors actually use it under the agreed definition. Completion measures the result after use. These measures require different denominators, and a low adoption ratio does not by itself tell why people stayed on the old route.",
      "Có sẵn nghĩa là người dùng có thể dùng luồng mới. Mức sử dụng thực tế cho biết người đủ điều kiện thật sự dùng theo định nghĩa đã chốt. Hoàn tất đo kết quả sau khi dùng. Ba phép đo có mẫu số khác nhau; ít người dùng chưa cho biết vì sao họ ở lại luồng cũ.",
    ),
    method: t(
      "Record who was eligible and had an opportunity, who actually used the route and who completed with a verified outcome. Keep the trial window fixed. Check access, awareness and ability to change over before blaming resistance.",
      "Ghi ai đủ điều kiện và có cơ hội dùng, ai thực sự dùng, ai hoàn thành có kết quả xác minh được. Giữ cùng kỳ thử. Kiểm quyền truy cập, việc được thông báo và khả năng chuyển luồng trước khi quy cho người dùng không chịu đổi.",
    ),
    worked: t(
      "River exposes a new route to 48 of 60 eligible claims because the remaining 12 arrive after the new window closes. Of the 48 with access, 30 use it; 24 complete by cutoff on that route. Reach is 48/60; use among those who had access is 30/48; completion among route users is 24/30. The 12 ineligible for this window did not reject the route.",
      "River mở luồng mới cho 48 trong 60 hồ sơ đủ điều kiện; 12 hồ sơ còn lại đến sau khung giờ có luồng mới. Trong 48 hồ sơ tiếp cận được, 30 dùng và 24 xong tại mốc chốt trên luồng đó. Tiếp cận 48/60; dùng trong số tiếp cận được 30/48; hoàn tất trong số đã dùng 24/30. Mười hai hồ sơ ngoài khung thử không phải nhóm đã từ chối luồng mới.",
    ),
    variation: t(
      "Counting only people who completed can hide those blocked by the interface. Report non-use and unsuccessful use separately before choosing a correction.",
      "Chỉ đếm người đã làm xong có thể bỏ sót người vướng giao diện. Báo riêng không dùng và dùng nhưng chưa xong trước khi chọn cách sửa.",
    ),
    practice: [
      t(
        "Out of 40 eligible cases, 32 receive access, 16 try the new route and 12 complete. What does 50% represent?",
        "Trong 40 hồ sơ đủ điều kiện, 32 được tiếp cận, 16 thử luồng mới và 12 xong. Tỷ lệ 50% nói về điều gì?",
      ),
      t(
        "It is use among those with access (16/32). Reach is 32/40 and completion among users is 12/16; don't label one measure as another.",
        "Là tỷ lệ dùng trong nhóm tiếp cận được (16/32). Tiếp cận là 32/40, hoàn tất trong số đã dùng là 12/16; không đổi tên chỉ số.",
      ),
    ],
    check: [
      t(
        "What should be checked before attributing non-use to preference?",
        "Trước khi nói không dùng vì không thích, cần kiểm gì?",
      ),
      t(
        "Whether the person had real access and knew how to use the new route.",
        "Người đó có truy cập được thật và biết cách dùng luồng mới không.",
      ),
      t(
        "Only whether the new route was deployed.",
        "Chỉ xem luồng mới đã được triển khai chưa.",
      ),
      t(
        "Only whether successful users approved the colors.",
        "Chỉ hỏi người làm xong có thích màu không.",
      ),
    ],
  }),
];
