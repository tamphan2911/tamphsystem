import { baIntroduction, baLesson, reading, t } from "./model";
import { prototypeTrials } from "./prototype-trials";
import { prototypeComparisons } from "./prototype-comparisons";
import { prototypeTestLog } from "./prototype-test-log";
import { prototypeEvidence } from "./prototype-evidence";
import { prototypeProtocol } from "./prototype-protocol";
import { prototypeLegacy } from "./prototype-legacy";

export const businessPrototyping = {
  key: "prototyping",
  title: t(
    "Prototyping and existing systems",
    "Thử mẫu và tìm hiểu hệ thống đang dùng",
  ),
  lessons: [
    baIntroduction(
      t(
        "What can we learn before choosing or rebuilding a system?",
        "Có thể học được gì trước khi chọn hoặc thay hệ thống?",
      ),
      [
        t(
          "Separate a prototype, integration trial, and operational pilot.",
          "Phân biệt bản mẫu, lần thử kết nối và đợt thử vận hành.",
        ),
        t(
          "Use scenarios and neutral tasks to test behavior.",
          "Dùng tình huống và đề bài trung lập để kiểm hành vi.",
        ),
        t(
          "Compare test orders, distinguish first attempts from retries, and decide what to test next.",
          "So các thứ tự thử, tách lượt đầu khỏi lượt thử lại rồi quyết nên kiểm gì tiếp.",
        ),
        t(
          "Document what the existing service actually does and compare it with the applicable rules.",
          "Ghi dịch vụ đang làm gì rồi so với quy tắc có hiệu lực.",
        ),
      ],
      t(
        "River Campus has an existing register with three status labels. Intake and Finance use them differently. A sketched status page could expose misunderstandings before implementation, but a sketch cannot prove the old register can supply reliable receipt events.",
        "Cơ sở River có sổ đang dùng với ba nhãn trạng thái. Tiếp nhận và tài chính hiểu chúng khác nhau. Bản phác trang trạng thái có thể làm lộ cách hiểu nhầm trước khi xây; nhưng chưa chứng minh sổ cũ cung cấp được mốc nhận đáng tin.",
      ),
      t(
        "Choose a prototype that answers a specific question, keep a test record, and turn only supported observations from the existing system into candidate rules.",
        "Chọn kiểu mẫu trả lời một câu hỏi cụ thể, lưu kết quả thử, rồi chỉ chuyển quan sát đủ căn cứ từ hệ thống cũ thành quy tắc đề xuất.",
      ),
    ),
    baLesson({
      key: "choose-the-smallest-prototype-that-can-test-a-hypothesis",
      title: t(
        "Choose the right fidelity for the evidence you need",
        "Chọn mức chi tiết của mẫu theo điều cần kiểm",
      ),
      minutes: 27,
      concept: t(
        "A prototype is a deliberately limited representation used to learn. Low fidelity makes changes cheap; higher fidelity can test interactions a paper sketch cannot. A prototype is distinct from a feasibility trial of integration, and both differ from an operational pilot with real service constraints. Passing one type does not establish the others.",
        "Bản mẫu là phiên bản có chủ ý làm giới hạn để học điều chưa rõ. Mẫu sơ bộ dễ sửa; mẫu chi tiết hơn thử được thao tác mà giấy không làm được. Bản mẫu khác lần thử khả năng kết nối; cả hai lại khác đợt thử vận hành với ràng buộc dịch vụ thật. Đạt ở một kiểu chưa chứng minh đạt ở các kiểu kia.",
      ),
      method: t(
        "State the hypothesis and what observation could contradict it. Choose the cheapest medium capable of showing that observation. Write what is simulated or excluded and stop polishing once the question can be tested. If a claim concerns real throughput, authorize a separate controlled experiment.",
        "Nêu giả thuyết và dấu hiệu nào có thể bác bỏ. Chọn cách làm ít công nhất vẫn quan sát được dấu hiệu đó. Ghi phần giả lập hoặc ngoài phạm vi; dừng tô sửa khi kiểm được câu hỏi. Nếu muốn kết luận về công suất thật, xin tổ chức thử riêng có kiểm soát.",
      ),
      reading: reading(
        "BCS Foundation syllabus, §8.4: Design thinking",
        "https://www.bcs.org/media/e3fllbw3/ba-foundation-syllabus.pdf#page=24",
        t(
          "Pair with Paul et al., ch. 8, Design thinking, and ch. 5, Prototyping. Relate the prototype to the learning question, not the final layout.",
          "Đọc cùng mục Design thinking ở chương 8 và Prototyping ở chương 5 của Paul và cộng sự. Nối bản mẫu với câu hỏi cần làm rõ, không coi là bố cục cuối.",
        ),
      ),
      worked: t(
        "Question A: can claimants distinguish ‘payment not yet authorised’ from ‘payment accepted by bank’? Cards with two states and a task are enough to expose incorrect interpretation. Question B: can the bank send an accessible receipt reliably before the daily cutoff? Paper cannot supply network timestamps or production exceptions; plan a bounded integration trial using synthetic records. Do not ask the first participants to confirm that the second works.",
        "Câu A: người nộp có phân biệt ‘chưa duyệt chi’ với ‘ngân hàng đã nhận lệnh’ không? Hai thẻ trạng thái và một đề bài đủ làm lộ cách hiểu nhầm. Câu B: ngân hàng có trả xác nhận đúng hạn chốt và người dùng có thể đọc được không? Giấy không cho giờ trao đổi hay lỗi vận hành; cần thử kết nối giới hạn với dữ liệu giả định. Đừng bắt người thử câu A xác nhận câu B chạy được.",
      ),
      variation: t(
        "If the question concerns moving through controls by keyboard, a static picture cannot prove operability. Pick a clickable or locally runnable prototype with controls that respond to keyboard input.",
        "Nếu cần biết đi qua các nút bằng bàn phím được không, ảnh tĩnh không chứng minh thao tác được. Dùng mẫu có thể tương tác và có điều khiển nhận phím.",
      ),
      practice: [
        t(
          "One sponsor asks whether a label is clear; another asks whether the service handles 40 concurrent updates. Pick a test for each.",
          "Một người hỏi nhãn có rõ không; người kia hỏi dịch vụ chịu được 40 lượt cập nhật đồng thời không. Chọn phép thử cho từng câu.",
        ),
        t(
          "Use a small comprehension task with a sketch for the label. For concurrent updates, define the workload and acceptable outcomes and use a controlled technical trial. No inference about load comes from the label test.",
          "Dùng bản phác và câu hỏi hiểu nhãn. Với cập nhật đồng thời, định nghĩa tải và kết quả chấp nhận rồi thử kỹ thuật có kiểm soát. Phép thử nhãn không cho bằng chứng về tải.",
        ),
      ],
      check: [
        t(
          "What should drive the detail level of an early prototype?",
          "Điều gì quyết định mức chi tiết của bản mẫu ban đầu?",
        ),
        t(
          "The observation needed to answer the learning question.",
          "Dấu hiệu cần quan sát để trả lời câu hỏi.",
        ),
        t(
          "The appearance closest to production regardless of the question.",
          "Hình thức giống bản thật nhất dù câu hỏi là gì.",
        ),
        t(
          "The number of screens in a competing product.",
          "Số màn hình của sản phẩm khác.",
        ),
      ],
    }),
    baLesson({
      key: "write-a-task-without-naming-the-interface-control",
      title: t(
        "Write neutral scenarios with observable success criteria",
        "Viết đề bài trung lập và tiêu chí đạt quan sát được",
      ),
      minutes: 26,
      concept: t(
        "A scenario provides a starting situation, user goal and conditions. A task asks the participant to act without telling them which control to use. A success criterion defines observable behavior and outcome before the trial. An encouraging comment is not a completed task; one usability success is not reliability proof.",
        "Tình huống cho biết điểm xuất phát, mục tiêu người dùng và điều kiện. Đề bài yêu cầu họ hành động mà không chỉ sẵn bấm nút nào. Tiêu chí đạt định nghĩa hành vi và kết quả quan sát được trước khi thử. Lời khen không phải đã hoàn tất thao tác; một người làm được chưa chứng minh hệ thống luôn hoạt động tốt.",
      ),
      method: t(
        "Set a goal in the participant's words. Decide what counts as unassisted success, success with help, misinterpretation or abandonment. Keep recovery scenarios distinct from ordinary ones and record any coaching. Test the instructions on someone who has not seen the design.",
        "Nêu mục tiêu bằng cách nói của người tham gia. Định nghĩa thế nào là tự làm được, cần nhắc, hiểu sai hay bỏ dở. Tách ca phục hồi lỗi khỏi ca thường và ghi mọi lần trợ giúp. Thử đề bài với người chưa xem thiết kế.",
      ),
      worked: t(
        "Do not ask ‘Click Notices and choose Pending’. Give a synthetic claim ID and say ‘Find out whether you need to send another receipt today’. Mark success only if the participant finds the current request for proof and accurately says what action is needed, without help. If they find Pending but interpret it as a rejection, record a semantic failure even if they reached the expected screen.",
        "Không hỏi ‘Bấm Thông báo rồi chọn Đang chờ’. Cho mã giả định và giao ‘Tìm xem hôm nay có cần gửi thêm chứng từ không’. Chỉ tính đạt nếu người thử tìm được yêu cầu bổ sung hiện tại, nói đúng phải làm gì và không cần nhắc. Nếu họ mở đúng màn hình nhưng hiểu ‘Đang chờ’ là ‘bị từ chối’, ghi lỗi cách hiểu.",
      ),
      variation: t(
        "If task success permits both portal and desk help, distinguish completion by the designed self-service route from completion via staff escalation; both can be meaningful outcomes, but answer different questions.",
        "Nếu được phép hoàn thành qua cổng hoặc nhờ quầy, tách ca tự làm qua dịch vụ với ca chuyển nhờ nhân viên. Cả hai có thể hữu ích, nhưng trả lời hai câu khác nhau.",
      ),
      practice: [
        t(
          "Rewrite ‘Open the activity drawer and click the new filter’ as a neutral task for a person unsure about the last payment.",
          "Đổi ‘Mở ngăn hoạt động và bấm bộ lọc mới’ thành đề trung lập cho người chưa chắc về khoản chi cuối.",
        ),
        t(
          "Ask ‘Check whether the most recent payment was accepted and show what tells you that.’ Count unassisted success only if the correct payment and evidence are identified without telling them where to look.",
          "Giao ‘Hãy kiểm khoản chi gần nhất đã được nhận chưa, rồi chỉ thông tin cho biết điều đó’. Chỉ tính tự đạt nếu họ tìm đúng khoản và đúng bằng chứng mà không chỉ nơi tìm.",
        ),
      ],
      check: [
        t(
          "Why avoid putting the control name in a discoverability task?",
          "Vì sao không nêu sẵn tên điều khiển trong bài thử khả năng tìm?",
        ),
        t(
          "It can supply the route the test is supposed to observe.",
          "Vì như vậy đã chỉ đường vốn cần quan sát xem người dùng tự tìm ra không.",
        ),
        t(
          "Because successful tasks cannot have criteria.",
          "Vì ca đạt không thể có tiêu chí.",
        ),
        t(
          "Because only visual appearance matters.",
          "Vì chỉ hình thức mới quan trọng.",
        ),
      ],
    }),
    ...prototypeTrials,
    ...prototypeProtocol,
    ...prototypeComparisons,
    ...prototypeEvidence,
    ...prototypeLegacy,
    prototypeTestLog,
  ],
} as const;
