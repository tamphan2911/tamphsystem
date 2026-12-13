import { miningChapter, miningSection, wekaLesson } from "./mining-foundations";
import { p } from "./model";
import { irWeightingChapter } from "../uel/ir-companion";

export const miningApplications = [
  miningSection("evaluation", {
    coreKeys: [
      "matrix-concept",
      "threshold-concept",
      "regression-concept",
      "comparison-concept",
    ],
    bookRange: p(
      "Witten et al., 4e: §§5.6–5.9.",
      "Witten và cộng sự, ấn bản 4: mục 5.6–5.9.",
    ),
    map: p(
      "Distinguish score, decision and outcome. Then read the confusion matrix, choose a feasible decision rule, and compare classification or numerical forecasts on the same evaluation population.",
      "Phân biệt điểm dự đoán, quyết định và kết quả thực tế. Sau đó đọc ma trận nhầm lẫn, chọn quy tắc khả thi, rồi đối chiếu dự đoán phân loại hoặc dự đoán số trên cùng tập đánh giá.",
    ),
    foundation: {
      key: "score-decision-outcome",
      title: p(
        "Scores, thresholds and the costs of decisions",
        "Điểm dự đoán, ngưỡng và chi phí ra quyết định",
      ),
      passage: miningChapter("§§5.7–5.8, pp. 176–186", "00005-2"),
      focus: p(
        "Find how a change in error costs can change an action while leaving the estimated probability unchanged.",
        "Tìm cách chi phí sai dự đoán làm quyết định thay đổi dù xác suất ước tính không đổi.",
      ),
      theory: [
        [
          p("Score versus action", "Điểm dự đoán khác với quyết định"),
          p(
            "A ranking score orders records; an estimated probability has a probability interpretation only if the estimation and calibration support it. A threshold maps a score to a proposed action. You can adjust that mapping without learning a new score. If a threshold admits too many records, a capacity limit needs a stated ranking and tie rule.",
            "Điểm xếp hạng dùng để sắp thứ tự các quan sát. Điểm chỉ nên được hiểu là xác suất khi cách ước lượng và độ hiệu chỉnh cho phép. Ngưỡng biến điểm thành đề xuất xử lý. Có thể đổi ngưỡng mà không cần huấn luyện lại. Nếu vượt khả năng xử lý, phải quy định cách xếp hạng và xử lý trường hợp bằng điểm.",
          ),
        ],
        [
          p("Count the right type of mistake", "Đếm đúng loại sai sót"),
          p(
            "A false positive uses capacity on a case whose outcome is negative. A false negative misses a case whose outcome is positive. Precision divides true positives by predicted positives; recall divides true positives by actual positives. Accuracy can look high when the positive class is rare even if no positive case is found.",
            "Dương tính giả làm tốn suất xử lý cho trường hợp thực tế âm tính. Âm tính giả bỏ sót một trường hợp thực tế dương tính. Precision là tỷ lệ đúng trong các dự đoán dương tính; recall là tỷ lệ phát hiện trong các trường hợp thực sự dương tính. Khi lớp dương tính hiếm, tỷ lệ đúng chung có thể vẫn cao dù không phát hiện được ca dương tính nào.",
          ),
        ],
        [
          p(
            "Choose before scoring the final sample",
            "Chốt quy tắc trước khi dùng tập kiểm tra cuối",
          ),
          p(
            "Choose the rule under stated costs or capacity using validation evidence. Then compare it with a feasible baseline on the same untouched sample and outcome window. A change in the positive rate can change precision and staffing needs even if conditional performance is similar, so report the evaluation population.",
            "Chọn quy tắc theo chi phí hoặc giới hạn xử lý đã nêu, dựa trên tập kiểm định. Sau đó so với phương án đối chứng khả thi trên cùng mẫu chưa dùng và cùng khoảng thời gian ghi nhận kết quả. Khi tỷ lệ dương tính thay đổi, precision và nhu cầu nhân sự có thể đổi dù năng lực phân loại trong từng lớp gần như cũ. Vì vậy phải mô tả đối tượng được đánh giá.",
          ),
        ],
      ],
    },
    review: [
      [
        p(
          "A rule flags nothing in a dataset with rare positive outcomes. Why can accuracy be high while recall is zero?",
          "Quy tắc không đánh dấu trường hợp nào trong tập có rất ít ca dương tính. Vì sao tỷ lệ đúng chung vẫn có thể cao trong khi recall bằng không?",
        ),
        p(
          "The many negative cases are counted as correct, but none of the actual positive cases is found. Accuracy and recall use different denominators.",
          "Nhiều ca âm tính được ghi nhận là đúng, nhưng không tìm được ca dương tính nào. Hai chỉ số dùng hai mẫu số khác nhau.",
        ),
      ],
      [
        p(
          "The threshold is lowered without changing any scores. What definitely happens to the flagged set under the same tie rule?",
          "Hạ ngưỡng mà không đổi điểm. Với cùng quy tắc xử lý trường hợp bằng điểm, tập được đánh dấu thay đổi thế nào?",
        ),
        p(
          "It contains the original flagged records and may add more. The mix of true and false positives still depends on their labels.",
          "Tập mới vẫn chứa các quan sát đã được đánh dấu và có thể thêm quan sát. Tỷ lệ đúng hoặc sai của các ca được đánh dấu còn phụ thuộc vào nhãn thực tế.",
        ),
      ],
      [
        p(
          "Why compare two models on the same test records and with the same capacity constraint?",
          "Vì sao cần so hai mô hình trên cùng các quan sát kiểm tra và cùng giới hạn xử lý?",
        ),
        p(
          "Otherwise the difference may come from an easier cohort or extra review slots rather than the scoring rule. Compare the same outcome, time window and feasible action budget.",
          "Nếu không, chênh lệch có thể do nhóm này dễ hơn hoặc được kiểm tra nhiều trường hợp hơn, chứ không phải do cách chấm điểm. Cần giữ nguyên kết quả đích, thời gian ghi nhận và số suất xử lý khả thi.",
        ),
      ],
    ],
    reviewLinks: [
      wekaLesson("Class 2.4: Baseline accuracy", "2-4"),
      [
        "University of Waikato, More Data Mining with Weka: counting the cost",
        "https://ml.cms.waikato.ac.nz/weka/mooc/moredataminingwithweka/slides/Class4-MoreDataMiningWithWeka-2014.pdf",
      ],
    ],
  }),
  miningSection("web", {
    coreKeys: [
      "permission-concept",
      "event-concept",
      "provenance-concept",
      "coverage-concept",
    ],
    bookRange: p(
      "Witten et al., 4e: §13.6. W3C extends the section to provenance in authorized exports.",
      "Witten và cộng sự, ấn bản 4: mục 13.6. Dùng thêm W3C để học nguồn gốc dữ liệu trong các bản xuất được phép sử dụng.",
    ),
    map: p(
      "Distinguish mining page content, page links and usage records. Then define permissions, event and user units, provenance and cohort coverage before reconciling a supplied export.",
      "Phân biệt khai phá nội dung trang, liên kết giữa các trang và bản ghi sử dụng. Sau đó, xác định phạm vi được phép, đơn vị sự kiện và người dùng, nguồn gốc dữ liệu và độ bao phủ trước khi đối chiếu bản xuất có sẵn.",
    ),
    foundation: {
      key: "web-source-representations",
      title: p(
        "Web content, link structure and usage records",
        "Nội dung web, cấu trúc liên kết và bản ghi sử dụng",
      ),
      passage: miningChapter("§13.6, Web Mining, starting p. 519", "00013-1"),
      focus: p(
        "Contrast extracting fields from pages with analyzing links between pages; usage records are a separate source.",
        "Phân biệt trích xuất trường trên từng trang với phân tích liên kết giữa các trang; bản ghi sử dụng là một nguồn khác.",
      ),
      theory: [
        [
          p(
            "Three sources, three observation units",
            "Ba nguồn với ba đơn vị quan sát",
          ),
          p(
            "Content mining uses page text or structured fields. Link analysis treats pages as nodes and links as relationships between them. Usage mining uses recorded visits or events. These sources support different claims: a page link is not evidence that a user followed it, and an event is not necessarily a unique user.",
            "Khai phá nội dung dùng văn bản hoặc các trường có cấu trúc trên trang. Phân tích liên kết coi trang là nút và liên kết là quan hệ giữa các nút. Khai phá hành vi dùng lượt truy cập hoặc sự kiện đã được ghi lại. Các nguồn cho phép kết luận khác nhau: có liên kết không chứng minh người dùng đã bấm vào, và một sự kiện không tương đương một người dùng duy nhất.",
          ),
        ],
        [
          p(
            "Observation does not imply eligibility",
            "Có bản ghi không đồng nghĩa với thuộc nhóm cần tính",
          ),
          p(
            "Write down the population and observation window before joining or counting events. Deduplicate repeat delivery of the same event by its stable ID. Do not discard legitimate distinct events for the same entity unless the measure calls for one outcome per entity.",
            "Hãy xác định tổng thể và khoảng thời gian quan sát trước khi nối bảng hoặc đếm sự kiện. Nếu cùng một sự kiện được gửi lặp, dùng mã ổn định để loại bản trùng. Không bỏ các sự kiện khác nhau của cùng một đối tượng trừ khi chỉ tiêu yêu cầu tính một kết quả trên mỗi đối tượng.",
          ),
        ],
        [
          p(
            "Permission and coverage are separate checks",
            "Quyền sử dụng khác với độ bao phủ",
          ),
          p(
            "Use only the authorized fields and keep the source version, time window and transformations. An authorized export can still omit outcomes. Treat absent evidence as unresolved unless the collection was complete enough to distinguish absence from a confirmed negative.",
            "Chỉ dùng trường được phép và lưu phiên bản nguồn, thời gian ghi nhận cùng các bước biến đổi. Bản xuất hợp lệ vẫn có thể thiếu kết quả. Nếu chưa có bản ghi, hãy đánh dấu chưa xác định, trừ khi hệ thống thu thập đủ để phân biệt thiếu dữ liệu với kết quả âm tính đã xác nhận.",
          ),
        ],
      ],
    },
    review: [
      [
        p(
          "Does a hyperlink from page A to page B show that one person visited B?",
          "Một liên kết từ trang A đến trang B có chứng minh một người đã truy cập B không?",
        ),
        p(
          "No. The link describes structure. You need appropriate authorized usage evidence to infer a visit.",
          "Không. Liên kết chỉ mô tả cấu trúc trang. Muốn xác nhận lượt truy cập, cần bản ghi sử dụng phù hợp và được phép dùng.",
        ),
      ],
      [
        p(
          "Two events have different IDs but the same customer. When should both remain?",
          "Hai sự kiện có mã khác nhau nhưng cùng một khách hàng. Khi nào cần giữ cả hai?",
        ),
        p(
          "Keep both if they are real distinct events and the metric uses event grain. When measuring customer conversion, first define one qualifying outcome for each eligible customer.",
          "Giữ cả hai nếu đó là hai sự kiện thật sự khác nhau và chỉ tiêu tính theo sự kiện. Khi đo tỷ lệ chuyển đổi theo khách, trước hết xác định một kết quả hợp lệ cho mỗi khách đủ điều kiện.",
        ),
      ],
      [
        p(
          "Can customers absent from a partially recovered export all be marked as non-converted?",
          "Có thể coi tất cả khách vắng mặt trong bản xuất mới khôi phục một phần là chưa chuyển đổi không?",
        ),
        p(
          "No. Report coverage and keep missing outcomes unresolved. If the eligible population is known, a lower bound assumes none of the unresolved outcomes converted; an upper bound assumes all did.",
          "Không. Hãy báo độ bao phủ và giữ các kết quả thiếu ở trạng thái chưa xác định. Nếu biết tổng số khách đủ điều kiện, cận dưới giả định không ai trong nhóm chưa rõ chuyển đổi; cận trên giả định tất cả họ chuyển đổi.",
        ),
      ],
    ],
    reviewLinks: [
      [
        "W3C, Data on the Web Best Practices: provenance",
        "https://w3c.github.io/dwbp/bp.html#provenance",
      ],
    ],
  }),
  miningSection("text", {
    coreKeys: [
      "corpus-concept",
      "tokens-concept",
      "weights-concept",
      "text-evaluation-concept",
    ],
    bookRange: p(
      "Witten et al., 4e: §13.5. Manning et al. give the detailed term-weighting derivation.",
      "Witten và cộng sự, ấn bản 4: mục 13.5. Dùng Manning và cộng sự để đọc kỹ cách tính trọng số từ.",
    ),
    map: p(
      "Start with the document and corpus, then choose tokens, vocabulary and weighting. Evaluate representation changes on unseen documents before interpreting subgroup errors.",
      "Bắt đầu từ tài liệu và tập tài liệu, rồi chọn cách tách token, tập từ vựng và trọng số. Đánh giá thay đổi cách biểu diễn trên tài liệu chưa dùng trước khi giải thích sai số theo nhóm.",
    ),
    foundation: {
      key: "text-representation-boundaries",
      title: p(
        "Documents, vocabulary and what bag-of-words forgets",
        "Tài liệu, từ vựng và giới hạn của cách biểu diễn túi từ",
      ),
      passage: miningChapter("§13.5, Text Mining, starting p. 515", "00013-1"),
      focus: p(
        "Identify how a document becomes an input row, and when that discards information from the original text.",
        "Xem một tài liệu được biến thành một dòng đầu vào như thế nào và thông tin nào bị mất sau phép biến đổi.",
      ),
      theory: [
        [
          p("Choose the document boundary", "Xác định đơn vị tài liệu"),
          p(
            "A document is one unit of representation, such as a message or a whole conversation. A corpus is the set of documents. A tokenizer defines the units counted within them. Changing the document boundary can change both the label meaning and the number of documents containing a term.",
            "Tài liệu là một đơn vị được biểu diễn, chẳng hạn một tin nhắn hoặc cả một cuộc hội thoại. Tập tài liệu gồm nhiều tài liệu. Bộ tách token xác định những đơn vị được đếm trong mỗi tài liệu. Đổi ranh giới tài liệu có thể làm đổi cả ý nghĩa nhãn lẫn số tài liệu chứa một từ.",
          ),
        ],
        [
          p("Frequency is not word order", "Tần số không giữ thứ tự từ"),
          p(
            "A bag-of-words vector records counts or weights for vocabulary items without preserving their order. Distinct statements with the same token counts can receive the same vector. Adjacent token pairs can retain limited phrase information, including some negation patterns, but they create more possible columns and sparser observations.",
            "Véc-tơ túi từ lưu số lần xuất hiện hoặc trọng số của các mục từ mà không giữ thứ tự. Hai câu khác nghĩa có thể nhận cùng véc-tơ nếu số lần xuất hiện giống nhau. Cặp token liền nhau giữ được một phần thông tin về cụm từ, kể cả một số cách phủ định, nhưng làm số cột có thể có tăng và dữ liệu thưa hơn.",
          ),
        ],
        [
          p(
            "Fit vocabulary and weighting once for evaluation",
            "Chốt từ vựng và trọng số trước khi đánh giá",
          ),
          p(
            "Derive vocabulary and document frequencies from the training corpus. Within each document, term frequency describes local use; inverse document frequency downweights terms found in many training documents under the chosen convention. For new documents, reuse the fitted vocabulary and weights; a term outside that vocabulary does not create a new evaluation-only column.",
            "Xây dựng từ vựng và tần số tài liệu trên tập huấn luyện. Trong mỗi tài liệu, tần số từ cho biết từ xuất hiện nhiều hay ít; trọng số nghịch đảo tần số tài liệu làm giảm ảnh hưởng của từ có mặt trong nhiều tài liệu huấn luyện, theo công thức đã chọn. Khi gặp tài liệu mới, dùng lại từ vựng và trọng số đã chốt, không thêm cột chỉ vì tập đánh giá có từ mới.",
          ),
        ],
      ],
    },
    review: [
      [
        p(
          "A word appears five times in one document and never elsewhere. What differs between its term frequency and document frequency?",
          "Một từ xuất hiện năm lần trong một tài liệu và không xuất hiện ở tài liệu khác. Tần số từ và tần số tài liệu khác nhau thế nào?",
        ),
        p(
          "Its raw term count in that document is five. Its document frequency in the corpus is one because only one document contains it.",
          "Số lần xuất hiện trong tài liệu đó là năm. Tần số tài liệu là một vì chỉ có một tài liệu chứa từ này.",
        ),
      ],
      [
        p(
          "Why can token counts miss the difference between two sentences with the same words in a different order?",
          "Vì sao hai câu dùng cùng các từ nhưng đổi thứ tự có thể không phân biệt được nếu chỉ đếm token?",
        ),
        p(
          "The count vector encodes presence or frequency, not sequence. Adjacent pairs can distinguish some order changes but should be tested rather than assumed better.",
          "Véc-tơ đếm lưu việc có mặt hoặc số lần xuất hiện, không lưu trình tự. Cặp token liền nhau có thể phân biệt một số thay đổi, nhưng cần kiểm tra chứ không mặc định có hiệu quả hơn.",
        ),
      ],
      [
        p(
          "Why not recompute inverse document frequency after adding the evaluation documents?",
          "Vì sao không tính lại trọng số nghịch đảo tần số sau khi đưa thêm tài liệu đánh giá vào?",
        ),
        p(
          "The representation would depend on the sample intended to test it. Hold the training vocabulary and weights fixed and report important unknown terms separately.",
          "Khi đó cách biểu diễn phụ thuộc vào chính tập dùng để kiểm tra. Hãy giữ nguyên từ vựng và trọng số đã học; nếu có từ mới quan trọng, báo riêng.",
        ),
      ],
    ],
    reviewLinks: [
      [
        "Stanford, Introduction to Information Retrieval, §6.2.2: TF–IDF",
        irWeightingChapter,
      ],
      [
        "University of Waikato, More Data Mining with Weka: text classification",
        "https://ml.cms.waikato.ac.nz/weka/mooc/moredataminingwithweka/slides/Class2-MoreDataMiningWithWeka-2014.pdf",
      ],
    ],
  }),
];
