import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { independentPractice } from "../reading-structure";
import { p } from "./module-kit";
import type { Text } from "./types";

type Case = {
  input: Text;
  result: Text;
  check: Text;
  errors: readonly [Text, Text];
};

const sourceCases: readonly Case[] = [
  {
    input: p(
      "A library wants to group help pages by the tasks described in their headings. Its authorized export contains page IDs, headings, outgoing page links and click counts.",
      "Thư viện muốn nhóm các trang trợ giúp theo công việc nêu trong tiêu đề. Bản xuất được phép dùng có mã trang, tiêu đề, liên kết đi từ mỗi trang và số lượt nhấp.",
    ),
    result: p(
      "Use headings from the page-content table.",
      "Dùng tiêu đề trong bảng nội dung trang.",
    ),
    check: p(
      "Keep one record per page for that version of the site.",
      "Giữ một dòng cho mỗi trang ở phiên bản đó của website.",
    ),
    errors: [
      p(
        "Use click counts as the text describing each task.",
        "Dùng số lượt nhấp thay cho nội dung mô tả công việc.",
      ),
      p(
        "Count the outgoing links as distinct tasks described on the page.",
        "Đếm số liên kết đi ra để suy ra số công việc được mô tả.",
      ),
    ],
  },
  {
    input: p(
      "A museum's site snapshot lists Home → Tickets and Tickets → Hours. There is no row Hours → Tickets and no visitor export.",
      "Ảnh chụp cấu trúc website của bảo tàng ghi Trang chủ → Vé và Vé → Giờ mở cửa. Không có dòng Giờ mở cửa → Vé và không có bản xuất lượt truy cập.",
    ),
    result: p(
      "The snapshot shows a two-link path from Home to Hours.",
      "Ảnh chụp cho thấy có đường đi qua hai liên kết từ Trang chủ đến Giờ mở cửa.",
    ),
    check: p(
      "Treat the links as directed; the reverse route is not established.",
      "Xét liên kết theo chiều đã ghi; chưa có bằng chứng về đường đi ngược lại.",
    ),
    errors: [
      p(
        "Two visitors definitely reached Hours through Tickets.",
        "Chắc chắn có hai người vào Giờ mở cửa qua trang Vé.",
      ),
      p(
        "The row Tickets → Hours also proves Hours → Tickets exists.",
        "Dòng Vé → Giờ mở cửa cũng chứng minh có liên kết Giờ mở cửa → Vé.",
      ),
    ],
  },
  {
    input: p(
      "A learning site wants the number of sessions that clicked a glossary link yesterday. One session can issue several genuine clicks. The approved usage export has event ID, session ID, time and clicked destination.",
      "Một website học tập muốn đếm số phiên đã nhấp vào liên kết tới bảng thuật ngữ hôm qua. Một phiên có thể nhấp thật nhiều lần. Bản ghi được phép dùng có mã sự kiện, mã phiên, thời gian và trang đích.",
    ),
    result: p(
      "Filter to glossary clicks yesterday and count distinct session IDs.",
      "Lọc các lượt nhấp vào bảng thuật ngữ hôm qua rồi đếm mã phiên khác nhau.",
    ),
    check: p(
      "Verify which hours and channels the usage export covers.",
      "Kiểm tra bản xuất bao quát những giờ và kênh nào.",
    ),
    errors: [
      p(
        "Count all rows whose destination is the glossary as different sessions.",
        "Coi mỗi dòng có đích là bảng thuật ngữ là một phiên khác nhau.",
      ),
      p(
        "Count links pointing to the glossary instead of using the usage export.",
        "Đếm các liên kết trỏ tới bảng thuật ngữ thay cho bản ghi lượt nhấp.",
      ),
    ],
  },
  {
    input: p(
      "A catalog snapshot has a direct link from A to B and an indirect route A → C → B. The event export contains page views for B but no click source or referring page.",
      "Website có liên kết trực tiếp từ A đến B và đường đi A → C → B. Bản xuất ghi các lượt xem B nhưng không có nguồn nhấp hay trang giới thiệu.",
    ),
    result: p(
      "The two routes exist in the link snapshot; the route actually used is unknown.",
      "Bảng liên kết cho thấy cả hai đường đều tồn tại; chưa biết người xem thực sự đi đường nào.",
    ),
    check: p(
      "Use permitted events that record the source and destination before claiming a specific path.",
      "Cần bản ghi được phép dùng có cả trang nguồn và trang đích trước khi kết luận về một đường đi cụ thể.",
    ),
    errors: [
      p(
        "Attribute every view of B to the direct link from A.",
        "Quy mọi lượt xem B cho liên kết trực tiếp từ A.",
      ),
      p(
        "Split the views equally between the two routes because both exist.",
        "Chia đều lượt xem cho hai đường vì cả hai cùng tồn tại.",
      ),
    ],
  },
  {
    input: p(
      "In a stored set of product pages, the delivery estimate appears in a labeled field on some pages and only in free text on others. The URL list and click log do not include the estimate.",
      "Trong bộ trang sản phẩm đã lưu, thời gian giao dự kiến nằm trong trường có nhãn ở một số trang, nhưng chỉ xuất hiện trong phần mô tả ở các trang khác. Danh sách địa chỉ trang và nhật ký nhấp không có giá trị này.",
    ),
    result: p(
      "Extract the estimate from the stored page content.",
      "Trích thời gian giao dự kiến từ nội dung trang đã lưu.",
    ),
    check: p(
      "Verify both page layouts and mark estimates you could not read as missing.",
      "Kiểm tra cả hai dạng bố cục và đánh dấu thiếu nếu không đọc được thời gian dự kiến.",
    ),
    errors: [
      p(
        "Treat a missing estimate as delivery in zero days.",
        "Coi ô không có thời gian là giao trong 0 ngày.",
      ),
      p(
        "Use each page's click count as its delivery estimate.",
        "Dùng số lượt nhấp của trang làm thời gian giao dự kiến.",
      ),
    ],
  },
  {
    input: p(
      "A February help-site snapshot has no link to Reset from Home. An approved January log shows recorded clicks Home → Reset. The export dates are trustworthy and neither covers the other month.",
      "Ảnh chụp website trợ giúp tháng 2 không có liên kết từ Trang chủ đến Đặt lại. Nhật ký tháng 1 được phép dùng có ghi lượt nhấp từ Trang chủ đến Đặt lại. Ngày của hai nguồn đáng tin cậy và mỗi nguồn chỉ phản ánh tháng của mình.",
    ),
    result: p(
      "Report the January clicks and February structure separately.",
      "Báo riêng lượt nhấp tháng 1 và cấu trúc liên kết tháng 2.",
    ),
    check: p(
      "Match the site version and the usage window before comparing structure and behavior.",
      "Căn đúng phiên bản website với thời gian ghi nhận hành vi trước khi so hai nguồn.",
    ),
    errors: [
      p(
        "Delete the January events because February has no such link.",
        "Xóa sự kiện tháng 1 vì tháng 2 không còn liên kết đó.",
      ),
      p(
        "Use the January log as proof the link still exists in February.",
        "Dùng nhật ký tháng 1 để khẳng định tháng 2 vẫn có liên kết.",
      ),
    ],
  },
];

const appliedCases: readonly Case[] = [
  {
    input: p(
      "An eligible group has 20 app sessions and 10 Web sessions. Only the Web export is complete: four Web sessions clicked Help. The same Help link exists in both channels.",
      "Nhóm đủ điều kiện gồm 20 phiên ứng dụng và 10 phiên Web. Chỉ bản xuất Web đầy đủ, có bốn phiên Web nhấp Trợ giúp. Cả hai kênh đều có liên kết Trợ giúp.",
    ),
    result: p(
      "Report 4/10 for Web and leave the app rate unknown.",
      "Báo tỷ lệ Web là 4/10 và ghi tỷ lệ ứng dụng là chưa biết.",
    ),
    check: p(
      "Record separately that usage outcomes are available for 10 of the 30 eligible sessions.",
      "Ghi riêng rằng chỉ có kết quả sử dụng cho 10 trong 30 phiên đủ điều kiện.",
    ),
    errors: [
      p(
        "Report 4/30 as the measured cross-channel rate.",
        "Báo 4/30 là tỷ lệ đo được cho cả hai kênh.",
      ),
      p(
        "Assign the app channel the same 40% rate because the link is in both channels.",
        "Gán tỷ lệ 40% cho ứng dụng vì hai kênh đều có liên kết.",
      ),
    ],
  },
  {
    input: p(
      "One source has three outgoing links from Home. Another source shows clicks (E1,S1,Help), (E1,S1,Help), (E2,S1,Help), and (E3,S2,Help). The repeated E1 row is a confirmed retry; the other IDs are genuine distinct events.",
      "Một nguồn ghi ba liên kết đi từ Trang chủ. Nguồn kia ghi các lượt nhấp (E1; S1; Trợ giúp), (E1; S1; Trợ giúp), (E2; S1; Trợ giúp) và (E3; S2; Trợ giúp). Dòng E1 lặp là bản gửi lại đã xác nhận; các mã khác là sự kiện riêng.",
    ),
    result: p(
      "Keep three unique click events representing two sessions.",
      "Giữ ba lượt nhấp khác nhau, thuộc hai phiên.",
    ),
    check: p(
      "Use event ID to remove retries and session ID to count sessions.",
      "Dùng mã sự kiện để loại bản gửi lại và mã phiên để đếm phiên.",
    ),
    errors: [
      p(
        "Report three sessions because the site has three outgoing links.",
        "Báo ba phiên vì website có ba liên kết đi ra.",
      ),
      p(
        "Remove one row per repeated session to reconstruct all click events.",
        "Bỏ các dòng cùng mã phiên để khôi phục đầy đủ số sự kiện nhấp.",
      ),
    ],
  },
  {
    input: p(
      "A shop publishes one Help → Returns link. Its log has 180 views of Returns over a week but cannot distinguish direct visits, search visits and link clicks.",
      "Cửa hàng đặt một liên kết từ Trợ giúp đến Trả hàng. Nhật ký một tuần ghi 180 lượt xem trang Trả hàng nhưng không phân biệt truy cập trực tiếp, truy cập từ tìm kiếm và nhấp liên kết.",
    ),
    result: p(
      "Use 180 as recorded page views, not as clicks on the Help link.",
      "Chỉ dùng 180 làm số lượt xem đã ghi, không coi là số lượt nhấp từ Trợ giúp.",
    ),
    check: p(
      "Collect authorized source-specific click records and eligible link exposures to estimate a click rate.",
      "Muốn tính tỷ lệ nhấp, cần bản ghi nhấp theo nguồn và số lượt hiển thị liên kết đủ điều kiện, trong phạm vi được phép.",
    ),
    errors: [
      p(
        "Divide the 180 page views by one link to get the click rate.",
        "Lấy 180 lượt xem chia cho một liên kết để tính tỷ lệ nhấp.",
      ),
      p(
        "Count the 180 page views as 180 different people clicking Help → Returns.",
        "Coi 180 lượt xem là 180 người khác nhau đã nhấp từ Trợ giúp sang Trả hàng.",
      ),
    ],
  },
  {
    input: p(
      "A navigation export lists A → B, A → C and B → C. A separate monthly table gives counts of mouse clicks on A → B, but has no counts for the other links.",
      "Bảng điều hướng ghi A → B, A → C và B → C. Bảng tổng hợp tháng khác ghi số lượt nhấp chuột từ A sang B, nhưng không có số đếm của các liên kết còn lại.",
    ),
    result: p(
      "C has two incoming links in the snapshot; its click count is not established.",
      "Trong ảnh chụp có hai liên kết trỏ đến C; chưa xác định được số lượt nhấp vào C.",
    ),
    check: p(
      "Check that the missing links were tracked in the same window before comparing their usage.",
      "Kiểm tra các liên kết còn thiếu có được ghi nhận trong cùng kỳ không trước khi so lượt sử dụng.",
    ),
    errors: [
      p(
        "Report zero clicks to C because neither link is listed in the usage table.",
        "Báo C không có lượt nhấp vì hai liên kết không xuất hiện trong bảng sử dụng.",
      ),
      p(
        "Report twice as many clicks to C as to B because C has two incoming links.",
        "Báo số lượt nhấp đến C gấp đôi đến B vì C có hai liên kết trỏ tới.",
      ),
    ],
  },
  {
    input: p(
      "Two versions of a course page show the same price text. The newer version moves its registration link. Registrations rose from 20 to 25, but the two periods also used different advertising campaigns.",
      "Hai phiên bản trang khóa học hiển thị cùng mức giá. Bản mới đổi vị trí liên kết đăng ký. Số đăng ký tăng từ 20 lên 25, nhưng hai kỳ cũng chạy hai chiến dịch quảng cáo khác nhau.",
    ),
    result: p(
      "Describe the unchanged price, link relocation and observed registrations as separate facts.",
      "Báo riêng ba dữ kiện: giá không đổi, vị trí liên kết thay đổi và số đăng ký quan sát được.",
    ),
    check: p(
      "Use a comparable exposure design before attributing the increase to the placement change.",
      "Cần thiết kế so sánh với mức tiếp cận tương đương trước khi quy mức tăng cho vị trí liên kết.",
    ),
    errors: [
      p(
        "The unchanged price proves moving the link caused five additional registrations.",
        "Giá không đổi chứng minh chuyển vị trí liên kết tạo thêm năm đăng ký.",
      ),
      p(
        "The link's new position proves each person reached the form through that link.",
        "Vị trí mới chứng minh mọi người đều vào biểu mẫu từ liên kết đó.",
      ),
    ],
  },
  {
    input: p(
      "An authorized table reports 12 impressions of the Help link and four unique sessions with a click. The impressions table has no session ID and may repeat sessions.",
      "Bảng được phép dùng ghi liên kết Trợ giúp hiển thị 12 lần và có bốn phiên khác nhau đã nhấp. Bảng lượt hiển thị không có mã phiên và có thể lặp phiên.",
    ),
    result: p(
      "You cannot compute the share of exposed sessions that clicked from these two totals.",
      "Chưa thể tính tỷ lệ phiên đã nhấp trong số phiên thấy liên kết từ hai số tổng này.",
    ),
    check: p(
      "Find the distinct exposed sessions in the same window and count clicking sessions among them.",
      "Đếm số phiên khác nhau đã thấy liên kết trong cùng kỳ, rồi đếm số phiên đã nhấp trong chính nhóm đó.",
    ),
    errors: [
      p(
        "The session click rate is exactly 4/12.",
        "Tỷ lệ phiên nhấp đúng bằng 4/12.",
      ),
      p(
        "Replace the denominator by the count of pages that link to Help.",
        "Thay mẫu số bằng số trang có liên kết đến Trợ giúp.",
      ),
    ],
  },
];

export function miningWebEvidenceQuestion(stock: BankQuestion) {
  if (stock.poolKey !== "data-mining-web") return;
  const index = Number(stock.id.split("-").at(-1));
  const slot = stock.difficulty === "MEDIUM" ? index : index - 8;
  if (!Number.isInteger(slot) || slot < 0 || slot >= sourceCases.length) return;
  const entry = (stock.difficulty === "HARD" ? appliedCases : sourceCases)[
    slot
  ]!;
  const at = (slot + (stock.difficulty === "HARD" ? 1 : 0)) % 3;
  if (stock.kind === "MATCHING") {
    const entries = [0, 1, 2]
      .map((offset) => (slot + offset) % sourceCases.length)
      .map((i) => sourceCases[i]!);
    const stem = p(
      "Match each case to the evidence-based action or conclusion.",
      "Ghép từng tình huống với cách xử lý hoặc kết luận có căn cứ.",
    );
    const pairs = (lang: 0 | 1) =>
      entries.map(({ input, result }) => ({
        left: input[lang],
        right: result[lang],
      }));
    return {
      prompt: stem[0],
      promptVi: stem[1],
      definition: { pairs: pairs(0) },
      definitionVi: { pairs: pairs(1) },
    };
  }
  const multi = stock.kind === "MULTIPLE_CHOICE";
  if (!multi && stock.kind !== "SINGLE_CHOICE") return;
  const choices = [...entry.errors];
  choices.splice(at, 0, entry.result);
  if (multi) choices.splice((at + 2) % 4, 0, entry.check);
  const correct = choices.flatMap((choice, i) =>
    choice === entry.result || choice === entry.check ? [i] : [],
  );
  const stem = multi
    ? p(
        "Select the supported conclusion and the relevant check.",
        "Chọn kết luận có căn cứ và bước kiểm tra phù hợp.",
      )
    : p(
        "Which conclusion or action fits the evidence?",
        "Kết luận hoặc cách xử lý nào phù hợp với dữ kiện?",
      );
  return {
    prompt: [entry.input[0], stem[0]].join("\n\n"),
    promptVi: [entry.input[1], stem[1]].join("\n\n"),
    definition: { options: choices.map((x) => x[0]), correct },
    definitionVi: { options: choices.map((x) => x[1]), correct },
  };
}

const asset = (name: string, label: Text, lang: 0 | 1) =>
  `[${label[lang]}](/course-materials/practice/data-mining/${name}.csv)`;

export function miningWebSourcePractice(lang: 0 | 1) {
  const links = [
    asset(
      "web-source-pages",
      p("Page content snapshot", "Ảnh chụp nội dung trang"),
      lang,
    ),
    asset(
      "web-source-links",
      p("Directed link snapshot", "Ảnh chụp liên kết có chiều"),
      lang,
    ),
    asset(
      "web-source-usage",
      p("Partial Web usage export", "Bản xuất một phần bản ghi Web"),
      lang,
    ),
  ]
    .map((link) => "- " + link)
    .join("\n");
  const scenario = p(
    "A help site's teaching export covers March 3–9. Its link snapshot and page content were recorded at the start of the week. The usage file contains the observed Web events only; the partner channel was not captured, and some visits can arrive directly or from another site. A repeated event ID with the same fields is a confirmed retry.",
    "Bộ dữ liệu giả lập của website trợ giúp dùng cho tuần 3–9 tháng 3. Nội dung và liên kết được chụp vào đầu tuần. Tệp sử dụng chỉ chứa sự kiện Web đã ghi nhận, không có kênh đối tác. Một số lượt xem có thể đến trực tiếp hoặc từ website khác. Nếu mã sự kiện và các trường đều trùng, đó là một lần gửi lại đã xác nhận.",
  );
  const task = p(
    "**1. Page content.** In a spreadsheet, filter the page table to topic `returns`. List the page IDs and headlines.\n\n**2. Link structure.** Filter the link table by `to_page = returns`. List the source pages. Then follow the arrows from `home` to find another path to `returns` that passes through an intermediate page.\n\n**3. Recorded behavior.** Copy the usage table. Remove duplicate `event_id` values in the copy, filter `event_kind = link_click` and `to_page = returns`, and count distinct `session_id` values. Separately filter `event_kind = page_view` for the same destination and count those sessions. Write one statement supported by each source. Explain why you cannot infer a partner-channel rate or a click-through rate from these files.",
    "**1. Nội dung trang.** Mở bảng bằng phần mềm bảng tính và lọc chủ đề `returns`. Ghi mã trang và tiêu đề tìm được.\n\n**2. Cấu trúc liên kết.** Lọc bảng liên kết theo `to_page = returns` rồi ghi các trang nguồn. Lần theo chiều mũi tên từ `home` để tìm thêm một đường đến `returns` qua một trang trung gian.\n\n**3. Hành vi đã ghi nhận.** Tạo bản sao bảng sử dụng. Bỏ các dòng lặp theo `event_id`, lọc `event_kind = link_click` và `to_page = returns`, rồi đếm các mã `session_id` khác nhau. Lọc riêng `event_kind = page_view` với cùng trang đích rồi đếm số phiên. Viết một kết luận có căn cứ từ mỗi nguồn. Giải thích tại sao chưa thể tính tỷ lệ của kênh đối tác hay tỷ lệ nhấp liên kết.",
  );
  const answer = p(
    "| Source | Result | What it supports |\n| --- | --- | --- |\n| Content | `returns`: How to return an order; `refund-status`: Check the status of a refund | Two stored pages are labeled with the returns topic. |\n| Links | `help` and `home` link to `returns`; `home → help → returns` is also possible | The paths existed in the snapshot, whether or not anyone used them. |\n| Web usage | 3 link-click events in 2 sessions (`S1`, `S2`); page views in 3 sessions (`S1`, `S2`, `S3`) | `S1` generated two genuine clicks; the duplicate is not a third click. `S3` viewed the page without a recorded link click. |\n\nThe files do not record partner activity or eligible link impressions. Do not use page views as the numerator for link clicks, or use the number of links as the denominator.",
    "| Nguồn | Kết quả | Có thể kết luận gì? |\n| --- | --- | --- |\n| Nội dung | `returns`: How to return an order (Cách trả hàng); `refund-status`: Check the status of a refund (Xem tình trạng hoàn tiền) | Hai trang đã lưu có chủ đề trả hàng. |\n| Liên kết | `help` và `home` trỏ đến `returns`; còn có đường `home → help → returns` | Các đường này tồn tại khi chụp website, dù có người đi qua hay không. |\n| Bản ghi Web | 3 lượt nhấp trong 2 phiên (`S1`, `S2`); lượt xem thuộc 3 phiên (`S1`, `S2`, `S3`) | `S1` có hai lần nhấp thật; dòng lặp không phải lần thứ ba. `S3` có lượt xem nhưng không có lượt nhấp nào được ghi. |\n\nCác tệp không có hoạt động của kênh đối tác hay số lượt hiển thị liên kết đủ điều kiện. Không lấy lượt xem thay số lượt nhấp, cũng không dùng số liên kết làm mẫu số.",
  );
  return [
    scenario[lang],
    links,
    independentPractice([task, answer], lang),
  ].join("\n\n");
}
