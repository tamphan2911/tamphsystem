import { crowdLesson, t } from "./model";

export const readingLendingParticipants = crowdLesson({
  key: "read-capital-and-servicing-roles-across-finance-providers",
  title: t(
    "Identify who supplies capital and bears losses",
    "Xác định ai cấp vốn và ai chịu lỗ",
  ),
  concept: t(
    "A borrower can interact with one website even when several parties supply, originate, hold or service a loan. Distinguish the customer-facing platform from the legal lender and the party that ultimately loses money when cash is not collected. Do not attribute a guarantee, bank protection or ownership right from a logo.",
    "Bên vay có thể chỉ dùng một trang web, dù nhiều bên tham gia cấp vốn, ký khoản vay, nắm quyền đòi nợ hoặc quản lý thu nợ. Cần tách nền tảng giao tiếp với khách khỏi bên đứng tên cho vay và bên thực chịu lỗ khi không thu được tiền. Không nhìn logo để suy ra có bảo lãnh, cơ chế bảo vệ của ngân hàng hay quyền sở hữu.",
  ),
  method: t(
    "Compare three fictional term sheets for the same 100 million VND workshop loan. For each, read the stated capital source and who retains default losses. Assume none of the arrangements has a separate guarantee, and financing and ownership are as described. This is a contract-reading exercise, not a claim about what is legally permitted in a particular country.",
    "So ba bản điều khoản giả định cho cùng khoản vay 100 triệu đồng của xưởng. Với từng bản, đọc nguồn cấp vốn và bên chịu lỗ khi vỡ nợ. Giả sử không có bảo lãnh riêng, vai trò cấp vốn và quyền nắm giữ đúng như mô tả. Đây là bài đọc hợp đồng, không khẳng định nước nào cho phép áp dụng.",
  ),
  worked: t(
    "| Term sheet | Capital and claim | Role of the platform |\n| --- | --- | --- |\n| Bank holds the entire loan | Bank supplies 100 million and retains the credit loss | Collects applications and services payments on the bank's behalf |\n| Individuals buy loan participations | Individuals together provide 100 million and bear losses under their participation terms | Matches funds and sends payment reports |\n| A fund takes 70%, individuals take 30% | The two classes bear principal losses pro rata in this example | Arranges the funding and allocates collections |\n\nIf 80 million of principal is ultimately recovered in the third case, the 20 million principal loss is split 14 million to the fund and 6 million to individuals. The amount going through one platform does not tell you either party's risk share.",
    "| Điều khoản | Vốn và quyền đòi nợ | Vai trò nền tảng |\n| --- | --- | --- |\n| Ngân hàng giữ toàn bộ khoản vay | Ngân hàng cấp 100 triệu và chịu tổn thất tín dụng | Nhận hồ sơ và quản lý thanh toán thay ngân hàng |\n| Cá nhân mua phần tham gia khoản vay | Các cá nhân cùng cấp 100 triệu và chịu lỗ theo điều khoản | Ghép nguồn tiền và gửi báo cáo thanh toán |\n| Quỹ nắm 70%, cá nhân nắm 30% | Trong bài, hai nhóm chia tổn thất gốc theo tỷ lệ vốn | Thu xếp vốn và phân bổ khoản thu |\n\nNếu phương án ba cuối cùng thu lại 80 triệu gốc thì lỗ 20 triệu, trong đó quỹ chịu 14 triệu, cá nhân chịu 6 triệu. Số tiền đi qua nền tảng không cho biết mỗi bên chịu bao nhiêu rủi ro.",
  ),
  variationTitle: t(
    "First-loss protection changes the calculation",
    "Nếu một bên chịu lỗ trước, kết quả sẽ khác",
  ),
  variation: t(
    "If the fund instead absorbs the first 10 million of principal loss and the remaining loss is then split 70/30, the 20 million loss becomes 17 for the fund and 3 for individuals. That only follows from this explicit term. Ask which losses qualify, what happens once the cap is used, and whether the protecting party can pay.",
    "Nếu quỹ chịu 10 triệu tổn thất gốc đầu tiên, phần còn lại mới chia 70/30, thì lỗ 20 triệu được chia 17 cho quỹ và 3 cho cá nhân. Kết quả chỉ đúng khi hợp đồng ghi rõ điều đó. Cần xem khoản lỗ nào được bảo vệ, khi hết mức trần sẽ ra sao và bên bảo vệ có khả năng chi trả không.",
  ),
  practice: [
    t(
      "In the original pro-rata case, principal recovery falls to 50 million. Compute the two losses and name a document that would let you confirm allocation.",
      "Ở phương án chia theo tỷ lệ vốn, thu hồi gốc giảm còn 50 triệu. Tính lỗ mỗi nhóm và nêu giấy tờ dùng để xác nhận cách phân bổ.",
    ),
    t(
      "The fund loses 35 million and individuals lose 15 million. Confirm with the participation contract and servicing reports rather than the campaign label.",
      "Quỹ mất 35 triệu, nhóm cá nhân mất 15 triệu. Đối chiếu hợp đồng tham gia khoản vay và báo cáo thu nợ, không chỉ xem nhãn chiến dịch.",
    ),
  ],
  check: [
    t(
      "Does arranging payments by itself make a platform the party that bears the credit loss?",
      "Chỉ thu xếp thanh toán có khiến nền tảng thành bên phải chịu tổn thất tín dụng không?",
    ),
    t(
      "No. Read the capital, ownership and loss-allocation terms.",
      "Không. Phải đọc điều khoản về cấp vốn, quyền nắm giữ và phân bổ tổn thất.",
    ),
    t(
      "Yes, whenever the borrower uses a website.",
      "Có, cứ bên vay dùng trang web là nền tảng chịu.",
    ),
    t(
      "Yes, provided the platform publishes a price.",
      "Có, miễn nền tảng công bố mức giá.",
    ),
  ],
  minutes: 35,
});
