import { fintechLesson, source, sources, t } from "./model";

export const partnerContracts = [
  fintechLesson({
    key: "compare-commissions-minimums-and-pilot-evidence",
    title: t(
      "Test partner incentives before signing for volume",
      "Kiểm động cơ của đối tác trước khi cam kết sản lượng",
    ),
    concept: t(
      "A partner may provide access, acquired customers or a service needed to deliver the product. A per-unit commission is a cost tied to a defined event. A minimum fee makes the total cost less responsive to low volume, and exclusivity limits alternatives rather than guaranteeing demand. The venture and the partner can have different goals: the partner might benefit from more signups even when the venture needs verified, paying use.",
      "Đối tác có thể cung cấp quyền tiếp cận, khách mới hoặc dịch vụ cần để vận hành sản phẩm. Hoa hồng theo đơn vị là khoản chi gắn với một sự kiện đã định. Phí tối thiểu khiến chi phí không giảm tương ứng khi sản lượng thấp. Độc quyền hạn chế lựa chọn khác chứ không bảo đảm có nhu cầu. Hai bên có thể muốn những việc khác nhau: đối tác hưởng lợi từ nhiều lượt đăng ký, còn dự án cần khách dùng đã xác minh và trả phí.",
    ),
    method: t(
      "Name the billable event and whose records confirm it. Compute each fee rule at the same volume and period, including any floor, cap, base charge or refund. Check the low case first and keep opportunity costs such as being unable to switch separate from invoiced fees. In a pilot, specify which evidence would justify moving to a longer commitment and when you can refuse or renegotiate.",
      "Nêu sự kiện nào tính phí và dùng chứng từ bên nào để xác nhận. Tính từng cách thu theo cùng sản lượng và cùng kỳ, kể cả mức sàn, trần, phí cố định hay hoàn phí. Kiểm trường hợp sản lượng thấp trước. Tách chi phí cơ hội, như không đổi được đối tác, khỏi số tiền trên hóa đơn. Trong đợt thử, ghi bằng chứng nào đủ để cam kết dài hơn và lúc nào có thể từ chối hoặc đàm phán lại.",
    ),
    worked: t(
      "Offer P charges the larger of 1.2 million VND per month or 20,000 per verified paying shop. Offer Q charges 30,000 per verified paying shop with no minimum. At 35 shops, P costs 1.2 million; Q costs 1.05 million. At 80, P costs 1.6 million; Q costs 2.4 million. This favors different offers at different volumes. If P also asks for a one-year exclusive contract, its cheaper high-volume result does not establish that giving up other routes is worthwhile.",
      "P thu số lớn hơn giữa 1,2 triệu đồng mỗi tháng và 20.000 đồng mỗi quầy trả phí đã xác minh. Q thu 30.000 đồng mỗi quầy như vậy, không có sàn. Với 35 quầy, P tốn 1,2 triệu, Q 1,05 triệu. Với 80 quầy, P tốn 1,6 triệu, Q 2,4 triệu. Mỗi mức sản lượng có thể phù hợp đề nghị khác nhau. Nếu P còn đòi độc quyền một năm, rẻ hơn ở mức dùng cao chưa chứng minh đáng từ bỏ kênh khác.",
    ),
    variation: t(
      "A partner proposes charging for all registrations instead of verified first payments. Recalculate costs using the registration count and model how refunds or duplicates affect the billable base. Do not compare a price per registration with a price per payer without converting both to the same outcome.",
      "Đối tác đề nghị tính mọi lượt đăng ký thay cho lượt trả phí đầu đã xác minh. Tính lại theo số đăng ký và kiểm hoàn phí hay lượt trùng làm đổi mẫu tính thế nào. Không đem giá mỗi đăng ký so thẳng với giá mỗi người trả tiền mà chưa quy về cùng kết quả.",
    ),
    practice: [
      t(
        "Offer A charges the larger of 1.5 million VND a month and 30,000 per verified payer. Offer B charges 45,000 per verified payer and has no fixed minimum. Compare them at 24 and 65 verified payers. If A requests exclusivity for six months and the team has verified only the low case once, recommend what to verify before accepting a long commitment.",
        "A thu số lớn hơn giữa 1,5 triệu đồng tháng và 30.000 đồng mỗi khách trả tiền đã xác minh. B thu 45.000 đồng mỗi khách như vậy, không có mức tối thiểu. So ở 24 và 65 khách. Nếu A yêu cầu độc quyền sáu tháng, còn nhóm mới xác minh trường hợp thấp một lần, nêu việc cần kiểm trước khi cam kết dài.",
      ),
      t(
        "At 24: A is 1.5 million VND and B 1.08 million. At 65: A is 1.95 million and B 2.925 million. Verify repeatable counted payments and invoice reconciliation, project the downside cost, and identify which replacement routes exclusivity would remove. A short nonexclusive test would retain alternatives while collecting that evidence.",
        "Với 24 khách: A 1,5 triệu đồng, B 1,08 triệu. Với 65: A 1,95 triệu, B 2,925 triệu. Kiểm số tiền trả đã đếm có lặp lại được và đối chiếu được hóa đơn, tính chi phí khi sản lượng thấp, rồi xác định độc quyền loại mất kênh thay thế nào. Thử ngắn không độc quyền giúp giữ lựa chọn trong lúc thu bằng chứng.",
      ),
    ],
    reading: source(
      sources.canvas,
      "Running Lean, chapter 1: Channels and Cost Structure",
      t(
        "Explain why a distribution channel belongs in the cost model as well as in the adoption plan.",
        "Giải thích vì sao kênh phân phối phải có trong mô hình chi phí lẫn kế hoạch tìm khách.",
      ),
    ),
    check: [
      t(
        "A directory charges per registration, but a venture's goal is paid adoption. What should it compare across offers?",
        "Danh mục thu phí theo lượt đăng ký, nhưng dự án cần người trả tiền. Nên so gì giữa các đề nghị?",
      ),
      t(
        "Total cost per verified paying account at the same period and comparable volume.",
        "Tổng chi phí trên mỗi tài khoản trả tiền đã xác minh trong cùng kỳ, ở lượng tương đương.",
      ),
      t(
        "Only each directory's listed registration price.",
        "Chỉ giá mỗi đăng ký ghi trên từng danh mục.",
      ),
      t(
        "Only how many prospective visitors the directory claims.",
        "Chỉ số khách tiềm năng danh mục tự công bố.",
      ),
    ],
    explanation: t(
      "Partner charges and venture outcomes use different events. Convert to the target outcome and keep the volume assumption visible.",
      "Đối tác tính phí theo sự kiện khác kết quả dự án cần. Quy về kết quả đích và ghi rõ giả định về sản lượng.",
    ),
    minutes: 24,
  }),
  fintechLesson({
    key: "test-an-exit-before-it-is-needed",
    title: t(
      "Rehearse leaving a provider, not just joining it",
      "Diễn tập rời nhà cung cấp, không chỉ thử lúc bắt đầu",
    ),
    concept: t(
      "An exit plan is a tested way to transfer, replace or stop a service while maintaining stated critical operations. Data portability means that records can be obtained in a form the replacement can actually use, with the necessary identifiers, business meaning and permissions. A download button does not prove portability. Temporary continuity during an outage and a lasting migration are related but distinct tests.",
      "Kế hoạch rời đối tác là cách đã thử để chuyển, thay hoặc dừng dịch vụ mà vẫn bảo đảm những công việc quan trọng đã nêu. Khả năng chuyển dữ liệu nghĩa là lấy được hồ sơ ở dạng bên thay thế dùng được, đủ mã nhận diện, ý nghĩa và quyền cần thiết. Có nút tải chưa chứng minh chuyển được. Duy trì tạm thời khi gián đoạn và chuyển hẳn sang bên mới là hai phép thử liên quan nhưng khác nhau.",
    ),
    method: t(
      "List which functions and records must survive. Specify format, scope, hand-off timing, access after termination and permitted retention. In a synthetic drill, export the records, import them into a replacement, compare identifiers and balances, and test how to handle unmatched old events. Name the owner of the exit decision and its budget. A successful export does not count until the replacement can act on it.",
      "Liệt kê chức năng và chứng từ phải giữ. Nêu định dạng, phạm vi, thời gian bàn giao, quyền truy cập sau khi chấm dứt và được lưu bao lâu. Khi diễn tập bằng dữ liệu giả, xuất rồi nhập vào nơi thay thế, đối chiếu mã và số dư, thử cách xử lý sự kiện cũ chưa khớp. Chỉ định người quyết và ngân sách. Chưa coi xuất thành công là chuyển xong nếu nơi mới chưa dùng được.",
    ),
    worked: t(
      "Sổ Quầy downloads 300 synthetic records from an outgoing provider. A replacement parses all rows but can join only 284 to the original reconciliation reference because 16 reference values are missing. Coverage of usable references is 284/300, not 100%. A separate 99% acceptance check fails. Renegotiate the reference export, or prove a reliable allowed mapping, and repeat the join before announcing that the provider is replaceable.",
      "Sổ Quầy tải 300 hồ sơ giả từ nhà cung cấp sắp rời. Bên thay thế đọc được hết nhưng chỉ ghép 284 vào mã đối soát gốc vì 16 dòng thiếu mã. Độ phủ mã dùng được là 284/300, không phải 100%. Tiêu chí tối thiểu 99% chưa đạt. Thỏa thuận lại việc xuất mã hoặc xác minh cách ghép khác đáng tin và được phép, rồi thử ghép lại trước khi thông báo có thể thay nhà cung cấp.",
    ),
    variation: t(
      "An emergency view-only export may be enough to answer merchant balance questions for one day but insufficient to restore exception history. Label the one-day objective honestly and use a separate exit checkpoint for the longer migration.",
      "Bản xuất chỉ đọc khẩn cấp có thể đủ trả lời câu hỏi số dư của chủ quầy trong một ngày nhưng chưa khôi phục được lịch sử sai lệch. Ghi đúng mục tiêu một ngày và dùng tiêu chí rời đối tác riêng cho việc chuyển dài hạn.",
    ),
    practice: [
      t(
        "A replacement imports all 180 historical rows. Twelve lack stable identifiers, and another five have an identifier but a mismatched balance. The issues are disjoint. The exit test requires at least 95% of rows usable with unchanged balances. Compute coverage, decide whether to proceed, and propose one contractual or testing change to address the issues.",
        "Bên thay thế nhập cả 180 dòng lịch sử. Mười hai dòng thiếu mã ổn định, năm dòng khác có mã nhưng lệch số dư. Hai nhóm lỗi không trùng. Phép thử yêu cầu ít nhất 95% dòng dùng được và số dư giữ nguyên. Tính độ phủ, quyết định có chuyển tiếp không và đề xuất một thay đổi về thỏa thuận hoặc cách thử.",
      ),
      t(
        "Usable with reconciled balance: 180 − 12 − 5 = 163, or about 90.6%. The test fails. Ask for export of stable IDs and a clear balance-as-of timestamp, verify the 17 exceptions with the outgoing provider, and rerun. Preserve original files and document who can approve the move.",
        "Số dùng được và đã khớp số dư: 180 − 12 − 5 = 163, khoảng 90,6%. Chưa đạt. Yêu cầu xuất mã ổn định và thời điểm chốt số dư rõ ràng, kiểm 17 dòng lệch với bên cũ rồi thử lại. Giữ tệp gốc và ghi ai có quyền duyệt việc chuyển.",
      ),
    ],
    reading: source(
      "https://www.bis.org/bcbs/publ/d577.pdf#page=19",
      "BCBS third-party risk principles: exit plans",
      t(
        "Use the guidance as a banking benchmark to list evidence needed for a feasible exit. Do not treat the classroom threshold as a banking rule.",
        "Dùng hướng dẫn ngân hàng để liệt kê bằng chứng cần cho việc rời đối tác. Không coi ngưỡng của bài là quy định ngân hàng.",
      ),
    ),
    check: [
      t(
        "A provider exports every row, but only half join to the right account in the replacement. What is demonstrated?",
        "Đối tác xuất được mọi dòng, nhưng bên thay thế chỉ ghép đúng tài khoản cho một nửa. Đã chứng minh điều gì?",
      ),
      t(
        "Export was possible; the record mapping is not yet ready for migration.",
        "Xuất tệp được; cách ghép hồ sơ chưa sẵn sàng để chuyển.",
      ),
      t(
        "A complete and safe migration because the row count is unchanged.",
        "Đã chuyển đầy đủ, an toàn vì số dòng không đổi.",
      ),
      t(
        "All missing joins represent loans that were repaid.",
        "Mọi dòng không ghép được là khoản vay đã trả.",
      ),
    ],
    explanation: t(
      "The ability to export is only the first stage. The replacement must use reliable identifiers and carry correct balances.",
      "Xuất được chỉ là bước đầu. Bên thay thế phải dùng được mã tin cậy và giữ đúng số dư.",
    ),
    minutes: 23,
    workshop: true,
  }),
];
