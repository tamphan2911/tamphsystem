import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { bilingual, note } from "../economics-sessions";
import {
  independentPractice,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";
import { t } from "./model";

const chapters = "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_";

function foundation(input: {
  key: string;
  title: Bilingual;
  definition: Bilingual;
  mechanism: Bilingual;
  tradeoffs: Bilingual;
  reading: readonly [chapter: number, passage: Bilingual, task: Bilingual];
  example: Bilingual;
  practice: ReadingPractice;
  check: readonly [Bilingual, Bilingual, Bilingual, Bilingual];
}) {
  const [chapter, passage, task] = input.reading;
  const [question, ...answers] = input.check;
  return note(
    input.key,
    input.title,
    bilingual((lang) =>
      [
        readingSection(
          t("Definition and scope", "Định nghĩa và phạm vi"),
          input.definition[lang],
          lang,
        ),
        readingSection(
          t("Core mechanism", "Cơ chế chính"),
          input.mechanism[lang],
          lang,
        ),
        readingSection(
          t("Advantages and limitations", "Ưu điểm và giới hạn"),
          input.tradeoffs[lang],
          lang,
        ),
        readingSection(
          t("Textbook reading", "Đọc giáo trình"),
          "[Source](" +
            chapters +
            chapter +
            "): " +
            passage[lang] +
            " " +
            task[lang],
          lang,
        ),
        readingSection(
          t("Short illustration", "Ví dụ ngắn"),
          input.example[lang],
          lang,
        ),
        independentPractice(input.practice, lang),
      ].join("\n\n"),
    ),
    question,
    answers,
    { minutes: 29 },
  );
}

export const crowdfundingTheory = foundation({
  key: "theory-crowdfunding-models-and-stakeholders",
  title: t(
    "Crowdfunding: participants, models and tradeoffs",
    "Gọi vốn cộng đồng: các bên, mô hình và ưu nhược điểm",
  ),
  definition: t(
    "Crowdfunding raises money for a stated project or purpose from contributors reached through an open call, usually with an online platform. It describes a way to solicit funding, not a single financial instrument. The fundraiser seeks money and takes on the relevant commitments; the contributors provide funds; the platform connects the parties and may provide screening, payments or other services. A payment processor moving the money does not, by that fact alone, become the organizer or guarantor.",
    "Gọi vốn cộng đồng là huy động tiền cho một dự án hoặc mục đích đã công bố bằng lời kêu gọi rộng rãi, thường qua nền tảng trực tuyến. Đây là cách tiếp cận người góp tiền, không phải tên một công cụ tài chính duy nhất. Bên tổ chức cần vốn và chịu trách nhiệm về cam kết; người góp cấp tiền; nền tảng kết nối hai bên và có thể sàng lọc hồ sơ, hỗ trợ thanh toán hoặc cung cấp dịch vụ khác. Đơn vị xử lý thanh toán không vì chuyển tiền hộ mà trở thành bên tổ chức hay bên bảo lãnh.",
  ),
  mechanism: t(
    "The type of claim and the rule for collecting money are separate dimensions. Classify the offer by what the contributor can expect under its terms. Then ask when a pledge becomes an actual charge and who must deliver or repay.\n\n| Model | What is promised | Main obligation of the fundraiser |\n| --- | --- | --- |\n| Donation | No material reward or financial return | Use the funds consistently with the stated purpose and terms |\n| Reward | A nonfinancial benefit, often a product or service | Deliver the stated benefit under the offer's terms |\n| Lending | A contractual claim to scheduled repayment | Service the debt; failure to pay remains possible |\n| Equity | An ownership interest with specified rights | Respect those rights; a fixed repayment is not implied |\n\nCampaign preparation, collection and fulfillment are different stages. Public visibility can start before funds are collected, and successful collection can occur before delivery.",
    "Quyền lợi người góp và điều kiện thu tiền là hai chuyện khác nhau. Trước tiên xếp loại theo điều người góp có quyền nhận theo cam kết. Sau đó mới hỏi lúc nào nền tảng thu tiền và bên nào phải giao hàng hoặc trả nợ.\n\n| Mô hình | Điều được cam kết | Nghĩa vụ chính của bên gọi vốn |\n| --- | --- | --- |\n| Ủng hộ | Không hứa quà có giá trị vật chất hay lợi tức | Dùng tiền đúng mục đích và điều khoản đã nêu |\n| Nhận phần thưởng | Lợi ích không bằng tiền, thường là hàng hóa hay dịch vụ | Cung cấp phần thưởng theo cam kết |\n| Cho vay | Quyền yêu cầu bên vay hoàn trả theo lịch | Trả nợ theo hợp đồng; vẫn có rủi ro không trả được |\n| Góp vốn cổ phần | Phần sở hữu với các quyền cụ thể | Tôn trọng các quyền đó; không mặc nhiên hứa hoàn trả một số tiền cố định |\n\nChuẩn bị chiến dịch, thu tiền và thực hiện cam kết là các giai đoạn khác nhau. Công chúng có thể xem chiến dịch trước khi nền tảng thu tiền, và thu đủ không có nghĩa đã giao xong.",
  ),
  tradeoffs: t(
    "An open call can broaden access and attract feedback. A reward offer can also test willingness to pay, but only among those reached under that offer; it does not establish market-wide demand. Donations avoid scheduled financial repayment but depend on trust and clarity of purpose. Loans can preserve ownership but create dated payments. Equity can bring in capital without scheduled debt service, but founders give up part of the ownership and the investor may have no easy way to sell. Assess the form against the project rather than assuming it is cheaper than conventional finance.",
    "Kêu gọi rộng rãi có thể tiếp cận thêm người góp và thu được phản hồi. Gói phần thưởng còn giúp kiểm tra mức sẵn lòng trả của nhóm đã tiếp cận, nhưng không đại diện cho cả thị trường. Ủng hộ không phát sinh kỳ trả nợ nhưng cần uy tín và mục đích rõ. Vay có thể giữ nguyên tỷ lệ sở hữu nhưng phải trả đúng kỳ. Phát hành cổ phần có thể huy động vốn mà không trả nợ định kỳ, đổi lại người sáng lập chia sẻ quyền sở hữu và người mua có thể khó bán lại. Chọn theo nhu cầu dự án, không mặc định cách nào cũng rẻ hơn vốn truyền thống.",
  ),
  reading: [
    1,
    t(
      "Chapter 1, “Crowdfunding Stakeholders” and “The Crowdfunding Process.”",
      "Chương 1, phần các bên tham gia và quy trình gọi vốn (tiếng Anh).",
    ),
    t(
      "Compare who does what before, during and after funding.",
      "Lập bảng ghi từng bên làm gì trước, trong và sau đợt huy động.",
    ),
  ],
  example: t(
    "A pledge for one book and a loan of the same amount can both be solicited online. The first creates a delivery commitment; the second creates a repayment claim. A threshold attached to both offers does not make their claims the same.",
    "Cam kết góp để nhận một cuốn sách và khoản cho vay cùng số tiền đều có thể đăng trực tuyến. Một bên phải giao sách, một bên phải trả nợ. Gắn cùng điều kiện đạt mốc thu tiền không làm hai quyền lợi giống nhau.",
  ),
  practice: [
    t(
      "Can an equity offer both have a funding threshold and give no promise to repay a fixed amount? Explain.",
      "Một đợt chào bán cổ phần có thể đặt mốc huy động mà không hứa trả lại số tiền cố định không? Giải thích.",
    ),
    t(
      "Yes. The threshold governs whether the offer closes; the equity terms govern ownership once issued.",
      "Có. Mốc huy động quyết định có hoàn tất đợt chào bán không; điều khoản cổ phần quyết định quyền sở hữu sau phát hành.",
    ),
  ],
  check: [
    t(
      "Which fact best classifies a crowdfunding offer?",
      "Dựa chủ yếu vào đâu để phân loại hình thức gọi vốn?",
    ),
    t(
      "The rights and obligations in the offer.",
      "Quyền lợi và nghĩa vụ ghi trong đề nghị.",
    ),
    t(
      "The font and placement of the campaign target.",
      "Kiểu chữ và vị trí hiển thị mục tiêu.",
    ),
    t("The fact that payment is made online.", "Việc thanh toán qua mạng."),
  ],
});

export const marketplaceTheory = foundation({
  key: "theory-two-sided-platforms-and-intermediation",
  title: t(
    "Two-sided platforms: matching, participation and fees",
    "Nền tảng hai phía: ghép giao dịch, tham gia và phí",
  ),
  definition: t(
    "A two-sided platform facilitates interactions between distinct groups whose participation affects the value others get from joining. In crowdfunding, organizers and contributors are two such groups. A platform is not necessarily a reseller buying goods on its own account or a lender advancing its own capital. Identify the service it provides and the contract that assigns risk.",
    "Nền tảng hai phía giúp hai nhóm khác vai trò gặp và giao dịch với nhau. Việc một nhóm tham gia ảnh hưởng đến lợi ích của nhóm kia khi dùng nền tảng. Trong gọi vốn, hai nhóm đó là bên tổ chức và người góp. Nền tảng không nhất thiết mua đứt bán lại hay bỏ vốn của mình ra cho vay. Cần xác định dịch vụ họ thực hiện và hợp đồng quy định ai chịu rủi ro.",
  ),
  mechanism: t(
    "A cross-side network effect occurs when participation on one side changes the value of joining for the other. More relevant campaigns can help contributors find a better match; more interested contributors can attract organizers. A same-side effect occurs within a group, for example when campaigns compete for a limited amount of attention. The number of accounts is not proof of either effect. Quality, eligibility, capacity and the ability to use multiple platforms all matter.\n\nPlatform economics distinguishes the total fee from who is charged which share. Even at the same total charge per completed transaction, the side paying more may participate less. A simple operational sequence separates discovery, eligibility, matching, payment collection and later payout.",
    "Hiệu ứng mạng chéo phía xảy ra khi mức tham gia của một nhóm làm đổi lợi ích của nhóm kia. Thêm chiến dịch phù hợp giúp người góp dễ tìm dự án; thêm người góp quan tâm có thể thu hút bên tổ chức. Hiệu ứng cùng phía xảy ra trong cùng một nhóm, chẳng hạn nhiều chiến dịch cùng tranh sự chú ý có hạn. Số tài khoản chưa chứng minh có hiệu ứng nào. Còn phải xét chất lượng, điều kiện tham gia, năng lực đáp ứng và khả năng dùng nhiều nền tảng.\n\nKinh tế học nền tảng phân biệt tổng phí với phần phí thu của từng phía. Ngay cả khi tổng phí mỗi giao dịch hoàn tất không đổi, phía phải chịu nhiều hơn có thể giảm tham gia. Khi đo hoạt động, tách tìm thấy nhau, đủ điều kiện, ghép giao dịch, thực thu và chuyển tiền về sau.",
  ),
  tradeoffs: t(
    "Intermediation can lower search costs and standardize documents and settlement. It also adds fees, dependence on platform rules, and possible bottlenecks. More supply can improve choice but overload a review team or bury good offers. More matched orders need not increase cash settled if checkout is the constraint. Select an outcome matching the mechanism being tested, not just the largest dashboard count.",
    "Vai trò trung gian có thể giảm công tìm kiếm và giúp chuẩn hóa chứng từ, thanh toán. Đổi lại có thêm phí, phụ thuộc quy chế nền tảng và có thể nghẽn ở vài khâu. Thêm dự án giúp có nhiều lựa chọn nhưng cũng có thể làm nhóm duyệt quá tải hoặc khiến đề nghị tốt khó được thấy. Ghép thêm đơn chưa chắc thu được thêm tiền nếu đang vướng bước thanh toán. Chọn chỉ tiêu đúng với cơ chế cần kiểm tra, không chỉ lấy số lớn nhất trên bảng theo dõi.",
  ),
  reading: [
    11,
    t(
      "Chapter 11, Table 11.1 and its discussion of financial service areas and enabling technology.",
      "Chương 11, Bảng 11.1 và phần phân biệt nhóm dịch vụ tài chính với công nghệ hỗ trợ (tiếng Anh).",
    ),
    t(
      "Identify one funding service and one technology; explain why using that technology does not identify who supplies capital.",
      "Chỉ ra một dịch vụ huy động vốn và một công nghệ; giải thích vì sao nhìn công nghệ chưa biết ai bỏ vốn.",
    ),
  ],
  example: t(
    "A platform has 30 eligible matches but just 20 successful payments. Counting 30 as collections confuses an operational match with actual money moving.",
    "Nền tảng ghép được 30 lượt đủ điều kiện nhưng chỉ thu thành công 20. Gọi cả 30 là đã thu tiền tức nhầm lượt ghép với giao dịch tiền đã xảy ra.",
  ),
  practice: [
    t(
      "More eligible campaigns improve contributors' options but make organizers compete harder for views. Identify the two effects.",
      "Thêm chiến dịch đủ điều kiện giúp người góp có thêm lựa chọn nhưng làm các bên tổ chức cạnh tranh lượt xem. Gọi tên hai hiệu ứng.",
    ),
    t(
      "The first is a positive cross-side effect for contributors. The second is a negative same-side effect among organizers.",
      "Hiệu ứng đầu là tác động chéo phía có lợi cho người góp. Hiệu ứng sau là tác động cùng phía bất lợi giữa các bên tổ chức.",
    ),
  ],
  check: [
    t(
      "Which outcome best measures a checkout improvement?",
      "Chỉ tiêu nào sát nhất khi đánh giá cải tiến bước thanh toán?",
    ),
    t(
      "The share of eligible matched orders that settle within the same window.",
      "Tỷ lệ đơn đã ghép đủ điều kiện được thực thu trong cùng khoảng theo dõi.",
    ),
    t("Total registered organizers.", "Tổng số bên tổ chức đã đăng ký."),
    t(
      "Listed projects across every platform, including duplicates.",
      "Tổng tin đăng trên mọi nền tảng, kể cả tin trùng.",
    ),
  ],
});

export const lendingTheory = foundation({
  key: "theory-debt-equity-and-risk",
  title: t(
    "Debt and equity: claims, returns and risk",
    "Nợ và vốn cổ phần: quyền lợi, sinh lời và rủi ro",
  ),
  definition: t(
    "Debt gives the lender a contractual claim to repayment. Principal is the amount advanced or still outstanding; interest is the charge for using that money under the contract. Equity gives investors ownership rights. Ordinary shareholders in the simplified model receive what remains after other claims at liquidation, if anything remains. A dividend is a distribution to shareholders, not an installment that repays debt.",
    "Nợ cho bên cho vay quyền yêu cầu hoàn trả theo hợp đồng. Gốc là số tiền đã cho vay hoặc phần còn nợ; lãi là khoản tính khi sử dụng vốn theo điều khoản. Cổ phần cho nhà đầu tư quyền sở hữu. Trong mô hình đơn giản, khi thanh lý, cổ đông phổ thông nhận phần còn lại sau khi trả các nghĩa vụ đứng trước, nếu còn. Cổ tức là khoản phân phối cho cổ đông, không phải một kỳ trả nợ.",
  ),
  mechanism: t(
    "Trace amounts and dates in both directions. A loan starts with disbursement and later payments of principal, interest or fees; if repayment fails, recoveries may arrive later and be smaller. A quoted interest rate is not the lender's realized return or the borrower's total cost when fees, collection, or dates differ. With newly issued equity, the company receives the subscription money and the ownership denominator grows. A resale of existing shares can change who owns them without providing any new money to the company.",
    "Theo dõi số tiền và ngày thu chi ở cả hai phía. Khoản vay bắt đầu khi giải ngân rồi mới đến kỳ trả gốc, lãi hoặc phí. Nếu không trả đúng hợp đồng, tiền thu hồi có thể ít hơn và về sau. Khi có phí, tiền thu không đủ hoặc ngày về khác lịch, lãi suất công bố không phải tỷ suất bên cho vay thực nhận hay tổng chi phí bên vay. Phát hành cổ phần mới đem tiền về công ty và làm tăng tổng số cổ phần dùng để tính tỷ lệ sở hữu. Bán cổ phần cũ có thể đổi chủ sở hữu mà không đem thêm tiền về công ty.",
  ),
  tradeoffs: t(
    "A debt offer can preserve founder ownership and specify payment dates; that schedule can strain a borrower with uneven receipts. Equity has no ordinary debt calendar but dilutes the holders who do not participate, and investors may face an uncertain exit. Diversifying across borrowers can reduce dependence on one borrower, not on a shock they all share. A platform may evaluate or service loans without absorbing losses; read who bears credit risk separately from who handles payments.",
    "Vay có thể giữ nguyên tỷ lệ sở hữu của người sáng lập và có lịch trả rõ ràng; chính lịch đó có thể gây thiếu tiền nếu bên vay thu không đều. Phát hành cổ phần không có lịch trả nợ như khoản vay nhưng làm giảm tỷ lệ của người không mua thêm, và nhà đầu tư có thể khó bán lại. Chia vốn cho nhiều người vay giúp bớt phụ thuộc vào từng người, không xóa rủi ro nếu tất cả cùng chịu một cú sốc. Nền tảng có thể thẩm định hoặc quản lý khoản vay mà không gánh lỗ. Đọc riêng điều khoản về bên chịu rủi ro và bên xử lý thanh toán.",
  ),
  reading: [
    5,
    t(
      "Chapter 5, “Equity Crowdfunding Principles,” Figure 5.2.",
      "Chương 5, phần nguyên lý gọi vốn cổ phần, Hình 5.2 (tiếng Anh).",
    ),
    t(
      "Find the stages before and after an equity offer closes. At which stage would you verify that shares were issued, not just pledged for?",
      "Tách các bước trước và sau khi kết thúc chào bán. Ở bước nào cần xác minh đã phát hành cổ phần, thay vì chỉ có đăng ký mua?",
    ),
  ],
  example: t(
    "A loan promises repayment of 11 on 10 advanced. A share investor also puts in 10, but receives no promise to get 11 back. Even if both eventually receive 11, the claims and intervening risks are different.",
    "Một khoản vay hứa trả 11 trên số tiền vay 10. Người mua cổ phần cũng bỏ ra 10 nhưng không được hứa nhận lại 11. Dù cuối cùng cả hai cùng nhận 11 thì quyền lợi và rủi ro trong thời gian chờ vẫn khác.",
  ),
  practice: [
    t(
      "A loan is arranged by a platform and funded by investors. Which document would you check before stating the platform covers losses?",
      "Nền tảng thu xếp khoản vay, nhà đầu tư cấp vốn. Cần xem văn bản nào trước khi nói nền tảng gánh lỗ?",
    ),
    t(
      "Check the agreement for an explicit guarantee, who provides it and what it covers. Payment and servicing records alone do not show a guarantee.",
      "Xem thỏa thuận có cam kết bảo lãnh rõ ràng không, do ai cấp và bảo lãnh phần nào. Hồ sơ chuyển tiền và theo dõi khoản vay không đủ để chứng minh có bảo lãnh.",
    ),
  ],
  check: [
    t(
      "Which transaction can fund the company directly?",
      "Giao dịch nào có thể đưa vốn trực tiếp vào công ty?",
    ),
    t(
      "A subscription for newly issued shares.",
      "Mua cổ phần do công ty phát hành mới.",
    ),
    t(
      "A resale between two existing investors.",
      "Mua bán lại giữa hai nhà đầu tư hiện hữu.",
    ),
    t(
      "An increase in the number of people viewing the offer.",
      "Số người xem đề nghị tăng.",
    ),
  ],
});

export const governanceTheory = foundation({
  key: "theory-governance-accountability-and-control-design",
  title: t(
    "Governance, incentives and internal controls",
    "Quản trị, động cơ và kiểm soát nội bộ",
  ),
  definition: t(
    "Governance assigns authority and accountability: who sets rules, who decides, whose interests are affected, and who checks the decision. An internal control is an action or condition designed to reduce a stated risk. An audit trail records what happened, when it happened and who authorized or verified it. A conflict of interest arises when a second interest could impair someone's judgment; it is not proof that the judgment was improper.",
    "Quản trị phân định quyền và trách nhiệm: ai đặt quy tắc, ai quyết định, quyền lợi của ai bị ảnh hưởng, và ai kiểm tra quyết định. Kiểm soát nội bộ là một bước hoặc điều kiện nhằm giảm một rủi ro cụ thể. Dấu vết kiểm tra ghi việc gì xảy ra, vào lúc nào, ai duyệt hoặc xác minh. Xung đột lợi ích xuất hiện khi một lợi ích khác có thể làm lệch nhận định của người quyết định; điều đó chưa chứng minh họ đã quyết sai.",
  ),
  mechanism: t(
    "Name the risk, then design the control and the evidence by which a reviewer can tell it worked. A preventive control stops an action until a condition is met. A detective control identifies an issue after or during processing. A corrective step addresses the detected issue and checks whether it recurs. Separating preparation and approval reduces reliance on one person only if the approver is independent, sees the relevant evidence and can refuse. Reconciliation compares independently recorded amounts and documents timing differences instead of assuming every difference is wrongdoing.",
    "Gọi tên rủi ro trước, rồi thiết kế bước kiểm soát và xác định chứng từ cho thấy bước đó đã làm đúng. Kiểm soát phòng ngừa chặn thao tác cho đến khi đủ điều kiện. Kiểm soát phát hiện tìm sai lệch trong hoặc sau khi xử lý. Bước khắc phục xử lý sai lệch đã thấy và xem lỗi có lặp lại không. Tách người lập và người duyệt chỉ giảm lệ thuộc vào một người nếu người duyệt độc lập, thấy chứng từ cần thiết và có quyền từ chối. Đối chiếu so các số được ghi từ nguồn độc lập, giải thích khoản khác thời điểm thay vì coi mọi chênh lệch là sai phạm.",
  ),
  tradeoffs: t(
    "A pause can prevent an unauthorized payment but also delay funds owed to an organizer. Broader access can speed review but reveal data the reviewer does not need. Pick controls proportionate to the risk, document exceptions and distinguish a platform rule from the contract and applicable public law. A second signature is weak if both signers rely on the same unchecked record or share the same incentive.",
    "Tạm dừng có thể ngăn chi sai thẩm quyền nhưng cũng có thể làm chậm tiền đáng lẽ bên tổ chức được nhận. Mở rộng quyền xem giúp duyệt nhanh hơn nhưng có thể lộ dữ liệu người duyệt không cần. Chọn bước kiểm soát tương xứng với rủi ro, lưu lý do ngoại lệ và phân biệt quy chế nền tảng với hợp đồng, quy định pháp luật. Chữ ký thứ hai ít giá trị nếu cả hai cùng dựa vào một chứng từ chưa kiểm hoặc có chung động cơ.",
  ),
  reading: [
    8,
    t(
      "Chapter 8, “Mapping Ethical Considerations in Crowdfunding,” especially Table 8.1.",
      "Chương 8, phần hệ thống hóa vấn đề đạo đức trong gọi vốn, nhất là Bảng 8.1 (tiếng Anh).",
    ),
    t(
      "Choose a platform-level risk and describe the person affected, a possible control, and a way to verify it operated.",
      "Chọn một rủi ro ở nền tảng. Nêu ai bị ảnh hưởng, một bước kiểm soát phù hợp và bằng chứng bước đó đã được thực hiện.",
    ),
  ],
  example: t(
    "Require an independent destination check before a payout, then compare the outflow to the approved register after processing. The first step is preventive; the second is detective. Neither can show that the underlying product was delivered unless that evidence is examined separately.",
    "Yêu cầu kiểm tra độc lập tài khoản nhận trước khi chi, rồi đối chiếu tiền ra với danh sách đã duyệt sau khi chuyển. Bước đầu phòng ngừa, bước sau phát hiện. Cả hai chưa chứng minh hàng đã giao nếu không kiểm riêng chứng từ giao hàng.",
  ),
  practice: [
    t(
      "A reviewer discloses that they own the proposed supplier. Has the independence risk been removed? Name one response.",
      "Người duyệt khai báo mình sở hữu nhà cung cấp được đề xuất. Rủi ro thiếu độc lập đã hết chưa? Nêu một cách xử lý.",
    ),
    t(
      "No. Assign the decision to an independent reviewer who can inspect the original documents and record or refuse approval.",
      "Chưa. Giao cho người độc lập có thể kiểm tra chứng từ gốc, ghi quyết định phê duyệt hoặc từ chối.",
    ),
  ],
  check: [
    t(
      "What does a reconciliation directly establish if the records agree?",
      "Khi hai nguồn khớp nhau, đối chiếu trực tiếp cho biết gì?",
    ),
    t(
      "The compared amounts agree under the stated scope and cutoff.",
      "Các số được so khớp nhau trong phạm vi và mốc chốt đã nêu.",
    ),
    t(
      "No conflict of interest exists anywhere.",
      "Không có xung đột lợi ích ở bất kỳ khâu nào.",
    ),
    t(
      "All future transfers can be approved without evidence.",
      "Mọi khoản chuyển về sau đều được duyệt không cần chứng từ.",
    ),
  ],
});

export const evidenceTheory = foundation({
  key: "theory-description-prediction-and-policy-evidence",
  title: t(
    "Evidence: describe, predict or estimate an effect",
    "Bằng chứng: mô tả, dự báo hay ước lượng tác động",
  ),
  definition: t(
    "A descriptive measure summarizes something observed. A prediction estimates an unknown outcome using information available at the time of use. Causal evaluation asks what would change if a policy were applied instead of an alternative. These are different questions even when they concern the same outcome, such as on-time delivery.",
    "Chỉ tiêu mô tả tóm tắt dữ liệu đã quan sát. Dự báo ước tính một kết quả chưa biết bằng thông tin có sẵn lúc sử dụng. Đánh giá nhân quả hỏi kết quả sẽ thay đổi thế nào nếu áp dụng một chính sách thay cho phương án khác. Ba câu hỏi khác nhau dù đều nói đến cùng một kết quả, chẳng hạn giao hàng đúng hạn.",
  ),
  mechanism: t(
    "| Goal | What to define first | What makes the answer useful |\n| --- | --- | --- |\n| Describe | Unit, population, period and denominator | Comparable coverage and clear treatment of unknown outcomes |\n| Predict | Target, prediction time and available inputs | Performance on later or independent observations; no information from the future |\n| Estimate an effect | Intervention, alternative and affected population | A credible comparison for what would happen without the intervention |\n\nThe unobserved alternative is the counterfactual. A single campaign cannot be observed both with and without the same policy in the same circumstances. Study design supplies a comparison; a historical association alone does not.",
    "| Mục đích | Cần xác định trước | Khi nào câu trả lời hữu ích? |\n| --- | --- | --- |\n| Mô tả | Đơn vị, nhóm cần xét, thời kỳ và mẫu số | Phạm vi quan sát so được, ghi rõ cách xử lý kết quả chưa biết |\n| Dự báo | Kết quả cần dự báo, mốc dự báo và đầu vào có sẵn | Kiểm tra trên dữ liệu về sau hoặc tập độc lập, không lấy thông tin từ tương lai |\n| Ước lượng tác động | Can thiệp, phương án thay thế và nhóm chịu tác động | Có căn cứ để so với điều có thể xảy ra nếu không can thiệp |\n\nKết quả nếu chọn phương án còn lại là phản thực tế. Không thể quan sát cùng một chiến dịch vừa áp dụng vừa không áp dụng một chính sách trong cùng hoàn cảnh. Thiết kế nghiên cứu tạo cơ sở so sánh; một mối liên hệ trong dữ liệu cũ tự nó không làm được việc đó.",
  ),
  tradeoffs: t(
    "Totals reveal scale but can be dominated by large campaigns. Rates help compare groups, but can mislead when eligibility and follow-up differ. A useful prediction can prioritize scarce review time but cannot show contacting flagged people improves results. A well planned comparison can tell more about a policy but takes time and may apply only to the groups and conditions studied. Networks describe connections under a stated definition; shared backers do not by themselves identify influence.",
    "Tổng số cho biết quy mô nhưng có thể bị vài chiến dịch lớn chi phối. Tỷ lệ giúp so nhóm, nhưng dễ hiểu sai khi điều kiện tham gia và thời gian theo dõi khác nhau. Dự báo tốt có thể giúp ưu tiên giờ rà soát có hạn, nhưng chưa cho biết liên hệ người bị cảnh báo có cải thiện kết quả không. Phép so thiết kế tốt giúp hiểu chính sách hơn nhưng mất thời gian và có thể chỉ đúng với nhóm, điều kiện đã nghiên cứu. Mạng lưới mô tả liên kết theo định nghĩa đã chọn; chung người góp chưa chứng minh bên nào gây ảnh hưởng cho bên kia.",
  ),
  reading: [
    3,
    t(
      "Chapter 3, Figures 3.1 and 3.2 on historical worldwide volume.",
      "Chương 3, Hình 3.1 và 3.2 về quy mô huy động toàn cầu trong quá khứ (tiếng Anh).",
    ),
    t(
      "For each figure record the time period, currency and coverage. Explain why neither figure identifies the effect of a platform policy.",
      "Ghi giai đoạn, đơn vị tiền và phạm vi cho từng hình. Giải thích vì sao không hình nào chỉ ra tác động của một quy chế nền tảng.",
    ),
  ],
  example: t(
    "Past delivery dates describe lateness. A launch-time feature could predict future lateness. To test whether reminders reduce lateness requires a comparison of outcomes under reminder and no-reminder policies.",
    "Ngày giao trong quá khứ dùng để mô tả việc giao trễ. Dữ liệu biết lúc mở chiến dịch có thể dùng dự báo giao trễ về sau. Muốn biết nhắc lịch có làm giảm giao trễ không cần so kết quả giữa chính sách có và không nhắc.",
  ),
  practice: [
    t(
      "A review model finds 12 of the 15 late cases. Does this show the follow-up prevented 12 late deliveries?",
      "Mô hình rà soát tìm được 12 trong 15 ca giao trễ. Có thể nói liên hệ đã ngăn được 12 ca giao trễ không?",
    ),
    t(
      "No. It describes detection on that cohort. Prevented cases require a defined intervention and a credible comparison for what would happen without it.",
      "Không. Số đó đo khả năng phát hiện trên nhóm đã xét. Muốn đo số ca tránh được phải xác định can thiệp và có căn cứ so với tình huống không can thiệp.",
    ),
  ],
  check: [
    t(
      "Which task is causal rather than predictive?",
      "Nhiệm vụ nào là đánh giá nhân quả, không phải dự báo?",
    ),
    t(
      "Estimate how reminders change on-time delivery compared with no reminders.",
      "Ước lượng nhắc lịch làm đổi tỷ lệ giao đúng hạn thế nào so với không nhắc.",
    ),
    t(
      "Rank campaigns by estimated risk of late delivery.",
      "Xếp chiến dịch theo rủi ro giao trễ ước tính.",
    ),
    t(
      "Count deliveries already completed this month.",
      "Đếm số đơn đã giao trong tháng này.",
    ),
  ],
});
