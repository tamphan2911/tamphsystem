import { translator, type LearnLanguage } from "./language";
import { learnDocItems } from "./navigation";

type Bilingual = Readonly<Record<LearnLanguage, string>>;
export type DocSlug = (typeof learnDocItems)[number]["slug"];
type DocSection = {
  id: string;
  title: Bilingual;
  body: Bilingual;
  date?: string;
};
type Doc = { description: Bilingual; sections: readonly DocSection[] };

export const learnDocs: Record<DocSlug, Doc> = {
  "how-learn-works": {
    description: {
      en: "Create an account, join a course, and pick up where you left off.",
      vi: "Tạo tài khoản, ghi danh vào khóa học và tiếp tục từ bài đang học.",
    },
    sections: [
      {
        id: "browse-courses",
        title: { en: "Find a course", vi: "Tìm khóa học" },
        body: {
          en: "Search from the home page or open the [course catalog](/courses). You can read a course description, check its level, and review its sections and estimated session times without signing in. Sign in and enroll to open the learning materials and save your work.",
          vi: "Tìm kiếm từ trang chủ hoặc mở [danh mục khóa học](/courses). Bạn có thể xem mô tả, trình độ, các chương và thời gian dự kiến của từng buổi học mà không cần đăng nhập. Đăng nhập và ghi danh để mở tài liệu học tập và lưu tiến độ.",
        },
      },
      {
        id: "shared-account",
        title: {
          en: "Sign in or create an account",
          vi: "Đăng nhập hoặc tạo tài khoản",
        },
        body: {
          en: "Learning Hub and the Research site share accounts. If you already have an account, [sign in](/login) with the same email and password. Otherwise, [register](/register) and open the verification link in your email. If you are asked to activate Learning Hub after signing in, follow that prompt before opening a lesson. See [email and password help](/docs/support#email) if you get stuck.",
          vi: "Learning Hub và trang Research dùng chung tài khoản. Nếu đã có tài khoản, hãy [đăng nhập](/login) bằng cùng email và mật khẩu. Nếu chưa có, hãy [đăng ký](/register) và mở liên kết xác minh được gửi qua email. Nếu hệ thống yêu cầu kích hoạt Learning Hub sau khi đăng nhập, hãy làm theo hướng dẫn trước khi mở bài học. Xem [trợ giúp về email và mật khẩu](/docs/support#email) nếu gặp vấn đề.",
        },
      },
      {
        id: "join-course",
        title: {
          en: "Enroll with a course code",
          vi: "Ghi danh bằng mã khóa học",
        },
        body: {
          en: "1. Ask your instructor or course administrator for the enrollment code. It is not the password you sign in with.\n2. Open the course page while signed in, enter the code in the enrollment form, and submit it.\n3. After enrolling, open the first session in the curriculum. You can return to your enrollments from **My courses** in the profile menu.\n\nIf the code is rejected, see [enrollment help](/docs/support#enrollment-code).",
          vi: "1. Xin mã ghi danh từ giảng viên hoặc quản trị viên khóa học. Mã này không phải mật khẩu đăng nhập.\n2. Sau khi đăng nhập, mở trang khóa học, nhập mã vào biểu mẫu ghi danh rồi gửi.\n3. Sau khi ghi danh, mở buổi học đầu tiên trong chương trình. Bạn có thể trở lại các khóa đã ghi danh qua mục **Các khóa học của tôi** trong menu hồ sơ.\n\nNếu mã không được chấp nhận, xem [trợ giúp ghi danh](/docs/support#enrollment-code).",
        },
      },
      {
        id: "preferences",
        title: {
          en: "Change language or theme",
          vi: "Đổi ngôn ngữ hoặc giao diện",
        },
        body: {
          en: "Use the language control in the main menu to switch between English and Vietnamese. Use the sun or moon icon to change the appearance. Changing either preference does not start a new attempt or reset a completed session. A video or linked resource may still be in its original language.",
          vi: "Dùng nút ngôn ngữ trên thanh menu để chuyển giữa tiếng Anh và tiếng Việt. Dùng biểu tượng mặt trời hoặc mặt trăng để đổi giao diện. Thay đổi tùy chọn không tạo lượt làm bài mới và không đặt lại tiến độ đã hoàn thành. Video hoặc tài liệu bên ngoài có thể vẫn dùng ngôn ngữ gốc.",
        },
      },
    ],
  },
  "course-guide": {
    description: {
      en: "Understand session progress, interactive lessons, coding practice, and grades.",
      vi: "Theo dõi tiến độ, học với biểu đồ tương tác, thực hành lập trình và xem điểm.",
    },
    sections: [
      {
        id: "progress",
        title: {
          en: "Read the curriculum and track progress",
          vi: "Xem chương trình và theo dõi tiến độ",
        },
        body: {
          en: "A course is organized into sections, and each section contains sessions. Use the time estimate to plan your study. **Not started**, **In progress**, and **Completed** show what you have done; opening a session alone does not complete it. Check the session's completion requirement before moving on.",
          vi: "Mỗi khóa học gồm nhiều chương, mỗi chương gồm nhiều buổi học. Dùng thời lượng dự kiến để lên kế hoạch. Các trạng thái **Chưa bắt đầu**, **Đang học** và **Đã hoàn thành** cho biết tiến độ; chỉ mở một buổi học chưa đủ để hoàn thành. Hãy xem điều kiện hoàn thành của buổi trước khi chuyển sang bài tiếp theo.",
        },
      },
      {
        id: "session-types",
        title: { en: "Read, watch, and explore", vi: "Đọc, xem và khám phá" },
        body: {
          en: "- **Readings, documents, and interactive activities:** answer the self-check if present, or confirm completion when that is the available option. With interactive charts, try changing one input at a time and explain which result moved and why.\n- **Video and audio:** where playback is tracked, consume at least 90% of the material. If the session offers a transcript completion option, follow its check instead. Check the resource language before starting.",
          vi: "- **Bài đọc, tài liệu và hoạt động tương tác:** trả lời câu tự kiểm tra nếu có, hoặc dùng nút xác nhận hoàn thành khi buổi học cung cấp tùy chọn này. Với biểu đồ tương tác, hãy thử thay đổi từng đầu vào và giải thích kết quả nào thay đổi, vì sao.\n- **Video và âm thanh:** nếu phiên phát được theo dõi, hãy xem hoặc nghe ít nhất 90% nội dung. Nếu có tùy chọn học qua bản chép lời, hãy làm theo yêu cầu kiểm tra của tùy chọn đó. Xem ngôn ngữ của tài liệu trước khi bắt đầu.",
        },
      },
      {
        id: "coding",
        title: { en: "Practice Python or R", vi: "Thực hành Python hoặc R" },
        body: {
          en: "Read the prompt and expected result, type your solution in the practice editor, and select **Run code**. Use the output and check results to diagnose errors. Passing the configured checks completes the activity.\n\nThe practice editor blocks copying and pasting. Reading examples have a separate copy button, so you can run those examples in your own IDE (integrated development environment). Follow the setup instructions for notebooks or exercises marked as local; the browser editor does not provide every package.",
          vi: "Đọc đề bài và kết quả mong đợi, tự gõ lời giải trong trình soạn thảo thực hành rồi chọn **Chạy mã**. Dựa vào kết quả chạy và thông báo kiểm tra để tìm lỗi. Hoạt động được hoàn thành khi vượt qua các phép kiểm tra đã thiết lập.\n\nTrình soạn thảo thực hành chặn sao chép và dán. Ví dụ trong bài đọc có nút sao chép riêng để bạn chạy trong IDE (môi trường phát triển tích hợp) của mình. Với notebook hoặc bài tập ghi rõ cần chạy trên máy, hãy làm theo hướng dẫn cài đặt; trình soạn thảo trên web không có sẵn mọi thư viện.",
        },
      },
      {
        id: "timed-assessments",
        title: {
          en: "Take a timed assessment",
          vi: "Làm bài có giới hạn thời gian",
        },
        body: {
          en: "1. Read the instructions before selecting **Start exercise**. The timer begins when the attempt starts and continues across devices and page refreshes.\n2. Answer in the same signed-in account. The site saves answers as they sync. Before switching devices, check that there are no answers waiting to sync.\n3. Submit when ready. The attempt is submitted automatically at the deadline.\n\nEach attempt draws questions from the bank using the same structure, including question types and difficulty. The passing score is **7/10**. You can retake an assessment even after passing. Prior attempts remain in **Attempt history**.",
          vi: "1. Đọc hướng dẫn trước khi chọn **Bắt đầu làm bài**. Đồng hồ chạy từ lúc bắt đầu lượt làm và không dừng khi tải lại trang hoặc đổi thiết bị.\n2. Dùng cùng một tài khoản để làm bài. Câu trả lời được lưu khi đồng bộ. Trước khi đổi thiết bị, hãy kiểm tra xem còn câu nào đang chờ đồng bộ không.\n3. Nộp bài khi đã sẵn sàng. Hệ thống tự động nộp khi hết giờ.\n\nMỗi lượt lấy câu hỏi từ ngân hàng theo cùng cấu trúc, gồm dạng câu hỏi và độ khó. Điểm đạt là **7/10**. Bạn vẫn có thể làm lại sau khi đã đạt. Các lượt trước được giữ trong **Lịch sử làm bài**.",
        },
      },
      {
        id: "grading-feedback",
        title: {
          en: "Understand grades and written feedback",
          vi: "Hiểu điểm số và nhận xét bài viết",
        },
        body: {
          en: "Automatically scored questions can show results as soon as you submit. If written answers need interpretation, their scores contribute to the final assessment result after grading. Check the attempt again before deciding whether you passed.\n\nWhere AI grading is enabled, OpenAI grading begins no sooner than 30 minutes after submission. The result can take longer to appear. Feedback on written answers follows the language of each answer, rather than your interface language. For projects, read the rubric first and return to the submission page for its grade and feedback. Do not include personal or confidential data that the assessment does not require.",
          vi: "Câu hỏi chấm tự động có thể hiện kết quả ngay khi nộp. Nếu bài có câu trả lời cần đánh giá nội dung, điểm các câu này được tính vào điểm cuối cùng sau khi chấm. Hãy xem lại lượt làm trước khi kết luận đã đạt hay chưa.\n\nNếu bật chấm bằng AI, OpenAI bắt đầu chấm sớm nhất sau 30 phút kể từ lúc nộp. Kết quả có thể xuất hiện muộn hơn. Nhận xét theo ngôn ngữ của từng câu trả lời, không theo ngôn ngữ giao diện. Với dự án, hãy đọc tiêu chí chấm trước và trở lại trang nộp bài để xem điểm và nhận xét. Không đưa thông tin cá nhân hoặc bí mật nếu bài không yêu cầu.",
        },
      },
    ],
  },
  "release-notes": {
    description: {
      en: "Recent courses and changes to the learning experience, newest first.",
      vi: "Các khóa học và thay đổi gần đây, sắp xếp từ mới đến cũ.",
    },
    sections: [
      {
        id: "machine-learning",
        date: "2026-12-07",
        title: { en: "Machine Learning", vi: "Máy học" },
        body: {
          en: "[Machine Learning](/courses/machine-learning) is an Intermediate course with 173 sessions. It covers model evaluation, regression and classification, clustering, and ensemble methods, with bilingual lessons, interactive figures, and Python labs.",
          vi: "[Máy học](/courses/machine-learning) là khóa Trung cấp gồm 173 buổi. Khóa học trình bày đánh giá mô hình, hồi quy và phân loại, phân cụm và các phương pháp tổ hợp, kèm bài học song ngữ, hình tương tác và bài thực hành Python.",
        },
      },
      {
        id: "finance-python",
        date: "2026-12-06",
        title: {
          en: "Python for Finance",
          vi: "Python trong tài chính",
        },
        body: {
          en: "[Python for Finance](/courses/financial-software-python) follows [Introduction to Python](/courses/introduction-to-python-in-finance). Use Jupyter Notebook for local work on tabular data, time series, asset pricing, volatility, and applied machine learning. Use the Learning Hub editor for browser-graded work.",
          vi: "[Python trong tài chính](/courses/financial-software-python) tiếp nối khóa [Nhập môn Python](/courses/introduction-to-python-in-finance). Dùng Jupyter Notebook để thực hành trên máy với dữ liệu bảng, chuỗi thời gian, định giá tài sản, biến động và máy học. Dùng trình soạn thảo Learning Hub cho bài chấm trên web.",
        },
      },
      {
        id: "data-mining-finance-r",
        date: "2026-12-06",
        title: {
          en: "Data Mining and R for Finance",
          vi: "Khai thác dữ liệu và R trong tài chính",
        },
        body: {
          en: "[Data Mining](/courses/data-mining) and [R for Finance](/courses/financial-software-r) were added at the Intermediate level. Both offer bilingual lessons, practical exercises, and timed assessments with rotating questions.",
          vi: "[Khai thác dữ liệu](/courses/data-mining) và [R trong tài chính](/courses/financial-software-r) được bổ sung ở trình độ Trung cấp. Cả hai có bài học song ngữ, bài thực hành và bài đánh giá có thời gian với câu hỏi luân phiên.",
        },
      },
    ],
  },
  support: {
    description: {
      en: "Troubleshoot enrollment, email, timed attempts, and session tools.",
      vi: "Khắc phục sự cố với ghi danh, email, bài tính giờ và công cụ học tập.",
    },
    sections: [
      {
        id: "enrollment-code",
        title: {
          en: "An enrollment code does not work",
          vi: "Mã ghi danh không dùng được",
        },
        body: {
          en: "Confirm you are signed in to the intended account and on the correct course page. Re-enter the code as provided, without extra spaces. Ask your instructor whether the code is still active and intended for your class. Do not post the code publicly or include it in a support email.",
          vi: "Kiểm tra xem bạn đã đăng nhập đúng tài khoản và mở đúng trang khóa học chưa. Nhập lại mã đúng như được cung cấp, không thêm khoảng trắng. Hỏi giảng viên xem mã còn hiệu lực và có dành cho lớp của bạn không. Không đăng mã công khai hoặc đưa mã vào email hỗ trợ.",
        },
      },
      {
        id: "email",
        title: {
          en: "Verification email or password reset is missing",
          vi: "Không nhận được email xác minh hoặc đặt lại mật khẩu",
        },
        body: {
          en: "Check that you used the address on your account, then check Spam or Junk. To reset a password, open [Forgot password](/forgot-password) and use the link in the newest email. If the link has expired, request a new one. Do not forward verification or password reset links. If you still cannot sign in, contact support with the address you used and the time you tried.",
          vi: "Kiểm tra xem bạn đã dùng đúng địa chỉ của tài khoản chưa, rồi xem thư mục Thư rác. Để đặt lại mật khẩu, vào [Quên mật khẩu](/forgot-password) và dùng liên kết trong email mới nhất. Nếu liên kết hết hạn, hãy yêu cầu lại. Không chuyển tiếp liên kết xác minh hoặc đặt lại mật khẩu. Nếu vẫn không đăng nhập được, hãy gửi cho bộ phận hỗ trợ địa chỉ đã dùng và thời điểm thử.",
        },
      },
      {
        id: "exercise-sync",
        title: {
          en: "An attempt or grade looks incomplete",
          vi: "Lượt làm bài hoặc điểm chưa đầy đủ",
        },
        body: {
          en: "If answers are waiting to sync, keep the original tab open, reconnect, and wait for the warning to clear. An offline answer that has not synced cannot be recovered on another device. If the timer expired, check **Attempt history** for the submitted attempt. For written answers, see [when feedback appears](/docs/course-guide#grading-feedback). If you believe a grade is incorrect, ask your instructor to review the attempt.",
          vi: "Nếu câu trả lời đang chờ đồng bộ, hãy giữ nguyên tab, kết nối lại và chờ cảnh báo biến mất. Câu trả lời ngoại tuyến chưa được đồng bộ sẽ không có trên thiết bị khác. Nếu đã hết giờ, hãy xem lượt đã nộp trong **Lịch sử làm bài**. Với câu trả lời tự luận, xem [khi nào có nhận xét](/docs/course-guide#grading-feedback). Nếu cho rằng điểm chưa đúng, hãy nhờ giảng viên xem lại lượt làm bài.",
        },
      },
      {
        id: "media-or-code",
        title: {
          en: "A video or code exercise will not run",
          vi: "Video hoặc bài thực hành mã không chạy",
        },
        body: {
          en: "After saving any work, reload the session in an up-to-date browser. For a video, check the connection and use the transcript if available. For a code exercise, check whether it expects the browser editor or a local notebook. Read the first error line to distinguish a mistake in the code from a missing package or a runtime that failed to start.",
          vi: "Sau khi lưu bài đang làm, hãy tải lại buổi học bằng trình duyệt đã cập nhật. Với video, kiểm tra kết nối và dùng bản chép lời nếu có. Với bài lập trình, xem bài dùng trình soạn thảo trên web hay notebook chạy trên máy. Đọc dòng lỗi đầu tiên để phân biệt lỗi trong mã với thiếu thư viện hoặc môi trường chạy không khởi động.",
        },
      },
      {
        id: "contact",
        title: {
          en: "Get help from the right person",
          vi: "Liên hệ đúng người để được hỗ trợ",
        },
        body: {
          en: "Ask your **instructor** about course codes, deadlines, and grades. For sign-in problems or bugs, [email Learning Hub support](mailto:admin@tamph.com?subject=Learning%20Hub%20support). Include the page link, what you tried, the error you saw, your browser, and the time it happened. Do not send passwords, reset links, course codes, or private student work.",
          vi: "Hỏi **giảng viên** về mã khóa học, hạn nộp và điểm. Nếu gặp lỗi đăng nhập hoặc lỗi hệ thống, [gửi email hỗ trợ Learning Hub](mailto:admin@tamph.com?subject=Learning%20Hub%20support). Gửi kèm liên kết trang, thao tác đã thử, thông báo lỗi, trình duyệt và thời điểm gặp lỗi. Không gửi mật khẩu, liên kết đặt lại mật khẩu, mã khóa học hoặc bài làm riêng tư.",
        },
      },
    ],
  },
};

export function docSearchQuery(value?: string | string[]) {
  return (Array.isArray(value) ? value[0] : value)?.trim().slice(0, 100) ?? "";
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("đ", "d");
}

export function searchLearnDocs(query: string, language: LearnLanguage) {
  const words = normalize(query).match(/[\p{L}\p{N}]+/gu) ?? [];
  if (!words.length) return [];
  const matches = (text: string) => {
    const normalized = normalize(text);
    return words.every((word) => normalized.includes(word));
  };

  return learnDocItems.flatMap((item) => {
    const doc = learnDocs[item.slug];
    const sections = doc.sections.filter((section) =>
      matches(`${section.title[language]} ${section.body[language]}`),
    );
    const title = translator(language)(item.title);
    return sections.length || matches(`${title} ${doc.description[language]}`)
      ? [{ item, doc, sections }]
      : [];
  });
}
