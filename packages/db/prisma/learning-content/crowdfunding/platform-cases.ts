import { crowdLesson, t } from "./model";

export const historicalKickstarterEvidence =
  "https://committees.parliament.uk/writtenevidence/64726/pdf/#page=2";
export const platformCaseSources = [
  "https://updates.kickstarter.com/why-is-funding-all-or-nothing/",
  "https://help.kiva.org/s/article/How-does-Kiva-s-repayment-system-work-1611075921620",
] as const;

function platformCases(legacy = false) {
  const first = legacy ? historicalKickstarterEvidence : platformCaseSources[0];
  const second = platformCaseSources[1];
  const reading = t(
    `[Source](${first}) and [Source](${second}): Locate the reward campaign's funding rule in the first document and the partner net-billing explanation in the second.`,
    `[Source](${first}) và [Source](${second}): Tìm quy tắc huy động cho phần thưởng trong tài liệu thứ nhất và phần bù trừ của đối tác trong tài liệu thứ hai (tiếng Anh).`,
  );
  return crowdLesson({
    key: "compare-platform-roles-in-reward-funding-and-marketplace-lending",
    title: t(
      "Read platform roles in two real cases",
      "Đối chiếu vai trò nền tảng qua hai trường hợp thực",
    ),
    concept: t(
      "Different platforms connect people to different promises. A reward campaign can reserve a product if its funding target is met; a lending marketplace can arrange repayment through a partner. Compare the roles and evidence before transferring an assumption from one platform to another.",
      "Mỗi nền tảng kết nối người góp với một loại cam kết khác nhau. Chiến dịch phần thưởng có thể giữ chỗ nhận sản phẩm khi đạt mục tiêu; nền tảng cho vay có thể nhờ đối tác thu các khoản trả nợ. Cần so vai trò và bằng chứng trước khi lấy giả định của nền tảng này áp sang nền tảng kia.",
    ),
    method: legacy
      ? t(
          "Compare Kickstarter's historical written evidence to a UK parliamentary inquiry with Kiva's documented process for loans administered by lending partners. Read each source for the specific mechanism, not for today's prices, legal obligations, or operating requirements. The Kiva process described here does not stand for every loan or platform.",
          "So bản giải trình trước đây của Kickstarter với một cuộc điều tra của Quốc hội Anh và quy trình Kiva mô tả cho các khoản vay do đối tác quản lý. Dùng mỗi nguồn để hiểu cơ chế cụ thể, không lấy làm biểu phí, nghĩa vụ pháp lý hay điều kiện vận hành hiện nay. Quy trình Kiva trong bài không đại diện cho mọi khoản vay hay mọi nền tảng.",
        )
      : t(
          "Compare Kickstarter's explanation of all-or-nothing funding with Kiva's documented process for loans administered by lending partners. Read each source for the specific mechanism, not for today's prices or legal obligations. The Kiva process described here does not stand for every loan or platform.",
          "So cách Kickstarter giải thích quy tắc chỉ thu tiền khi đạt mục tiêu với quy trình Kiva mô tả cho các khoản vay do đối tác quản lý. Dùng mỗi nguồn để hiểu cơ chế cụ thể, không lấy làm biểu phí hay nghĩa vụ pháp lý hiện nay. Quy trình Kiva trong bài không đại diện cho mọi khoản vay hay mọi nền tảng.",
        ),
    worked: t(
      "| Case | Who is connected? | Evidence that matters |\n| --- | --- | --- |\n| Kickstarter's reward example | A creator with backers supporting a campaign | The close-time goal and, if it is met, evidence that the payment was actually collected |\n| Partner-administered Kiva loan | Borrowers, lending partners and lenders | The agreed repayment schedule and evidence of amounts the partner collected and remitted |\n\nNow imagine Foundry sees 50 confirmed pledge events but only 44 payments cleared. Use 44 when describing actual collected order payments. By contrast, if a lender expected 50 installments and documents show 44 were collected, that is repayment performance, not a campaign conversion rate. The number pairs look identical; the units and denominators differ.",
      "| Trường hợp | Nền tảng kết nối ai? | Bằng chứng cần xem |\n| --- | --- | --- |\n| Ví dụ phần thưởng của Kickstarter | Người làm dự án với những người góp cho chiến dịch | Mục tiêu lúc chốt, và nếu đạt, chứng từ tiền đã thực thu |\n| Khoản vay Kiva do đối tác quản lý | Bên vay, đối tác cho vay và người cho vay | Lịch trả nợ đã thỏa thuận và chứng từ số đối tác đã thu, đã chuyển |\n\nGiả sử Foundry ghi 50 lượt cam kết đã xác nhận nhưng chỉ 44 lượt thanh toán hoàn tất. Dùng 44 khi báo số khoản thực thu. Nếu bên cho vay dự kiến 50 kỳ trả và chứng từ cho thấy đã thu 44 kỳ, đó là kết quả thu nợ, không phải tỷ lệ chuyển đổi của chiến dịch. Hai cặp số giống nhau nhưng đơn vị và mẫu số khác nhau.",
    ),
    variationTitle: t(
      "Do not mistake net settlement for borrower payments",
      "Không coi tiền bù trừ ròng là số tiền bên vay đã trả",
    ),
    variation: t(
      "If a lending partner simultaneously owes money collected from borrowers and expects funding for new loans, a platform may reconcile a net transfer. To measure repayment, use the repayment ledger by borrower or installment. A smaller net transfer alone does not prove any borrower missed a payment.",
      "Nếu đối tác vừa phải chuyển tiền đã thu từ bên vay, vừa chờ nhận vốn cho khoản vay mới, nền tảng có thể đối chiếu để chuyển phần ròng. Muốn đo trả nợ, dùng sổ trả nợ theo bên vay hoặc theo kỳ. Số chuyển ròng nhỏ đi chưa chứng minh có người bỏ kỳ trả.",
    ),
    practice: [
      t(
        "A partner collected 42 million VND in repayments and is due 17 million for new loans. In a simplified net transfer the partner remits the difference. Which value goes into the repayment report?",
        "Đối tác thu 42 triệu đồng tiền trả nợ và được nhận 17 triệu để cấp khoản vay mới. Khi bù trừ đơn giản, đối tác chỉ chuyển chênh lệch. Ghi số nào vào báo cáo trả nợ?",
      ),
      t(
        "Use 42 million repayments collected. The 25 million transfer reconciles both flows, so it is not the gross repayment amount.",
        "Ghi 42 triệu tiền trả nợ đã thu. Khoản chuyển 25 triệu là chênh lệch của hai dòng tiền, không phải số đã thu từ bên vay.",
      ),
    ],
    check: [
      t(
        "What is the safest way to compare the two platforms' success metrics?",
        "Cách nào phù hợp để so các chỉ tiêu thành công của hai nền tảng?",
      ),
      t(
        "First identify the underlying promise, event and unit for each metric.",
        "Trước hết xác định cam kết, sự kiện và đơn vị đếm của từng chỉ tiêu.",
      ),
      t(
        "Use pledged amounts as all cash received by both platforms.",
        "Coi tiền cam kết là toàn bộ tiền cả hai nền tảng đã thu.",
      ),
      t(
        "Treat every lending-partner transfer as one backer's repayment.",
        "Coi mỗi khoản chuyển của đối tác là khoản trả nợ của một người góp.",
      ),
    ],
    ...(legacy ? { further: reading } : { assignedReading: reading }),
    minutes: 36,
  });
}

export const readingPlatformCases = platformCases();
export const legacyPlatformCases = platformCases(true);
