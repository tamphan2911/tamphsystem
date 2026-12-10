import { fintechLesson, source, sources, t } from "./model";

export const commitmentLimits = fintechLesson({
  key: "check-committed-exposure-before-accepting-a-new-file",
  title: t(
    "Check connected exposures before committing another loan",
    "Kiểm dư nợ liên quan trước khi cam kết khoản vay mới",
  ),
  concept: t(
    "A connected exposure is a claim linked to other claims through a common dependence, for example borrowers relying on the same wholesale contract. A commitment is not necessarily money disbursed, but a policy can include undrawn commitments in its limit. Individual capacity addresses whether this borrower can pay. A portfolio limit addresses how much shared exposure the institution is willing to take.",
    "Dư nợ liên quan là khoản gắn với khoản khác vì có nguồn phụ thuộc chung, chẳng hạn khách cùng dựa vào một hợp đồng bán buôn. Cam kết chưa chắc đã giải ngân, nhưng chính sách có thể tính cả phần đã cam kết chưa rút vào giới hạn. Khả năng trả riêng xét khách này có trả được không. Giới hạn danh mục xét tổ chức chấp nhận bao nhiêu rủi ro phụ thuộc cùng nguồn.",
  ),
  method: t(
    "Write exactly which balances are in the limit. Start with the current group and portfolio totals using the same basis. Add the proposed exposure to the total and to the group if it shares the dependency. Check data freshness, pending approvals within the rule and who verified the shared relationship. If an unknown relationship could change the result, resolve or escalate it rather than assuming independence.",
    "Ghi những loại số dư được tính trong giới hạn. Lấy số hiện tại của nhóm và cả danh mục theo cùng cơ sở. Cộng khoản đề xuất vào tổng và vào nhóm nếu cùng phụ thuộc. Kiểm ngày số liệu, cam kết đang chờ thuộc phạm vi quy tắc và ai đã xác minh mối liên hệ. Nếu chưa biết quan hệ và điều đó có thể làm đổi kết quả, kiểm thêm hoặc báo người có quyền, không mặc định hai khoản độc lập.",
  ),
  worked: t(
    "The fictional policy measures drawn principal plus outstanding undrawn commitments. Drawn amounts are 200 million VND overall and 55 million for suppliers of one buyer. A 15 million undrawn commitment also belongs to that group. Adding a 20 million proposal there yields 90/235 ≈ 38.3%, above the 35% cap. Looking only at drawn accounts would give 75/220 ≈ 34.1% and miss the breach. The proposal cannot proceed under the stated cap even if the borrower passes capacity.",
    "Chính sách giả định tính gốc đã rút và phần cam kết chưa rút còn hiệu lực. Tổng đã rút 200 triệu đồng, 55 triệu thuộc nhóm nhà cung ứng cùng bên mua. Cam kết chưa rút 15 triệu cũng thuộc nhóm đó. Thêm đề nghị 20 triệu cùng nhóm cho 90/235 ≈ 38,3%, vượt trần 35%. Nếu chỉ nhìn số đã rút thì ra 75/220 ≈ 34,1%, bỏ sót vi phạm. Khoản đề xuất chưa đi tiếp theo trần đã đặt dù khách đạt khả năng trả.",
  ),
  variation: t(
    "A pending file can pass using today's balance and later breach once a different file is committed. Recheck the relevant balance immediately before the decision. If the definition of exposure excludes a certain item, state why and use that definition in both numerator and denominator.",
    "Hồ sơ đang chờ có thể đạt với số dư hôm nay rồi vượt khi hồ sơ khác được cam kết. Kiểm lại số liên quan ngay trước khi quyết định. Nếu định nghĩa dư nợ loại một khoản, ghi lý do và áp cùng định nghĩa ở tử số và mẫu số.",
  ),
  practice: [
    t(
      "There are 300 million VND drawn in total, including 72 million tied to one customer. Of 30 million in undrawn commitments, 18 million shares that customer. A new 30 million proposal may also depend on that customer. At a 32% cap including both drawn and undrawn exposures, compare the share if the proposal is connected or independent. What must be verified before approval?",
      "Đã giải ngân 300 triệu đồng, trong đó 72 triệu phụ thuộc một bên mua. Trong 30 triệu cam kết chưa rút, 18 triệu cùng phụ thuộc bên đó. Đề nghị mới 30 triệu có thể cũng phụ thuộc. Với trần 32% tính cả đã rút và chưa rút, so tỷ trọng nếu khoản mới liên quan hoặc độc lập. Trước khi duyệt cần xác minh gì?",
    ),
    t(
      "After the proposal the total is 360 million VND. Connected: (72 + 18 + 30)/360 = 33.33…%, over 32%. Independent: (72 + 18)/360 = 25%, inside the cap. Verify primary repayment sources and links to the buyer, and confirm the ledger of commitments at decision time. Do not approve on an assumption of independence.",
      "Sau khoản mới, tổng là 360 triệu đồng. Nếu liên quan: (72 + 18 + 30)/360 = 33,33…%, vượt 32%. Nếu độc lập: (72 + 18)/360 = 25%, trong trần. Xác minh nguồn trả chính và mối liên hệ với bên mua, rồi kiểm sổ cam kết tại thời điểm quyết định. Không duyệt chỉ vì giả định độc lập.",
    ),
  ],
  reading: source(
    sources.credit,
    "Basel CRI10, paragraphs 10.27 and 10.34–10.38: connected counterparties and limits",
    t(
      "Identify which elements must be aggregated. Use the fictional exposure basis in the exercise calculations.",
      "Xác định phần nào cần cộng gộp. Khi tính dùng đúng cơ sở dư nợ giả định của bài.",
    ),
  ),
  check: [
    t(
      "A request passes an individual screen, but verifying a shared buyer would put it over the portfolio limit. What should the reviewer do while the relationship is unresolved?",
      "Hồ sơ đạt sàng lọc riêng, nhưng nếu xác nhận phụ thuộc cùng bên mua thì vượt trần danh mục. Khi mối liên hệ chưa rõ, nên làm gì?",
    ),
    t(
      "Verify the relationship and projected exposure before committing.",
      "Xác minh mối liên hệ và dư nợ dự kiến trước khi cam kết.",
    ),
    t(
      "Treat the borrower as independent because capacity passed.",
      "Coi khách độc lập vì đã đạt khả năng trả.",
    ),
    t(
      "Count the new loan only in the numerator and grant the request immediately.",
      "Chỉ cộng khoản mới vào tử số rồi duyệt ngay.",
    ),
  ],
  explanation: t(
    "The individual and portfolio checks answer different questions. A missing dependency classification can change whether the same transaction meets the cap.",
    "Phép kiểm riêng và toàn danh mục trả lời hai việc khác nhau. Chưa rõ nhóm phụ thuộc có thể làm đổi kết quả xét trần của chính khoản đó.",
  ),
  minutes: 23,
});
