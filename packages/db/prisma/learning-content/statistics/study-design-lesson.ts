import { p, type Concept, type ReviewItem } from "../textbook-path/model";
import { bookPassage, vietnamesePassage } from "./model";

type Text = ReturnType<typeof p>;

function topic(
  key: string,
  title: Text,
  page: number,
  reference: string,
  focus: Text,
  sections: Concept["theory"],
  viPage?: number,
): Concept {
  return {
    key,
    title,
    after: "introduction",
    passage: bookPassage(page, reference),
    focus,
    theory: sections,
    ...(viPage && {
      companion: {
        passage: vietnamesePassage(
          1,
          viPage,
          "OpenIntro, bản dịch tiếng Việt (bản nháp)",
        ),
        focus: p(
          "Optional Vietnamese translation of the same chapter.",
          "Đọc thêm bản dịch của cùng chương nếu cần đối chiếu thuật ngữ.",
        ),
      },
    }),
  };
}

export const studyDesignConcepts = [
  topic(
    "observational-unit-and-grain",
    p(
      "Observational units, variables and the meaning of a row",
      "Đơn vị quan sát, biến và ý nghĩa của mỗi dòng dữ liệu",
    ),
    14,
    "§1.2.1: Observations, variables, and data matrices",
    p(
      "Find the unit represented by a row and the quantity described by each column.",
      "Xác định mỗi dòng đại diện cho đơn vị nào và từng cột ghi thông tin gì.",
    ),
    [
      [
        p("Unit versus record", "Đơn vị và bản ghi"),
        p(
          "An observational unit is the entity on which measurements are recorded. A variable describes a property of that unit; an observed value is what was recorded for one unit. In a data matrix, each row should represent one unit at a stated level of detail. If the same customer places several orders, the customer and the order are different possible units.",
          "Đơn vị quan sát là đối tượng được ghi nhận thông tin. Biến mô tả một đặc điểm của đối tượng; giá trị quan sát là thông tin thực tế ghi được cho một đơn vị. Trong bảng dữ liệu, mỗi dòng cần đại diện cho một đơn vị ở mức chi tiết đã nêu. Nếu một khách đặt nhiều đơn, khách hàng và đơn hàng là hai đơn vị khác nhau.",
        ),
      ],
      [
        p("Identify the unit before counting", "Xác định đơn vị trước khi đếm"),
        p(
          "Write the research question, then complete the sentence “one row represents …”. Identify which columns distinguish rows; an order-line table may require both order ID and line number. For the share of orders delivered late, summarize line records to one outcome per eligible order, then use the eligible-order count as the denominator.",
          "Viết câu hỏi nghiên cứu rồi hoàn thành câu “mỗi dòng đại diện cho …”. Xác định cột nào phân biệt các dòng; bảng dòng hàng có thể cần cả mã đơn và số dòng. Muốn tính tỷ lệ đơn giao trễ, trước hết tổng hợp các dòng thành một kết quả cho mỗi đơn đủ điều kiện, rồi lấy số đơn đủ điều kiện làm mẫu số.",
        ),
      ],
      [
        p(
          "Repeated records are not always errors",
          "Bản ghi lặp không phải lúc nào cũng là lỗi",
        ),
        p(
          "Repeated customer IDs may reflect multiple purchases, not duplicate orders. Removing them blindly can lose valid records. Keeping them as separate customers overrepresents frequent buyers. Use the unit required by the question and retain traceable records when aggregating.",
          "Mã khách xuất hiện nhiều lần có thể do mua nhiều lần, không phải do đơn bị ghi trùng. Xóa ngay có thể làm mất giao dịch hợp lệ. Đếm mỗi dòng là một khách lại làm khách mua thường xuyên có ảnh hưởng quá lớn. Hãy chọn đơn vị theo câu hỏi và giữ mã tham chiếu khi tổng hợp.",
        ),
      ],
    ],
    6,
  ),
  topic(
    "variable-types-and-missingness",
    p(
      "Variable types, coded categories, and missing values",
      "Loại biến, mã phân loại và giá trị còn thiếu",
    ),
    17,
    "§1.2.2: Types of variables",
    p(
      "Distinguish numerical measurements and counts from nominal and ordered categories.",
      "Phân biệt số đo, số đếm với nhóm không có thứ tự và nhóm có thứ tự.",
    ),
    [
      [
        p("Meaning comes before the format", "Xét ý nghĩa trước định dạng"),
        p(
          "A numerical variable represents an amount for which arithmetic has a meaningful interpretation. Counts are discrete; a duration can represent an underlying continuous quantity even if rounded. A nominal category is a label without a natural order. An ordinal variable has ordered categories, but the gaps between adjacent categories need not be equal.",
          "Biến định lượng biểu thị một lượng mà phép tính có ý nghĩa. Số đếm là rời rạc; thời lượng vẫn có thể là đại lượng liên tục dù số lưu đã làm tròn. Biến định danh gồm các nhóm không có thứ tự tự nhiên. Biến thứ bậc có thứ tự, nhưng khoảng cách giữa hai mức liền nhau không nhất thiết bằng nhau.",
        ),
      ],
      [
        p(
          "Choose measures that match the variable",
          "Chọn cách tóm tắt phù hợp",
        ),
        p(
          "A district code written as 101 can be nominal, while a value of 101 minutes is numerical. For a three-level urgency rating, report the distribution or share at each level before assuming that the differences between levels can be averaged. Record units and allowed categories in a data dictionary.",
          "Mã địa bàn 101 có thể là biến định danh, còn 101 phút là số đo định lượng. Với mức độ khẩn gồm ba bậc, hãy báo số lượng hoặc tỷ lệ theo từng mức trước khi giả định chênh lệch giữa các mức có thể lấy trung bình. Ghi đơn vị đo và mã nhóm hợp lệ trong từ điển dữ liệu.",
        ),
      ],
      [
        p(
          "Observed zero versus unknown",
          "Số 0 quan sát được và giá trị chưa biết",
        ),
        p(
          "Zero means the quantity was observed to be absent; a blank can mean unrecorded, unavailable or not applicable. Confirm the coding before calculation. For a rate or mean computed from observed values, report the number with known values and the number eligible. Replacing all blanks with zero changes the question and can bias comparisons.",
          "Số 0 nghĩa là đã xác định lượng bằng không; ô trống có thể do chưa ghi, chưa biết hoặc không áp dụng. Cần kiểm quy ước trước khi tính. Khi tính tỷ lệ hoặc trung bình từ số liệu có sẵn, nêu cả số trường hợp có giá trị và số đủ điều kiện. Điền 0 cho mọi ô trống làm đổi câu hỏi và có thể khiến phép so sánh lệch.",
        ),
      ],
    ],
    9,
  ),
  topic(
    "population-frame-and-selection",
    p(
      "Population, sampling frame, and selection bias",
      "Tổng thể, khung chọn mẫu và sai lệch do tuyển chọn",
    ),
    24,
    "§§1.3.1–1.3.3: Populations, samples and sampling",
    p(
      "Distinguish the intended population from the units a study can reach and the units actually measured.",
      "Phân biệt tổng thể muốn kết luận với các đơn vị có thể tiếp cận và các đơn vị thực sự đo được.",
    ),
    [
      [
        p("Four groups to distinguish", "Bốn nhóm cần phân biệt"),
        p(
          "The target population is the group about which a statement is intended. A sampling frame is the list or procedure used to reach units. The selected sample is drawn from that frame. Respondents or measured units can be a smaller set if some selected units provide no usable outcome.",
          "Tổng thể mục tiêu là nhóm mà ta muốn đưa ra kết luận. Khung chọn mẫu là danh sách hoặc cách tiếp cận các đơn vị để rút mẫu. Mẫu được chọn từ khung đó. Nhóm có phản hồi hoặc đo được có thể nhỏ hơn nếu một số đơn vị trong mẫu không cung cấp kết quả dùng được.",
        ),
      ],
      [
        p("Find where coverage is lost", "Tìm bước làm mất độ bao phủ"),
        p(
          "A frame that excludes a group creates undercoverage. Nonresponse arises after selection when some units are not measured. Convenience and voluntary response can favor units that are easiest to reach or most motivated to answer. Track the numbers at each step and compare the characteristics of observed and missing groups when available.",
          "Khung bỏ sót một nhóm gây thiếu độ bao phủ. Không phản hồi xảy ra sau khi chọn mẫu, khi một số đơn vị chưa đo được. Chọn người thuận tiện hoặc để tự nguyện trả lời có thể nghiêng về người dễ tiếp cận hay có động lực trả lời cao. Ghi số lượng ở từng bước và so đặc điểm của nhóm có, không có số liệu khi làm được.",
        ),
      ],
      [
        p(
          "More data cannot fix the wrong frame",
          "Thêm dữ liệu không sửa được khung chọn sai",
        ),
        p(
          "A larger sample drawn by the same biased mechanism can make an estimate more stable without making it more representative. Report the covered group and time period. A high response rate is useful but does not rule out undercoverage or all differences between respondents and nonrespondents.",
          "Mẫu lớn hơn rút bằng cùng cách bị lệch có thể làm ước lượng ổn định hơn nhưng không làm mẫu đại diện hơn. Hãy nêu nhóm tiếp cận được và thời kỳ đo. Tỷ lệ phản hồi cao là thông tin hữu ích, nhưng không loại trừ việc khung bỏ sót nhóm hoặc việc người trả lời khác người không trả lời.",
        ),
      ],
    ],
  ),
  topic(
    "random-sampling-methods",
    p(
      "Simple random, stratified, cluster, and multistage sampling",
      "Lấy mẫu ngẫu nhiên đơn, phân tầng, theo cụm và nhiều giai đoạn",
    ),
    28,
    "§1.3.5: Four sampling methods",
    p(
      "Compare whether the procedure selects individuals from every group or first selects only some groups.",
      "Xem quy trình chọn đơn vị trong mọi nhóm hay trước tiên chỉ chọn một số nhóm.",
    ),
    [
      [
        p(
          "Simple random and stratified samples",
          "Mẫu ngẫu nhiên đơn và mẫu phân tầng",
        ),
        p(
          "In simple random sampling, each possible subset of the specified size has the same chance of selection. In stratified sampling, divide the frame into non-overlapping strata and sample within every stratum. Stratification can protect subgroup coverage and improve precision when units within strata resemble one another on the outcome.",
          "Với mẫu ngẫu nhiên đơn, mọi tập con có đúng cỡ mẫu đều có cùng cơ hội được chọn. Với lấy mẫu phân tầng, chia khung thành các tầng không chồng lấn rồi rút mẫu trong từng tầng. Phân tầng giúp bảo đảm có dữ liệu từ các nhóm và có thể tăng độ chính xác nếu các đơn vị trong cùng tầng có kết quả tương đối giống nhau.",
        ),
      ],
      [
        p("Clusters and stages", "Cụm và các giai đoạn chọn"),
        p(
          "A one-stage cluster sample selects some groups and observes all eligible units in those groups. A multistage sample first chooses groups, then samples units within those selected groups. Selecting locations first can reduce travel or setup costs. Units in the same cluster may be similar, so many observations in a few clusters can contain less independent information than the row count suggests.",
          "Mẫu cụm một giai đoạn chọn một số nhóm rồi quan sát mọi đơn vị đủ điều kiện trong các nhóm đã chọn. Lấy mẫu nhiều giai đoạn chọn nhóm trước, sau đó chọn tiếp đơn vị trong các nhóm đó. Chọn địa điểm trước có thể giảm chi phí đi lại hoặc tổ chức. Các đơn vị cùng cụm có thể giống nhau, nên nhiều dòng ở vài cụm chưa chắc cung cấp nhiều thông tin độc lập như số dòng gợi ý.",
        ),
      ],
      [
        p("Allocation matters", "Cách phân bổ mẫu có ảnh hưởng"),
        p(
          "Taking equal numbers from unequal-sized strata does not give every unit the same selection chance. To estimate the overall population mean, combine stratum means with their population shares when those shares apply. Keep the design visible: the right way to summarize and estimate uncertainty depends on how units entered the sample.",
          "Lấy số lượng bằng nhau từ các tầng khác quy mô không cho mọi đơn vị cơ hội chọn như nhau. Khi ước lượng trung bình toàn tổng thể, kết hợp trung bình từng tầng theo tỷ trọng của tầng trong tổng thể nếu biết các tỷ trọng phù hợp. Cần giữ thông tin thiết kế vì cách tổng hợp và đánh giá bất định phụ thuộc cách đơn vị vào mẫu.",
        ),
      ],
    ],
    21,
  ),
  topic(
    "association-confounding-and-claims",
    p(
      "Observational studies, association and confounding",
      "Nghiên cứu quan sát, mối liên hệ và yếu tố gây nhiễu",
    ),
    28,
    "§1.3.4: Observational studies",
    p(
      "Identify a plausible common cause of an exposure and an outcome before interpreting their association.",
      "Tìm một nguyên nhân chung có thể ảnh hưởng cả yếu tố đang xét lẫn kết quả trước khi diễn giải mối liên hệ.",
    ),
    [
      [
        p(
          "Outcome and explanatory variable",
          "Biến kết quả và biến giải thích",
        ),
        p(
          "An outcome measures the response being studied. An explanatory variable is used to compare or predict that response; calling it explanatory does not say it causes the outcome. In an observational study researchers record conditions as they occur rather than assigning an intervention.",
          "Biến kết quả đo điều nghiên cứu muốn giải thích. Biến giải thích được dùng để so sánh hoặc dự đoán kết quả; tên gọi không khẳng định đó là nguyên nhân. Trong nghiên cứu quan sát, người nghiên cứu ghi những điều kiện đang có thay vì phân công một biện pháp can thiệp.",
        ),
      ],
      [
        p("How confounding can arise", "Yếu tố gây nhiễu xuất hiện thế nào"),
        p(
          "Suppose departments that handle more complicated applications are more likely to adopt a new form and also tend to take longer. Case complexity can mix its effect with the apparent relation between the form and processing time. Start by describing the observed association and identify what might make comparisons unfair.",
          "Giả sử các bộ phận xử lý hồ sơ phức tạp thường dùng biểu mẫu mới hơn và cũng thường xử lý lâu hơn. Độ phức tạp có thể làm lẫn tác động của nó với mối liên hệ giữa biểu mẫu và thời gian xử lý. Trước hết nêu mối liên hệ đã thấy và tìm yếu tố khiến phép so sánh thiếu công bằng.",
        ),
      ],
      [
        p(
          "Adjustment is not random assignment",
          "Điều chỉnh không thay thế phân công ngẫu nhiên",
        ),
        p(
          "Comparing cases of similar observed complexity can reduce that specific concern. It does not eliminate unmeasured differences, reverse timing, or errors in how complexity was recorded. Use observational results to describe or motivate a hypothesis unless the study and assumptions justify more.",
          "So các hồ sơ có độ phức tạp quan sát được tương tự có thể giảm lo ngại này. Cách đó không loại bỏ khác biệt chưa đo, chưa làm rõ cái nào xảy ra trước hay khắc phục lỗi đo độ phức tạp. Nếu thiết kế và giả định chưa đủ, chỉ dùng kết quả quan sát để mô tả hoặc đặt giả thuyết.",
        ),
      ],
    ],
  ),
  topic(
    "assignment-blocking-and-scope",
    p(
      "Random assignment, control groups, and scope of inference",
      "Phân công ngẫu nhiên, nhóm đối chứng và phạm vi kết luận",
    ),
    36,
    "§1.4: Experiments",
    p(
      "Distinguish random treatment assignment from random recruitment. Compare control, replication and blocking.",
      "Phân biệt phân công biện pháp ngẫu nhiên với tuyển mẫu ngẫu nhiên. Đối chiếu đối chứng, lặp trên nhiều đơn vị và chia khối.",
    ),
    [
      [
        p(
          "Two different uses of randomness",
          "Hai cách dùng ngẫu nhiên khác nhau",
        ),
        p(
          "Random sampling concerns who enters a study. Random assignment concerns which intervention a unit already in the study receives. A control group provides a comparison under a defined baseline. Replication uses multiple independent units or suitable independent groups so one unusual observation does not set the result.",
          "Lấy mẫu ngẫu nhiên quyết định ai vào nghiên cứu. Phân công ngẫu nhiên quyết định đơn vị đã vào nghiên cứu nhận biện pháp nào. Nhóm đối chứng tạo mốc so sánh xác định. Lặp trên nhiều đơn vị độc lập hoặc nhóm độc lập phù hợp giúp một trường hợp bất thường không quyết định kết quả.",
        ),
      ],
      [
        p("Assignment with blocks", "Phân công trong từng khối"),
        p(
          "Random assignment creates groups comparable in expectation before intervention. If an observed characteristic strongly predicts outcomes, form blocks of similar units first, then assign treatments randomly within each block. Use common measurement rules and, where practicable, avoid revealing the treatment to people whose knowledge could influence the outcome reading.",
          "Phân công ngẫu nhiên tạo các nhóm tương đương về kỳ vọng trước can thiệp. Nếu một đặc điểm quan sát được dự báo mạnh kết quả, có thể gom đơn vị giống nhau thành từng khối trước, sau đó phân công ngẫu nhiên trong mỗi khối. Dùng cùng quy tắc đo; nếu thực hiện được, không cho người có thể làm lệch phép đo biết đơn vị thuộc nhóm nào.",
        ),
      ],
      [
        p("Do not generalize too far", "Không mở rộng kết luận quá phạm vi"),
        p(
          "Well-conducted random assignment can support a causal claim for the study conditions even when the study recruited volunteers. It does not make volunteers representative of everyone. Check missing outcomes, adherence to assignment and shared treatments between units before interpreting the comparison.",
          "Phân công ngẫu nhiên thực hiện đúng có thể hỗ trợ kết luận nhân quả trong điều kiện nghiên cứu dù chỉ tuyển người tình nguyện. Nó không làm người tình nguyện đại diện cho tất cả. Cần kiểm kết quả còn thiếu, mức tuân thủ phân công và khả năng các đơn vị ảnh hưởng lẫn nhau trước khi diễn giải.",
        ),
      ],
    ],
    26,
  ),
] satisfies readonly Concept[];

export const studyDesignPractice: readonly ReviewItem[] = [
  [
    p(
      "An export has one row for each product line. What unit should you use to estimate the share of late orders?",
      "Tệp xuất có một dòng cho mỗi mặt hàng trong đơn. Muốn ước lượng tỷ lệ đơn giao trễ, dùng đơn vị nào?",
    ),
    p(
      "Use the order. Define lateness at order level, aggregate lines by order ID, and count each eligible order once in the denominator.",
      "Dùng đơn hàng. Định nghĩa trễ ở cấp đơn, tổng hợp dòng hàng theo mã đơn và chỉ đếm mỗi đơn đủ điều kiện một lần ở mẫu số.",
    ),
  ],
  [
    p(
      "A reply column contains a district code, a satisfaction level from one to five, and a blank waiting time. Which can be averaged as recorded?",
      "Dữ liệu có mã địa bàn, mức hài lòng từ một đến năm và ô thời gian chờ bị trống. Có thể lấy trung bình trực tiếp mục nào?",
    ),
    p(
      "None as stated. The code is nominal; the rating is ordinal without a justified equal spacing; the waiting time is numerical but missing for this row.",
      "Chưa mục nào tính trực tiếp được. Mã địa bàn là định danh; mức hài lòng có thứ bậc nhưng chưa có căn cứ coi các khoảng bằng nhau; thời gian chờ là số đo nhưng dòng này còn thiếu.",
    ),
  ],
  [
    p(
      "A survey randomly selects 400 accounts from a list that excludes users who registered in person. Which problem remains even if all selected accounts reply?",
      "Khảo sát rút ngẫu nhiên 400 tài khoản từ danh sách không có người đăng ký trực tiếp. Nếu tất cả tài khoản được chọn đều trả lời thì còn vấn đề gì?",
    ),
    p(
      "Undercoverage remains. Full response among selected accounts cannot represent users excluded from the frame.",
      "Vẫn thiếu độ bao phủ. Mọi người được chọn đều trả lời cũng không đại diện được người đã bị bỏ khỏi khung.",
    ),
  ],
  [
    p(
      "Compare drawing students from every class with drawing four classes and surveying everyone in them.",
      "So sánh việc rút sinh viên trong mọi lớp với việc chọn bốn lớp rồi khảo sát mọi sinh viên trong các lớp đó.",
    ),
    p(
      "The first is stratified if selection occurs within every class. The second is one-stage cluster sampling. The latter may cost less but students from one class can have correlated outcomes.",
      "Cách đầu là phân tầng nếu rút trong từng lớp. Cách sau là lấy mẫu cụm một giai đoạn. Cách sau có thể ít tốn kém hơn, nhưng kết quả của sinh viên cùng lớp có thể giống nhau.",
    ),
  ],
  [
    p(
      "Branches with appointment booking have shorter queues. Name a plausible confounder and the strongest conclusion from that observation alone.",
      "Chi nhánh có đặt lịch trước có hàng chờ ngắn hơn. Nêu một yếu tố gây nhiễu có thể có và kết luận mạnh nhất chỉ từ quan sát đó.",
    ),
    p(
      "Staffing level might affect both adoption and queue length. The observation supports an association for the observed branches, not the effect of introducing booking.",
      "Số nhân viên có thể ảnh hưởng cả việc áp dụng đặt lịch lẫn độ dài hàng chờ. Quan sát cho thấy mối liên hệ ở các chi nhánh đã xét, chưa cho biết tác động của việc đưa đặt lịch vào.",
    ),
  ],
  [
    p(
      "In a volunteer study, why assign two reminder schedules randomly within each shift rather than comparing shifts?",
      "Trong nghiên cứu với người tình nguyện, vì sao phân công hai lịch nhắc ngẫu nhiên trong từng ca thay vì so giữa các ca?",
    ),
    p(
      "Block by shift so that the comparison does not simply compare different working hours. Random assignment within each shift supports a causal comparison for the study conditions; volunteer recruitment still limits wider generalization.",
      "Chia khối theo ca để phép so sánh không chỉ phản ánh khác biệt giờ làm. Phân công ngẫu nhiên trong từng ca hỗ trợ so sánh nhân quả trong điều kiện nghiên cứu; tuyển tình nguyện vẫn hạn chế kết luận ra bên ngoài.",
    ),
  ],
];
