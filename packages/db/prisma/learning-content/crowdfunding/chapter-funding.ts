import { chapter, crowdChapter, topic } from "./chapter-path";
import { t } from "./model";

const models = chapter(2, "Crowdfunding Models: A Typology and model choice");
const context = chapter(11, "The FinTech I/O framework, Tables 11.1 and 11.2");

export const fundingChapter = crowdChapter({
  key: "crowd-financing-models",
  title: t(
    "Crowdfunding models and campaign rules",
    "Mô hình gọi vốn và quy tắc chiến dịch",
  ),
  existingFoundation: "theory-crowdfunding-models-and-stakeholders",
  map: t(
    "Follow Chapter 2: classify what a contribution buys first, then compare how the campaign releases funds. Use the existing overview to connect each party's role to the contract before moving to budgets, pre-orders and delivery.",
    "Theo chương 2: trước hết phân loại quyền lợi đi kèm khoản góp, sau đó so sánh điều kiện để chiến dịch nhận tiền. Dùng bài tổng quan để nối vai trò của từng bên với cam kết trong hợp đồng, rồi mới học ngân sách, đặt trước và giao hàng.",
  ),
  concepts: [
    topic(
      "classifying-contributor-rights",
      t(
        "Classify crowdfunding by the contributor's rights",
        "Phân loại gọi vốn theo quyền lợi của người góp",
      ),
      models,
      t(
        "Compare the claims in Table 2.1 before using the model-choice frameworks.",
        "So sánh quyền lợi trong Bảng 2.1 trước khi đọc khung chọn mô hình.",
      ),
      t(
        "A crowdfunding model describes the exchange between a fundraiser and contributors. A donation has no promised financial return or material reward, though funds may be restricted to a stated purpose. In a reward campaign the organizer promises a product or other benefit. A lending contract creates a claim for repayment. Equity confers a share of ownership with rights defined by its terms.",
        "Mô hình gọi vốn mô tả bên huy động và người góp trao đổi với nhau điều gì. Khoản quyên góp không kèm cam kết hoàn vốn, sinh lời hay nhận quà có giá trị, nhưng có thể chỉ được dùng cho mục đích đã nêu. Với mô hình phần thưởng, bên huy động hứa giao sản phẩm hoặc quyền lợi khác. Hợp đồng vay xác lập quyền đòi nợ. Góp vốn cổ phần đem lại phần sở hữu với các quyền do điều khoản quy định.",
      ),
      t(
        "Read the obligation rather than the label. Goods promised after a campaign depend on the organizer's ability to deliver. Debt usually specifies payment dates and may have priority over equity; it can still default. Equity can participate in upside after other claims, but dividends, resale and a specific payoff are not assured. Hybrids can create more than one obligation.",
        "Hãy đọc nghĩa vụ phải thực hiện, đừng chỉ nhìn tên. Hàng được hứa giao sau chiến dịch phụ thuộc khả năng thực hiện của bên huy động. Khoản vay thường có lịch trả và có thể được ưu tiên hơn cổ phần, nhưng vẫn có thể vỡ nợ. Cổ phần có thể hưởng phần giá trị tăng thêm sau khi đáp ứng các quyền đòi ưu tiên, nhưng không bảo đảm cổ tức, khả năng bán lại hay mức sinh lời cụ thể. Mô hình kết hợp có thể tạo nhiều nghĩa vụ cùng lúc.",
      ),
      t(
        "Classifying the claim tells you what to investigate, not whether it will be fulfilled. Test whether the project can deliver the promised benefit, meet repayment dates or support the ownership terms. The book also addresses variants such as invoice trading; do not classify every appeal for money as a donation or every financial claim as equity.",
        "Phân loại quyền lợi giúp xác định điều cần kiểm tra chứ không khẳng định cam kết sẽ được thực hiện. Cần xét dự án có đủ khả năng giao phần thưởng, trả đúng lịch hay thực hiện điều khoản về sở hữu không. Sách còn đề cập các dạng như giao dịch khoản phải thu từ hóa đơn; không phải mọi lời kêu gọi góp tiền đều là quyên góp và không phải mọi quyền lợi tài chính đều là cổ phần.",
      ),
    ),
    topic(
      "threshold-release-and-delivery",
      t(
        "Funding thresholds, money collected, and feasibility",
        "Ngưỡng gọi vốn, tiền thực thu và tính khả thi",
      ),
      models,
      t(
        "Read the distinction between all-or-nothing and take-it-all, then revisit the choice framework for organizations.",
        "Đọc phần phân biệt chỉ nhận tiền khi đạt ngưỡng với nhận số tiền huy động được dù không đạt ngưỡng; sau đó xem lại khung chọn mô hình cho tổ chức.",
      ),
      t(
        "The claim defines what contributors can expect; the funding rule defines when the campaign can receive funds. An all-or-nothing rule makes funding conditional on the stated threshold. Under a keep-it-all rule, missing the goal does not by itself prevent disbursement. Neither rule specifies the amount already collected or the resources still available for fulfillment.",
        "Quyền lợi cho biết người góp được nhận gì; quy tắc gọi vốn cho biết khi nào chiến dịch được nhận tiền. Với quy tắc chỉ nhận khi đạt ngưỡng, số tiền được giải ngân phụ thuộc vào việc đạt mức tối thiểu đã công bố. Với quy tắc nhận phần huy động được, không đạt mục tiêu chưa đủ để chặn giải ngân. Hai quy tắc đều không cho biết đã thu được bao nhiêu hoặc còn bao nhiêu nguồn lực để thực hiện cam kết.",
      ),
      t(
        "Track pledged, collected, and usable funds separately. A pledge may expire or fail to settle. Fees, refunds, restricted contributions, and committed costs affect what is usable. An indivisible project may need enough net resources to deliver at all; a divisible project can sometimes deliver a smaller, clearly specified scope.",
        "Theo dõi riêng tiền cam kết, tiền thực thu và tiền có thể sử dụng. Cam kết có thể hết hiệu lực hoặc thanh toán không thành công. Phí, hoàn tiền, khoản góp có mục đích ràng buộc và chi phí đã cam kết ảnh hưởng đến phần tiền dùng được. Dự án không thể chia nhỏ có thể cần đủ nguồn lực ròng mới làm được; dự án chia nhỏ được đôi khi có thể thực hiện một phạm vi hẹp hơn đã nêu rõ.",
      ),
      t(
        "Passing the platform's threshold does not establish a business break-even point. Likewise, a missed goal need not imply zero social benefit from a scalable donation project. Conclusions depend on collection terms, restrictions, and the cost and timing of the smallest feasible scope.",
        "Đạt ngưỡng của nền tảng không chứng minh dự án đã hòa vốn. Ngược lại, không đạt mục tiêu không nhất thiết đồng nghĩa với không tạo ra lợi ích xã hội nếu dự án quyên góp có thể thu nhỏ phạm vi. Kết luận phụ thuộc điều kiện thu tiền, ràng buộc sử dụng, chi phí và thời hạn của phần việc nhỏ nhất có thể làm được.",
      ),
    ),
  ],
  review: [
    [
      t(
        "A campaign offers a product and a share of the business to the same backer. Which obligation should the analyst record?",
        "Một chiến dịch hứa giao sản phẩm và cấp cổ phần cho cùng người góp. Cần ghi nhận nghĩa vụ nào?",
      ),
      t(
        "Record both. The product is a delivery obligation; the share is governed by the ownership terms. Neither cancels the other.",
        "Ghi cả hai. Sản phẩm là nghĩa vụ giao hàng, còn cổ phần đi theo điều khoản về sở hữu. Nghĩa vụ này không làm mất nghĩa vụ kia.",
      ),
    ],
    [
      t(
        "Why does an all-or-nothing goal not guarantee that the first batch can be delivered?",
        "Vì sao đạt ngưỡng gọi vốn chưa bảo đảm giao được lô hàng đầu tiên?",
      ),
      t(
        "The threshold may be based on headline pledges. Settlement, fees, refunds, restrictions and production capacity can still leave insufficient resources or time.",
        "Ngưỡng có thể tính theo tổng cam kết công bố. Sau khi thanh toán, trừ phí, hoàn tiền, xét hạn chế sử dụng và năng lực sản xuất, dự án vẫn có thể thiếu tiền hoặc không kịp tiến độ.",
      ),
    ],
    [
      t(
        "An equipment grant can fund the purchase but not training. Does receiving it close the funding gap for both?",
        "Khoản tài trợ được dùng mua thiết bị nhưng không được chi đào tạo. Nhận tài trợ có bù được khoản thiếu cho cả hai việc không?",
      ),
      t(
        "No. It covers only the eligible purchase amount. Assess the training budget independently using unrestricted or training-eligible funds.",
        "Không. Khoản này chỉ bù được phần chi mua thiết bị đủ điều kiện. Phải xét ngân sách đào tạo riêng, dùng tiền không bị ràng buộc hoặc khoản được phép chi đào tạo.",
      ),
    ],
    [
      t(
        "What project characteristic can make keeping partial funds defensible?",
        "Khi nào việc giữ phần tiền đã huy động dù chưa đạt mục tiêu có thể hợp lý?",
      ),
      t(
        "The project can deliver useful work at smaller scale, and backers clearly know what receiving less money will change. An all-or-nothing threshold can be better when the commitment cannot be divided.",
        "Khi dự án vẫn làm được phần việc có ích ở quy mô nhỏ hơn và người góp biết rõ thiếu vốn sẽ thay đổi cam kết ra sao. Nếu nghĩa vụ không thể chia nhỏ, điều kiện chỉ nhận tiền khi đạt ngưỡng có thể phù hợp hơn.",
      ),
    ],
  ],
  followUp: t(
    "In Table 2.1, compare the rights in reward and lending models. Then use the organization model-choice framework to explain what could rule each one out. These are original practice questions; the assigned book is a research collection, not an exercise book.",
    "Dùng Bảng 2.1 để so quyền lợi trong mô hình phần thưởng và cho vay. Sau đó dùng khung chọn mô hình cho tổ chức để giải thích điều gì có thể khiến từng mô hình không phù hợp. Bộ câu hỏi trên do khóa học biên soạn; sách là tuyển tập nghiên cứu, không có bộ bài tập cuối chương tương ứng.",
  ),
});

export const platformChapter = crowdChapter({
  key: "platforms-and-matching",
  title: t(
    "Platform services, participation, and matching",
    "Dịch vụ nền tảng, sự tham gia và ghép giao dịch",
  ),
  existingFoundation: "theory-two-sided-platforms-and-intermediation",
  map: t(
    "Use Chapter 11 to separate the financial service from the technology, and Chapter 2 to classify what is exchanged. Then distinguish network participation, compatible offers and settled transactions before auditing a marketplace.",
    "Dùng chương 11 để phân biệt dịch vụ tài chính với công nghệ và chương 2 để xác định các bên trao đổi gì. Sau đó phân biệt người tham gia, đề nghị có thể khớp và giao dịch đã hoàn tất trước khi kiểm tra một thị trường.",
  ),
  concepts: [
    topic(
      "platform-service-and-technology",
      t(
        "Financial services and their enabling technology",
        "Dịch vụ tài chính và công nghệ hỗ trợ",
      ),
      context,
      t(
        "Compare the service-domain columns with the technology categories in Table 11.1.",
        "So sánh các cột về nhóm dịch vụ với các nhóm công nghệ trong Bảng 11.1.",
      ),
      t(
        "A financial service describes the economic function delivered to a participant: raising funds, lending, investing, or moving money. A technical capability describes how some part is delivered. An online identity check or matching system can support several services without defining any one of them.",
        "Dịch vụ tài chính là chức năng kinh tế mà người tham gia nhận được, như huy động vốn, cho vay, đầu tư hoặc chuyển tiền. Năng lực công nghệ là cách thực hiện một phần chức năng đó. Kiểm tra danh tính trực tuyến hoặc công cụ ghép giao dịch có thể hỗ trợ nhiều dịch vụ mà không quyết định nền tảng đang cung cấp dịch vụ nào.",
      ),
      t(
        "Trace three roles separately: who provides the money, who owes the obligation, and who administers or moves the money. A marketplace may connect independent funders and fundraisers and still supply screening or settlement support. A lender that uses its own funds assumes an exposure that a pure intermediary does not take by definition.",
        "Xác định riêng ba vai trò: ai cấp tiền, ai chịu nghĩa vụ và ai quản lý hoặc chuyển tiền. Nền tảng có thể kết nối các bên độc lập, đồng thời hỗ trợ thẩm định hoặc thanh toán. Đơn vị dùng vốn của chính mình để cho vay chịu rủi ro tín dụng mà bên chỉ kết nối không mặc nhiên gánh chịu.",
      ),
      t(
        "The service classification does not assign legal responsibility by itself. One firm may act in more than one role, and a payment processor may be separate. The relevant evidence is the contract and the actual movement of money, not the app's branding.",
        "Cách phân loại dịch vụ không tự xác định trách nhiệm pháp lý. Một đơn vị có thể giữ nhiều vai trò, còn bên xử lý thanh toán có thể là bên thứ ba. Căn cứ cần đọc là hợp đồng và dòng tiền thực tế, không phải cách ứng dụng tự giới thiệu.",
      ),
    ),
    topic(
      "participation-compatible-matches-and-settlement",
      t(
        "Participation, compatible matches, and settled trades",
        "Tham gia, ghép cặp phù hợp và giao dịch hoàn tất",
      ),
      models,
      t(
        "Use the introduction's intermediary functions as context. The matching and conversion distinctions below extend that account.",
        "Đọc phần mở đầu về chức năng trung gian. Các phân biệt dưới đây về ghép cặp và tỷ lệ chuyển đổi là phần mở rộng của khóa học.",
      ),
      t(
        "In a two-sided market one group's participation can change the value to the other. A compatible match is narrower: the requester and provider satisfy the relevant quantity, timing, price and eligibility constraints. Settlement is later evidence that the promised exchange actually completed.",
        "Trong thị trường hai phía, mức tham gia của một nhóm có thể làm thay đổi lợi ích của nhóm còn lại. Ghép cặp phù hợp là khái niệm hẹp hơn: bên có nhu cầu và bên cung cấp đáp ứng được yêu cầu về lượng, thời điểm, giá và điều kiện tham gia. Giao dịch hoàn tất cần bằng chứng sau đó cho thấy trao đổi đã thực sự diễn ra.",
      ),
      t(
        "Extra listings may widen choice if they are available and compatible. Duplicate, expired or unreachable offers do not create the same opportunity. For each rate name the starting group, the event counted in the numerator, and the period allowed for reaching it.",
        "Có thêm đề nghị có thể mở rộng lựa chọn nếu chúng vẫn khả dụng và đáp ứng điều kiện. Đề nghị trùng, hết hạn hoặc không thể tiếp cận không đem lại cơ hội tương đương. Khi nêu một tỷ lệ, hãy chỉ rõ nhóm ban đầu, sự kiện được tính ở tử số và khoảng thời gian cho phép sự kiện xảy ra.",
      ),
      t(
        "A fall in the share reaching settlement can come from changes in who applied, a match constraint, or a later payment failure. Increasing participation is therefore not equivalent to fixing a bottleneck. Measure outcomes at each distinct transition before attributing a result to a network effect.",
        "Tỷ lệ giao dịch hoàn tất giảm có thể do cơ cấu người đăng ký đổi, điều kiện ghép cặp bị siết hoặc thanh toán thất bại ở bước sau. Thu hút thêm người tham gia không đồng nghĩa với xử lý được điểm nghẽn. Cần đo kết quả ở từng bước trước khi quy thay đổi cho hiệu ứng mạng lưới.",
      ),
    ),
  ],
  review: [
    [
      t(
        "Two apps use the same matching software. Why can one face lending losses while the other does not hold the loans?",
        "Hai ứng dụng dùng cùng phần mềm ghép cặp. Vì sao một bên có thể chịu tổn thất cho vay còn bên kia không nắm giữ khoản vay?",
      ),
      t(
        "The software does not specify ownership of the claim. Check which organization actually contributes principal and bears unpaid balances under the contract.",
        "Phần mềm không quyết định ai nắm quyền đòi nợ. Xem tổ chức nào thực sự bỏ vốn gốc và chịu phần dư nợ không thu hồi được theo hợp đồng.",
      ),
    ],
    [
      t(
        "The same eligible campaign lists on two platforms. What should be counted to measure distinct choices rather than display activity?",
        "Một chiến dịch đủ điều kiện xuất hiện trên hai nền tảng. Muốn đo số phương án lựa chọn thực sự thay vì số lượt hiển thị, cần đếm gì?",
      ),
      t(
        "Count distinct campaigns available to the participant under the stated conditions. Retain both listings only for a separate channel-exposure measure.",
        "Đếm số chiến dịch khác nhau mà người tham gia có thể tiếp cận trong các điều kiện đang xét. Chỉ giữ cả hai lượt đăng khi đo mức xuất hiện theo kênh.",
      ),
    ],
    [
      t(
        "Matches are stable but completion fell. Which observations distinguish a matching problem from a later failure?",
        "Số ghép cặp không đổi nhưng giao dịch hoàn tất giảm. Cần xem gì để phân biệt vấn đề ghép cặp với lỗi xảy ra sau đó?",
      ),
      t(
        "Compare compatible matches with confirmed payments for the same cohort and cutoff. A larger gap at settlement points to a later loss; check pending and failed states before naming its cause.",
        "So số cặp phù hợp với số thanh toán đã xác nhận trong cùng nhóm và đến cùng thời điểm chốt. Khoảng cách lớn hơn ở bước thanh toán cho thấy vấn đề phát sinh sau ghép cặp; xem trạng thái chờ hay thất bại trước khi kết luận nguyên nhân.",
      ),
    ],
    [
      t(
        "Do more providers prove a positive network effect for requesters?",
        "Có thêm bên cung cấp có chứng minh người có nhu cầu được hưởng hiệu ứng mạng lưới tích cực không?",
      ),
      t(
        "No. Extra providers must change useful choice or outcomes for requesters. Check compatibility, capacity, and other changes before attributing a result to participation.",
        "Không. Bên cung cấp mới phải làm thay đổi lựa chọn hữu ích hoặc kết quả của người có nhu cầu. Kiểm tra khả năng đáp ứng, công suất và các thay đổi khác trước khi quy kết cho mức tham gia.",
      ),
    ],
  ],
  followUp: t(
    "Choose two rows or cells in the Chapter 11 framework. For each, name the service, the technology, and what extra evidence is needed to identify who bears risk.",
    "Chọn hai mục trong khung ở chương 11. Với mỗi mục, nêu dịch vụ, công nghệ và bằng chứng cần thêm để biết bên nào chịu rủi ro.",
  ),
});
