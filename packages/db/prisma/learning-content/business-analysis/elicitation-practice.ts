import { baLesson, chapter, t } from "./model";

export const elicitationPractice = [
  baLesson({
    key: "record-only-the-information-needed-to-answer-the-question",
    title: t(
      "Collect enough evidence without collecting unnecessary personal data",
      "Thu đủ bằng chứng mà không lấy thừa thông tin cá nhân",
    ),
    minutes: 29,
    concept: t(
      "Data minimization means collecting fields necessary for a stated purpose. Removing names does not always prevent identification: a rare job title, location and exact time together can identify someone in a small group. A coded identifier supports matching without distributing names; a separate lookup that can reverse the code must be handled as restricted data.",
      "Giảm dữ liệu thu thập nghĩa là chỉ lấy những trường cần cho mục đích đã nêu. Bỏ tên chưa chắc đã bỏ khả năng nhận diện: chức danh hiếm, địa điểm và thời điểm chính xác ghép lại có thể chỉ ra một người trong nhóm nhỏ. Mã thay thế giúp đối chiếu mà không phát danh sách tên; bảng tra ngược từ mã về người vẫn là dữ liệu hạn chế.",
    ),
    method: t(
      "Write the question before requesting fields. For each field, note why it is necessary, who can access it and how long it is needed under the approved plan. Separate original records from the working copy. Review notes and screenshots for visible third-party details before sharing. Use fictional examples for teaching or broad presentations.",
      "Viết câu hỏi cần trả lời trước khi xin dữ liệu. Với mỗi trường, ghi vì sao cần, ai được mở và giữ đến khi nào theo phương án đã chốt. Tách bản gốc khỏi bản dùng để phân tích. Trước khi gửi ghi chép hay ảnh chụp, rà thông tin của người khác xuất hiện trong đó. Dùng ví dụ giả lập cho giảng dạy hoặc trình bày rộng.",
    ),
    reading: chapter(
      5,
      "Recording business situations and issues",
      t(
        "Compare useful evidence with unnecessary detail in the shared record.",
        "Phân biệt bằng chứng hữu ích với thông tin thừa trong bản chia sẻ.",
      ),
      [
        30,
        "Plan Business Analysis Information Management",
        t(
          "Check how collection, authorized access and retention fit together.",
          "Xem cách thu, cấp quyền và lưu giữ liên quan với nhau thế nào.",
        ),
      ],
    ),
    worked: t(
      "To measure time from receipt to acknowledgement, River needs a synthetic or coded claim ID, two matched timestamps and channel. The analyst does not need bank details, a national ID or full email body. A source owner may retain a separately authorized lookup to correct a mismatch. A classroom screenshot shows fictional rows only, even if the working extract uses codes.",
      "Để đo thời gian từ tiếp nhận đến báo đã nhận, River cần mã hồ sơ giả lập hoặc mã thay thế, hai mốc giờ ghép đúng và kênh nộp. Không cần thông tin ngân hàng, số giấy tờ hay toàn bộ nội dung email. Người giữ nguồn có thể giữ bảng tra riêng nếu được phép để xử lý dòng không khớp. Ảnh dùng trong lớp chỉ có dòng giả lập, kể cả khi tệp làm việc đã thay tên bằng mã.",
    ),
    variation: t(
      "If exact timestamps would identify a participant in the presentation, group them into a suitable period for that audience. Retain authorized precision only where it is necessary for the analysis.",
      "Nếu giờ chính xác trong bài trình bày có thể làm lộ người tham gia, gộp theo khoảng phù hợp với người xem. Chỉ giữ độ chính xác được phép ở nơi thực sự cần cho phép phân tích.",
    ),
    practice: [
      t(
        "You are checking whether a notice was delivered the same day. An export offers ID, sent time, delivery time, address and bank reference. Which fields go into a restricted working table and which do not?",
        "Em cần kiểm thông báo có đến trong ngày gửi không. Tệp có mã, giờ gửi, giờ đến, địa chỉ và thông tin ngân hàng. Trường nào vào bảng làm việc hạn chế và trường nào không?",
      ),
      t(
        "Use a coded record ID, sent and delivered times, and define the local day. Keep address and bank reference out unless a separate approved question actually needs them.",
        "Dùng mã thay thế, giờ gửi, giờ đến và định nghĩa ngày theo giờ địa phương. Không đưa địa chỉ hay thông tin ngân hàng vào, trừ khi có câu hỏi riêng đã được phép và thật sự cần.",
      ),
    ],
    check: [
      t(
        "A table has no names but contains exact times for one specialist on one shift. What should you do before sharing it?",
        "Bảng không có tên nhưng ghi giờ chính xác của một chuyên viên duy nhất trong một ca. Trước khi chia sẻ cần làm gì?",
      ),
      t(
        "Check whether the remaining details can identify the specialist and limit what is shared.",
        "Kiểm các chi tiết còn lại có nhận diện được người đó không và giới hạn phần chia sẻ.",
      ),
      t(
        "Publish it freely because there are no names.",
        "Công bố tự do vì không có tên.",
      ),
      t(
        "Add a personal contact detail so readers can verify it.",
        "Thêm thông tin liên hệ cá nhân để người xem tự xác minh.",
      ),
    ],
  }),
  baLesson({
    key: "compare-independent-sources-not-copies-of-one-record",
    title: t(
      "Trace evidence back to its origin before counting corroboration",
      "Lần về nguồn gốc trước khi coi các bằng chứng là xác nhận độc lập",
    ),
    minutes: 30,
    concept: t(
      "Evidence is independently corroborating only if the sources do not depend on the same unverified observation for the claim being tested. Two dashboards built from one event table are two views, not two confirmations. Independent sources can also disagree because they capture different events, times or populations.",
      "Các nguồn chỉ xác nhận độc lập cho nhau khi không cùng dựa vào một quan sát chưa kiểm đối với nhận định đang xét. Hai bảng theo dõi cùng lấy từ một sổ sự kiện chỉ là hai cách xem, không phải hai lần xác nhận. Nguồn độc lập vẫn có thể khác nhau vì ghi sự kiện, thời điểm hoặc nhóm hồ sơ khác nhau.",
    ),
    method: t(
      "For each claim, list the source, originating event and any transformations. Look for a source that observes the same event through a different process, or that observes the missing step in the chain. Compare timestamps and matching keys before deciding if apparently contradictory evidence is comparable.",
      "Với mỗi nhận định, ghi nguồn, sự kiện gốc và bước xử lý làm ra số liệu. Tìm nguồn quan sát cùng sự kiện bằng con đường khác hoặc ghi được mắt xích đang thiếu. Đối chiếu thời điểm và mã ghép trước khi kết luận hai bằng chứng có thật sự nói trái nhau không.",
    ),
    worked: t(
      "The River daily dashboard and weekly report both say claim R15 was acknowledged at 09:20 because both use one row marked ‘queued’. They agree about the queue, not delivery. The acknowledgement service separately confirms delivery at 10:06 against the same message ID. Opening or understanding the message would require different evidence again. Report which event each clock measures rather than averaging 09:20 and 10:06.",
      "Bảng ngày và báo cáo tuần River cùng ghi R15 đã được báo lúc 09:20 vì cả hai dùng một dòng ‘đã vào hàng gửi’. Chúng thống nhất về lúc vào hàng, không xác nhận lúc đến nơi. Dịch vụ gửi có xác nhận riêng rằng tin đến lúc 10:06, ghép đúng mã tin. Muốn biết người dùng đã mở hoặc hiểu tin thì lại cần bằng chứng khác. Hãy nói mỗi mốc đo việc gì, không lấy trung bình 09:20 với 10:06.",
    ),
    variation: t(
      "A claimant's recollection may explain the experience even if their estimate of time differs from the timestamp. Keep that distinction; don't discard a usability finding merely because recall was imprecise.",
      "Lời người nộp kể vẫn giúp hiểu trải nghiệm, dù họ nhớ giờ khác sổ. Hãy tách hai việc; đừng bỏ phát hiện về khó khăn khi sử dụng chỉ vì họ nhớ giờ không chính xác.",
    ),
    practice: [
      t(
        "An email export and a supervisor spreadsheet both show the same 12 ‘sent’ rows. A separately recorded delivery log matches nine IDs. What can you state about the other three?",
        "Tệp email và bảng của quản lý cùng hiện 12 dòng ‘đã gửi’. Nhật ký giao đến được ghi riêng, khớp chín mã. Có thể nói gì về ba mã còn lại?",
      ),
      t(
        "There are 12 recorded sends and nine confirmed deliveries. Delivery for the three unmatched IDs remains unknown until the join and event capture are checked; it is not automatically three failures.",
        "Có 12 lượt ghi gửi và chín lượt xác nhận đến. Chưa biết ba mã còn lại đã đến hay chưa cho đến khi kiểm phép ghép và cách ghi sự kiện; không tự ghi là ba ca thất bại.",
      ),
    ],
    check: [
      t(
        "Two reports copy from the same unverified record. What should you conclude?",
        "Hai báo cáo chép cùng một bản ghi chưa xác minh. Nên kết luận gì?",
      ),
      t(
        "Their agreement does not provide independent corroboration.",
        "Hai báo cáo giống nhau không tạo thêm xác nhận độc lập.",
      ),
      t(
        "They independently establish that the event occurred.",
        "Chúng xác nhận độc lập sự kiện đã xảy ra.",
      ),
      t(
        "Use the larger report as proof of delivery.",
        "Dùng báo cáo dài hơn làm bằng chứng tin đã đến.",
      ),
    ],
  }),
];
