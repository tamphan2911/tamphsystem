import type { learnCaseItems } from "./navigation";

export type CaseSlug = (typeof learnCaseItems)[number]["slug"];
export type CaseText = readonly [en: string, vi: string];

const courses = {
  data: { id: "data-mining", label: ["Data Mining", "Khai thác dữ liệu"] },
  research: {
    id: "research-methods-finance-banking",
    label: [
      "Research Methods in Finance and Banking",
      "Phương pháp nghiên cứu khoa học trong tài chính – ngân hàng",
    ],
  },
  python: {
    id: "introduction-to-python-in-finance",
    label: [
      "Introduction to Python in Finance",
      "Nhập môn Python trong tài chính",
    ],
  },
  financePython: {
    id: "financial-software-python",
    label: ["Financial Software II: Python", "Phần mềm tài chính II: Python"],
  },
  financeR: {
    id: "financial-software-r",
    label: ["Financial Software I: R", "Phần mềm tài chính I: R"],
  },
  micro: {
    id: "microeconomics",
    label: ["Microeconomics", "Kinh tế học vi mô"],
  },
  macro: {
    id: "macroeconomics-1",
    label: ["Macroeconomics I", "Kinh tế vĩ mô 1"],
  },
  ml: { id: "machine-learning", label: ["Machine Learning", "Máy học"] },
} as const satisfies Record<string, { id: string; label: CaseText }>;

type StudyCase = {
  headline: CaseText;
  brief: CaseText;
  question: CaseText;
  resolution: CaseText;
  takeaway: CaseText;
  applications: readonly { title: CaseText; body: CaseText }[];
  courses: readonly (typeof courses)[keyof typeof courses][];
  reference?: { label: string; href: string };
};

export const studyCases = {
  "data-analysis": {
    headline: ["Reconcile a sales report", "Đối chiếu báo cáo doanh thu"],
    brief: [
      "A small business is about to report its sales. An export retry copied one order twice. Audit the order ledger before you send the totals.",
      "Một doanh nghiệp nhỏ sắp công bố doanh thu. Khi xuất lại dữ liệu, một đơn hàng bị sao chép hai lần. Hãy kiểm tra sổ đơn hàng trước khi gửi số liệu.",
    ],
    question: [
      "Which sales category is larger after the confirmed duplicate is removed?",
      "Sau khi loại dòng trùng đã xác nhận, nhóm nào có doanh thu cao hơn?",
    ],
    resolution: [
      "Services lead at 3.3 million ₫ versus 2.6 million ₫ for subscriptions. Keeping the second LH-101 would add 1.2 million ₫ to subscriptions, making them appear to lead at 3.8 million ₫. The reported total falls from 7.1 to 5.9 million ₫.",
      "Dịch vụ dẫn đầu với 3,3 triệu ₫, so với 2,6 triệu ₫ của gói thuê bao. Giữ bản sao LH-101 sẽ cộng thêm 1,2 triệu ₫ vào gói thuê bao, khiến nhóm này có vẻ dẫn đầu với 3,8 triệu ₫. Tổng báo cáo giảm từ 7,1 xuống 5,9 triệu ₫.",
    ],
    takeaway: [
      "Here, one order ID should identify one row. Confirm that rule before deduplicating: in a line-item table, several rows per order could be legitimate.",
      "Trong bảng này, mỗi mã đơn chỉ tương ứng với một dòng. Hãy xác nhận quy tắc đó trước khi loại trùng: ở bảng chi tiết mặt hàng, một đơn có nhiều dòng vẫn có thể hợp lệ.",
    ],
    applications: [
      {
        title: ["Reconcile a bank export", "Đối chiếu sao kê"],
        body: [
          "Compare transaction totals with the change in balance. Investigate duplicate imports before explaining the difference.",
          "So tổng giao dịch với biến động số dư. Kiểm tra dữ liệu nhập trùng trước khi giải thích chênh lệch.",
        ],
      },
      {
        title: ["Compare branch performance", "So sánh hiệu quả chi nhánh"],
        body: [
          "Use the same reporting period and divide by the number of active customers before ranking branches of different sizes.",
          "Dùng cùng kỳ báo cáo và chia cho số khách hàng đang hoạt động trước khi xếp hạng các chi nhánh khác quy mô.",
        ],
      },
    ],
    courses: [courses.data, courses.financePython],
  },
  "research-writing": {
    headline: [
      "Turn a topic into a study",
      "Từ chủ đề đến thiết kế nghiên cứu",
    ],
    brief: [
      "A campus team notices that some students stop using mobile banking shortly after signing up. Turn that observation into a question, a search plan, and a proposal another researcher can review.",
      "Một nhóm ở trường nhận thấy một số sinh viên ngừng dùng ngân hàng di động ngay sau khi đăng ký. Hãy chuyển quan sát đó thành câu hỏi, kế hoạch tìm tài liệu và đề xuất mà người khác có thể thẩm định.",
    ],
    question: [
      "Which part of the proposal prevents the team from claiming that onboarding caused repeat use?",
      "Phần nào trong đề xuất ngăn nhóm kết luận rằng hướng dẫn ban đầu gây ra việc sử dụng lại?",
    ],
    resolution: [
      "The design compares students who chose different paths. Completing the guide could be related to prior familiarity with the app, which might also influence repeat use. The comparison estimates an association; a credible causal design would need to address that difference.",
      "Thiết kế so sánh những sinh viên tự chọn các cách khác nhau. Việc hoàn thành hướng dẫn có thể liên quan đến mức độ quen dùng ứng dụng, vốn cũng ảnh hưởng đến sử dụng lại. Phép so sánh ước tính mối liên hệ; thiết kế nhân quả đáng tin cậy phải xử lý khác biệt đó.",
    ],
    takeaway: [
      "A strong proposal aligns the question, measure, sample, and design. If the design is observational, distinguish association from a causal effect.",
      "Một đề xuất tốt liên kết câu hỏi, cách đo, mẫu và thiết kế. Nếu nghiên cứu dựa trên quan sát, hãy phân biệt mối liên hệ với tác động nhân quả.",
    ],
    applications: [
      {
        title: ["Write a literature review", "Viết tổng quan tài liệu"],
        body: [
          "Group papers by what they measure or how they identify an effect. Explain disagreements rather than listing one summary per paper.",
          "Nhóm bài theo cách đo lường hoặc cách xác định tác động. Giải thích điểm không thống nhất thay vì lần lượt tóm tắt từng bài.",
        ],
      },
      {
        title: ["Plan a feasible survey", "Lập kế hoạch khảo sát khả thi"],
        body: [
          "Define whom you can reach, what information they can reasonably provide, and who is missing from the sampling list.",
          "Xác định người có thể tiếp cận, thông tin họ có thể cung cấp và nhóm bị bỏ sót trong danh sách lấy mẫu.",
        ],
      },
    ],
    courses: [courses.research],
  },
  "python-practice": {
    headline: ["Test a payment rule", "Kiểm thử quy tắc thanh toán"],
    brief: [
      "A club treasurer can pay a bill only if at least 200 units remain in the account. Trace the conditional logic on a normal payment, an exact boundary, and an invalid input.",
      "Thủ quỹ câu lạc bộ chỉ được thanh toán nếu tài khoản còn ít nhất 200 đơn vị. Theo dõi logic điều kiện với giao dịch thông thường, đúng tại ngưỡng và đầu vào không hợp lệ.",
    ],
    question: [
      "Why does a payment that leaves exactly 200 pass, and what would change if the comparison used ≤?",
      "Vì sao giao dịch còn đúng 200 được chấp nhận, và điều gì sẽ thay đổi nếu phép so sánh dùng ≤?",
    ],
    resolution: [
      "A payment of 400 leaves 600 − 400 = 200. Since 200 < 200 is false, the rule allows it. Using ≤ would reject the payment at the exact boundary, contrary to the requirement that at least 200 must remain.",
      "Khoản chi 400 để lại 600 − 400 = 200. Vì 200 < 200 là sai nên có thể thanh toán. Nếu dùng ≤ thì giao dịch đúng tại ngưỡng bị từ chối, trái với yêu cầu được phép còn đúng 200.",
    ],
    takeaway: [
      "Translate the wording into a comparison and test the boundary as well as ordinary values. Invalid inputs should be rejected before the balance rule runs.",
      "Chuyển yêu cầu thành phép so sánh và kiểm tra cả giá trị đúng tại ngưỡng. Hãy loại đầu vào không hợp lệ trước khi kiểm tra quy tắc số dư.",
    ],
    applications: [
      {
        title: ["Check transaction records", "Kiểm tra bản ghi giao dịch"],
        body: [
          "Use a loop to flag missing identifiers or negative values before calculating daily totals.",
          "Dùng vòng lặp phát hiện mã bị thiếu hoặc giá trị âm trước khi tính tổng theo ngày.",
        ],
      },
      {
        title: [
          "Build a reusable fee calculation",
          "Xây dựng phép tính phí có thể tái sử dụng",
        ],
        body: [
          "Separate the fee formula from data entry so you can test tier boundaries without opening the user interface.",
          "Tách công thức tính phí khỏi bước nhập dữ liệu để kiểm thử ranh giới giữa các bậc mà không cần mở giao diện.",
        ],
      },
    ],
    courses: [courses.python, courses.financePython],
    reference: {
      label: "Python documentation: if statements",
      href: "https://docs.python.org/3/tutorial/controlflow.html#if-statements",
    },
  },
  "academic-ai": {
    headline: [
      "Check an AI-assisted research memo",
      "Kiểm tra bản ghi nghiên cứu có AI hỗ trợ",
    ],
    brief: [
      "A draft memo summarizes a fictional survey on budgeting apps. Read the evidence beside each claim, and decide what to retain, qualify, or leave out.",
      "Một bản ghi nháp tóm tắt khảo sát giả định về ứng dụng quản lý chi tiêu. Đối chiếu từng nhận định với bằng chứng để quyết định điều gì nên giữ, nêu rõ giới hạn hoặc bỏ đi.",
    ],
    question: [
      "Which words turn a supported descriptive finding into an unsupported claim about cause?",
      "Từ nào biến một kết quả mô tả có căn cứ thành khẳng định nhân quả chưa được chứng minh?",
    ],
    resolution: [
      "The phrase “caused students to save more” turns a group difference into a causal claim. The survey only shows what people in the two groups reported at one time. Keep the comparison and drop the causal wording.",
      "Cụm “khiến sinh viên tiết kiệm nhiều hơn” biến khác biệt giữa hai nhóm thành khẳng định nhân quả. Khảo sát chỉ cho thấy hai nhóm báo cáo gì ở một thời điểm. Hãy giữ phép so sánh và bỏ cách diễn đạt nhân quả.",
    ],
    takeaway: [
      "A fluent summary is not evidence. Check the source itself, whether it supports the exact claim, and what the study design permits you to conclude.",
      "Một bản tóm tắt trôi chảy không phải bằng chứng. Hãy kiểm tra nguồn gốc, xem nguồn có hỗ trợ đúng nhận định không và thiết kế cho phép kết luận đến đâu.",
    ],
    applications: [
      {
        title: ["Verify a suggested citation", "Xác minh tài liệu được gợi ý"],
        body: [
          "Find the publication in a scholarly database and open the article before adding it to your EndNote library.",
          "Tìm ấn phẩm trong cơ sở dữ liệu học thuật và mở bài gốc trước khi thêm vào thư viện EndNote.",
        ],
      },
      {
        title: ["Review AI-assisted coding", "Rà soát mã do AI hỗ trợ"],
        body: [
          "Ask for an explanation using a small fictional dataset, then run independent test cases. Do not share restricted data with the tool.",
          "Yêu cầu giải thích bằng dữ liệu giả định nhỏ, sau đó chạy các ca kiểm thử độc lập. Không đưa dữ liệu hạn chế truy cập vào công cụ.",
        ],
      },
    ],
    courses: [courses.research, courses.python],
  },
  "finance-modeling": {
    headline: [
      "Stress-test a savings plan",
      "Kiểm tra độ nhạy của kế hoạch tiết kiệm",
    ],
    brief: [
      "A club wants to build a reserve for new equipment. Compare three annual return assumptions and see whether changing the contribution matters more than the assumed return.",
      "Một câu lạc bộ muốn lập quỹ dự phòng để mua thiết bị. So sánh ba giả định tỷ suất sinh lợi hằng năm và xem thay đổi mức góp hay giả định sinh lợi ảnh hưởng nhiều hơn.",
    ],
    question: [
      "Does the plan reach 100 million đồng in the lower-return case? If not, which assumption can the club directly control?",
      "Trong kịch bản sinh lợi thấp, kế hoạch có đạt 100 triệu đồng không? Nếu không, câu lạc bộ có thể trực tiếp thay đổi giả định nào?",
    ],
    resolution: [
      "With the starting settings, 4% annual return and contributions of 12 million ₫ reach about 89.33 million ₫ after five years. Raising the contribution to 14 million ₫ puts the same scenario just over 100 million ₫. The club can budget the contribution; it cannot set the realized return.",
      "Ở thiết lập ban đầu, tỷ suất 4% và mức góp 12 triệu ₫ cho kết quả khoảng 89,33 triệu ₫ sau năm năm. Nâng mức góp lên 14 triệu ₫ đưa cùng kịch bản lên hơn 100 triệu ₫. Câu lạc bộ có thể lập ngân sách góp vốn, không thể ấn định tỷ suất thực tế.",
    ],
    takeaway: [
      "A scenario is a conditional calculation, not a forecast. Separate the inputs you control from uncertain assumptions and show the timing of each cash flow.",
      "Kịch bản là phép tính có điều kiện, không phải dự báo. Hãy phân biệt đầu vào kiểm soát được với giả định bất định và ghi rõ thời điểm từng dòng tiền.",
    ],
    applications: [
      {
        title: ["Compare investment projects", "So sánh dự án đầu tư"],
        body: [
          "Discount the cash flows at a common rate, then check how the decision changes if costs shift or revenue arrives later.",
          "Chiết khấu các dòng tiền theo cùng tỷ lệ, rồi kiểm tra quyết định thay đổi thế nào nếu chi phí dịch chuyển hoặc doanh thu đến muộn.",
        ],
      },
      {
        title: ["Explain portfolio risk", "Giải thích rủi ro danh mục"],
        body: [
          "Compare a set of simulated outcomes rather than treating an average return as a guaranteed result.",
          "So sánh tập kết quả mô phỏng thay vì xem tỷ suất trung bình là kết quả chắc chắn.",
        ],
      },
    ],
    courses: [courses.financeR, courses.financePython],
  },
  "economics-and-policy": {
    headline: ["Find out who bears a tax", "Xác định ai chịu gánh nặng thuế"],
    brief: [
      "A city considers a fixed tax per unit sold. Compare the price buyers pay, the price sellers keep, and the quantity traded. Then change how easily sellers can adjust supply.",
      "Một thành phố xem xét đánh thuế cố định trên mỗi đơn vị bán ra. So sánh giá bên mua trả, giá bên bán thực nhận và lượng giao dịch. Sau đó thay đổi khả năng điều chỉnh cung của người bán.",
    ],
    question: [
      "At the same tax, what happens to the seller's share when supply becomes steeper?",
      "Với cùng mức thuế, phần thuế người bán chịu thay đổi thế nào khi đường cung dốc hơn?",
    ],
    resolution: [
      "At a tax of 15 per unit, sellers bear 7.5 with baseline supply and 10 with steeper supply. Compare the seller's after-tax price to the pre-tax price for each curve, not to the pre-tax price from the other scenario.",
      "Với thuế 15 mỗi đơn vị, người bán chịu 7,5 ở đường cung cơ sở và 10 khi đường cung dốc hơn. Phải so giá thực nhận sau thuế với giá trước thuế của từng đường cung, không lấy giá trước thuế của kịch bản khác.",
    ],
    takeaway: [
      "The amount remitted is not the same as the burden. Compare both after-tax prices with the pre-tax price at the chosen supply slope.",
      "Bên nộp thuế không nhất thiết là bên chịu toàn bộ gánh nặng. So cả hai mức giá sau thuế với giá trước thuế ở độ dốc cung đang xét.",
    ],
    applications: [
      {
        title: ["Analyze a price ceiling", "Phân tích giá trần"],
        body: [
          "Check whether the ceiling is below equilibrium, then compare the quantity demanded with the quantity supplied.",
          "Kiểm tra giá trần có thấp hơn giá cân bằng không, rồi so lượng cầu với lượng cung.",
        ],
      },
      {
        title: ["Read an inflation report", "Đọc báo cáo lạm phát"],
        body: [
          "Separate the level of prices from its rate of change. Compare the time period and the basket before comparing inflation figures.",
          "Phân biệt mức giá với tốc độ thay đổi của nó. Kiểm tra kỳ tính và rổ hàng trước khi so các chỉ tiêu lạm phát.",
        ],
      },
    ],
    courses: [courses.micro, courses.macro],
    reference: {
      label: "OpenStax: Elasticity and Pricing",
      href: "https://openstax.org/books/principles-microeconomics-3e/pages/5-3-elasticity-and-pricing",
    },
  },
  "predictive-modeling": {
    headline: ["Choose which alerts to review", "Chọn cảnh báo cần kiểm tra"],
    brief: [
      "A payments team receives model scores for 12 fictional transactions. It can send high-scoring records to human review. Compare missed issues, false alarms, and review workload before choosing a threshold.",
      "Một nhóm thanh toán nhận điểm mô hình cho 12 giao dịch giả định. Nhóm có thể chuyển các bản ghi điểm cao sang kiểm tra thủ công. Hãy so sánh lỗi bị bỏ sót, cảnh báo nhầm và khối lượng công việc trước khi chọn ngưỡng.",
    ],
    question: [
      "If the team can review at most four records, which threshold would you try? How many confirmed issues would still be missed?",
      "Nếu nhóm chỉ kiểm tra được tối đa bốn bản ghi, bạn sẽ thử ngưỡng nào? Còn bỏ sót bao nhiêu vấn đề đã xác nhận?",
    ],
    resolution: [
      "At 0.70, four records are reviewed: three confirmed issues and one false alarm. Two issues are missed. At 0.55, six records are reviewed but the same two issues are missed. A higher review workload does not automatically find more issues.",
      "Ở ngưỡng 0,70, bốn bản ghi được kiểm tra: ba có vấn đề thật và một cảnh báo nhầm. Hai vấn đề bị bỏ sót. Ở ngưỡng 0,55, nhóm phải kiểm tra sáu bản ghi nhưng vẫn bỏ sót hai vấn đề đó. Xử lý nhiều bản ghi hơn không đồng nghĩa phát hiện thêm vấn đề.",
    ],
    takeaway: [
      "Changing the threshold changes the decision, not the model's scores. Select a threshold on validation data using capacity and error costs, then evaluate it on unseen data.",
      "Thay ngưỡng làm đổi quyết định, không làm đổi điểm mô hình. Chọn ngưỡng trên dữ liệu xác thực dựa vào năng lực xử lý và chi phí sai sót, rồi đánh giá trên dữ liệu chưa dùng.",
    ],
    applications: [
      {
        title: ["Prioritize customer follow-up", "Ưu tiên liên hệ khách hàng"],
        body: [
          "Choose a review threshold based on available staff time and check how many likely departures go unaddressed.",
          "Chọn ngưỡng theo thời gian nhân sự có thể dành và kiểm tra số khách hàng có nguy cơ rời đi chưa được hỗ trợ.",
        ],
      },
      {
        title: [
          "Audit a model before rollout",
          "Kiểm tra mô hình trước khi triển khai",
        ],
        body: [
          "Compare against a simple baseline on the same held-out records, and report where the model performs worse.",
          "So với mô hình đối chứng đơn giản trên cùng tập dữ liệu giữ lại và báo cáo những trường hợp mô hình hoạt động kém hơn.",
        ],
      },
    ],
    courses: [courses.ml, courses.data],
    reference: {
      label: "scikit-learn: Tuning the decision threshold",
      href: "https://scikit-learn.org/stable/modules/classification_threshold.html",
    },
  },
} satisfies Record<CaseSlug, StudyCase>;

export function getStudyCase(slug: CaseSlug): StudyCase {
  return studyCases[slug];
}
