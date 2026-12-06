import { bilingual, note, video } from "../economics-sessions";
import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { journalSources } from "./journals";

const assets = "/course-materials/research-methods";
const workshop = (
  title: Bilingual,
  task: Bilingual,
  model: Bilingual,
  check: Bilingual,
  options: readonly Bilingual[],
  correct: number,
) =>
  note(
    "workshop",
    title,
    bilingual((lang) =>
      [
        lang ? "## Nhiệm vụ" : "## Your task",
        task[lang],
        lang ? "## Mẫu tự đánh giá" : "## Model for self-review",
        model[lang],
      ].join("\n\n"),
    ),
    check,
    options,
    { workshop: true, correct, minutes: 22 },
  );

export const workshops = {
  foundations: workshop(
    [
      "Workshop: turn a banking claim into a study",
      "Thực hành: chuyển nhận định ngân hàng thành nghiên cứu",
    ],
    [
      "A manager claims fewer branch visits prove customers prefer the app. Write three study questions for the same setting: descriptive, predictive, and causal. For each, identify permitted evidence and one ethical limit. Draft a short memo recommending what to measure before redesigning services.",
      "Quản lý nói lượt tới chi nhánh giảm chứng minh khách thích ứng dụng. Viết ba câu hỏi trong cùng bối cảnh: mô tả, dự báo và nhân quả. Với mỗi câu, nêu bằng chứng được phép và một giới hạn đạo đức. Viết ghi nhớ ngắn đề xuất đo gì trước đổi dịch vụ.",
    ],
    [
      "A descriptive question counts monthly visits among eligible branches. Prediction uses past traffic to forecast held-out weeks. A causal question asks whether a staggered app-support rollout changes visits, requiring a credible comparison. Fewer visits can reflect closures, poor access, or mobile substitution; do not infer preference without supporting evidence.",
      "Câu mô tả đếm lượt theo tháng tại chi nhánh đủ điều kiện. Dự báo dùng lượt cũ để dự báo tuần giữ lại. Câu nhân quả hỏi triển khai hỗ trợ ứng dụng theo đợt có làm đổi lượt không và cần so sánh tin cậy. Ít lượt có thể do đóng chi nhánh, khó tiếp cận hay thay thế qua di động; chưa suy sở thích nếu thiếu bằng chứng.",
    ],
    [
      "Which evidence would most directly help test the preference explanation?",
      "Bằng chứng nào hỗ trợ kiểm tra trực tiếp nhất giả thuyết sở thích?",
    ],
    [
      [
        "Anonymous or appropriately consented reports on why customers changed channels",
        "Lý do đổi kênh từ người dùng, thu ẩn danh hay có đồng thuận phù hợp",
      ],
      ["A list of contact details only", "Chỉ danh sách liên hệ"],
      ["The manager's job title", "Chức vụ quản lý"],
    ],
    0,
  ),
  design: workshop(
    [
      "Workshop: create a one-page proposal",
      "Thực hành: lập đề cương một trang",
    ],
    [
      "Choose reminders, wallet onboarding, or branch access. Write your population and data window, unit, outcome and exposure, mechanism, feasible comparison, one confounder, and one falsifiable implication. Include a small evidence matrix with two papers whose samples or measures differ.",
      "Chọn nhắc trả nợ, nhập môn ví hoặc tiếp cận chi nhánh. Viết tổng thể, cửa sổ dữ liệu, đơn vị, kết quả và tác động, cơ chế, so sánh khả thi, một yếu tố nhiễu và một hệ quả có thể bác bỏ. Lập ma trận nhỏ với hai bài khác mẫu hoặc thước đo.",
    ],
    [
      "For reminders define borrower-month, eligible repayments at one lender over one quarter, and paid within seven days of the due date. Randomized invitations can support an effect-of-offer estimate. If rollout was voluntary, state association and identify baseline risk as a confounder. Compare papers by definition and method, not a count of conclusions.",
      "Với lời nhắc, định nghĩa người vay–tháng, khoản đến hạn đủ điều kiện tại một tổ chức trong quý, và trả trong bảy ngày từ hạn. Lời mời ngẫu nhiên hỗ trợ ước tính hiệu ứng được mời. Nếu tự nguyện, nói liên hệ và nhận diện rủi ro nền là nhiễu. So bài theo định nghĩa và phương pháp, không đếm kết luận.",
    ],
    [
      "What should be changed in a proposal that compares self-selected users but promises a causal estimate?",
      "Đề cương so người tự chọn nhưng hứa ước tính nhân quả cần sửa gì?",
    ],
    [
      ["Delete the population", "Xóa tổng thể"],
      [
        "Strengthen the design or limit the claim to association",
        "Củng cố thiết kế hoặc giới hạn phát biểu ở liên hệ",
      ],
      ["Keep the claim and omit limitations", "Giữ khẳng định và bỏ giới hạn"],
    ],
    1,
  ),
  search: workshop(
    [
      "Workshop: produce an auditable reading list",
      "Thực hành: lập danh sách đọc kiểm tra được",
    ],
    [
      `Download the [search-log template](${assets}/search-log.csv). Run a wallet-adoption query on Scholar and OpenAlex or IDEAS, then a Vietnamese query on VJOL. Record exact queries and dates. Save six eligible records, link duplicated versions, verify metadata through a DOI or journal page, and record a reason for each full-text exclusion.`,
      `Tải [mẫu nhật ký tìm kiếm](${assets}/search-log.csv). Tìm chấp nhận ví trên Scholar và OpenAlex hoặc IDEAS, rồi tìm tiếng Việt trên VJOL. Ghi câu truy vấn chính xác và ngày. Giữ sáu bản đủ tiêu chí, nối các phiên bản trùng, xác minh bằng DOI hay trang tạp chí và ghi lý do loại từng bài sau đọc toàn văn.`,
    ],
    [
      "A good submission separates logged search results from the screened evidence set. Include one working paper check, one forward or backward citation trace, and one finding the original queries missed. Do not need to claim exhaustive coverage; explain the most consequential limitation of the search.",
      "Bài tốt tách kết quả tìm ghi nhận khỏi bộ bằng chứng đã lọc. Gồm một lần kiểm bản thảo, một lần lần trích dẫn xuôi/ngược và một nguồn mà truy vấn đầu bỏ sót. Không cần tuyên bố bao phủ toàn bộ; giải thích giới hạn quan trọng nhất.",
    ],
    [
      "What makes the search rerunnable?",
      "Điều gì khiến người khác chạy lại tìm kiếm được?",
    ],
    [
      ["A screenshot of only the first hit", "Ảnh chỉ kết quả đầu"],
      ["Six citation counts", "Sáu số lượt trích dẫn"],
      [
        "Exact queries, search engines, dates, fields, and eligibility rules",
        "Truy vấn, công cụ, ngày, trường và tiêu chí chính xác",
      ],
    ],
    2,
  ),
  endnote: workshop(
    [
      "Workshop: from an RIS file to a checked bibliography",
      "Thực hành: từ RIS đến thư mục đã kiểm tra",
    ],
    [
      `Download [the fictional EndNote practice records](${assets}/endnote-practice.ris). Import into a new practice library with all records visible. Save the import count. Compare the deliberate duplicate and retain the complete record with any useful attachments or notes. Make a group, cite the three unique training items in Word, switch styles, restore the required style, then test a backup. The records are fictional and must not be cited as evidence outside the exercise.`,
      `Tải [bản ghi giả định thực hành EndNote](${assets}/endnote-practice.ris). Nhập vào thư viện mới và hiển thị tất cả bản ghi. Lưu số lượng nhập. So cặp trùng có chủ đích rồi giữ bản đầy đủ cùng tệp hay ghi chú cần thiết. Tạo nhóm, trích ba tài liệu thực hành duy nhất trong Word, đổi rồi trả kiểu yêu cầu, sau đó thử bản sao lưu. Đây là bản ghi giả định, không dẫn làm bằng chứng bên ngoài bài tập.`,
    ],
    [
      "Expect four imports and three unique items after resolving the duplicate. Check journal versus report type and corporate author rendering. Keep an editable Word master and restore a backup to a separate practice location. No EndNote access? Follow the simulation and write the decisions and expected output before trying the licensed software later.",
      "Dự kiến nhập bốn và còn ba tài liệu duy nhất sau bỏ trùng. Kiểm loại bài tạp chí hay báo cáo và hiển thị tác giả tổ chức. Giữ bản Word chính chỉnh sửa được và thử khôi phục vào vị trí thực hành riêng. Chưa có EndNote? Theo tình huống, viết các quyết định và kết quả mong đợi rồi thử phần mềm được cấp quyền sau.",
    ],
    [
      "How many unique training items remain after the deliberate duplicate is resolved?",
      "Sau xử lý bản trùng có chủ đích còn bao nhiêu tài liệu duy nhất?",
    ],
    [
      ["3", "3"],
      ["4", "4"],
      ["2", "2"],
    ],
    0,
  ),
  measurement: workshop(
    [
      "Workshop: audit a financial data dictionary",
      "Thực hành: kiểm từ điển dữ liệu tài chính",
    ],
    [
      "Design data for digital-use and loan repayment. Define five variables with name, construct, unit, source, eligible population, values, missing codes, reference window, and disclosure limits. Compare a monthly filing in million VND with another in billion VND. Tell a reviewer exactly how to detect a unit mismatch.",
      "Thiết kế dữ liệu về sử dụng số và trả nợ. Định nghĩa năm biến gồm tên, khái niệm, đơn vị, nguồn, tổng thể đủ điều kiện, giá trị, mã thiếu, thời gian và giới hạn tiết lộ. So báo cáo triệu đồng với báo cáo tỷ đồng. Nêu chính xác cách phát hiện nhầm đơn vị.",
    ],
    [
      "One thousand million equals one billion. Write conversion on a copy, retain the source amount, and compare a known line to its original filing. Bank-month identifiers must be consistent. Missing repayment outcome is not 'not repaid'; the data dictionary must allow a third status where applicable.",
      "Một nghìn triệu bằng một tỷ. Ghi phép đổi trên bản sao, giữ số nguồn và đối chiếu một dòng đã biết với báo cáo gốc. Mã ngân hàng–tháng phải nhất quán. Thiếu kết quả trả nợ không phải 'không trả'; từ điển cần cho trạng thái thứ ba khi phù hợp.",
    ],
    [
      "Convert 2.4 billion VND to million VND.",
      "Đổi 2,4 tỷ đồng sang triệu đồng.",
    ],
    [
      ["24", "24"],
      ["2,400", "2.400"],
      ["240", "240"],
    ],
    1,
  ),
  methods: workshop(
    [
      "Workshop: code three onboarding interviews",
      "Thực hành: mã hóa ba phỏng vấn nhập môn",
    ],
    [
      "Read these fictional excerpts: A, 'I saw an unclear fee'; B, 'I distrusted the permission request'; C, 'I understood the fee but my connection timed out'. Mark initial codes and write one theme. Keep the negative case and specify which interview prompt you would change next.",
      "Đọc trích đoạn giả định: A, 'Tôi thấy khoản phí không rõ'; B, 'Tôi không tin yêu cầu quyền truy cập'; C, 'Tôi hiểu phí nhưng kết nối hết thời gian'. Gán mã bước đầu và viết một chủ đề. Giữ ca ngoại lệ và nêu câu hỏi phỏng vấn sẽ thay đổi tiếp.",
    ],
    [
      "A suggests fee transparency, B privacy trust, and C technical reliability. A tentative theme is 'barriers emerge at different onboarding steps'. A focused prompt should ask for the last step completed and why. C is evidence against a single fee-only explanation, not against the existence of transparency barriers for some users.",
      "A gợi minh bạch phí, B tin cậy riêng tư, C độ tin cậy kỹ thuật. Chủ đề sơ bộ là 'rào cản xuất hiện ở các bước nhập môn khác nhau'. Hỏi bước cuối đã hoàn thành và lý do. C là bằng chứng chống giải thích chỉ do phí, không bác bỏ rào cản minh bạch với một số người.",
    ],
    ["What is the best use of excerpt C?", "Nên dùng trích đoạn C thế nào?"],
    [
      ["Ignore it as an exception", "Bỏ qua vì ngoại lệ"],
      [
        "Use it to claim everyone has connectivity problems",
        "Dùng để nói ai cũng khó kết nối",
      ],
      [
        "Use it to test the scope of the fee-only theme",
        "Dùng để kiểm tra phạm vi chủ đề chỉ do phí",
      ],
    ],
    2,
  ),
  analysis: workshop(
    [
      "Workshop: reproduce a small regression result",
      "Thực hành: tái lập kết quả hồi quy nhỏ",
    ],
    [
      "Four fictional observations give loan term X = 1, 2, 3, 4 months and costs Y = 3, 4, 7, 8 units. Plot the points; compute the means; use β = Σ[(X−X̄)(Y−Ȳ)] / Σ[(X−X̄)²], then α = Ȳ − βX̄. Verify with a spreadsheet's slope and intercept or your statistics software. Record units, observation count, and commands or formulas.",
      "Bốn quan sát giả định có kỳ hạn X = 1, 2, 3, 4 tháng và chi phí Y = 3, 4, 7, 8 đơn vị. Vẽ điểm, tính trung bình, dùng β = Σ[(X−X̄)(Y−Ȳ)] / Σ[(X−X̄)²], rồi α = Ȳ − βX̄. Đối chiếu bằng hàm độ dốc/hệ số chặn bảng tính hoặc phần mềm thống kê. Ghi đơn vị, số quan sát và lệnh/công thức.",
    ],
    [
      "X̄ = 2.5 and Ȳ = 5.5. The numerator is 9 and the denominator is 5, so β = 1.8 and α = 1.0. Predict 6.4 at X = 3; the residual is +0.6. Four invented observations do not establish causality or support population-level inference.",
      "X̄ = 2,5 và Ȳ = 5,5. Tử số 9, mẫu số 5 nên β = 1,8 và α = 1,0. Dự báo 6,4 tại X = 3; phần dư +0,6. Bốn quan sát giả định không xác lập nhân quả hay suy luận tổng thể.",
    ],
    [
      "What is the slope in cost units per additional month?",
      "Độ dốc là bao nhiêu đơn vị chi phí mỗi tháng thêm?",
    ],
    [
      ["1.8", "1,8"],
      ["5.5", "5,5"],
      ["0.6", "0,6"],
    ],
    0,
  ),
  journals: workshop(
    [
      "Workshop: audit UEL and two comparison journals",
      "Thực hành: kiểm định danh tạp chí UEL và hai đối chiếu",
    ],
    [
      `Download the [journal audit sheet](${assets}/journal-audit.csv). Choose the UEL journal and two economics comparators. For UEL use one issue before the rename and one after; record the name and ISSN actually printed. Check the journal website, Scopus Sources and Clarivate’s list as applicable, then look up the relevant Vietnam rule. Save dates and evidence URLs, not login information. Start with the [official UEL journal title announcement](${journalSources.uelRename}).`,
      `Tải [bảng kiểm tra tạp chí](${assets}/journal-audit.csv). Chọn tạp chí UEL và hai đối chiếu kinh tế. Với UEL, dùng một số trước đổi tên và một số sau, ghi đúng tên và ISSN in. Tùy trường hợp, tra trang tạp chí, Scopus Sources và danh sách Clarivate rồi quy định Việt Nam phù hợp. Lưu ngày và URL bằng chứng, không lưu thông tin đăng nhập. Bắt đầu ở [thông báo chính thức của tạp chí UEL](${journalSources.uelRename}).`,
    ],
    [
      "An excellent audit separates journal identity, article's coverage year, metric/categorization, and local eligibility. Record 'not verified' when a lookup is blocked or ambiguous. If the publisher claims a quartile but the system and year are missing, do not copy it as a fact. Give a scope-based submission recommendation for one manuscript.",
      "Bảng tốt tách định danh, năm bao phủ của bài, chỉ số/phân ngành và điều kiện trong nước. Ghi 'chưa xác minh' nếu bị chặn hay mơ hồ. Nếu trang nhà xuất bản nói Q nhưng thiếu hệ thống và năm, không chép như sự thật. Đề xuất nơi nộp cho một bản thảo dựa trên phạm vi.",
    ],
    [
      "How should you record an unverified quartile?",
      "Ghi Q chưa xác minh thế nào?",
    ],
    [
      ["Infer it from another title", "Suy từ tên tạp chí khác"],
      [
        "Mark it not verified and name the missing source or year",
        "Ghi chưa xác minh và nêu thiếu nguồn hay năm",
      ],
      ["Choose Q1 to be safe", "Chọn Q1 cho an toàn"],
    ],
    1,
  ),
  writing: workshop(
    [
      "Capstone: draft and defend a finance research brief",
      "Bài tổng hợp: viết và bảo vệ đề cương nghiên cứu tài chính",
    ],
    [
      "Write a 700–1,000 word memo or an approved equivalent. Include one answerable finance question; a short synthesis of verified sources; measurement, ethics, sample, and design; a table or diagram with units; one alternative explanation; and an evidence-backed conclusion. Attach your search log and references from your editable citation library. Use fictional data unless real data have approval.",
      "Viết bản ghi nhớ 700–1.000 từ hoặc mức tương đương được duyệt. Gồm câu hỏi tài chính trả lời được; tổng hợp ngắn nguồn đã xác minh; đo lường, đạo đức, mẫu, thiết kế; bảng hoặc sơ đồ có đơn vị; một giải thích thay thế; kết luận có bằng chứng. Kèm nhật ký tìm kiếm và tài liệu từ thư viện trích dẫn chỉnh sửa được. Dùng số giả định nếu dữ liệu thật chưa được phép.",
    ],
    [
      "Self-review: score 0–2 on each of five criteria: question/design alignment; evidence and citations; measurement and ethics; analysis and uncertainty; and report clarity and limits. For each low score state one repair and revise. This is a writing workshop, not an automatically graded university submission.",
      "Tự đánh giá 0–2 điểm theo năm tiêu chí: câu hỏi khớp thiết kế; bằng chứng và trích dẫn; đo lường và đạo đức; phân tích và bất định; độ rõ và giới hạn. Với mỗi điểm thấp hãy nêu một cách sửa rồi chỉnh. Đây là thực hành viết, không phải bài nộp chính khóa được chấm tự động.",
    ],
    [
      "Which conclusion matches a convenience survey with no causal design?",
      "Kết luận nào hợp khảo sát thuận tiện không có thiết kế nhân quả?",
    ],
    [
      [
        "The observed association holds in this sample; broader or causal claims need better evidence",
        "Liên hệ quan sát được trong mẫu này; suy rộng hay nhân quả cần bằng chứng tốt hơn",
      ],
      [
        "The intervention works for all banks",
        "Can thiệp hiệu quả cho mọi ngân hàng",
      ],
      [
        "There are no limits because the report is polished",
        "Không có giới hạn vì báo cáo trình bày đẹp",
      ],
    ],
    0,
  ),
};

export const scholarVideo = video({
  id: "-UeubV2jRWM",
  credit: "University of Otago, Wellington",
  minutes: 7,
  title: [
    "Video: practical Google Scholar search",
    "Video: tìm kiếm Google Scholar thực hành",
  ],
  focus: [
    "Watch for the relevance/date distinction and when OR can find synonyms. Repeat the workflow with a finance query rather than the example alone.",
    "Chú ý khác biệt giữa độ liên quan và ngày cùng lúc dùng OR tìm từ đồng nghĩa. Lặp quy trình bằng truy vấn tài chính thay vì chỉ ví dụ.",
  ],
  summary: [
    "Use Scholar to find a starting set and citation trails, then rescreen and cross-check with another index. The interface may have changed since recording.",
    "Dùng Scholar tìm bộ ban đầu và lần trích dẫn, rồi lọc lại và đối chiếu chỉ mục khác. Giao diện có thể đã đổi từ lúc quay.",
  ],
});

export const endNoteVideos = [
  ["TryrAvULs3Q", "Windows"],
  ["sgY3j7Kd5f8", "macOS"],
].map(([id, system]) =>
  video({
    id: id!,
    credit: "Clarivate EndNoteTraining",
    minutes: 10,
    title: [
      `Video: EndNote 21 on ${system}`,
      `Video: EndNote 21 trên ${system}`,
    ],
    focus: [
      `Locate import, groups, and Word citations in the ${system} demonstration. If you use EndNote 2025, check documentation for the current label.`,
      `Tìm nhập, nhóm và trích dẫn Word trong trình diễn ${system}. Nếu dùng EndNote 2025, đối chiếu tài liệu cho nhãn hiện hành.`,
    ],
    summary: [
      "Choose the operating system that matches your installation. Use the practice file to reproduce the operations safely in a separate library.",
      "Chọn hệ điều hành đúng bản cài. Dùng tệp mẫu để làm lại các thao tác an toàn trong thư viện riêng.",
    ],
  }),
);
