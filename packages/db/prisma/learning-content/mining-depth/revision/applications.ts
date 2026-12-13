import { t, topic, type Section } from "./types";

export const applications: readonly Section[] = [
  {
    key: "web",
    question: t(
      "Construct a trustworthy measure from permitted web data",
      "Tạo thước đo đáng tin cậy từ dữ liệu web được phép dùng",
    ),
    opening: t(
      "A website can supply page content, links between pages or records of use. Each representation answers a different question. A public indicator tells you about the publishing source, not about private activity behind the site. Start with the intended measure and permission to use the source, then make the denominator traceable to the source records and the applicable version.",
      "Một website có thể cung cấp nội dung trang, liên kết giữa các trang hoặc bản ghi sử dụng. Mỗi dạng dữ liệu trả lời một câu hỏi khác. Chỉ tiêu công khai cho biết số liệu của nguồn công bố, không cho biết hoạt động riêng tư phía sau website. Hãy bắt đầu từ thước đo cần tính và quyền dùng nguồn, rồi bảo đảm có thể truy mẫu số về đúng bản ghi và phiên bản.",
    ),
    sequence: t(
      "Distinguish the three source representations. Next decide what may be collected, what an event represents, and how dataset versions and units are tracked. End by reconciling coverage before reporting a rate. Deduplication fixes repeated recording; it cannot recover unobserved sessions.",
      "Phân biệt ba cách biểu diễn nguồn trước. Sau đó xác định được phép thu thập gì, một sự kiện biểu diễn điều gì và cách theo dõi phiên bản cùng đơn vị. Cuối cùng, đối chiếu độ bao phủ trước khi báo tỷ lệ. Khử trùng lặp sửa lỗi ghi nhiều lần, nhưng không lấy lại được phiên chưa quan sát.",
    ),
    workshop: t(
      "Audit an authorized or simulated event export using stable event IDs and a register of eligible sessions. Compare an event count with a session-level rate, and explain what can still be said when part of the export is missing.",
      "Rà soát bản xuất sự kiện được phép dùng hoặc bản mô phỏng bằng mã sự kiện ổn định và danh sách phiên đủ điều kiện. So số sự kiện với tỷ lệ theo phiên, rồi giải thích còn có thể kết luận gì khi một phần bản xuất bị thiếu.",
    ),
    review: t(
      "Distinguish permission, grain, provenance and coverage. Explain why the same numerator may support different rates under different denominators.",
      "Phân biệt quyền sử dụng, đơn vị quan sát, nguồn gốc và độ bao phủ. Giải thích vì sao cùng tử số có thể cho tỷ lệ khác khi đổi mẫu số.",
    ),
    topics: [
      topic(
        "permission",
        t(
          "Match the permission and fields to the intended question",
          "Chọn quyền sử dụng và trường dữ liệu theo câu hỏi",
        ),
        t(
          "The ability to read a source does not establish that the planned reuse is authorized. Document the approved purpose and ask for the least detailed data that answer it. Comparing weekly listing counts by category may only need aggregate rows; personal identifiers and detailed timestamps add exposure without helping the calculation. Reassess when adding a new join or sharing results, because that changes the use and may introduce risks not present in the original extract.",
          "Đọc được một nguồn không có nghĩa là được phép tái sử dụng cho mọi mục đích. Ghi rõ mục đích đã được chấp thuận và đề nghị mức chi tiết thấp nhất vẫn trả lời được câu hỏi. So số tin đăng theo tuần và danh mục có thể chỉ cần bảng tổng hợp; mã định danh cá nhân và thời gian chi tiết làm tăng rủi ro mà không giúp phép tính. Đánh giá lại khi nối thêm nguồn hoặc chia sẻ kết quả vì đó là cách dùng mới, có thể phát sinh rủi ro không có ở bản xuất ban đầu.",
        ),
        t(
          "Write a field list with a reason for each column, and keep the exercise on supplied or otherwise authorized records.",
          "Lập danh sách cột cùng lý do cần từng cột. Trong bài tập, chỉ dùng dữ liệu được cung cấp hoặc có quyền sử dụng.",
        ),
        t(
          "If a field cannot change the answer, explain why it should be left out rather than collected by default.",
          "Nếu một trường không thể làm thay đổi câu trả lời, giải thích vì sao nên bỏ thay vì thu thập theo thói quen.",
        ),
      ),
      topic(
        "event",
        t(
          "Separate an event retry from a real repeat action",
          "Phân biệt ghi lại do gửi lại với hành động lặp thật",
        ),
        t(
          "An event is one occurrence recorded by the system. A session can contain many legitimate events. A retry may create two rows with the same stable event identity; deduplicating by session instead would erase distinct actions. Decide how to identify retries and how to assign events to an eligible session. Only after reconciliation decide which statistic answers the question: events per session, sessions with at least one event, or share of all eligible sessions.",
          "Sự kiện là một lần xảy ra được hệ thống ghi nhận. Một phiên có thể có nhiều sự kiện hợp lệ. Việc gửi lại có thể tạo hai dòng mang cùng mã sự kiện; nếu khử trùng theo mã phiên, ta sẽ xóa cả hành động khác nhau. Hãy xác định cách nhận ra bản gửi lại và cách gán sự kiện vào phiên đủ điều kiện. Sau khi đối chiếu xong mới chọn đại lượng: số sự kiện mỗi phiên, số phiên có ít nhất một sự kiện, hay tỷ lệ trên toàn bộ phiên đủ điều kiện.",
        ),
        t(
          "Keep an event-level reconciliation and calculate session-level measures from a distinct set of eligible sessions.",
          "Giữ bảng đối chiếu ở cấp sự kiện và tính các thước đo cấp phiên từ danh sách phiên đủ điều kiện không trùng.",
        ),
        t(
          "A session that has no event in an incomplete export is not automatically a session with zero activity.",
          "Phiên không thấy sự kiện trong bản xuất chưa đầy đủ không mặc nhiên là phiên không có hoạt động.",
        ),
      ),
      topic(
        "provenance",
        t(
          "Check versions and units before interpreting a change",
          "Kiểm tra phiên bản và đơn vị trước khi diễn giải biến động",
        ),
        t(
          "Provenance records where a value came from, when it was retrieved, the schema and units in force, and what transformations were applied. It lets an analyst reproduce an extract and recognize breaks in continuity. A numeric column can keep the same name while switching from dollars to cents. A category can change which products it includes. Compare a known overlap record and the source notes before joining versions. Preserve the raw values and store the mapping explicitly.",
          "Thông tin nguồn gốc cho biết số liệu lấy ở đâu, lấy lúc nào, cấu trúc và đơn vị nào đang có hiệu lực, và đã qua các phép biến đổi gì. Nhờ đó người phân tích tái lập được bản trích và nhận ra chỗ đứt gãy. Một cột có thể giữ nguyên tên nhưng đổi từ đô la sang xu. Danh mục có thể đổi nhóm sản phẩm được tính vào. Hãy đối chiếu một bản ghi chung đã biết và ghi chú của nguồn trước khi ghép hai phiên bản. Giữ giá trị gốc và lưu rõ quy tắc quy đổi.",
        ),
        t(
          "Record a source/version ledger alongside the dataset and flag any break that cannot be reconciled.",
          "Lưu bảng nguồn và phiên bản bên cạnh bộ dữ liệu; đánh dấu chỗ thay đổi không thể đối chiếu.",
        ),
        t(
          "An apparent jump that vanishes after unit conversion is a measurement break, not growth in the underlying activity.",
          "Nếu mức tăng biến mất sau quy đổi đơn vị, đó là đứt gãy cách đo, không phải hoạt động thực tăng.",
        ),
      ),
      topic(
        "coverage",
        t(
          "Separate an observed rate from coverage of the full population",
          "Phân biệt tỷ lệ quan sát với độ bao phủ toàn bộ đối tượng",
        ),
        t(
          "A rate from observed eligible sessions describes those observed sessions. If the export omits part of the cohort, extending the rate to all sessions requires an assumption about the omitted outcomes. With a trusted register and a binary outcome, show a simple lower bound by treating all missing outcomes as non-events and an upper bound by treating them as events. Do not call these uncertainty bounds confidence intervals: they represent what is possible given missing outcomes, not sampling variation.",
          "Tỷ lệ tính từ các phiên đủ điều kiện có số liệu chỉ mô tả các phiên đó. Nếu bản xuất thiếu một phần nhóm, muốn suy rộng ra toàn bộ phải đặt giả định về phần bị thiếu. Khi có danh sách phiên đáng tin và kết quả có/không, tính cận dưới bằng giả định không phiên thiếu nào có sự kiện, và cận trên bằng giả định tất cả đều có. Không gọi hai cận là khoảng tin cậy: chúng mô tả khả năng do thiếu kết quả, không phải sai số do lấy mẫu.",
        ),
        t(
          "Report observed numerator and denominator, total eligible sessions, how missing sessions were identified, and any defensible bounds.",
          "Báo tử số và mẫu số quan sát, tổng phiên đủ điều kiện, cách nhận ra phiên thiếu và các cận có cơ sở.",
        ),
        t(
          "If the range straddles the decision threshold, inspect the missing data or defer the decision instead of picking the midpoint.",
          "Nếu hai cận nằm hai phía của ngưỡng quyết định, hãy kiểm tra dữ liệu thiếu hoặc hoãn quyết định, không tùy tiện chọn điểm giữa.",
        ),
      ),
    ],
  },
  {
    key: "text",
    question: t(
      "Represent language without losing the distinctions the decision needs",
      "Biểu diễn văn bản mà không đánh mất khác biệt cần cho quyết định",
    ),
    opening: t(
      "A text model sees a representation of a document, not the original conversation in the way a reader does. The definition of a document controls which words appear together. Tokenization and normalization control which differences survive. Weighting controls how much features contribute. These choices are part of the model and must be applied consistently to later documents.",
      "Mô hình văn bản nhìn thấy một cách biểu diễn tài liệu, không hiểu cuộc hội thoại như người đọc. Cách định nghĩa tài liệu quyết định từ nào xuất hiện cùng nhau. Tách từ và chuẩn hóa quyết định khác biệt nào được giữ lại. Trọng số quyết định mỗi đặc trưng đóng góp bao nhiêu. Đây đều là phần của mô hình và phải được áp dụng nhất quán cho tài liệu sau.",
    ),
    sequence: t(
      "Start with documents, labels and vocabulary. Then inspect how token choices preserve or erase distinctions such as Vietnamese negation. Learn term weights only after that representation is clear. Finish with an evaluation by language and issue type, including cases that should go to a human.",
      "Bắt đầu với đơn vị tài liệu, nhãn và từ vựng. Tiếp theo xem cách tách từ giữ hoặc xóa khác biệt như phủ định trong tiếng Việt. Chỉ học trọng số khi đã hiểu cách biểu diễn. Cuối cùng, đánh giá theo ngôn ngữ và loại yêu cầu, gồm cả ca nên chuyển cho người xử lý.",
    ),
    workshop: t(
      "Use an explicitly simulated ticket corpus to see which words or phrases survive preprocessing. Freeze vocabulary and weights before handling new tickets. Compare overall accuracy with missed cases by subgroup; both views are needed before recommending routing.",
      "Dùng tập phiếu hỗ trợ mô phỏng để xem từ hoặc cụm nào còn lại sau xử lý. Chốt từ vựng và trọng số trước khi nhận phiếu mới. Đặt kết quả chung cạnh các lỗi theo nhóm; cần cả hai góc nhìn trước khi đề xuất phân luồng.",
    ),
    review: t(
      "Explain the document boundary, tokenization choice and training-only weighting. Interpret error tables by subgroup and state what human review can cover.",
      "Giải thích ranh giới tài liệu, cách tách từ và vì sao trọng số chỉ học từ tập huấn luyện. Đọc bảng lỗi theo nhóm và nêu phần việc người rà soát có thể đảm nhận.",
    ),
    topics: [
      topic(
        "corpus",
        t(
          "Define the document and the label separately",
          "Định nghĩa tài liệu và nhãn riêng biệt",
        ),
        t(
          "A document is the unit from which a model extracts features. One message and an entire support thread produce different word counts, contexts and opportunities for leakage. A corpus is the set of documents assembled for a purpose. An annotation guide defines how people assign labels and what to do when a message fits several categories. For initial routing, later messages and agent notes can help audit a label but cannot become inputs. If one thread appears in multiple rows, split by thread where necessary to avoid learning from a near copy.",
          "Tài liệu là đơn vị dùng để tạo đặc trưng. Một tin nhắn và cả cuộc trao đổi cho số đếm từ, ngữ cảnh và nguy cơ rò rỉ khác nhau. Kho ngữ liệu là tập tài liệu được tập hợp cho một mục đích. Hướng dẫn gán nhãn quy định cách người gán chọn nhãn và xử lý tin nhắn có thể thuộc nhiều nhóm. Khi phân luồng ngay lúc nhận, tin nhắn sau và ghi chú nhân viên có thể giúp kiểm tra nhãn nhưng không được dùng làm đầu vào. Nếu một cuộc trao đổi có nhiều dòng, cần cân nhắc chia tập theo cuộc trao đổi để tránh học từ bản gần như trùng.",
        ),
        t(
          "Write one document rule, one label rule and a policy for ambiguous examples before extracting features.",
          "Viết quy tắc xác định tài liệu, quy tắc gán nhãn và cách xử lý ca chưa rõ trước khi tạo đặc trưng.",
        ),
        t(
          "Ask whether the definition matches the time of use. A whole-thread representation is unsuitable for a prediction at the first message.",
          "Kiểm tra định nghĩa có phù hợp thời điểm sử dụng không. Biểu diễn cả cuộc trao đổi không dùng được nếu phải dự báo từ tin đầu.",
        ),
      ),
      topic(
        "tokens",
        t(
          "Test which meaning survives tokenization",
          "Kiểm tra ý nghĩa nào còn lại sau khi tách từ",
        ),
        t(
          "Tokenization splits text into units the model can count. Lowercasing and other normalization can merge superficial variants, but they also remove information. In Vietnamese, spaces separate written syllables and do not always mark the boundaries of a multi-syllable lexical word. A short phrase or negation can change routing even when most tokens are the same. Single tokens give compact features; adjacent token pairs can retain some local order but produce more rare columns.",
          "Tách từ chia văn bản thành các đơn vị để mô hình đếm. Chuyển chữ thường và các phép chuẩn hóa khác giúp gộp biến thể bề mặt nhưng cũng có thể làm mất thông tin. Trong tiếng Việt, dấu cách tách các tiếng trong chữ viết, không phải lúc nào cũng là ranh giới của một từ nhiều tiếng. Cụm ngắn hoặc từ phủ định có thể đổi hướng xử lý dù phần lớn đơn vị giống nhau. Đơn vị riêng lẻ cho bộ biến gọn; cặp liền nhau giữ được một phần thứ tự nhưng sinh thêm nhiều cột hiếm.",
        ),
        t(
          "Compare before-and-after representations for minimal pairs such as messages with and without a negation. Keep a simple baseline before adding phrase features.",
          "So biểu diễn trước và sau trên cặp tin chỉ khác một chi tiết, chẳng hạn có hoặc không có từ phủ định. Giữ một phương án đơn giản làm mốc trước khi thêm đặc trưng cụm.",
        ),
        t(
          "Do not remove a word merely because it is frequent. Check whether removing it makes opposite messages indistinguishable.",
          "Không bỏ một từ chỉ vì xuất hiện nhiều. Hãy xem sau khi bỏ, hai tin có nghĩa trái nhau có bị biểu diễn giống hệt không.",
        ),
      ),
      topic(
        "weights",
        t(
          "Keep TF, document frequency and IDF distinct",
          "Phân biệt TF, tần suất theo tài liệu và IDF",
        ),
        t(
          "Term frequency describes how often a token is used inside one document under a named convention. Document frequency counts how many training documents contain the token, even when it repeats inside one. Inverse document frequency downweights tokens appearing in much of the corpus, often using a logarithm and a smoothing convention. TF–IDF multiplies the two factors. A high weight can make a token useful for differentiation but does not prove it is relevant to the label.",
          "TF cho biết một đơn vị xuất hiện bao nhiêu trong một tài liệu theo quy ước đã nêu. Tần suất theo tài liệu đếm số tài liệu huấn luyện chứa đơn vị đó, dù trong một tài liệu nó lặp nhiều lần. IDF giảm trọng số cho đơn vị xuất hiện ở nhiều tài liệu, thường dùng logarit và một quy ước làm trơn. TF–IDF nhân hai phần này. Trọng số cao có thể giúp phân biệt tài liệu nhưng không chứng minh đơn vị đó liên quan đến nhãn.",
        ),
        t(
          "Create a document-by-token table and count nonzero documents to obtain document frequency. Reuse the learned vocabulary and IDF for later queries.",
          "Lập bảng tài liệu theo đơn vị tách, đếm số tài liệu có ô khác 0 để ra tần suất theo tài liệu. Với truy vấn sau, dùng lại từ vựng và IDF đã học.",
        ),
        t(
          "A word seen only in the held-out query cannot add a training feature. Document how unseen tokens are handled.",
          "Từ chỉ có trong truy vấn giữ lại không được tạo thêm cột huấn luyện. Ghi rõ cách xử lý đơn vị chưa từng gặp.",
        ),
      ),
      topic(
        "text-evaluation",
        t(
          "Check failures where routing will actually be used",
          "Kiểm tra lỗi ở đúng nhóm sẽ sử dụng hệ thống phân luồng",
        ),
        t(
          "A routing model can improve overall accuracy while getting worse on a small but important group. Define groups such as language or issue type before comparing models. Show both the number correct and the number evaluated so that one error in a small group is not mistaken for a stable large change. Inspect whether labels were applied consistently, and review high-impact errors such as routing a payment blockage to a general queue.",
          "Mô hình phân luồng có thể tăng độ chính xác chung nhưng làm kém hơn ở một nhóm nhỏ quan trọng. Định nghĩa nhóm theo ngôn ngữ hoặc loại vấn đề trước khi so mô hình. Ghi cả số dự báo đúng và số phiếu được đánh giá để không nhầm một lỗi trong nhóm nhỏ với thay đổi lớn và chắc chắn. Kiểm tra cách gán nhãn có nhất quán không và xem các lỗi hậu quả lớn, chẳng hạn đưa ca không thanh toán được vào hàng chờ chung.",
        ),
        t(
          "Compare the same untouched tickets for a baseline and proposed representation. Record a human-review rule, its workload, and when it is needed.",
          "So phương án mốc với biểu diễn đề xuất trên cùng bộ phiếu chưa dùng để chọn. Ghi quy tắc chuyển người xử lý, tải việc và điều kiện kích hoạt.",
        ),
        t(
          "Do not claim subgroup success when the group is absent or too sparse to give useful evidence; say what data should be collected next.",
          "Không kết luận nhóm hoạt động tốt nếu nhóm vắng mặt hoặc quá ít dữ liệu để đánh giá. Hãy nêu cần thu thêm dữ liệu gì.",
        ),
      ),
    ],
  },
];
