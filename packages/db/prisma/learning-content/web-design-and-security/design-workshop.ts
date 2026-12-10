import { designSources as s } from "./design-architecture";
import { chapterPractice, p, webLesson, webPractice } from "./model";

function files(lang: "en" | "vi") {
  const suffix = lang === "vi" ? "-vi" : "";
  return [
    `- [${lang === "vi" ? "Mã danh mục" : "Directory source"}](${webPractice}/local-index${suffix}.html.txt) → index.html`,
    `- [${lang === "vi" ? "Mã giờ thư viện" : "Library hours source"}](${webPractice}/local-hours${suffix}.html.txt) → hours.html`,
    `- [CSS](${webPractice}/local-site.css.txt) → site.css`,
    `- [${lang === "vi" ? "Phiếu kiểm bản dự kiến" : "Candidate review sheet"}](${webPractice}/candidate-release-record.csv)`,
  ].join("\n");
}

export const designWorkshop = webLesson({
  key: "rehearse-a-preview-and-restore-the-baseline",
  title: p(
    "Workshop: verify a candidate and restore the baseline",
    "Thực hành: kiểm bản dự kiến và khôi phục bản mốc",
  ),
  workshop: true,
  theory: [
    p(
      "A candidate is a set of files ready to verify, not proof of release. The baseline in this workshop is an independently saved copy of an earlier working directory.",
      "Bản dự kiến là bộ tệp sẵn sàng đem kiểm, chưa phải bằng chứng phát hành. Bản mốc trong bài là bản sao riêng của danh mục từng hoạt động đúng.",
    ),
    p(
      "For a release decision, test every must-work route at the intended address. If an essential route fails, hold the candidate. For a restore decision, repeat the checks on a newly restored folder and verify its visible data matches the old version.",
      "Khi quyết định phát hành, kiểm mọi đường dẫn bắt buộc tại đúng địa chỉ. Nếu thiếu trang thiết yếu, chưa công bố bản dự kiến. Khi khôi phục, làm lại phép kiểm trên thư mục vừa phục hồi và xác nhận dữ liệu hiển thị khớp bản cũ.",
    ),
    p(
      "All three folders and server addresses stay local. Do not copy unrelated personal data, edit the saved baseline, or publish this intentionally incomplete candidate.",
      "Cả ba thư mục và địa chỉ máy chủ chỉ dùng cục bộ. Không chép dữ liệu cá nhân ngoài bài, không sửa bản mốc đã lưu và không công bố bản dự kiến cố ý thiếu tệp.",
    ),
  ],
  source: [
    s.publishing,
    p(
      "Compare the published location with the intended release files; this chapter rehearses that check only on loopback.",
      "Đối chiếu nơi phục vụ với danh sách tệp phát hành; bài chỉ thử trên địa chỉ vòng lặp.",
    ),
  ],
  worked: p(
    `Prepare three new folders: baseline, candidate, and restore. Download the files below if you did not retain the sources from the Internet chapter. The downloaded source files remain text on Learn; rename the copies as indicated. Keep the CSV outside these three server folders.\n\n${files("en")}\n\n1. Put the three renamed source files in baseline. From that folder run \`python -m http.server 8765 --bind 127.0.0.1\`. Use py on Windows or python3 where appropriate. Open http://127.0.0.1:8765/index.html. Verify the CSS loads and the Library opening hours link works by keyboard and shows 08:00 to 17:00. Keep baseline unchanged.\n2. Copy only index.html and site.css into candidate, deliberately leaving out hours.html. Launch the same command from candidate using port 8766. If either port is occupied, use another free port and record it. Open /index.html on the candidate's port. Open DevTools Network with Disable cache on. Test all three routes in the CSV and record the response and visible evidence. The main document may pass while the hours route fails.\n3. In the candidate, copy in hours.html from baseline, then change 08:00 to 09:00 in the candidate copy only. Repeat the three checks. Keep both results rather than replacing the failed run.`,
    `Tạo ba thư mục mới: baseline, candidate và restore. Nếu không còn mã của chương Internet, tải lại các tệp bên dưới. Mã tải từ Learn ở dạng văn bản; đổi tên bản sao như hướng dẫn. Giữ CSV ngoài ba thư mục máy chủ.\n\n${files("vi")}\n\n1. Đặt ba tệp đã đổi tên vào baseline. Chạy \`python -m http.server 8765 --bind 127.0.0.1\` từ thư mục đó. Trên Windows có thể dùng py, hoặc python3 nếu đó là lệnh trên máy. Mở http://127.0.0.1:8765/index.html. Kiểm CSS đã tải, dùng bàn phím mở được Giờ mở cửa thư viện và thấy 08:00 đến 17:00. Không sửa nội dung baseline.\n2. Chỉ chép index.html và site.css vào candidate, cố ý chưa có hours.html. Chạy cùng lệnh từ candidate với cổng 8766. Nếu cổng bận, chọn cổng trống khác và ghi lại. Mở /index.html ở cổng của bản dự kiến. Trong DevTools → Network, bật Disable cache. Kiểm đủ ba đường dẫn trong CSV rồi ghi mã và bằng chứng nhìn thấy. Tài liệu chính có thể đạt dù trang giờ bị lỗi.\n3. Chép hours.html từ baseline vào candidate, rồi chỉ sửa bản trong candidate từ 08:00 thành 09:00. Kiểm lại ba đường dẫn. Giữ cả lượt chưa đạt chứ không ghi đè kết quả đó.`,
  ),
  contrast: p(
    "If a candidate is repaired, the passing candidate still does not prove the saved baseline can be restored. Verify the old content on a third address separately.",
    "Sửa được bản dự kiến vẫn chưa chứng minh khôi phục được bản mốc. Hãy kiểm nội dung cũ tại địa chỉ thứ ba riêng.",
  ),
  practice: [
    p(
      "Assume the owner decides not to use 09:00 yet. Copy the three original baseline files into restore and start the server on a distinct loopback port, such as 8767. Test the links by keyboard and check all three statuses again. Submit a table with version, address, path, status, visible evidence and decision for the failed candidate, repaired candidate and restored baseline. Stop the servers when done.",
      "Giả sử người phụ trách quyết định chưa dùng giờ 09:00. Chép ba tệp gốc từ baseline sang restore rồi chạy máy chủ tại cổng vòng lặp riêng, chẳng hạn 8767. Dùng bàn phím kiểm liên kết và kiểm lại mã của cả ba đường dẫn. Nộp bảng có phiên bản, địa chỉ, đường dẫn, mã, bằng chứng hiển thị và quyết định cho lượt chưa đạt, lượt đã sửa và bản mốc đã khôi phục. Làm xong tắt các máy chủ.",
    ),
    p(
      "The failed candidate returns 200 for /index.html and /site.css, but 404 for /hours.html: hold. The repaired candidate returns 200 on all three and shows 09:00 to 17:00: eligible for the owner's review. The restore returns the old 08:00 to 17:00 with all three status codes at 200: the baseline was served successfully. A browser check also confirms keyboard access. The decision remains separate from these results.",
      "Bản dự kiến lỗi trả 200 cho /index.html và /site.css nhưng /hours.html trả 404: giữ lại, chưa công bố. Bản đã sửa trả 200 cả ba và hiện 09:00 đến 17:00: đủ điều kiện chuyển người phụ trách rà. Bản khôi phục hiện lại 08:00 đến 17:00 với cả ba mã 200: máy chủ đã phục vụ bản mốc. Thử thêm bằng bàn phím để xác nhận có thể truy cập. Quyết định công bố vẫn tách riêng khỏi kết quả kiểm.",
    ),
  ],
  check: [
    p(
      "What distinguishes the repaired candidate from the restored baseline?",
      "Điều gì phân biệt bản dự kiến đã sửa với bản mốc khôi phục?",
    ),
    p(
      "Both can return 200; the restored version must show the old hours.",
      "Cả hai có thể trả 200; bản khôi phục phải hiện giờ cũ.",
    ),
    p(
      "Every restored URL must return 404 first.",
      "Mọi URL khôi phục trước hết phải trả 404.",
    ),
    p(
      "There is no need to check the content if the CSS loads.",
      "Không cần xem nội dung nếu CSS tải được.",
    ),
  ],
  explanation: p(
    "A status proves a response, not which approved content version was returned.",
    "Mã xác nhận phản hồi, không xác định phiên bản nội dung được duyệt nào đã được trả.",
  ),
});

export const designPractice = chapterPractice(
  "design-chapter-practice",
  p(
    "Chapter practice: plan and verify a release",
    "Luyện tập cuối chương: lập kế hoạch và kiểm phát hành",
  ),
  [
    [
      p(
        "Rewrite 'make navigation good' as a measurable check.",
        "Viết lại ‘làm điều hướng cho tốt’ thành phép kiểm đo được.",
      ),
      p(
        "At an agreed width, Tab to Library Hours, press Enter, and confirm the correct heading and expected hours at the destination.",
        "Ở chiều rộng đã chọn, Tab đến liên kết giờ thư viện, nhấn Enter và kiểm đúng tiêu đề cùng giờ ở trang đích.",
      ),
    ],
    [
      p(
        "Which layer authorizes a shared edit and why not use button visibility alone?",
        "Lớp nào quyết định quyền sửa dùng chung và vì sao không chỉ xét việc nút có hiện hay không?",
      ),
      p(
        "Authorize the action at the responsible service boundary. Visibility guides people but does not verify the authority behind an operation.",
        "Kiểm quyền tại dịch vụ chịu trách nhiệm. Việc nút có hiện chỉ hướng dẫn, không xác minh quyền thực hiện thao tác.",
      ),
    ],
    [
      p(
        "How can you distinguish a restored baseline from a repaired preview even if both serve /hours.html successfully?",
        "Làm sao phân biệt bản mốc đã khôi phục với bản xem trước đã sửa nếu cả hai đều mở được /hours.html?",
      ),
      p(
        "Use the recorded environment addresses and verify the distinctive old or new hours on each.",
        "Dùng địa chỉ môi trường đã ghi và đối chiếu giờ cũ hay giờ mới tại từng địa chỉ.",
      ),
    ],
  ],
  [
    s.book,
    p(
      "Revisit Chapters 1–3 and the chapter self-checks",
      "Đọc lại các chương 1–3 và phần tự kiểm tra",
    ),
  ],
);
