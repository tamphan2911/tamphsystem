import { designSources as s } from "./design-architecture";
import { p, webLesson } from "./model";

export const designRelease = [
  webLesson({
    key: "choose-local-preview-and-production-environments",
    title: p(
      "Local, preview, and production environments",
      "Môi trường cục bộ, xem trước và chính thức",
    ),
    theory: [
      p(
        "A local instance helps the author edit and test. A preview is a candidate version intended for review. Production is the version users rely on. Each environment may run the same code but use a different version, address, and data set.",
        "Bản cục bộ giúp người làm sửa và thử. Bản xem trước là phiên bản chờ rà. Môi trường chính thức là bản người dùng đang dựa vào. Các môi trường có thể dùng cùng mã nhưng khác phiên bản, địa chỉ và dữ liệu.",
      ),
      p(
        "Name the environment and version when reporting results. Use the same acceptance checklist but verify against the correct address and expected data for that environment.",
        "Khi báo kết quả, ghi rõ môi trường và phiên bản. Dùng cùng danh sách kiểm, nhưng so với đúng địa chỉ và dữ liệu mong đợi của môi trường đó.",
      ),
      p(
        "Passing locally does not authorize a public release. The workshop simulates all environments on one device with fictional data and separate ports.",
        "Đạt trên máy không có nghĩa được công bố. Bài thực hành mô phỏng các môi trường ngay trên một máy, dùng dữ liệu giả lập và cổng riêng.",
      ),
    ],
    source: [
      s.publishing,
      p(
        "Compare preview on your device with what happens when a site is published for others.",
        "So việc xem trang trên máy mình với việc phát hành để người khác truy cập.",
      ),
    ],
    worked: p(
      "Version A is the recorded baseline, version B is the candidate. Serve them locally from separate folders on 8765 and 8766. Record both URL and visible time because the titles may be identical.",
      "A là bản mốc đã ghi nhận, B là bản dự kiến. Phục vụ chúng cục bộ từ hai thư mục khác nhau trên 8765 và 8766. Ghi cả URL lẫn giờ hiển thị vì tiêu đề có thể giống nhau.",
    ),
    contrast: p(
      "Checking 8765 when the release record says 8766 tests the baseline by mistake.",
      "Nếu phiếu phát hành ghi 8766 mà lại kiểm 8765, bạn đã kiểm nhầm bản mốc.",
    ),
    practice: [
      p(
        "A colleague reports that the new 09:00 hours are live, but they tested the preview URL. What evidence should be requested?",
        "Bạn cùng nhóm báo giờ 09:00 đã lên chính thức nhưng họ thử URL xem trước. Nên yêu cầu bằng chứng gì?",
      ),
      p(
        "Request the intended production address and version, then a check showing the expected route, response, and visible hours there.",
        "Yêu cầu địa chỉ và phiên bản chính thức cần kiểm, rồi đối chiếu đường dẫn, phản hồi và giờ hiển thị ở địa chỉ đó.",
      ),
    ],
    check: [
      p(
        "Which identifies a reproducible verification target?",
        "Mục nào xác định được đích kiểm để người khác lặp lại?",
      ),
      p(
        "Environment, exact URL, and release version.",
        "Môi trường, URL chính xác và phiên bản phát hành.",
      ),
      p("The editor theme.", "Giao diện trình soạn thảo."),
      p("Just the app name.", "Chỉ tên ứng dụng."),
    ],
    explanation: p(
      "The same app name can refer to several environments and versions.",
      "Cùng tên ứng dụng có thể chỉ nhiều môi trường và phiên bản khác nhau.",
    ),
  }),
  webLesson({
    key: "manifest-the-release-and-its-dependencies",
    title: p(
      "Release inventories and dependent files",
      "Danh sách tệp phát hành và tài nguyên phụ thuộc",
    ),
    theory: [
      p(
        "A release inventory lists the files that belong to a version and the URLs users should reach. Dependencies are files or services that a page needs in addition to its main document.",
        "Danh sách phát hành ghi các tệp thuộc một phiên bản và những URL người dùng cần mở được. Tài nguyên phụ thuộc là tệp hoặc dịch vụ mà trang cần ngoài tài liệu chính.",
      ),
      p(
        "List only materials intended to ship. Check the actual files and the request trace at the serving address. If the HTML depends on a stylesheet or local data file, include it and verify the path.",
        "Chỉ liệt kê tài liệu dự định phát hành. Kiểm tệp thực có và nhật ký yêu cầu ở địa chỉ phục vụ. Nếu HTML cần CSS hoặc dữ liệu cục bộ, đưa tài nguyên đó vào và kiểm đường dẫn.",
      ),
      p(
        "A successful homepage request cannot prove every dependency was included. Do not deploy an entire workspace to compensate for missing files; it may contain drafts or private material.",
        "Trang đầu tải thành công không chứng minh đủ mọi tài nguyên. Không đưa toàn bộ thư mục làm việc lên để bù tệp thiếu vì có thể chứa bản nháp hoặc dữ liệu riêng.",
      ),
    ],
    source: [
      s.publishing,
      p(
        "Identify the files that must be present in the host's published location.",
        "Xác định tệp phải có tại vị trí được máy chủ phục vụ.",
      ),
    ],
    worked: p(
      "A minimal version has index.html, hours.html and site.css. The next version adds desk.html and updates the directory link, so its inventory must include all four. Verify both documents and the stylesheet.",
      "Bản tối thiểu có index.html, hours.html và site.css. Bản sau thêm desk.html và sửa liên kết ở trang đầu, nên danh sách phải đủ bốn tệp. Kiểm cả các tài liệu và CSS.",
    ),
    contrast: p(
      "A draft file used to compare designs is not automatically a release dependency.",
      "Tệp nháp dùng để so thiết kế không tự trở thành tệp phụ thuộc của bản phát hành.",
    ),
    practice: [
      p(
        "The preview directory serves index.html and site.css correctly, but a new link to desk.html fails. Which release record should you review and what evidence would you add?",
        "Bản xem trước trả đúng index.html và site.css nhưng liên kết mới đến desk.html lỗi. Cần xem hồ sơ nào và thêm bằng chứng gì?",
      ),
      p(
        "Check the candidate inventory for desk.html and compare its presence with the requested path and status. After fixing the artifact, record the observed status for desk.html.",
        "Kiểm danh sách bản dự kiến có desk.html không và đối chiếu với đường dẫn cùng mã phản hồi. Sửa xong bộ tệp thì ghi mã thực tế của desk.html.",
      ),
    ],
    check: [
      p(
        "What should accompany a directory link to a newly added local HTML file?",
        "Khi thêm liên kết tới một tệp HTML cục bộ mới, cần bổ sung gì?",
      ),
      p(
        "The linked file and a check of its served path.",
        "Tệp đích và phép kiểm đường dẫn phục vụ.",
      ),
      p("An unrelated draft directory.", "Thư mục nháp không liên quan."),
      p(
        "A new public domain regardless of where it is hosted.",
        "Tên miền công khai mới dù đang chạy ở đâu.",
      ),
    ],
    explanation: p(
      "A link alone does not make the target part of the release.",
      "Chỉ có liên kết chưa đưa tệp đích vào bản phát hành.",
    ),
  }),
  webLesson({
    key: "compare-secure-preview-address-and-public-launch",
    title: p(
      "Domain, hosting, HTTPS, and launch checks",
      "Tên miền, máy chủ, HTTPS và các bước kiểm trước khi công bố",
    ),
    theory: [
      p(
        "A hosted site needs a declared endpoint, content, and a way to reach it. A public site also needs a trustworthy connection for the intended hostname. DNS, server content and browser trust should each be verified separately.",
        "Trang chạy trên dịch vụ lưu trữ cần điểm kết nối, nội dung và cách truy cập. Trang công khai còn cần kết nối tin cậy cho tên miền đã định. Hãy kiểm riêng DNS, nội dung máy chủ và việc trình duyệt tin cậy kết nối.",
      ),
      p(
        "First verify what files or build are intended for publication. Check the exact address, normal browser certificate validation and the user's must-work paths. Compare a version marker or changed value with the release record.",
        "Trước hết xác minh bộ tệp hoặc bản dựng định công bố. Kiểm chính xác địa chỉ, xác thực chứng chỉ bình thường của trình duyệt và các đường đi bắt buộc. Đối chiếu dấu phiên bản hoặc giá trị vừa đổi với hồ sơ phát hành.",
      ),
      p(
        "Local HTTP rehearsal cannot verify a public certificate or propagation. Treat cloud hosting as a deployment design, not an obligation to use a paid service for this assignment.",
        "Thử qua HTTP trên máy không kiểm được chứng chỉ công khai hay việc cập nhật thông tin DNS. Xem lưu trữ đám mây như một phương án triển khai, không phải yêu cầu mua dịch vụ cho bài tập.",
      ),
    ],
    source: [
      s.publishing,
      p(
        "Read the sections on hosting and domain names; distinguish this workflow from the local lab.",
        "Đọc phần lưu trữ và tên miền rồi phân biệt với bài chạy cục bộ.",
      ),
    ],
    worked: p(
      "The lab proves the new directory works at loopback. It does not establish that a public name resolves, that HTTPS validates, or that the host is serving the same release.",
      "Bài trên máy chứng minh danh mục mới hoạt động tại địa chỉ vòng lặp. Chưa chứng minh tên miền công khai phân giải được, HTTPS hợp lệ hay máy chủ đang phục vụ đúng bản đó.",
    ),
    contrast: p(
      "If a public browser warning appears, stop the release check and route the issue to the owner; do not click through it.",
      "Nếu trình duyệt báo cảnh báo ở trang công khai thì dừng phép kiểm và chuyển người phụ trách xử lý, không bỏ qua để vào tiếp.",
    ),
    practice: [
      p(
        "The launch ticket says 'lookups succeed.' List two other release conditions that statement cannot demonstrate.",
        "Phiếu công bố ghi ‘tra tên thành công’. Liệt kê hai điều kiện khác mà nhận định đó chưa chứng minh được.",
      ),
      p(
        "It does not prove that the browser validates HTTPS for the name or that the expected pages and version are actually returned.",
        "Chưa chứng minh trình duyệt xác thực HTTPS cho tên đó hay máy chủ trả đúng các trang và phiên bản mong đợi.",
      ),
    ],
    check: [
      p(
        "Can a passing local test establish public HTTPS certificate validity?",
        "Kiểm cục bộ đạt có xác nhận chứng chỉ HTTPS công khai hợp lệ không?",
      ),
      p(
        "No, that must be checked at the intended public hostname.",
        "Không, phải kiểm ở tên miền công khai dự kiến.",
      ),
      p("Yes, if the lab uses port 8765.", "Có nếu bài dùng cổng 8765."),
      p("Yes, provided index.html exists.", "Có miễn là index.html tồn tại."),
    ],
    explanation: p(
      "The loopback route does not exercise the deployment's public trust setup.",
      "Đường dẫn vòng lặp không kiểm cấu hình tin cậy của bản triển khai công khai.",
    ),
  }),
  webLesson({
    key: "separate-a-saved-baseline-from-a-verified-restore",
    title: p(
      "Rollback triggers and restore evidence",
      "Điều kiện quay lại bản cũ và bằng chứng khôi phục",
    ),
    theory: [
      p(
        "A rollback returns a service to a previously accepted version. A saved baseline is a version that can be restored. A restore check verifies that the restored files and served experience match expectations; possessing a copy does not prove it can be used.",
        "Quay lại bản cũ là đưa dịch vụ về phiên bản từng được chấp nhận. Bản mốc lưu sẵn là bản có thể khôi phục. Phép kiểm khôi phục xác minh tệp và trải nghiệm phục vụ đúng mong đợi; chỉ có bản sao chưa chứng minh dùng lại được.",
      ),
      p(
        "Write a trigger, a decision owner, the expected restore source, and the checks to repeat. Preserve the failing candidate and evidence separately if you need them for investigation.",
        "Ghi điều kiện kích hoạt, người quyết, nguồn dùng để khôi phục và các phép kiểm phải làm lại. Giữ riêng bản gặp lỗi và bằng chứng nếu cần xem nguyên nhân.",
      ),
      p(
        "A restore need not involve modifying the old baseline. The lab copies the baseline into a distinct restore directory so it can be tested again without overwriting the starting files.",
        "Khôi phục không nhất thiết phải sửa bản mốc. Bài này sao bản mốc sang thư mục khôi phục riêng để thử lại, không ghi đè tệp ban đầu.",
      ),
    ],
    source: [
      s.publishing,
      p(
        "Use the distinction between local files and served files to design the verification after a restore.",
        "Dùng điểm khác nhau giữa tệp lưu trên máy và tệp đang được phục vụ để chọn phép kiểm sau khôi phục.",
      ),
    ],
    worked: p(
      "If the candidate library path returns 404, keep the candidate folder and return to the saved baseline in a restore folder. Check that the page is 200, the old schedule is visible and its CSS still loads.",
      "Nếu đường dẫn thư viện ở bản dự kiến trả 404, giữ riêng thư mục đó và quay lại bản mốc trong thư mục khôi phục. Kiểm trang trả 200, lịch cũ hiện đúng và CSS vẫn tải.",
    ),
    contrast: p(
      "The presence of hours.html in the restore folder is necessary, but verify the serving root and check the route as well.",
      "Có hours.html trong thư mục khôi phục là cần thiết, nhưng vẫn phải xác minh gốc phục vụ và thử đường dẫn.",
    ),
    practice: [
      p(
        "Write the smallest set of evidence needed to claim that the directory has been restored to the old version rather than only copied.",
        "Nêu bộ bằng chứng tối thiểu để kết luận thư mục đã phục vụ bản cũ, chứ không chỉ mới sao tệp.",
      ),
      p(
        "Record the expected baseline version and exact restored URL, a successful request for the required page and CSS, and the baseline hours shown in the browser.",
        "Ghi phiên bản mốc và URL đã khôi phục, yêu cầu thành công cho trang và CSS cần có, cùng giờ của bản mốc hiển thị trong trình duyệt.",
      ),
    ],
    check: [
      p(
        "What is the best evidence that rollback worked?",
        "Bằng chứng nào tốt nhất để nói đã quay lại bản cũ thành công?",
      ),
      p(
        "The restored address serves the old version and passes the same key checks.",
        "Địa chỉ đã khôi phục phục vụ bản cũ và đạt các phép kiểm cần thiết.",
      ),
      p("A folder copy completed.", "Chép xong một thư mục."),
      p("The broken candidate was renamed.", "Đã đổi tên bản dự kiến bị lỗi."),
    ],
    explanation: p(
      "The recovery check observes the served result, not only a filesystem action.",
      "Phép kiểm khôi phục quan sát kết quả phục vụ, không chỉ thao tác trên tệp.",
    ),
  }),
];
