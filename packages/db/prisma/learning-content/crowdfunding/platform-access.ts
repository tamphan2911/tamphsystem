import { crowdLesson, t } from "./model";

export const readingPlatformAccess = crowdLesson({
  key: "measure-access-before-and-after-application",
  title: t(
    "A public listing is not the same as practical access",
    "Trang công khai chưa bảo đảm ai cũng tham gia được",
  ),
  concept: t(
    "An open page makes an offer visible, but participation still depends on who can apply, finish the steps, and meet stated requirements. A high approval rate among people who finish can hide a barrier before submission. Compare rates at each transition before changing eligibility standards.",
    "Trang công khai giúp mọi người thấy lời mời. Khả năng tham gia còn phụ thuộc vào việc họ có nộp được hồ sơ, hoàn thành các bước và đáp ứng điều kiện hay không. Tỷ lệ duyệt cao trong nhóm đã nộp xong có thể che một rào cản trước đó. Hãy so tỷ lệ qua từng bước trước khi đổi tiêu chuẩn xét duyệt.",
  ),
  method: t(
    "Foundry counted 100 distinct eligible prospective organizers in each of two outreach groups. Over the same 14 days, it recorded who finished an application and who was approved by a common review deadline. Duplicate drafts are excluded. Use approval per completed application to describe review and approval per invited organizer to describe access from the initial population.",
    "Foundry đếm 100 bên tổ chức tiềm năng đủ điều kiện vào mỗi nhóm tiếp cận. Trong cùng 14 ngày, ghi ai hoàn thành hồ sơ và ai được duyệt trước hạn xét chung. Không tính trùng bản nháp. Dùng số duyệt trên số hồ sơ hoàn thành để mô tả khâu xét; dùng số duyệt trên số được mời để mô tả khả năng đi tới cuối quy trình.",
  ),
  worked: t(
    "| Group | Invited | Completed | Approved | Approved / completed | Approved / invited |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Assisted sign-up | 100 | 80 | 60 | 75% | 60% |\n| Self-service mobile | 100 | 40 | 32 | 80% | 32% |\n\nMobile shows a higher approval rate among completed applications but a lower rate among all invited. Its completion rate is 40% versus 80% for assisted sign-up. Review which step fails, such as a large upload over a weak connection, before changing the decision criteria. Group membership was not randomized; the rates locate a gap, not the effect of technical assistance.",
    "| Nhóm | Được mời | Hoàn thành hồ sơ | Được duyệt | Duyệt / hoàn thành | Duyệt / được mời |\n| --- | ---: | ---: | ---: | ---: | ---: |\n| Có người hỗ trợ | 100 | 80 | 60 | 75% | 60% |\n| Tự đăng ký trên điện thoại | 100 | 40 | 32 | 80% | 32% |\n\nNhóm dùng điện thoại có tỷ lệ được duyệt cao hơn trong số đã hoàn thành nhưng thấp hơn nếu tính trên toàn bộ số được mời. Tỷ lệ hoàn thành là 40%, so với 80% ở nhóm có hỗ trợ. Hãy kiểm tra người nộp vướng bước nào, chẳng hạn tải tệp lớn khi mạng yếu, trước khi đổi tiêu chí duyệt. Hai nhóm không được chia ngẫu nhiên; các tỷ lệ cho thấy chỗ chênh, không đo được tác động của hỗ trợ.",
  ),
  variationTitle: t(
    "Look at absolute counts as well as percentages",
    "Xem cả số hồ sơ, không chỉ nhìn tỷ lệ",
  ),
  variation: t(
    "In a later comparable group of 100 mobile invitees, 60 finish and 42 are approved. Approval among completed drops from 80% to 70%, yet approval per invitee rises from 32% to 42%. Do not call the process worse on the first percentage alone. Check case mix, help usage and the same decision deadline.",
    "Ở nhóm điện thoại sau, cũng có 100 người được mời, 60 hoàn thành và 42 được duyệt. Duyệt trên số hoàn thành giảm từ 80% xuống 70%, nhưng duyệt trên số được mời tăng từ 32% lên 42%. Không nên kết luận quy trình tệ hơn chỉ dựa vào tỷ lệ thứ nhất. Kiểm tra thành phần hồ sơ, mức dùng trợ giúp và hạn xét có giống nhau không.",
  ),
  practice: [
    t(
      "A third route invites 120 organizers, of whom 72 complete and 54 are approved. Calculate completion, approval among completed and approval among invited. Which rate would you use to compare access from first contact?",
      "Kênh thứ ba mời 120 bên tổ chức, 72 hoàn thành và 54 được duyệt. Tính tỷ lệ hoàn thành, duyệt trên hồ sơ hoàn thành và duyệt trên số được mời. Khi so khả năng tiếp cận từ lúc được mời, dùng tỷ lệ nào?",
    ),
    t(
      "Completion is 72 / 120 = 60%; review approval is 54 / 72 = 75%; access from invitation is 54 / 120 = 45%. Use 45% for the last question and report the other rates to show where differences arise.",
      "Hoàn thành là 72 / 120 = 60%; duyệt trên hồ sơ hoàn thành là 54 / 72 = 75%; duyệt trên số được mời là 54 / 120 = 45%. Dùng 45% cho câu hỏi cuối, báo thêm hai tỷ lệ kia để thấy chênh lệch nằm ở bước nào.",
    ),
  ],
  check: [
    t(
      "What would a dashboard miss by showing only approval among completed applications?",
      "Nếu bảng chỉ hiện tỷ lệ duyệt trong nhóm đã nộp xong, sẽ bỏ sót điều gì?",
    ),
    t(
      "A submission barrier that prevented eligible people from reaching review.",
      "Rào cản nộp khiến người đủ điều kiện không tới được bước xét.",
    ),
    t(
      "The headcount of approved applications among completed ones is always zero.",
      "Số được duyệt trong nhóm hoàn thành luôn bằng không.",
    ),
    t(
      "How much the accepted campaigns spent delivering rewards.",
      "Các chiến dịch được duyệt đã chi bao nhiêu tiền để giao phần thưởng.",
    ),
  ],
  minutes: 34,
});
