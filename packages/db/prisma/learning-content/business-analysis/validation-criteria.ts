import { baLesson, chapter, t } from "./model";

export const validationCriteria = [
  baLesson({
    key: "write-business-requirement-attributes-that-can-be-audited",
    title: t(
      "Record requirement attributes that survive review and delivery",
      "Ghi thuộc tính yêu cầu để dùng được khi xem xét và bàn giao",
    ),
    minutes: 27,
    concept: t(
      "Requirements attributes describe a requirement without replacing its text. They make its identity, ownership, status and verification traceable. A priority is a release decision; a status says where it sits in the process. A completed review, a signed approval and a deployed change are different records.",
      "Thuộc tính mô tả yêu cầu nhưng không thay phần nội dung yêu cầu. Nhờ đó có thể truy mã, người phụ trách, trạng thái và cách kiểm. Ưu tiên nói xếp việc ở đợt nào; trạng thái nói việc đã tới bước nào. Đã xem, đã ký duyệt và đã đưa vào dùng là ba bản ghi khác nhau.",
    ),
    method: t(
      "Use a stable ID, exact version, source, owner, rationale, priority basis, status and acceptance link. Record which fields apply to the artifact and which apply to a decision about it. Keep timestamps for decisions that change the accepted state and avoid inferring approval from a priority tag.",
      "Ghi mã bền, đúng bản, nguồn, người chịu trách nhiệm, lý do, căn cứ ưu tiên, trạng thái và liên kết nghiệm thu. Tách thuộc tính của yêu cầu với thuộc tính của quyết định. Giữ mốc cho các quyết định làm đổi trạng thái đã chấp nhận; không suy đã duyệt chỉ vì có nhãn ưu tiên.",
    ),
    worked: t(
      "| Attribute | Example |\n| --- | --- |\n| ID and version | NTF-04 v2 |\n| Rationale and source | Prevent unnecessary resubmission; EXP-6 walkthrough |\n| Owner | Service policy owner |\n| Priority basis | Needed before the reminder pilot to avoid duplicate submissions |\n| Status | Proposed, reviewed by Operations, not approved by policy owner |\n| Check | AT-18, accepting or rejecting duplicate evidence on the same case key |\n\nThe pilot depends on this item, but that does not make v2 effective. The status explicitly records whose review remains.",
      "| Thuộc tính | Ví dụ |\n| --- | --- |\n| Mã và phiên bản | NTF-04 v2 |\n| Lý do và nguồn | Tránh nộp lại không cần thiết; buổi thử EXP-6 |\n| Người phụ trách | Người phụ trách chính sách dịch vụ |\n| Căn cứ ưu tiên | Cần trước khi thử nhắc để tránh nộp trùng |\n| Trạng thái | Đề xuất, vận hành đã xem, chính sách chưa duyệt |\n| Kiểm | AT-18, chấp nhận hoặc từ chối chứng từ lặp trên cùng mã hồ sơ |\n\nĐợt thử cần mục này, nhưng chưa vì vậy mà v2 đã hiệu lực. Trạng thái cho biết còn thiếu lượt duyệt của ai.",
    ),
    variation: t(
      "If two requirements share a check, keep both trace links and say which assertions cover each rule. A test ID by itself does not explain coverage.",
      "Nếu hai yêu cầu dùng chung một ca kiểm, giữ cả hai liên kết và ghi điều kiện kiểm nào ứng với quy tắc nào. Riêng mã ca kiểm chưa giải thích phạm vi.",
    ),
    practice: [
      t(
        "A review finds REQ-7 v3 described as 'urgent, done' with no source or evidence. Rewrite the fields you would request before relying on it.",
        "Khi xem, REQ-7 v3 ghi ‘gấp, xong’ nhưng không có nguồn hay bằng chứng. Viết các trường cần hỏi trước khi dựa vào đó.",
      ),
      t(
        "Ask for a source and rationale, authorised owner and dated decision, the basis for urgency, the meaning of ‘done’, the exact effective release, and acceptance criteria and results for v3. Keep unknowns explicit.",
        "Hỏi nguồn và lý do, người có quyền và quyết định có ngày, vì sao gấp, ‘xong’ nghĩa gì, bản nào có hiệu lực, tiêu chí và kết quả kiểm cho v3. Ghi rõ điều nào chưa có.",
      ),
    ],
    check: [
      t(
        "Which attribute proves exact approved wording?",
        "Thuộc tính nào cho thấy đúng nội dung đã được duyệt?",
      ),
      t(
        "An authorised decision referencing the specific accepted version.",
        "Quyết định đúng thẩm quyền dẫn đúng bản được chấp nhận.",
      ),
      t("A label saying ‘high priority’.", "Nhãn ‘ưu tiên cao’."),
      t("A screenshot of an older build.", "Ảnh chụp bản chạy cũ."),
    ],
  }),
  baLesson({
    key: "cross-check-data-and-functional-models",
    title: t(
      "Check that the data model can support the expected behavior",
      "Kiểm mô hình dữ liệu có đáp ứng được hành vi cần có",
    ),
    minutes: 31,
    concept: t(
      "Cross-checking models tests whether information needed by one view exists and is consistent in another. A functional rule names events and conditions; a data model indicates whether they can be recorded distinctly. A missing key or incompatible multiplicity can make correct behavior impossible even if each diagram looks reasonable alone.",
      "Đối chiếu mô hình để xem thông tin một góc nhìn cần có tồn tại và nhất quán ở góc khác không. Quy tắc chức năng nêu mốc và điều kiện; mô hình dữ liệu cho biết có lưu riêng được không. Thiếu mã hay số liên kết không phù hợp có thể khiến hành vi đúng không làm được, dù từng sơ đồ nhìn riêng thấy hợp lý.",
    ),
    method: t(
      "For each condition and output in a functional scenario, point to a source field, key and state. Check granularity, optional fields and uniqueness against examples. Review both normal and repeat-event paths. Do not fix a contradiction by silently assuming unrecorded history exists.",
      "Với từng điều kiện và đầu ra, chỉ trường nguồn, mã và trạng thái. So cấp bản ghi, trường có thể trống và tính duy nhất bằng ví dụ. Thử luồng thường lẫn lượt lặp. Không giải mâu thuẫn bằng cách ngầm coi có lịch sử chưa lưu.",
    ),
    reading: chapter(
      11,
      "Cross-checking models",
      t(
        "Use the case below to locate the mismatch between event history and the acceptance criterion.",
        "Dùng ví dụ để tìm điểm không khớp giữa lịch sử sự kiện và tiêu chí nghiệm thu.",
      ),
      [
        46,
        "Specify and Model Requirements and Designs",
        t(
          "Identify the complementary purpose of each model.",
          "Chỉ ra mỗi loại mô hình bổ sung thông tin gì.",
        ),
      ],
    ),
    worked: t(
      "Functional rule: show the timestamp of the first successful notice, retaining later attempts for operational review. The spreadsheet has one editable notice_time cell per claim. A later retry overwrites it; the original time cannot be recovered from that model. Keep one row per notice event, include outcome and claim ID, and derive the first successful timestamp. In a failed attempt at 09:05, delivered 09:12 and retry at 09:18, display 09:12 and retain all three events.",
      "Quy tắc: hiện giờ thông báo thành công đầu tiên, giữ lượt sau để đối chiếu. Bảng hiện chỉ có một ô notice_time sửa được cho mỗi hồ sơ. Lượt mới ghi đè khiến không lấy lại giờ gốc. Lưu mỗi lượt một dòng có kết quả và mã hồ sơ, rồi tìm giờ thành công đầu. Lỗi 09:05, giao thành công 09:12 và gửi lại 09:18 thì hiện 09:12, giữ cả ba mốc.",
    ),
    variation: t(
      "If two events have identical times, define a tie rule or secondary sequence key before making a display depend on one event's other fields.",
      "Nếu hai lượt có cùng giờ, chốt cách xử lý hòa hoặc mã thứ tự phụ trước khi lấy thông tin khác từ một lượt để hiển thị.",
    ),
    practice: [
      t(
        "The requirement shows the most recently accepted document but the model stores filename only. Identify a missing property and a boundary test.",
        "Yêu cầu hiện chứng từ được nhận gần nhất, nhưng mô hình chỉ lưu tên tệp. Nêu thuộc tính thiếu và một ca kiểm biên.",
      ),
      t(
        "Record a distinct document ID, acceptance status and ordering evidence. Test two uploads with the same filename where the newer attempt is rejected; the earlier accepted document must remain selected.",
        "Ghi mã riêng của chứng từ, trạng thái nhận và căn cứ thứ tự. Thử hai lượt cùng tên, lượt mới bị từ chối; tài liệu cũ đã nhận vẫn phải được chọn.",
      ),
    ],
    check: [
      t(
        "Can a model with only a mutable 'last notification' field verify which message was first?",
        "Mô hình chỉ có ô sửa được ‘thông báo cuối’ có kiểm được lượt nào đầu tiên không?",
      ),
      t(
        "Not without history or a separate reliable record of the first event.",
        "Không nếu thiếu lịch sử hoặc bản ghi đáng tin cho mốc đầu.",
      ),
      t(
        "Yes if all notifications use the same label.",
        "Có nếu mọi thông báo cùng nhãn.",
      ),
      t(
        "Yes if the cell is formatted as time.",
        "Có nếu ô định dạng theo giờ.",
      ),
    ],
  }),
];
