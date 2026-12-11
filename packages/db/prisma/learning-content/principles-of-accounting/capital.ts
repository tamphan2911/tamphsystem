import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import { assetWorkshop, fundingWorkshop } from "./capital-workshops";
import { accountingCapitalReadings as book, accountingId } from "./textbook";

export const capitalId = `${accountingId}-capital`;
const title = p(
  "Long-term assets, borrowing and equity",
  "Tài sản dài hạn, nợ vay và vốn chủ sở hữu",
);
const section: TextbookSection = {
  moduleId: capitalId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "OpenStax, Chapters 11–14: Long-term assets, current and long-term obligations, and corporate equity.",
    "OpenStax, Chương 11–14: Tài sản dài hạn, nợ ngắn hạn và dài hạn, vốn chủ sở hữu công ty.",
  ),
  map: p(
    "Start with costs that prepare a machine for use, then track depreciation and disposal. Read the debt schedule and separate principal from interest. Finally, compare funding by shares with funding by debt and trace distributions to shareholders. Review the prior unit on depreciation and the accounting equation first.",
    "Bắt đầu từ chi phí đưa máy vào trạng thái sẵn sàng sử dụng, rồi theo dõi khấu hao và thanh lý. Đọc lịch trả nợ và tách gốc khỏi lãi. Cuối cùng so huy động vốn bằng cổ phần với đi vay, và theo dõi khoản phân phối cho cổ đông. Ôn lại khấu hao và phương trình kế toán trước khi học.",
  ),
  concepts: [
    {
      key: "asset-cost",
      after: "introduction",
      title: p(
        "Capitalize acquisition costs or record a period expense?",
        "Khoản nào vào nguyên giá, khoản nào ghi chi phí trong kỳ?",
      ),
      passage: book.cost,
      focus: p(
        "Separate costs necessary to prepare an asset for use from routine costs incurred after it is ready.",
        "Phân biệt chi phí cần thiết để đưa tài sản vào trạng thái sẵn sàng sử dụng và chi phí thường xuyên phát sinh sau đó.",
      ),
      theory: [
        [
          p(
            "Capitalizing changes when the cost reaches profit",
            "Ghi vào nguyên giá làm thay đổi thời điểm tính chi phí",
          ),
          p(
            "For these equipment examples, cost includes the purchase price and expenses directly necessary to bring the machine to the location and condition needed for operation, such as inbound freight and installation. Capitalizing means recognizing the amount in an asset instead of counting the whole amount as expense at purchase. The method of payment affects Cash or Payables, not the amount that qualifies as asset cost.",
            "Trong các ví dụ về máy móc, nguyên giá gồm giá mua và các chi phí trực tiếp cần thiết để đưa máy đến nơi sử dụng và vào tình trạng có thể hoạt động, như phí vận chuyển về xưởng và lắp đặt. Ghi vào nguyên giá là ghi nhận một tài sản thay vì tính hết vào chi phí tại lúc mua. Trả ngay hay mua chịu quyết định ghi giảm Tiền hay tăng Phải trả, không quyết định khoản nào đủ điều kiện vào nguyên giá.",
          ),
        ],
        [
          p(
            "Routine upkeep is not part of acquisition",
            "Bảo dưỡng định kỳ không thuộc nguyên giá mua ban đầu",
          ),
          p(
            "A routine service that keeps equipment operating at its existing level is an expense as incurred in this unit. A significant replacement that changes future benefits requires a separate assessment, not a rule that every large invoice is capitalized. Compare the work order, date the equipment was ready, and what the work changed. If routine upkeep is incorrectly capitalized, the asset and current profit are initially overstated, assuming no related depreciation has yet been posted.",
            "Bảo dưỡng để duy trì khả năng hoạt động hiện có được ghi vào chi phí khi phát sinh. Thay bộ phận lớn làm thay đổi lợi ích trong tương lai cần đánh giá riêng; hóa đơn lớn không tự động được đưa vào nguyên giá. Xem nội dung công việc, ngày máy sẵn sàng sử dụng và việc sửa đã làm thay đổi gì. Nếu ghi nhầm bảo dưỡng vào nguyên giá, ban đầu tài sản và lợi nhuận trong kỳ đều cao hơn thực tế, giả sử chưa ghi khấu hao cho khoản đó.",
          ),
        ],
      ],
    },
    {
      key: "disposal",
      after: "introduction",
      title: p(
        "Depreciation and the gain or loss on disposal",
        "Khấu hao và lãi hoặc lỗ khi thanh lý tài sản",
      ),
      passage: book.depreciation,
      focus: p(
        "Read the straight-line and partial-year examples. Identify the useful life and residual-value assumptions; the journal entry for sale is developed in this lesson.",
        "Đọc ví dụ khấu hao đường thẳng và tính cho phần năm sử dụng. Xác định giả định về thời gian hữu ích và giá trị thanh lý. Bài này trình bày riêng bút toán bán tài sản.",
      ),
      theory: [
        [
          p(
            "Bring accumulated depreciation up to the disposal date",
            "Tính đủ khấu hao đến thời điểm bán",
          ),
          p(
            "Here straight-line depreciation allocates cost minus estimated residual value evenly over estimated useful life. Follow the stated convention for the fraction of a period before sale. Carrying amount equals original cost minus accumulated depreciation in these exercises with no impairment. Residual value is an estimate used in depreciation, not today's selling price or a guarantee about proceeds.",
            "Ở đây, khấu hao đường thẳng phân bổ đều nguyên giá trừ giá trị thanh lý ước tính trong thời gian sử dụng hữu ích. Nếu bán giữa kỳ, tính phần thời gian sử dụng theo giả định của đề. Khi không có giảm giá trị, giá trị còn lại bằng nguyên giá trừ khấu hao lũy kế. Giá trị thanh lý ước tính dùng để tính khấu hao, không phải giá bán hiện tại hay số tiền chắc chắn thu được.",
          ),
        ],
        [
          p(
            "Remove the old balances and compare proceeds with carrying amount",
            "Xóa số dư của tài sản khỏi sổ và so tiền thu với giá trị còn lại",
          ),
          p(
            "When the asset is sold for cash, debit Cash for proceeds, debit Accumulated depreciation to remove its credit balance, and credit Equipment for original cost. Proceeds above carrying amount create a credit gain; proceeds below carrying amount create a debit loss. If proceeds equal carrying amount, neither is recorded. The full proceeds are not sales revenue from selling the business's ordinary goods or services.",
            "Khi bán tài sản thu tiền, ghi Nợ Tiền theo số thu, Nợ Khấu hao lũy kế để xóa số dư Có, và Có Máy móc theo nguyên giá. Nếu tiền thu lớn hơn giá trị còn lại thì ghi Có Lãi thanh lý; nếu nhỏ hơn thì ghi Nợ Lỗ thanh lý. Nếu bằng nhau, không ghi lãi hay lỗ. Tổng tiền thu bán máy không phải doanh thu từ việc bán hàng hóa hay cung cấp dịch vụ thông thường của cơ sở.",
          ),
        ],
      ],
    },
    {
      key: "debt-calendar",
      after: "introduction",
      title: p(
        "Read a debt schedule: principal, interest and maturity",
        "Đọc lịch trả nợ: gốc, lãi và thời hạn",
      ),
      passage: book.liability,
      focus: p(
        "Identify the current portion of a long-term obligation. Use the payment dates rather than the name of the account.",
        "Xác định phần đến hạn của một khoản vay dài hạn. Dựa vào ngày phải trả, không chỉ nhìn tên tài khoản.",
      ),
      companion: {
        passage: book.interest,
        focus: p(
          "Follow the interest accrual separately from receipt or repayment of principal.",
          "Theo dõi bút toán ghi lãi riêng với bút toán nhận hoặc trả nợ gốc.",
        ),
      },
      theory: [
        [
          p("Borrowing is not earning", "Nhận tiền vay không tạo doanh thu"),
          p(
            "Borrowing normally increases Cash and Loan payable by equal amounts at receipt. A payment against principal decreases the liability. Interest is the cost of borrowing for time elapsed: accrue it as expense and a payable if unpaid. With a simple rate and unchanged principal, use principal × annual rate × fraction of the year. For instalments that reduce principal, use the outstanding balance for the relevant interval; don't apply the rate to the original loan forever.",
            "Nhận tiền vay thường làm tăng Tiền và Nợ vay cùng một số tiền. Trả gốc làm giảm nợ. Lãi là chi phí sử dụng vốn vay theo thời gian: nếu đã phát sinh mà chưa trả, ghi chi phí và lãi phải trả. Nếu dùng lãi đơn và nợ gốc chưa đổi, tính gốc × lãi suất năm × phần thời gian trong năm. Nếu đã trả bớt gốc, dùng số dư gốc của khoảng thời gian tương ứng, không tính mãi trên số vay ban đầu.",
          ),
        ],
        [
          p(
            "Read the schedule from the reporting date",
            "Đọc lịch trả nợ tính từ ngày báo cáo",
          ),
          p(
            "For our simplified businesses, assume a normal operating cycle shorter than a year and no special refinancing or covenant terms. Classify principal due within the next twelve months as current; leave the qualifying remainder noncurrent. The entire loan is not current just because one instalment is due soon. Nor is it all noncurrent because the final instalment is several years away. Classify accrued interest separately by its due date.",
            "Các bài này giả định chu kỳ kinh doanh thông thường ngắn hơn một năm, không có điều khoản tái tài trợ hoặc điều kiện đặc biệt. Phần gốc phải trả trong 12 tháng tới là nợ ngắn hạn; phần đủ điều kiện còn lại là nợ dài hạn. Không xếp cả khoản vay vào ngắn hạn chỉ vì sắp đến một kỳ trả gốc, cũng không xếp hết vào dài hạn chỉ vì kỳ trả cuối còn xa. Phân loại lãi phải trả riêng theo ngày đến hạn.",
          ),
        ],
      ],
    },
    {
      key: "funding-contracts",
      after: "introduction",
      title: p(
        "Compare an instalment note and a bond",
        "So sánh vay trả dần và phát hành trái phiếu",
      ),
      passage: book.longDebt,
      focus: p(
        "Focus on the differences between bonds and stock and on the timing of loan payments; skip bond premiums and discounts in this introductory unit.",
        "Tập trung vào khác biệt giữa trái phiếu với cổ phần và thời điểm trả nợ vay. Có thể bỏ qua phần chiết khấu, phụ trội trái phiếu trong bài nhập môn này.",
      ),
      theory: [
        [
          p(
            "Read what the instrument actually promises",
            "Đọc đúng cam kết trong hợp đồng",
          ),
          p(
            "An instalment note can reduce principal throughout the term, while a plain bond commonly pays coupons during the term and returns face value at maturity. Either arrangement is debt: the interest is a financing cost and promised principal is not a dividend. Read the dates and terms instead of assuming all instruments have the same cash pattern. This unit does not price bonds or amortize premiums and discounts.",
            "Vay trả dần có thể giảm gốc qua nhiều kỳ. Trái phiếu thông thường có thể trả lãi định kỳ rồi hoàn mệnh giá khi đáo hạn. Cả hai đều là nợ: lãi là chi phí vay, còn khoản trả gốc theo cam kết không phải cổ tức. Cần đọc ngày trả và điều khoản thay vì mặc định mọi khoản vay có cùng luồng tiền. Bài này chưa định giá trái phiếu hay phân bổ chiết khấu, phụ trội.",
          ),
        ],
      ],
    },
    {
      key: "equity-flows",
      after: "introduction",
      title: p(
        "Distinguish contributed capital, retained earnings and dividends",
        "Phân biệt vốn góp, lợi nhuận giữ lại và cổ tức",
      ),
      passage: book.shares,
      focus: p(
        "Read only the issuance examples and trace the cash proceeds to corporate equity, not to revenue.",
        "Chỉ đọc ví dụ phát hành cổ phần và theo dõi tiền thu vào vốn chủ sở hữu, không vào doanh thu.",
      ),
      companion: {
        passage: book.dividends,
        focus: p(
          "Read the cash dividend discussion. Compare the declaration, record, and payment dates; the unit does not assign stock dividends or splits.",
          "Đọc phần cổ tức bằng tiền. So ngày công bố, ngày chốt danh sách và ngày thanh toán; không cần đọc phần cổ tức bằng cổ phiếu hay chia tách.",
        ),
      },
      theory: [
        [
          p(
            "An equity issue changes ownership claims, not this period's profit",
            "Phát hành cổ phần làm thay đổi nguồn vốn, không làm tăng lợi nhuận trong kỳ",
          ),
          p(
            "In the textbook's corporate illustration, cash received for newly issued shares increases contributed equity. With a stated par value, the example splits proceeds into Common stock at par and Additional paid-in capital for the excess; both are equity. Unlike debt principal, equity does not have a loan instalment schedule in these examples. Retained earnings tracks accumulated results and distributions, not a reserve of cash set aside in a bank account.",
            "Trong ví dụ công ty của sách, tiền thu khi phát hành cổ phần mới làm tăng vốn góp. Khi có mệnh giá, ví dụ tách tiền thu thành vốn cổ phần phổ thông theo mệnh giá và thặng dư vốn cổ phần cho phần vượt mệnh giá; cả hai đều thuộc vốn chủ sở hữu. Khác nợ gốc, vốn cổ phần trong bài không có lịch trả như khoản vay. Lợi nhuận giữ lại phản ánh kết quả tích lũy sau phân phối, không phải một khoản tiền riêng gửi ngân hàng.",
          ),
        ],
        [
          p(
            "Separate the decision to distribute from the cash payment",
            "Tách quyết định chia cổ tức khỏi ngày thực chi",
          ),
          p(
            "In the simplified corporate model, declaring a cash dividend reduces retained earnings (directly in these exercises) and creates Dividends payable. The record date does not by itself trigger another entry. Payment later reduces Cash and the payable. A dividend is not an operating expense; the reduction in equity from declaring it is not repeated at payment. These are teaching entries, not legal, tax or filing instructions.",
            "Trong mô hình công ty giản lược, khi công bố cổ tức tiền mặt, bài ghi giảm trực tiếp Lợi nhuận giữ lại và ghi tăng Cổ tức phải trả. Ngày chốt danh sách không tự tạo thêm bút toán. Khi thực trả, ghi giảm Tiền và giảm Cổ tức phải trả. Cổ tức không phải chi phí kinh doanh; không ghi giảm vốn lần nữa lúc trả. Đây là bút toán để học nguyên lý, không phải hướng dẫn pháp lý, thuế hay lập hồ sơ.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Why can installation belong in asset cost while routine maintenance does not?",
        "Vì sao phí lắp đặt có thể vào nguyên giá còn bảo dưỡng định kỳ thì không?",
      ),
      p(
        "Necessary installation brings the machine into usable condition. Routine maintenance after readiness keeps it working without creating a separate new asset in the exercise.",
        "Lắp đặt cần thiết để đưa máy vào tình trạng sử dụng được. Bảo dưỡng sau đó chỉ giúp máy hoạt động bình thường, không tạo thêm tài sản riêng trong bài.",
      ),
    ],
    [
      p(
        "Can a cash sale of a machine produce a loss?",
        "Bán máy có tiền thu nhưng vẫn lỗ được không?",
      ),
      p(
        "Yes. A loss occurs when the proceeds are below the carrying amount, even if a positive amount of cash is received.",
        "Có. Nếu tiền thu thấp hơn giá trị còn lại thì ghi lỗ, dù vẫn có tiền thu về.",
      ),
    ],
    [
      p(
        "How can part of a long-term loan be current?",
        "Vì sao một phần khoản vay dài hạn có thể là nợ ngắn hạn?",
      ),
      p(
        "Part of the outstanding principal can fall due in the next twelve months even though the final maturity is much later.",
        "Một phần nợ gốc còn lại có thể phải trả trong 12 tháng tới dù kỳ hạn cuối cùng còn xa.",
      ),
    ],
    [
      p(
        "What is the difference between paying principal and paying interest charged this period?",
        "Trả nợ gốc khác gì trả lãi phát sinh kỳ này?",
      ),
      p(
        "Principal reduces the loan liability. Interest is the borrowing expense of the period in which it accrued; payment reduces cash and, if it was already accrued, the existing Interest payable.",
        "Trả gốc làm giảm nợ vay. Lãi là chi phí vốn vay của kỳ đã phát sinh. Khi trả, ghi giảm tiền; nếu đã ghi nhận lãi trước đó thì đồng thời giảm Lãi vay phải trả.",
      ),
    ],
    [
      p(
        "At declaration of a cash dividend payable next month, what changes?",
        "Khi công bố cổ tức tiền mặt sẽ trả tháng sau, khoản nào thay đổi?",
      ),
      p(
        "In this unit retained earnings fall and dividends payable rise. Cash and net income do not change at declaration.",
        "Trong bài, lợi nhuận giữ lại giảm và cổ tức phải trả tăng. Tại lúc công bố, Tiền và lợi nhuận trong kỳ không đổi.",
      ),
    ],
  ],
  reviewLinks: [book.assetPractice, book.equityPractice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Measure equipment cost, depreciation, carrying amount, and gain or loss on sale.\n- Split debt by due date and account for principal and interest separately.\n- Reconcile owner financing, retained earnings, and dividends with assets and liabilities.",
        "- Tính nguyên giá, khấu hao, giá trị còn lại và lãi hoặc lỗ khi bán máy.\n- Tách nợ theo ngày đến hạn và ghi riêng phần gốc, phần lãi.\n- Đối chiếu vốn góp, lợi nhuận giữ lại và cổ tức với tài sản và nợ phải trả.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const accountingCapital = {
  id: capitalId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 6,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "machine-workshop",
      title: "Workshop: Record and sell a packing machine",
      titleVi: "Thực hành: Ghi sổ mua và bán máy đóng gói",
      content: assetWorkshop(0),
      contentVi: assetWorkshop(1),
      estimatedMinutes: 24,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "funding-workshop",
      title: "Workshop: Reconcile borrowing and equity",
      titleVi: "Thực hành: Đối chiếu nợ vay và vốn chủ sở hữu",
      content: fundingWorkshop(0),
      contentVi: fundingWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
