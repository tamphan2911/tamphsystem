import { fintechLesson, source, sources, t } from "./model";

export const canvasEvidence = [
  fintechLesson({
    key: "connect-canvas-assumptions-to-their-prerequisites",
    title: t(
      "Connect claims across the canvas",
      "Nối các giả định giữa những ô Lean Canvas",
    ),
    concept: t(
      "A dependency is something that must be true before a second claim can be tested or delivered. The nine boxes of a canvas are linked: a promise may depend on a data source, and a price test may depend on reaching the person who can buy. An untested prerequisite does not make every later claim false; it makes those claims conditional.",
      "Điều kiện tiên quyết là việc phải đúng hoặc làm được thì mới kiểm hay thực hiện được việc sau. Chín ô Lean Canvas có liên hệ: lời hứa có thể cần một nguồn dữ liệu, còn thử giá có thể cần gặp đúng người được quyền mua. Chưa kiểm điều kiện trước không có nghĩa nhận định sau sai; chỉ có nghĩa nó còn phụ thuộc điều kiện đó.",
    ),
    method: t(
      "Pick one customer segment and trace the promise back to its observed problem, necessary inputs and cost. Draw arrows only for dependencies you can explain. Mark which links have evidence and name the first test where a failure would change the model. Do not add a feature just to cover an untested link.",
      "Chọn một nhóm khách và lần ngược từ lời hứa về vấn đề đã quan sát, đầu vào cần có và chi phí. Chỉ vẽ mũi tên ở chỗ giải thích được việc nào phụ thuộc việc nào. Đánh dấu liên hệ đã có chứng từ và chọn lần thử đầu tiên mà nếu trượt thì mô hình phải đổi. Đừng thêm tính năng chỉ để lấp chỗ chưa kiểm.",
    ),
    worked: t(
      "Sổ Quầy promises that an owner can close earlier. Independent completion requires a compatible payout export. In a trial, nine of twelve starters can retrieve one and only seven of those can reconcile. The first actionable gap is retrieval for three starters; two more fail later. A faster matching screen cannot by itself help the three without records.",
      "Sổ Quầy hứa giúp chủ quầy chốt sổ sớm hơn. Muốn tự làm xong cần bảng kê tiền về đọc được. Trong 12 quầy bắt đầu, chín quầy lấy được bảng kê và chỉ bảy trong số đó đối soát được. Việc vướng đầu tiên là ba quầy chưa lấy được tệp; hai quầy khác vướng ở bước sau. Làm màn hình ghép nhanh hơn chưa giúp được ba quầy thiếu dữ liệu.",
    ),
    variation: t(
      "If a merchant buys an assisted service precisely because it cannot export records alone, that may belong on a separate canvas. The promise, support effort and pricing basis differ from a self-service offer.",
      "Nếu quầy mua dịch vụ có người làm cùng vì không tự xuất được hồ sơ, có thể cần bản Canvas riêng. Lời hứa, công hỗ trợ và cách tính giá khác với gói tự thao tác.",
    ),
    practice: [
      t(
        "Ten branch clerks finish the demo, but only headquarters can buy or approve statement use. Link the segment, channel, permission and revenue assumptions. Name a single next test before spending on more clerk training.",
        "Mười nhân viên chi nhánh làm xong bản trình diễn, nhưng chỉ trụ sở có quyền mua hoặc duyệt dùng bảng kê. Nối các giả định về nhóm khách, kênh, quyền dùng hồ sơ và doanh thu. Nêu một lần thử tiếp trước khi tốn thêm công huấn luyện nhân viên.",
      ),
      t(
        "Clerks are users; headquarters is the buyer and access approver. A channel reaching clerks demonstrates usability only. Offer the named reviewer a scoped synthetic demonstration and a specific purchase proposal. Record the decision separately before projecting branch revenue or enabling real data.",
        "Nhân viên là người dùng; trụ sở là bên mua và duyệt quyền. Kênh chỉ tới nhân viên mới giúp kiểm dùng được hay không. Đưa người có quyền bản trình diễn giả lập đúng phạm vi và đề nghị mua cụ thể. Ghi quyết định riêng trước khi dự báo thu từ chi nhánh hoặc mở hồ sơ thật.",
      ),
    ],
    reading: source(
      sources.canvas,
      "Running Lean, chapter 1: Refining Your Lean Canvas",
      t(
        "Follow one link from the promised outcome to a different box.",
        "Tìm một liên hệ từ kết quả đã hứa tới một ô khác.",
      ),
    ),
    check: [
      t(
        "The self-service promise requires a source most intended users cannot access. What should be tested before polishing its interface?",
        "Lời hứa tự làm cần nguồn mà phần lớn khách mục tiêu không lấy được. Nên kiểm gì trước khi trau chuốt giao diện?",
      ),
      t(
        "Whether a permitted, usable route to the needed records exists for the segment.",
        "Nhóm khách có cách được phép và thực sự lấy được hồ sơ cần thiết không.",
      ),
      t(
        "Only whether the button color attracts clicks.",
        "Chỉ kiểm màu nút có hút lượt nhấp không.",
      ),
      t(
        "An annual renewal rate for a product no one can yet run.",
        "Tỷ lệ gia hạn năm của sản phẩm chưa ai chạy được.",
      ),
    ],
    explanation: t(
      "Without a usable input, improvements at a later stage cannot establish that this promise can be delivered.",
      "Thiếu đầu vào dùng được thì cải tiến bước sau chưa chứng minh thực hiện được lời hứa.",
    ),
    minutes: 24,
  }),
  fintechLesson({
    key: "prioritize-assumptions-by-decision-impact-and-evidence-cost",
    title: t(
      "Test the assumption that could change the decision",
      "Kiểm giả định có thể làm đổi quyết định trước",
    ),
    concept: t(
      "Assumptions differ in consequence and uncertainty. A high-consequence assumption could make the model infeasible if false. The cheapest experiment is not necessarily the best experiment, but one that cannot affect the next decision is weak even if it is easy. Separate constraints from preferences when arranging tests.",
      "Giả định khác nhau về độ chưa chắc và hậu quả. Nếu sai, giả định quan trọng có thể làm mô hình không thực hiện được. Phép thử rẻ nhất chưa chắc tốt nhất, nhưng phép thử không thể làm đổi quyết định tiếp theo thì ít giá trị dù dễ làm. Khi xếp thứ tự, tách điều kiện bắt buộc khỏi điều chỉ mong muốn.",
    ),
    method: t(
      "Write the pending choice, a condition that could reverse it, and the smallest credible source of evidence. Estimate time and scope, not just money. For each result specify proceed, revise, or wait for missing evidence. Revisit the priority once the first uncertainty has been resolved.",
      "Ghi lựa chọn đang chờ, điều có thể đảo quyết định và cách ít tốn nhất để có bằng chứng đáng tin. Ước tính cả thời gian và phạm vi, không chỉ tiền. Với từng kết quả, ghi đi tiếp, sửa hay chờ chứng từ. Khi làm rõ điều chưa biết đầu tiên, xếp lại ưu tiên.",
    ),
    worked: t(
      "An owner-run stall workflow might save time, but the venture has not shown it can use any compatible allowed statement. A logo test takes half a day; a permission review and synthetic compatibility check takes two days. The second can prevent a two-week build for an unavailable source. Once that source is viable, test measured task value rather than automatically building.",
      "Cách làm cho quầy tự quản có thể tiết kiệm giờ, nhưng dự án chưa chứng minh có bảng kê vừa tương thích vừa được phép dùng. Thử logo mất nửa ngày; rà quyền và thử tương thích bằng tệp giả mất hai ngày. Việc thứ hai có thể tránh hai tuần làm bộ nhập cho nguồn không dùng được. Có nguồn khả thi rồi vẫn cần đo lợi ích thao tác, không tự động xây ngay.",
    ),
    variation: t(
      "A test that depends on a permission not yet granted can be redesigned around synthetic data, but the evidence must remain scoped to feasibility. It does not answer the legal or operational question of using live records.",
      "Phép thử còn chờ quyền có thể thiết kế lại với dữ liệu giả, nhưng kết quả chỉ nói về khả năng làm được. Nó không giải quyết việc hồ sơ thật có được phép hay vận hành được ngoài thực tế không.",
    ),
    practice: [
      t(
        "The team can spend two days checking whether a verified statement can be retrieved, or one day comparing two homepage headlines. It must choose whether to fund work on a new connector. State which test goes first and an outcome that would move the work to a different assumption.",
        "Nhóm có thể dành hai ngày kiểm xem lấy được bảng kê để xác minh hay không, hoặc một ngày so hai câu mở đầu trên website. Nhóm phải quyết có cấp tiền làm bộ kết nối mới không. Nêu việc thử trước và kết quả nào khiến nhóm chuyển sang kiểm giả định khác.",
      ),
      t(
        "Check the statement route first. If the needed records are available within the permitted scope and usable in a synthetic rehearsal, the team can move to testing customer benefit or price. If not, redesign the source path before funding the connector. The headline test would not resolve this decision.",
        "Kiểm đường lấy bảng kê trước. Nếu có hồ sơ cần trong phạm vi được phép và dùng được khi diễn tập giả lập, nhóm chuyển sang thử lợi ích cho khách hoặc giá. Nếu không, thiết kế lại đường nguồn trước khi chi làm bộ kết nối. So câu mở đầu không gỡ được quyết định này.",
      ),
    ],
    check: [
      t(
        "A test is cheap but cannot change any pending decision. How should it rank against a modest test of a critical unknown?",
        "Một phép thử rẻ nhưng không thể làm đổi quyết định nào đang chờ. Xếp sao so với lần thử vừa sức về điều chưa rõ có tính quyết định?",
      ),
      t(
        "Lower, unless the cheap test can answer another material decision.",
        "Thấp hơn, trừ khi lần thử rẻ giải quyết được một quyết định quan trọng khác.",
      ),
      t(
        "Higher, since the cheapest activity always gives the most evidence.",
        "Cao hơn vì hoạt động rẻ nhất luôn cho nhiều bằng chứng nhất.",
      ),
      t(
        "Equal, because all canvas assumptions have the same consequence.",
        "Ngang nhau vì mọi giả định trong Canvas có hậu quả như nhau.",
      ),
    ],
    explanation: t(
      "A useful test can reduce uncertainty that changes an action. Rank on that value and the cost of collecting it.",
      "Lần thử có ích làm rõ điều có thể đổi hành động. Xếp hạng theo giá trị đó và chi phí để có bằng chứng.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "version-the-canvas-without-rewriting-pilot-history",
    title: t(
      "Version the canvas without rewriting the evidence",
      "Lưu phiên bản Canvas mà không sửa đè kết quả cũ",
    ),
    concept: t(
      "A canvas version records what the team believed at a date. A decision entry says what changed and why. Evidence from a trial may justify updating one box and leaving other boxes uncertain. Keeping the old version shows why a later conclusion differs instead of making the original plan look correct after the fact.",
      "Một phiên bản Canvas ghi điều nhóm tin tại một thời điểm. Nhật ký quyết định ghi đã đổi gì và vì sao. Một đợt thử có thể đủ để sửa một ô nhưng chưa giải quyết những ô còn lại. Giữ bản cũ giúp thấy vì sao kết luận sau thay đổi, thay vì sửa làm như kế hoạch đầu đã đúng sẵn.",
    ),
    method: t(
      "Keep the version, date, segment, claim, linked evidence, previous status, revised status and next action. When a definition changes, do not compare with older numbers unless both can be recalculated on the same basis. Carry untested assumptions forward by name.",
      "Lưu phiên bản, ngày, nhóm khách, nhận định, chứng từ, trạng thái cũ, trạng thái mới và việc tiếp theo. Nếu đổi định nghĩa chỉ số, không so với số cũ trừ khi tính lại được cùng cơ sở. Ghi rõ những giả định chưa kiểm vẫn còn ở bản mới.",
    ),
    worked: t(
      "Version 1 expects three of five enrolled shops to finish unaided. The log shows four completions but two assisted; the qualifying count is two. Version 2 records the result as below the preset gate and limits the next test to improving the step where help was needed. It does not change the revenue claim. Assisted completion can be a future measure, but cannot replace the old result.",
      "Bản 1 kỳ vọng ba trong năm quầy tự làm xong. Nhật ký có bốn lượt xong nhưng hai lượt có hỗ trợ; chỉ hai lượt đúng điều kiện. Bản 2 ghi chưa đạt ngưỡng đã đặt và chỉ thử sửa bước khách phải nhờ giúp. Không đổi giả định doanh thu. Hoàn tất có hỗ trợ có thể là chỉ số về sau, nhưng không thay thế kết quả cũ.",
    ),
    variation: t(
      "A transcription error can be corrected, but preserve the evidence reference, correction date and both values. Correcting a copied count is not the same as changing what counts as success.",
      "Có thể sửa lỗi chép số, nhưng giữ nguồn, ngày sửa và cả hai giá trị. Sửa số chép nhầm khác với đổi định nghĩa của một lượt đạt.",
    ),
    practice: [
      t(
        "The pilot was scheduled for seven days. A participant finishes independently on day eight. Write a version note that preserves the seven-day result and records one possible follow-up decision.",
        "Đợt thử chốt sau bảy ngày. Một người tự làm xong ngày tám. Viết ghi chú phiên bản giữ nguyên kết quả bảy ngày và nêu một quyết định có thể làm tiếp.",
      ),
      t(
        "Keep the day-seven count as originally defined. Record day eight as a later verified result, with its date and reference. If the delayed result matters, test a longer window in a new protocol and label it separately; do not call the original threshold met retroactively.",
        "Giữ số chốt ngày bảy theo định nghĩa ban đầu. Ghi lượt ngày tám là kết quả xác minh sau, kèm ngày và mã. Nếu độ trễ đáng tìm hiểu, dùng kỳ dài hơn ở lần thử mới và ghi riêng, không quay lại nói ngưỡng cũ đã đạt.",
      ),
    ],
    check: [
      t(
        "A team changes its completion definition after a trial. When can it compare the new rate with the old one?",
        "Nhóm đổi định nghĩa hoàn tất sau đợt thử. Khi nào mới so được tỷ lệ mới với cũ?",
      ),
      t(
        "When both can be computed on the same documented basis, while preserving the original decision.",
        "Khi tính lại được cả hai theo cùng cơ sở đã ghi, đồng thời giữ quyết định ban đầu.",
      ),
      t(
        "Whenever the new rate is higher.",
        "Bất cứ khi nào tỷ lệ mới cao hơn.",
      ),
      t(
        "Only after deleting prior versions.",
        "Chỉ sau khi xóa các phiên bản cũ.",
      ),
    ],
    explanation: t(
      "Like-for-like definitions make results comparable, while the original note shows what was known when the decision was made.",
      "Định nghĩa tương đương mới so được; ghi chú cũ cho thấy lúc quyết định nhóm biết được những gì.",
    ),
    minutes: 22,
  }),
];
