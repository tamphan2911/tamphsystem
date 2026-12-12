import { bilingual } from "../economics-sessions";
import { one, type Choice } from "../large-scale-data-analytics/review-builder";
import { independentPractice, readingSection } from "../reading-structure";
import { crowdCourseId, t } from "./model";
import { readingPlatformAccess } from "./platform-access";
import { crowdfundingTheory } from "./theory";
import { passage } from "./transfer";

const historyPassage = passage(
  10,
  "A Brief History of Crowdfunding; Fig. 10.1",
  t(
    "Compare the newspaper appeal for the Statue of Liberty pedestal with the early online services. For each, identify what stayed the same in the contribution and what changed in reaching and coordinating contributors.",
    "So sánh lời kêu gọi qua báo để xây bệ Tượng Nữ thần Tự do với các dịch vụ trực tuyến thời kỳ đầu. Với mỗi trường hợp, xác định điều gì không đổi ở khoản góp và điều gì thay đổi trong cách tiếp cận, phối hợp với người góp.",
  ),
);

const history = bilingual((lang) =>
  [
    readingSection(
      t(
        "What changed when fundraising moved online?",
        "Gọi vốn thay đổi thế nào khi chuyển lên mạng?",
      ),
      t(
        "Raising small amounts from many people predates the internet. The shift online changed the way an organizer could reach people, publish comparable terms and coordinate contributions. A market for funding goes further than displaying a public appeal: it needs a way to join, record an offer or commitment, move money and show what was completed. The financial claim remains separate from the channel. A contribution can still be a donation, reward payment, loan or equity investment whether the offer appears on paper or on a screen.",
        "Huy động nhiều khoản tiền nhỏ từ nhiều người đã có từ trước Internet. Khi chuyển lên mạng, bên tổ chức có thêm cách tiếp cận người góp, công bố điều khoản để dễ so sánh và theo dõi các khoản góp. Một thị trường huy động vốn không chỉ đăng lời kêu gọi: còn phải có cách để người dùng tham gia, ghi nhận đề nghị hoặc cam kết, chuyển tiền và xác nhận giao dịch đã hoàn tất. Quyền lợi tài chính không phụ thuộc vào kênh chào mời. Dù đề nghị nằm trên giấy hay trên màn hình, khoản tiền vẫn có thể là quyên góp, thanh toán để nhận phần thưởng, khoản vay hoặc vốn cổ phần.",
      )[lang],
      lang,
    ),
    readingSection(
      t(
        "Three milestones, three different promises",
        "Ba mốc lịch sử, ba loại cam kết",
      ),
      t(
        "In 1885, Joseph Pulitzer used a newspaper appeal to raise donations for the Statue of Liberty pedestal. Public acknowledgment did not give donors a repayment or ownership claim. In the early 2000s, ArtistShare used an online service to raise money for recordings, with supporters getting access to the finished music rather than a financial return. Zopa, launched in 2005, illustrates a different development: a platform matching people who wanted to lend with people who needed to borrow. The move online did not turn donation into debt. Different contracts and services appeared alongside one another.",
        "Năm 1885, Joseph Pulitzer kêu gọi quyên góp qua báo để xây bệ Tượng Nữ thần Tự do. Việc công bố tên để cảm ơn không cho người góp quyền đòi hoàn tiền hay quyền sở hữu. Đầu những năm 2000, ArtistShare dùng dịch vụ trực tuyến để huy động tiền thu âm; người ủng hộ được nghe sản phẩm hoàn thành chứ không nhận lợi tức. Zopa ra mắt năm 2005 minh họa một hướng khác: nền tảng kết nối người muốn cho vay với người cần vay. Chuyển lên mạng không biến khoản quyên góp thành nợ. Các loại hợp đồng và dịch vụ khác nhau phát triển song song.",
      )[lang],
      lang,
    ),
    readingSection(
      t(
        "What scale can and cannot solve",
        "Mở rộng quy mô giải quyết được gì?",
      ),
      t(
        "Standard terms, searchable offers and shared payment systems can lower the cost of finding and coordinating counterparties. They can also concentrate decisions over visibility, admission, fees and access to records in the platform. More visitors need not mean more usable funds: payment failures, fees and limits on who can participate still matter. The textbook places growth in a broader historical context, including wider internet access and changes after the 2008 financial crisis. That history does not show that every platform replaces banks or that everyone gained equal access.",
        "Điều khoản chuẩn, công cụ tìm kiếm đề nghị và hệ thống thanh toán dùng chung có thể giảm chi phí tìm đối tác và phối hợp. Đổi lại, nền tảng có thể nắm quyền quyết định đề nghị nào được hiển thị, ai được tham gia, thu phí bao nhiêu và ai được xem hồ sơ. Thêm lượt xem chưa chắc có thêm tiền dùng được: thanh toán lỗi, phí và điều kiện tham gia vẫn ảnh hưởng đến kết quả. Giáo trình đặt sự phát triển này trong bối cảnh Internet phổ biến hơn và thị trường thay đổi sau khủng hoảng tài chính 2008. Bối cảnh đó không chứng minh mọi nền tảng đều thay thế ngân hàng hoặc ai cũng được tiếp cận như nhau.",
      )[lang],
      lang,
    ),
    readingSection(
      t("Textbook reading", "Đọc giáo trình"),
      historyPassage[lang],
      lang,
    ),
    independentPractice(
      [
        t(
          "A neighborhood paper and an app both ask for donations to restore a park. The app adds public updates, card payments and a record of each receipt, but promises nothing in return. Name one thing the app changes and one thing it does not.",
          "Một tờ báo khu phố và một ứng dụng đều kêu gọi quyên góp để sửa công viên. Ứng dụng có thông báo công khai, thanh toán thẻ và ghi lại từng khoản thu, nhưng không hứa gì để đổi lại. Nêu một điều ứng dụng thay đổi và một điều vẫn giữ nguyên.",
        ),
        t(
          "The app changes how people find the appeal, pay and verify a receipt. Without a promise of repayment, a reward or ownership, the contribution remains a donation in this scenario. A screen or payment record is not itself a new claim.",
          "Ứng dụng thay đổi cách người góp biết đến lời kêu gọi, chuyển tiền và kiểm tra biên nhận. Vì không có cam kết hoàn tiền, giao phần thưởng hay cấp quyền sở hữu, đây vẫn là khoản quyên góp trong tình huống này. Màn hình và biên nhận không tự tạo ra quyền lợi mới.",
        ),
      ],
      lang,
    ),
  ].join("\n\n"),
);

const access = bilingual((lang) =>
  [
    readingSection(
      t(
        "Visibility, eligibility and access",
        "Khả năng nhìn thấy, điều kiện tham gia và tiếp cận thực tế",
      ),
      t(
        "Open access here means more than an invitation visible to the public. Separate three questions: who can see the offer, who qualifies under the stated rules, and who can complete the steps at a reasonable cost. A public listing can coexist with identity checks, location rules, minimum contributions, upload requirements or limits on supported payment methods. Some conditions are safeguards; others may exclude eligible people without improving the decision. Count who reaches each step before deciding which requirement to change.",
        "Tiếp cận mở ở đây không chỉ là đăng lời mời cho công chúng thấy. Cần tách ba câu hỏi: ai nhìn thấy đề nghị, ai đủ điều kiện theo quy tắc đã nêu và ai có thể hoàn thành các bước với chi phí hợp lý. Trang có thể công khai mà vẫn yêu cầu xác minh danh tính, giới hạn địa bàn, đặt mức góp tối thiểu, yêu cầu tải hồ sơ hoặc chỉ hỗ trợ một số cách thanh toán. Có điều kiện là biện pháp bảo vệ; có điều kiện lại cản người đủ tiêu chuẩn mà không giúp xét duyệt tốt hơn. Hãy đếm ai đi được đến từng bước trước khi quyết định đổi yêu cầu nào.",
      )[lang],
      lang,
    ),
    readingSection(
      t(
        "A common infrastructure with private rules",
        "Hạ tầng dùng chung vẫn có quy tắc riêng",
      ),
      t(
        "A platform supplies shared infrastructure: many campaigns can use the same listing tools, search, identity checks and payment workflow. This can reduce duplication and help small campaigns find contributors. It does not by itself imply shared ownership, public governance, equal visibility or free use. To evaluate a claim that the infrastructure is open, check admission rules, ranking, fees and portability of records separately. For example, a valid identity check and an unnecessarily large file upload are different barriers; removing one need not mean removing the other.",
        "Nền tảng cung cấp hạ tầng dùng chung: nhiều chiến dịch có thể dùng chung công cụ đăng bài, tìm kiếm, xác minh danh tính và quy trình thanh toán. Nhờ vậy bớt việc làm lặp lại và chiến dịch nhỏ dễ tìm người góp hơn. Nhưng dùng chung không có nghĩa cùng sở hữu, cùng có quyền quyết định, được hiển thị ngang nhau hay được dùng miễn phí. Khi đánh giá nền tảng có thực sự mở hay không, hãy xem riêng điều kiện tham gia, cách xếp hạng, phí và khả năng chuyển hồ sơ sang nơi khác. Chẳng hạn, yêu cầu xác minh danh tính hợp lý và yêu cầu tải tệp quá nặng là hai trở ngại khác nhau; sửa cái sau không nhất thiết phải bỏ cái trước.",
      )[lang],
      lang,
    ),
    readingSection(
      t("Textbook reading", "Đọc giáo trình"),
      passage(
        11,
        "Table 11.1 and its discussion of financial services and enabling technology",
        t(
          "Identify a shared technical capability and name the participant step it supports. The access measures below are the course's way of testing whether that step works in practice.",
          "Chọn một chức năng công nghệ dùng chung và xác định nó hỗ trợ bước nào cho người tham gia. Các tỷ lệ dưới đây là cách khóa học kiểm tra bước đó có vận hành tốt trong thực tế không.",
        ),
      )[lang],
      lang,
    ),
  ].join("\n\n"),
);

const prefixed = (
  original: typeof crowdfundingTheory,
  introduction: readonly [string, string],
  explanation: ReturnType<typeof t>,
) => ({
  original,
  replacement: {
    content: `${introduction[0]}\n\n${original.content}`,
    contentVi: `${introduction[1]}\n\n${original.contentVi}`,
    completionCheck: {
      ...original.completionCheck!,
      explanation: explanation[0],
      explanationVi: explanation[1],
    },
  },
});

type Kind = "SECTION_REVIEW" | "MIDTERM" | "FINAL";
type Plan = ReturnType<typeof prefixed> & {
  moduleId: string;
  key: string;
  cases: Record<Kind, Choice>;
};
export const historyAndAccessPlans: readonly Plan[] = [
  {
    ...prefixed(
      crowdfundingTheory,
      history,
      t(
        "The offer determines what a contribution buys or promises. Publishing it online can change who sees it and how payment is handled, but does not make a donation into a loan or a reward into equity.",
        "Điều khoản cho biết người góp được cam kết gì. Đăng trực tuyến có thể thay đổi ai nhìn thấy đề nghị và cách thu tiền, nhưng không biến quyên góp thành khoản vay hay phần thưởng thành cổ phần.",
      ),
    ),
    moduleId: `${crowdCourseId}-crowd-financing-models`,
    key: "online-market-history",
    cases: {
      SECTION_REVIEW: one(
        t(
          "A theater moves its appeal from printed leaflets to a website with trackable receipts. It still promises no goods or payment. What changed?",
          "Một nhà hát chuyển lời kêu gọi từ tờ in lên trang web có thể tra cứu biên nhận. Nhà hát vẫn không hứa giao hàng hay trả tiền. Điều gì thay đổi?",
        ),
        t(
          "How it reaches people and records payments, not the type of contribution.",
          "Cách tiếp cận người góp và ghi nhận thanh toán, không phải loại khoản góp.",
        ),
        t(
          "The donation became a loan.",
          "Khoản quyên góp biến thành khoản vay.",
        ),
        t(
          "A receipt created a share of ownership.",
          "Biên nhận tạo ra quyền sở hữu.",
        ),
        t(
          "The website guaranteed the theater would deliver its program.",
          "Trang web bảo đảm nhà hát sẽ thực hiện chương trình.",
        ),
      ),
      MIDTERM: one(
        t(
          "A platform uses the same payment system for a music pre-order and a repayable loan. What should an analyst compare to explain why the economic risks differ?",
          "Một nền tảng dùng chung hệ thống thanh toán cho đặt trước bản thu âm và cho một khoản vay phải hoàn trả. Cần so điều gì để giải thích vì sao hai giao dịch có rủi ro khác nhau?",
        ),
        t(
          "The fulfillment obligation in one offer and the repayment obligation in the other.",
          "Nghĩa vụ giao sản phẩm ở đề nghị thứ nhất và nghĩa vụ trả nợ ở đề nghị thứ hai.",
        ),
        t(
          "Only which checkout screen they use.",
          "Chỉ màn hình thanh toán được dùng.",
        ),
        t(
          "Only the site traffic on the day of the offer.",
          "Chỉ lượt truy cập trong ngày chào mời.",
        ),
        t(
          "Only the equal currency and payment size.",
          "Chỉ việc dùng cùng đồng tiền và cùng số tiền.",
        ),
      ),
      FINAL: one(
        t(
          "Two markets report rising online capital offers after a credit downturn. One reports pledges and the other reports money actually collected. What is defensible?",
          "Hai thị trường báo số vốn chào qua mạng tăng sau giai đoạn tín dụng khó khăn. Một bên báo tiền cam kết, bên kia báo tiền thực thu. Kết luận nào có căn cứ?",
        ),
        t(
          "Align the measures and time windows before comparing activity; the timing alone does not establish why it rose.",
          "Thống nhất chỉ tiêu và khoảng thời gian trước khi so; chỉ trùng thời điểm chưa xác định được vì sao hoạt động tăng.",
        ),
        t(
          "Pledges and receipts can be compared directly.",
          "Có thể so trực tiếp tiền cam kết với tiền thực thu.",
        ),
        t(
          "The downturn proves the platforms replaced all bank lending.",
          "Giai đoạn khó khăn chứng minh nền tảng thay thế mọi khoản vay ngân hàng.",
        ),
        t(
          "A public listing implies collected cash is already usable.",
          "Đề nghị công khai có nghĩa tiền thực thu đã dùng được.",
        ),
      ),
    },
  },
  {
    ...prefixed(
      readingPlatformAccess,
      access,
      t(
        "Approval among completed applications cannot reveal how many eligible people could not submit. Compare submission among invitees as well as approval among submissions; one denominator cannot answer both questions.",
        "Tỷ lệ duyệt trong số hồ sơ hoàn thành không cho biết có bao nhiêu người đủ điều kiện mà không nộp được. Hãy so cả tỷ lệ nộp trên số được mời và tỷ lệ duyệt trên số đã nộp; mỗi mẫu số trả lời một câu hỏi khác nhau.",
      ),
    ),
    moduleId: `${crowdCourseId}-platforms-and-matching`,
    key: "platform-access-infrastructure",
    cases: {
      SECTION_REVIEW: one(
        t(
          "After a portal adds a large file upload, approval among finished applications is unchanged but fewer eligible users finish. What should the team investigate first?",
          "Sau khi cổng thêm bước tải tệp lớn, tỷ lệ duyệt trong số hồ sơ đã nộp không đổi nhưng ít người đủ điều kiện nộp xong hơn. Nên kiểm tra gì trước?",
        ),
        t(
          "Whether the new upload prevents applicants from reaching review.",
          "Bước tải tệp mới có khiến người nộp không tới được khâu xét hay không.",
        ),
        t(
          "Whether to lower approval standards immediately.",
          "Có cần hạ ngay tiêu chuẩn duyệt hay không.",
        ),
        t(
          "Whether approval among finishers proves universal access.",
          "Tỷ lệ duyệt trong số đã nộp có chứng minh ai cũng tiếp cận được hay không.",
        ),
        t(
          "Whether the listing should simply change its title.",
          "Có nên chỉ đổi tiêu đề trang hay không.",
        ),
      ),
      MIDTERM: one(
        t(
          "A shared checkout lets every organizer accept payments, but the search system hides new campaigns unless they pay an extra charge. Which two dimensions should the audit distinguish?",
          "Công cụ thanh toán dùng chung giúp mọi bên tổ chức nhận tiền, nhưng công cụ tìm kiếm ẩn chiến dịch mới nếu họ không mua thêm dịch vụ. Cần phân biệt hai mặt nào?",
        ),
        t(
          "Access to payment infrastructure and visibility to potential contributors.",
          "Khả năng dùng hệ thống thanh toán và khả năng xuất hiện trước người có thể góp.",
        ),
        t(
          "Logo color and settlement timestamp.",
          "Màu biểu trưng và thời điểm chuyển tiền.",
        ),
        t(
          "Legal ownership and default losses on a loan not present in the case.",
          "Quyền sở hữu và lỗ vỡ nợ của khoản vay không có trong tình huống.",
        ),
        t(
          "The technical ability to receive money and ownership of the platform are the same.",
          "Khả năng nhận tiền và quyền sở hữu nền tảng là một.",
        ),
      ),
      FINAL: one(
        t(
          "Within comparable groups, a simpler form increases submission without changing the identity checks. The policy team wants to know whether participation improved. Which measurement should it start with?",
          "Ở các nhóm tương đương, biểu mẫu đơn giản hơn giúp nhiều người nộp hồ sơ hơn mà không đổi bước xác minh danh tính. Muốn biết khả năng tham gia có cải thiện hay không, nên đo gì trước?",
        ),
        t(
          "Compare completion among all eligible invitees over the same period and report approvals separately.",
          "So tỷ lệ hoàn thành trên toàn bộ người được mời đủ điều kiện trong cùng khoảng thời gian, rồi báo số duyệt riêng.",
        ),
        t(
          "Compare approved applicants only and discard those who never submitted.",
          "Chỉ so người được duyệt và bỏ những người chưa nộp.",
        ),
        t(
          "Count page visits without identifying who was eligible.",
          "Đếm lượt xem mà không xác định ai đủ điều kiện.",
        ),
        t(
          "Use the new approval total alone even if the invitation population doubled.",
          "Chỉ dùng tổng số được duyệt mới dù số người được mời tăng gấp đôi.",
        ),
      ),
    },
  },
];
