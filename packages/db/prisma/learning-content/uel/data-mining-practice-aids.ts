import { studioSessions } from "../studios/model";
import { independentPractice } from "../reading-structure";
import { dataMiningModules } from "./data-mining";
import { p } from "./module-kit";
import { miningWorkshop, type MiningSection } from "./data-mining-workshops";
import type { Text } from "./types";

const assets = "/course-materials/practice/data-mining/";
const workbookSections = new Set<MiningSection>([
  "workflow",
  "visualization",
  "similarity",
  "evaluation",
]);

const workshopToolNotes: Partial<Record<MiningSection, Text>> = {
  preparation: p(
    "Before you apply the filter, use the Class dropdown at the bottom of Preprocess and select **No class**. This file has one numeric column and no prediction target. ReplaceMissingValues leaves the chosen class column alone. After applying the filter, select handling_minutes again to check that Missing is zero and the recorded 0 remains.",
    "Trước khi áp dụng bộ lọc, mở danh sách Class ở cuối thẻ Preprocess và chọn **No class**. Tệp chỉ có một cột số, không có biến đích. ReplaceMissingValues bỏ qua cột đang được chọn làm nhãn. Sau khi chạy, chọn lại handling_minutes để kiểm tra số ô thiếu về 0 và giá trị 0 ban đầu vẫn còn.",
  ),
  generalization: p(
    "In Weka's confusion matrix, rows are actual classes and columns are predicted classes. Read the labels under the matrix: in these files, a means no and b means yes. Save the February outputs for each model separately.",
    "Trong ma trận nhầm lẫn của Weka, hàng là nhãn thực tế và cột là nhãn dự báo. Đọc chú thích dưới ma trận: với hai tệp này, a là no và b là yes. Lưu riêng kết quả tháng 2 của mỗi mô hình.",
  ),
  web: p(
    "On the copy, use **Data → Remove Duplicates** with only event_id checked. Filter event_type to eligible and list the session IDs; filter to complete and match those session IDs to the eligible list. Count each completed session once.",
    "Trong bản sao, dùng **Data → Remove Duplicates**, chỉ chọn cột event_id làm khóa. Lọc event_type = eligible rồi ghi các session_id đủ điều kiện; lọc complete rồi đối chiếu mã phiên với danh sách đó. Giữ mỗi phiên hoàn tất đúng một lần.",
  ),
  text: p(
    "In your sheet, put each token in its own cell next to the message ID. Count the words first, then join adjacent cells in pairs to mark phrases. Keep the token order in each message.",
    "Trong bảng tính, đặt mỗi từ đã tách vào một ô kế bên mã tin. Đếm từ trước, rồi ghép từng cặp ô liền nhau để đánh dấu cụm. Giữ nguyên thứ tự từ của từng tin.",
  ),
};

const tasks: Record<MiningSection, { task: Text; answer: Text }> = {
  workflow: {
    task: p(
      "Make a table for the proposed queue (22 confirmed, 80 reviews, historical yield 14%) and a concurrent random queue (12 confirmed, 80 reviews). For each, report reviews and confirmed cases per 100 reviews. Add a column for the change from the historical yield, in percentage points. Which comparison controls for the review budget? What would you measure to learn whether the review itself prevented losses?",
      "Lập bảng so hàng đợi đề xuất (xác nhận 22 ca qua 80 lượt rà soát, tỷ lệ kỳ trước 14%) với hàng đợi lấy ngẫu nhiên trong cùng kỳ (xác nhận 12 ca qua 80 lượt rà soát). Ghi số lượt rà, số ca xác nhận trên 100 lượt và mức chênh so với kỳ trước tính theo điểm phần trăm. Phép so sánh nào giữ cùng số lượt rà soát? Muốn biết việc rà soát có giúp giảm tổn thất không thì cần đo thêm gì?",
    ),
    answer: p(
      "The proposed queue yields 27.5%, 13.5 points above the historical rate; the random queue yields 15%, 1 point above it. The concurrent comparison is 12.5 points at 80 reviews each. This measures discovery yield; to estimate prevention, compare subsequent losses under comparable reviewed and unreviewed policies.",
      "Hàng đợi đề xuất đạt 27,5%, cao hơn kỳ trước 13,5 điểm phần trăm. Hàng đợi ngẫu nhiên đạt 15%, cao hơn 1 điểm. So trong cùng kỳ, hai cách lệch 12,5 điểm và đều dùng 80 lượt rà soát. Đây là kết quả phát hiện ca; để đánh giá khả năng ngăn tổn thất, cần so tổn thất sau đó giữa các nhóm tương đương có và không áp dụng quy trình rà soát.",
    ),
  },
  preparation: {
    task: p(
      "Use a sheet with three new handling times: 29 minutes, 47 minutes and a blank. Create a standardized column using the fixed training mean 34 minutes and standard deviation 5 minutes. Leave the unknown result blank. Use a separate flag for observed values more than two standard deviations above the training mean. Report the flagged and missing counts separately.",
      "Nhập ba thời gian xử lý mới: 29 phút, 47 phút và một ô trống. Tạo cột chuẩn hóa theo trung bình 34 phút và độ lệch chuẩn 5 phút của tập huấn luyện. Giữ trống nếu chưa biết thời gian. Tạo cột riêng đánh dấu các giá trị quan sát cao hơn trung bình quá hai độ lệch chuẩn. Báo riêng số trường hợp được đánh dấu và số trường hợp thiếu.",
    ),
    answer: p(
      "The scores are −1, 2.6 and blank. There is one flag and one missing value. A recorded zero would standardize to −6.8, not blank. Do not estimate a new mean or deviation from the three evaluation rows.",
      "Điểm chuẩn hóa lần lượt là −1; 2,6 và ô trống. Có một trường hợp được đánh dấu và một trường hợp thiếu. Nếu thời gian ghi nhận là 0 phút, điểm sẽ là −6,8 chứ không để trống. Không tính lại trung bình hay độ lệch chuẩn từ ba dòng đang đánh giá.",
    ),
  },
  visualization: {
    task: p(
      "Enter two delay intervals, 0–5 minutes (150 observations) and 5–20 minutes (90), for the same 240 deliveries. Add columns for width, proportion and density. Draw two touching rectangles with widths to scale and density as height. Label the axes and check that the sum of the areas is one.",
      "Nhập hai khoảng trễ của cùng 240 đơn: 0–5 phút có 150 đơn và 5–20 phút có 90 đơn. Thêm cột độ rộng, tỷ trọng và mật độ. Vẽ hai hình chữ nhật liền nhau, đúng độ rộng, lấy mật độ làm chiều cao. Ghi tên và đơn vị hai trục, rồi kiểm tra tổng diện tích bằng 1.",
    ),
    answer: p(
      "The widths are 5 and 15 minutes. Proportions are 0.625 and 0.375, so heights are 0.125 and 0.025 per minute. Width × height gives 0.625 and 0.375. A standard category chart with equal widths cannot represent these histogram areas.",
      "Hai khoảng rộng 5 và 15 phút. Tỷ trọng là 0,625 và 0,375; chiều cao tương ứng là 0,125 và 0,025 trên mỗi phút. Lấy độ rộng nhân chiều cao được 0,625 và 0,375. Biểu đồ cột thông thường có các cột rộng bằng nhau nên không thể hiện đúng diện tích ở đây.",
    ),
  },
  features: {
    task: p(
      "On the same held-out orders, the baseline error cost is 144 thousand VND. Feature A gives model error cost 112 and a fee of 16; feature B gives error cost 100 and a fee of 52. Make a table with error cost, fee, total and savings from the baseline. Add a row for feature B if its fee drops to 24. Is the cheaper model error always the cheaper policy?",
      "Trên cùng tập đơn giữ riêng, phương án đối chứng tốn 144 nghìn đồng do dự báo sai. Mô hình thêm biến A có chi phí sai là 112 và phí thu thập biến là 16; mô hình thêm biến B có hai khoản tương ứng là 100 và 52. Lập bảng gồm chi phí sai, phí thu thập, tổng chi phí và số tiền tiết kiệm. Thêm một dòng nếu phí thu thập B giảm còn 24. Mô hình dự báo sai ít tốn kém hơn có luôn cho phương án rẻ hơn không?",
    ),
    answer: p(
      "A totals 128 and saves 16. B totals 152 and costs 8 more than baseline. With fee 24, B totals 124 and saves 20, four more than A. A lower prediction error cost is not enough; verify availability at scoring and the fee at the intended workload.",
      "A tốn tổng cộng 128, tiết kiệm 16 nghìn đồng. B tốn 152, cao hơn đối chứng 8 nghìn. Nếu phí B còn 24 thì tổng là 124, tiết kiệm 20 nghìn, hơn A 4 nghìn. Cần kiểm tra biến có sẵn khi dự báo và mức phí có đúng với khối lượng dự kiến hay không.",
    ),
  },
  similarity: {
    task: p(
      "Compare two candidates using gaps in already scaled features (activity, balance): A=(2,6), B=(8,2). Make one column for equal weights and another with balance weight three. In each column add the squared activity gap to the weighted squared balance gap. Sort each result. Which neighbor changes, and what assumption did you change?",
      "So hai hồ sơ theo chênh lệch của hai biến đã đổi thang (mức hoạt động, số dư): A=(2; 6), B=(8; 2). Tạo một cột cho trọng số bằng nhau và một cột khi số dư có trọng số 3. Bình phương chênh lệch hoạt động rồi cộng bình phương chênh lệch số dư đã nhân trọng số. Xếp thứ tự theo từng cột. Hồ sơ gần nhất thay đổi ra sao, và bạn đã đổi giả định nào?",
    ),
    answer: p(
      "Equal weights give A=40, B=68. Weighting balance by three gives A=112, B=76. The nearest shifts from A to B because a disagreement on balance now counts more. Pick weights from the task or development data, not from the desired answer on the test case.",
      "Trọng số bằng nhau cho A=40 và B=68. Khi số dư có trọng số 3, A=112 và B=76. Hồ sơ gần nhất đổi từ A sang B vì chênh lệch số dư nay ảnh hưởng nhiều hơn. Chọn trọng số theo mục tiêu hoặc tập phát triển, không chỉnh theo kết quả muốn thấy ở tập kiểm tra.",
    ),
  },
  generalization: {
    task: p(
      "Build a two-row table: the original model has training loss 6 and validation loss 25; the simpler model has training loss 11 and validation loss 15, all on the same split and scale. Calculate validation minus training loss for each. Which model would you take to a new test set? State what must stay frozen before opening it.",
      "Lập bảng hai dòng. Mô hình ban đầu có sai số huấn luyện 6 và sai số kiểm định 25; mô hình đơn giản hơn lần lượt là 11 và 15. Các số dùng cùng cách chia tập và cùng thang đo. Tính chênh lệch sai số kiểm định trừ sai số huấn luyện cho mỗi mô hình. Chọn mô hình nào để thử trên tập mới? Nêu những gì phải chốt trước khi mở tập đó.",
    ),
    answer: p(
      "The gaps are 19 and 4. The simpler model reduces validation loss by 10 despite worse training fit. Take the simpler model and freeze its features, preprocessing, settings and evaluation metric before an independent test. A small gap alone would not prove good prediction if both losses were large.",
      "Hai chênh lệch là 19 và 4. Mô hình đơn giản giảm sai số kiểm định 10 dù khớp kém hơn trên tập huấn luyện. Chọn mô hình đơn giản, chốt biến đầu vào, cách xử lý dữ liệu, cấu hình và thước đo trước khi kiểm tra độc lập. Chênh lệch nhỏ không chứng minh dự báo tốt nếu cả hai sai số đều lớn.",
    ),
  },
  evaluation: {
    task: p(
      "Compare two rules on the same validation orders. A makes 19 false alerts and misses 14 returns; B makes 27 false alerts and misses 10 returns. Use cost 1 per false alert and 4 per missed return. In a table, recalculate cost if a miss instead costs 2. State when the rules tie and why these costs alone cannot verify staffing capacity.",
      "So hai quy tắc trên cùng nhóm đơn kiểm định. A cảnh báo nhầm 19 lần và bỏ sót 14 đơn trả; B cảnh báo nhầm 27 lần và bỏ sót 10 đơn trả. Một cảnh báo nhầm tốn 1 đơn vị, một đơn bỏ sót tốn 4. Lập bảng và tính lại nếu mỗi đơn bỏ sót chỉ tốn 2. Khi nào hai quy tắc tốn bằng nhau? Vì sao chỉ nhìn chi phí vẫn chưa biết có đủ người rà soát không?",
    ),
    answer: p(
      "At miss cost 4, A costs 75 and B costs 67. At miss cost 2, both cost 47. B is cheaper only above 2; it saves four misses at the price of eight extra false alerts. You still need true alerts as well as false alerts to find the total number requiring review.",
      "Khi bỏ sót tốn 4, chi phí của A là 75 và của B là 67. Khi bỏ sót tốn 2, cả hai tốn 47. B rẻ hơn khi chi phí bỏ sót lớn hơn 2: bớt bốn đơn bỏ sót nhưng thêm tám cảnh báo nhầm. Muốn kiểm tra sức xử lý, phải cộng số cảnh báo đúng với số cảnh báo nhầm.",
    ),
  },
  web: {
    task: p(
      "An authorized Web export has 160 eligible visits, 45 completion rows and seven duplicate event rows. A separate partner channel is not recorded. In a small audit table report raw completion rows, removed duplicates, verified Web conversions and Web conversion rate. Recalculate if two of the seven flagged rows turn out to be different genuine completions. Assume at most one genuine completion per visit. Explain how you would verify a duplicate before deleting it.",
      "Bản xuất Web được phép dùng có 160 lượt đủ điều kiện, 45 dòng hoàn tất và bảy dòng sự kiện bị trùng. Tệp không ghi kênh đối tác. Lập bảng đối chiếu gồm số dòng gốc, số dòng trùng đã bỏ, số lượt hoàn tất đã xác minh và tỷ lệ hoàn tất của Web. Tính lại nếu hai trong bảy dòng bị đánh dấu thực ra là hai lượt hoàn tất khác nhau. Giả sử mỗi lượt đủ điều kiện chỉ có tối đa một lần hoàn tất thật. Nêu cách xác minh bản trùng trước khi xóa.",
    ),
    answer: p(
      "With seven duplicates, 38/160 = 23.75%. With five confirmed duplicates, 40/160 = 25%. Verify a repeated stable event ID and consistent event fields before removal. The partner rate is unknown, not zero, and neither ratio describes all channels.",
      "Nếu trùng bảy dòng thì được 38/160 = 23,75%. Nếu chỉ năm dòng thực sự trùng thì được 40/160 = 25%. Trước khi bỏ bản trùng, đối chiếu mã sự kiện ổn định và các trường liên quan. Chưa biết tỷ lệ của đối tác; không được ghi 0 hoặc dùng kết quả Web thay cho mọi kênh.",
    ),
  },
  text: {
    task: p(
      "For 160 training documents, the word 'refund' appears in 16 documents and 'order' appears in 80. A new message contains each word twice. In a sheet compare the weights using TF × (1 + LN((N + 1)/(DF + 1))). Repeat after doubling the count of 'order' in this message. Keep N and DF fixed. Which input changes and which stays a training statistic?",
      "Trong 160 tài liệu huấn luyện, từ 'refund' có mặt trong 16 tài liệu và từ 'order' có mặt trong 80. Một tin mới dùng mỗi từ hai lần. Lập bảng tính trọng số theo TF × (1 + LN((N + 1)/(DF + 1))). Tính lại khi 'order' xuất hiện bốn lần trong tin này. Giữ nguyên N và DF. Đầu vào nào thay đổi và đại lượng nào vẫn lấy từ tập huấn luyện?",
    ),
    answer: p(
      "The initial weights are about 6.4964 for 'refund' and 3.3739 for 'order'. Doubling the second TF doubles its weight to about 6.7478, just above 'refund'. You changed only the count in the new message. DF still counts training documents containing each word, not the number of occurrences.",
      "Trọng số ban đầu xấp xỉ 6,4964 cho 'refund' và 3,3739 cho 'order'. Gấp đôi TF của 'order' cho kết quả khoảng 6,7478, nhỉnh hơn 'refund'. Chỉ số lần xuất hiện trong tin mới thay đổi. DF vẫn đếm số tài liệu huấn luyện có chứa từ, không đếm số lần từ xuất hiện.",
    ),
  },
};

function correctedWorkshopStock(section: MiningSection, body: string) {
  if (section === "preparation") return body.replace("#page=29", "#page=30");
  if (section === "generalization") return body.replace("#page=19", "#page=21");
  if (section === "text")
    return body.replace(
      "https://nlp.stanford.edu/IR-book/html/htmledition/phrase-queries-1.html",
      "https://www.cambridge.org/highereducation/books/introduction-to-information-retrieval/669D108D20F556C5C30957D63B5AB65C/the-term-vocabulary-and-postings-lists/ED26D3C6F7EBDC3E0FB53B160874AB72",
    );
  return body;
}

const link = (section: MiningSection, lang: 0 | 1, solution = false) =>
  `[${solution ? (lang ? "Tải bảng tính lời giải" : "Download the solution workbook") : lang ? "Tải bảng tính thực hành" : "Download the starter workbook"}](${assets}workshop-${section}-${solution ? "solution" : "starter"}-${lang ? "vi" : "en"}.xlsx)`;

function workshopBody(section: MiningSection, stock: string, lang: 0 | 1) {
  const answerHead = lang ? "## Đối chiếu kết quả" : "## Verify your result";
  const readingHead = lang ? "## Đọc thêm" : "## Further reading";
  const [before, after] = stock.split("\n\n" + answerHead + "\n\n") as [
    string,
    string,
  ];
  const boundary = after.indexOf("\n\n" + readingHead);
  const answer = boundary < 0 ? after : after.slice(0, boundary);
  const reading = boundary < 0 ? "" : after.slice(boundary);
  const downloads = workbookSections.has(section);
  const toolNotes = workshopToolNotes[section]?.[lang];
  const workbookNote = downloads
    ? link(section, lang) +
      (lang
        ? ". Dữ liệu gốc đã được nhập sẵn; điền các ô kết quả theo yêu cầu trên."
        : ". The source rows are already entered; fill the result cells using the steps above.")
    : "";
  return (
    [
      before,
      workbookNote,
      toolNotes,
      "::reading-answer",
      answer,
      downloads && link(section, lang, true),
      "::end-reading-answer",
    ]
      .filter(Boolean)
      .join("\n\n") + reading
  );
}

export function miningPracticeAidUpdates() {
  return dataMiningModules.flatMap(({ key, studio }) => {
    const section = key as MiningSection;
    const id = `data-mining-${section}`;
    const guided = studioSessions(studio).find(({ key }) =>
      key.endsWith("-practice"),
    )!;
    const tool = miningWorkshop(section);
    const baseline = p(
      correctedWorkshopStock(section, tool.content),
      correctedWorkshopStock(section, tool.contentVi),
    );
    return [
      {
        id: id + "-" + guided.key,
        stock: [p(guided.content, guided.contentVi)],
        feedback: tasks[section].answer,
        stockCheck: guided.completionCheck,
        updated: p(
          independentPractice([tasks[section].task, tasks[section].answer], 0),
          independentPractice([tasks[section].task, tasks[section].answer], 1),
        ),
      },
      {
        id: id + "-uel-mining-" + section + "-code",
        alternateId: id + "-no-code-workshop-v1",
        stock: [baseline, p(tool.content, tool.contentVi)],
        feedback: undefined,
        stockCheck: undefined,
        updated: p(
          workshopBody(section, baseline[0], 0),
          workshopBody(section, baseline[1], 1),
        ),
      },
    ];
  });
}
