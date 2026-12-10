import {
  readingBody,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";

export const researchScope = {
  concept: [
    "A research topic names what you are interested in. A research question specifies what the evidence must answer. Describe the population, unit of observation (what one record represents), outcome, observation period, and comparison where relevant. These choices determine which records count and how far the answer can be generalized.",
    "Đề tài cho biết bạn quan tâm đến vấn đề gì. Câu hỏi nghiên cứu nói rõ dữ liệu cần giúp trả lời điều gì. Hãy xác định tổng thể nghiên cứu, đơn vị quan sát (mỗi dòng dữ liệu tương ứng với ai hoặc với đối tượng nào), kết quả cần đo, thời gian theo dõi và nhóm so sánh nếu có. Những lựa chọn này quyết định bản ghi nào được đưa vào phân tích và kết quả có thể áp dụng cho những ai.",
  ],
  method: [
    "A **descriptive** question asks what is observed in a defined group. A **comparative or associational** question asks how an outcome differs between observed groups. A **causal** question asks how the outcome would change if the same eligible population received a different intervention. A between-group difference can answer the second question without answering the third. People who choose help may already differ from those who do not. Randomly offering help before measuring outcomes makes the groups comparable on average; if offers are randomized but take-up is not, compare by original offer to estimate the effect of the offer.",
    "Câu hỏi **mô tả** hỏi điều gì đã xảy ra trong một nhóm xác định. Câu hỏi **so sánh hoặc tìm mối liên hệ** hỏi kết quả quan sát được khác nhau thế nào giữa các nhóm. Câu hỏi **nhân quả** hỏi kết quả sẽ thay đổi ra sao nếu áp dụng một biện pháp khác cho cùng nhóm người đủ điều kiện. Chênh lệch giữa hai nhóm có thể trả lời câu thứ hai mà chưa trả lời được câu thứ ba. Người tự chọn nhận hỗ trợ có thể đã khác người không nhận ngay từ đầu. Nếu phân ngẫu nhiên lời mời hỗ trợ trước khi đo kết quả, hai nhóm sẽ tương đương về trung bình. Khi chỉ lời mời được phân ngẫu nhiên còn việc nhận hỗ trợ do mỗi người tự quyết định, hãy so sánh theo nhóm được mời và không được mời để ước tính tác động của lời mời.",
  ],
  limits: [
    "Make the outcome observable: specify what event counts, when the clock starts, and who belongs in each denominator. Use only accounts with a complete observation window. If follow-up is missing for some accounts, report that separately rather than counting missing outcomes as non-use. Results apply to the population and period studied unless you have evidence for extending them.",
    "Hãy quy định rõ hành vi nào được tính, bắt đầu theo dõi từ lúc nào và ai được tính vào mẫu số của từng nhóm. Chỉ đưa vào phép tính những tài khoản đã qua đủ thời gian theo dõi. Nếu thiếu dữ liệu của một số tài khoản, hãy báo cáo riêng; không mặc định rằng người thiếu dữ liệu là người không sử dụng ví. Kết quả chỉ áp dụng trực tiếp cho tổng thể và thời kỳ đã nghiên cứu, trừ khi có thêm bằng chứng để mở rộng.",
  ],
  worked: [
    "Instead of asking whether wallet apps are good, ask: **Among UEL students with smartphones who opened their first wallet account this term, how does use within 30 days differ between those who took an optional onboarding session and those who did not?** Each record is one student. Count at least one completed payment in the 30 days after account activation as use. Compare only students with complete follow-up.\n\nIn a hypothetical dataset, 30 of 50 students who attended made a payment (60%), versus 20 of 50 who did not attend (40%). The observed difference is **20 percentage points**. Students who already intended to pay by wallet might have been more likely to attend, so the 20 points do not establish an effect of attending.",
    "Thay vì hỏi ứng dụng ví điện tử có tốt không, hãy hỏi: **Trong số sinh viên UEL có điện thoại thông minh và mở ví điện tử lần đầu trong học kỳ này, tỷ lệ sử dụng ví trong 30 ngày khác nhau thế nào giữa nhóm tham gia và nhóm không tham gia buổi hướng dẫn sử dụng?** Mỗi bản ghi tương ứng với một sinh viên. Tính là có sử dụng nếu sinh viên hoàn tất ít nhất một giao dịch thanh toán trong 30 ngày kể từ khi kích hoạt tài khoản. Chỉ so sánh người có đủ dữ liệu theo dõi.\n\nTrong bộ dữ liệu giả định, 30 trong 50 sinh viên tham gia hướng dẫn đã thanh toán bằng ví (60%), so với 20 trong 50 sinh viên không tham gia (40%). Chênh lệch quan sát được là **20 điểm phần trăm**. Sinh viên vốn đã có ý định thanh toán bằng ví có thể chủ động tham gia hướng dẫn nhiều hơn. Vì vậy, chưa thể nói buổi hướng dẫn làm tỷ lệ sử dụng tăng 20 điểm phần trăm.",
  ],
  variation: [
    "Keep the population, activation date rule, and outcome unchanged. To study whether offering help changes use, randomly assign the invitation at activation, then compare the invited and uninvited groups, even if some invitees do not attend. This addresses the effect of being offered help; it does not automatically give the effect of attending.",
    "Giữ nguyên tổng thể, mốc kích hoạt và cách đo kết quả. Để biết việc mời hướng dẫn có làm thay đổi tỷ lệ sử dụng hay không, hãy phân ngẫu nhiên lời mời khi kích hoạt tài khoản, rồi so sánh nhóm được mời với nhóm không được mời, kể cả khi có người được mời nhưng không tham gia. Cách này đo tác động của lời mời; không tự động cho biết tác động của việc tham gia.",
  ],
  practice: [
    [
      "Next term, compare first-time wallet users who choose the same optional support with those who do not. Of 40 students with complete follow-up who attended, 24 made a payment within 30 days of activation. Of 60 who did not attend, 27 made a payment. State the unit and outcome, calculate both rates and their difference, and write a conclusion that the records support.",
      "Học kỳ sau, tiếp tục so sánh sinh viên mở ví lần đầu có và không tham gia buổi hướng dẫn tự chọn. Trong 40 sinh viên tham gia và có đủ dữ liệu theo dõi, 24 người đã thanh toán trong 30 ngày kể từ khi kích hoạt. Ở nhóm không tham gia, 27 trong 60 người đã thanh toán. Hãy nêu đơn vị quan sát và kết quả đo, tính hai tỷ lệ cùng mức chênh lệch, rồi viết kết luận phù hợp với dữ liệu.",
    ],
    [
      "The unit is one student. The outcome is at least one completed payment within 30 days of activation. The observed rates are 24 ÷ 40 = 60% and 27 ÷ 60 = 45%, a **15 percentage point** difference. Attendees used the wallet more often in these data, but attendance was self-selected, so the comparison does not establish that the session caused the difference.",
      "Đơn vị quan sát là một sinh viên. Kết quả cần đo là có ít nhất một giao dịch thanh toán hoàn tất trong 30 ngày kể từ khi kích hoạt. Hai tỷ lệ lần lượt là 24 ÷ 40 = 60% và 27 ÷ 60 = 45%, chênh **15 điểm phần trăm**. Trong dữ liệu này, nhóm tham gia có tỷ lệ sử dụng cao hơn. Vì sinh viên tự quyết định có tham gia hay không, chưa thể kết luận buổi hướng dẫn là nguyên nhân của chênh lệch.",
    ],
  ] satisfies ReadingPractice,
  explanation: [
    "The outcome is wallet use within 30 days, measured by a completed payment. The support session identifies the comparison groups; owning a smartphone determines eligibility.",
    "Kết quả cần đo là sử dụng ví trong 30 ngày, được ghi nhận khi có giao dịch thanh toán hoàn tất. Việc tham gia buổi hướng dẫn dùng để chia nhóm so sánh; có điện thoại thông minh là điều kiện tham gia nghiên cứu.",
  ],
} as const;

export function researchScopeBody(lang: 0 | 1) {
  return readingBody(
    {
      concept: researchScope.concept[lang],
      method: researchScope.method[lang],
      limits: researchScope.limits[lang],
      assignedReading: readingSection(
        [
          "Read a published methods section",
          "Đọc phần phương pháp của bài báo",
        ],
        `Nguyen et al. (2023), *The determinants of financial inclusion from the households’ perspectives in Vietnam*: [${lang ? "PDF tiếng Anh" : "English PDF"}](/course-materials/further-reading/research-financial-inclusion-vietnam.pdf) · [Source](https://doi.org/10.1371/journal.pone.0291020) · CC BY 4.0.\n\n${
          lang
            ? "Ở mục 3, hãy xác định mỗi quan sát đại diện cho ai và tác giả đo lường tài chính toàn diện như thế nào. Đây là bài tập nhận diện đơn vị và cách đo, không phải bằng chứng về hiệu quả hướng dẫn sử dụng ví."
            : "In section 3, identify what one observation represents and how the authors measure financial inclusion. Use the paper to practice identifying units and outcomes, not as evidence about wallet onboarding."
        }`,
        lang,
      ),
      worked: researchScope.worked[lang],
      variation: researchScope.variation[lang],
      practice: researchScope.practice,
    },
    lang,
  );
}
