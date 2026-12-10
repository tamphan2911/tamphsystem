import { crowdLesson, t } from "./model";

const source =
  "https://www.fmg.ac.uk/publications/discussion-papers/platform-competition-two-sided-markets";

export const readingPlatformNetwork = crowdLesson({
  key: "distinguish-network-effects-from-marketplace-growth",
  title: t(
    "Identify which side benefits when the marketplace grows",
    "Xác định bên nào hưởng lợi khi nền tảng có thêm người dùng",
  ),
  concept: t(
    "Foundry is a fictional marketplace where workshops list tool projects and backers select a reward to fund. A cross-side network effect occurs when participation on one side changes the value of joining for the other. A same-side effect occurs within one group. The effect can be positive or negative; a signup is not evidence by itself that a useful interaction took place.",
    "Foundry là nền tảng giả định nơi các xưởng đăng dự án làm dụng cụ và người góp chọn phần thưởng muốn tài trợ. Hiệu ứng mạng chéo phía xảy ra khi một bên có thêm người tham gia, làm thay đổi lợi ích của bên kia. Hiệu ứng cùng phía diễn ra ngay trong một nhóm. Tác động có thể tốt hoặc xấu; thêm tài khoản chưa chứng minh có thêm giao dịch hữu ích.",
  ),
  method: t(
    "Keep the question specific: which group changes, which group experiences the effect, and what outcome measures it? For each scenario below, hold the other changes fixed and test the proposed mechanism separately. These are hypotheses about behavior, not findings from a randomized test.",
    "Nêu rõ nhóm nào thay đổi, nhóm nào chịu tác động, và đo bằng kết quả nào. Với mỗi tình huống, giữ nguyên các điều kiện khác rồi kiểm tra riêng cơ chế được nêu. Đây là giả thuyết về hành vi, chưa phải kết luận từ thử nghiệm ngẫu nhiên.",
  ),
  worked: t(
    "| Change | Group affected | Evidence to look for |\n| --- | --- | --- |\n| More verified workshops in a region | Backers find more eligible projects: positive cross-side effect | More searchers find a relevant listing, holding traffic sources fixed |\n| More suitable backers for the same listings | Workshops find more potential funders: positive cross-side effect | More comparable projects reach a verified backer |\n| Similar workshops crowd the same results page | Workshop visibility may fall: negative same-side effect | Fewer qualified views per incumbent listing even at the same demand |\n| Backers answer each other's product questions | Other backers may decide with less effort: positive same-side effect | Fewer unresolved questions or shorter decision time |\n\nA doubling of workshops and contributions in the same month cannot tell these stories apart. The platform may also have bought advertising or changed its project mix.",
    "| Thay đổi | Bên chịu tác động | Bằng chứng cần tìm |\n| --- | --- | --- |\n| Có thêm xưởng đã xác minh ở một vùng | Người góp có thêm dự án phù hợp: tác động chéo phía tích cực | Nhiều người tìm thấy dự án phù hợp hơn khi giữ nguyên nguồn truy cập |\n| Có thêm người góp phù hợp với cùng danh sách dự án | Xưởng có thêm cơ hội gặp người góp: tác động chéo phía tích cực | Nhiều dự án tương đương tiếp cận được người góp đã xác minh |\n| Nhiều xưởng giống nhau chen trên cùng trang tìm kiếm | Xưởng khó được nhìn thấy hơn: tác động cùng phía tiêu cực | Mỗi dự án cũ ít lượt xem phù hợp hơn dù nhu cầu không đổi |\n| Người góp giải đáp thắc mắc cho nhau | Người góp khác tốn ít công tìm hiểu hơn: tác động cùng phía tích cực | Ít câu hỏi còn bỏ ngỏ hoặc mất ít thời gian quyết định hơn |\n\nNếu số xưởng và số lượt góp cùng tăng gấp đôi trong tháng, chưa thể quy cho một cơ chế cụ thể. Có thể nền tảng mua quảng cáo hoặc đổi cơ cấu dự án.",
  ),
  variationTitle: t(
    "An extra listing can hurt rather than help",
    "Thêm dự án không phải lúc nào cũng có lợi",
  ),
  variation: t(
    "Adding many listings that cannot deliver to the region may make search worse for backers. That is a potentially negative cross-side effect if it changes usefulness for backers, even though the number of public listings rises. Track qualified options and the wait for a real match, not just the size of the catalog.",
    "Đăng thêm nhiều dự án không giao được tới khu vực có thể khiến người góp khó tìm hơn. Nếu việc đó làm giảm lợi ích của người góp, đây có thể là tác động chéo phía tiêu cực dù số dự án công khai tăng. Theo dõi số lựa chọn phù hợp và thời gian tìm được dự án, không chỉ số mục trong danh sách.",
  ),
  practice: [
    t(
      "Foundry adds better filtering while the number of workshops and backers stays fixed. Matches rise. Can that increase alone be called a network effect?",
      "Foundry cải thiện bộ lọc, số xưởng và số người góp giữ nguyên. Số lượt ghép phù hợp tăng. Chỉ từ đó có thể kết luận là hiệu ứng mạng không?",
    ),
    t(
      "No. Better search may improve a fixed marketplace. The evidence does not isolate the effect of participation changing on either side.",
      "Không. Tìm kiếm tốt hơn có thể cải thiện thị trường dù số người không đổi. Kết quả chưa tách được tác động của việc một bên có thêm người tham gia.",
    ),
  ],
  check: [
    t(
      "Which situation suggests a positive cross-side effect for backers?",
      "Tình huống nào gợi ý tác động chéo phía tích cực đối với người góp?",
    ),
    t(
      "Verified workshops add compatible projects, so backers have more relevant choices.",
      "Xưởng đã xác minh đăng thêm dự án phù hợp, giúp người góp có thêm lựa chọn.",
    ),
    t(
      "Existing backers answer questions from other backers.",
      "Người góp hiện tại trả lời câu hỏi cho người góp khác.",
    ),
    t(
      "The platform opens duplicate accounts for the same people.",
      "Nền tảng mở thêm tài khoản trùng cho cùng những người cũ.",
    ),
  ],
  further: t(
    "[Source](" +
      source +
      "): Read the abstract of Rochet and Tirole's working paper for the need to attract both sides. [Source](https://link.springer.com/chapter/10.1007/978-3-030-46309-0_11): In Griffiths's chapter, read the introduction to the FinTech sector framework and identify where a platform that matches funders and organizers fits.",
    "[Source](" +
      source +
      "): Đọc tóm tắt bài của Rochet và Tirole về việc thu hút cả hai phía. [Source](https://link.springer.com/chapter/10.1007/978-3-030-46309-0_11): Trong chương của Griffiths, đọc đoạn giới thiệu khung phân loại FinTech và xác định vị trí của nền tảng kết nối người góp với bên tổ chức. Cả hai bài đọc bằng tiếng Anh.",
  ),
  minutes: 30,
});
