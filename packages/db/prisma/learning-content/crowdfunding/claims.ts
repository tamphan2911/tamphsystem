import { crowdLesson, crowdModelsSource, t } from "./model";

export const readingClaims = crowdLesson({
  key: "read-the-claim-behind-a-crowd-contribution",
  title: t(
    "Read the promise behind a contribution",
    "Đọc cam kết đi kèm khoản góp vốn",
  ),
  concept: t(
    "A crowdfunding page connects a project with many potential contributors. The word backer does not tell you what each contributor gets. Read the written promise before deciding whether the contribution is a donation, a payment for a reward, a loan, or an investment in ownership.",
    "Trang gọi vốn đưa dự án đến với nhiều người có thể góp tiền. Chỉ gọi họ là người ủng hộ thì chưa biết họ được gì. Hãy đọc cam kết bằng văn bản trước khi xếp khoản tiền vào nhóm ủng hộ, nhận phần thưởng, cho vay hay mua cổ phần.",
  ),
  method: t(
    "A fictional repair workshop needs tooling for its first batch. It drafts four independent offers, each asking one person for 1 million VND. In each, identify what the workshop must provide, whether any money is promised back, and what can go wrong. Do not combine the four offers or infer a guarantee from the platform's name. These are teaching contracts, not a determination of their legal classification in a real market.",
    "Một xưởng sửa chữa giả định cần làm khuôn cho lô sản phẩm đầu tiên. Xưởng soạn bốn phương án riêng, mỗi phương án đề nghị một người góp 1 triệu đồng. Với từng phương án, chỉ ra xưởng phải thực hiện điều gì, có cam kết trả tiền lại không và rủi ro ở đâu. Không gộp bốn phương án vào một giao dịch, cũng không suy ra có bảo lãnh chỉ vì giao dịch qua nền tảng. Đây là hợp đồng giả định để học, không dùng để phân loại pháp lý giao dịch thật.",
  ),
  worked: t(
    "| Written promise | What the contributor receives | A risk to check |\n| --- | --- | --- |\n| Help fund a free repair day; no payment or goods promised | A donation supports the stated activity | The activity may not take place |\n| One tool kit after production | A reward; no promised interest or ownership | Delivery can be late or fail |\n| Repay 1.08 million in a year | The lender has a repayment claim under the contract | The borrower may not pay |\n| Issue a specified number of ordinary shares | Ownership under the stated share terms; no fixed repayment | Value can fall and there may be no buyer |\n\nThe identical contribution amount does not make these four cash flows comparable. For the reward case, do not call the kit a dividend; in the lending case, do not treat the promised 0.08 million as already earned.",
    "| Cam kết bằng văn bản | Người góp nhận gì? | Rủi ro cần xem |\n| --- | --- | --- |\n| Góp để tổ chức ngày sửa đồ miễn phí, không hứa trả tiền hay giao sản phẩm | Khoản ủng hộ cho hoạt động đã nêu | Hoạt động có thể không diễn ra |\n| Giao một bộ dụng cụ sau khi sản xuất | Phần thưởng, không có lãi hay quyền sở hữu xưởng | Có thể giao trễ hoặc không giao được |\n| Trả 1,08 triệu sau một năm | Quyền yêu cầu hoàn trả theo hợp đồng vay | Bên vay có thể không trả được |\n| Phát hành một số cổ phần phổ thông xác định | Quyền sở hữu theo điều khoản cổ phần, không cam kết hoàn trả cố định | Giá trị có thể giảm và khó tìm người mua |\n\nBốn khoản góp bằng tiền nhau nhưng quyền nhận lại khác hẳn. Bộ dụng cụ không phải cổ tức; 0,08 triệu tiền lãi hứa trả cũng chưa phải lãi đã thu.",
  ),
  variationTitle: t(
    "Look past the campaign label",
    "Đừng chỉ nhìn nhãn của chiến dịch",
  ),
  variation: t(
    "If the workshop sends a thank-you note without offering a product or financial return, that acknowledgment alone does not turn the contribution into a loan. If an offer explicitly includes both a kit and shares, record both promises and analyze each; do not force it into a single box before reading its terms.",
    "Nếu xưởng chỉ gửi thư cảm ơn, không hứa giao sản phẩm hay trả lợi tức, riêng lời cảm ơn không biến khoản góp thành khoản vay. Nếu đề nghị ghi rõ vừa giao bộ dụng cụ vừa cấp cổ phần, hãy ghi đủ hai cam kết và phân tích từng phần, không vội xếp vào một nhóm.",
  ),
  practice: [
    t(
      "A workshop offers early access to its tools and says buyers might later resell them. It promises no shares or cash. What is the written claim, and what is only a possibility?",
      "Một xưởng cho người góp nhận dụng cụ sớm và nói họ có thể bán lại sau này. Xưởng không hứa cấp cổ phần hay trả tiền. Người góp được cam kết gì, còn điều gì chỉ là khả năng?",
    ),
    t(
      "The written claim is access to the tool reward on the stated terms. A resale price and a buyer are not promised; the possibility of resale does not make it a share or loan.",
      "Cam kết là được nhận phần thưởng theo điều khoản đã nêu. Không ai hứa có người mua lại hay giá bán lại; khả năng bán lại không biến bộ dụng cụ thành cổ phần hay khoản vay.",
    ),
  ],
  check: [
    t(
      "Which detail best distinguishes a lender from a reward backer?",
      "Chi tiết nào phân biệt rõ nhất bên cho vay với người góp để nhận phần thưởng?",
    ),
    t(
      "The contract promises repayment of money to the lender.",
      "Hợp đồng cam kết hoàn trả tiền cho bên cho vay.",
    ),
    t(
      "The contributor pays through an online platform.",
      "Người góp chuyển tiền qua nền tảng trực tuyến.",
    ),
    t(
      "The campaign has an advertised target.",
      "Chiến dịch có công bố mục tiêu.",
    ),
  ],
  further: t(
    "[Source](" +
      crowdModelsSource +
      "): Chapter 2, “Crowdfunding Models: A Typology.” Read the distinction based on what contributors expect in return, then classify the workshop offers.",
    "[Source](" +
      crowdModelsSource +
      "): Chương 2, mục “Crowdfunding Models: A Typology” (tiếng Anh). Đọc cách phân loại theo quyền lợi người góp mong nhận, rồi áp dụng vào bốn phương án của xưởng.",
  ),
  minutes: 27,
});
