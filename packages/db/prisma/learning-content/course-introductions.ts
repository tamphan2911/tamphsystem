type Text = readonly [en: string, vi: string];
type Introduction = {
  summary: Text;
  coverage: Text;
  outcomes: readonly Text[];
  preparation: Text;
};

export const macroPreviousCoverage = [
  "Start with national accounting and the difference between nominal and real measures. Build a model of aggregate expenditure, then examine government budgets, money creation, and monetary policy. Connect goods and money markets in the IS–LM model, which relates income and interest rates, before studying aggregate demand, aggregate supply, and inflation. Extend the analysis to trade, exchange rates, and the open economy. Use numerical examples and interactive diagrams to separate accounting identities from predictions that depend on assumptions.",
  "Bắt đầu với hạch toán quốc gia và phân biệt chỉ tiêu danh nghĩa với chỉ tiêu thực. Xây dựng mô hình tổng chi tiêu, rồi tìm hiểu ngân sách nhà nước, quá trình tạo tiền và chính sách tiền tệ. Liên kết thị trường hàng hóa và tiền tệ trong mô hình IS–LM, mô hình mô tả mối quan hệ giữa thu nhập và lãi suất, trước khi phân tích tổng cầu, tổng cung và lạm phát. Mở rộng sang thương mại, tỷ giá và kinh tế mở. Ví dụ số và đồ thị tương tác giúp phân biệt đồng nhất thức kế toán với dự đoán phụ thuộc vào giả định.",
] as const;

export const courseIntroductions = {
  "introduction-to-python-in-finance": {
    summary: [
      "Learn to think in code by solving everyday finance problems: calculate a balance, check transactions, and turn a savings model into an application.",
      "Học tư duy lập trình qua các bài toán tài chính quen thuộc: tính số dư, kiểm tra giao dịch và xây dựng ứng dụng tính tiết kiệm.",
    ],
    coverage: [
      "Start with values, types, and input before writing decisions with conditions and repeating calculations with loops. Then use functions to separate a calculation from its inputs, work with transaction labels and cash-flow lists, and read and write records in files. The final module brings these ideas together in a desktop savings calculator using Tkinter, Python's interface for building graphical applications. Worked examples and browser labs let you test progressively more complex cases before assembling the app.",
      "Bắt đầu với giá trị, kiểu dữ liệu và dữ liệu nhập, rồi dùng cấu trúc điều kiện để ra quyết định và vòng lặp để lặp lại phép tính. Tiếp theo, dùng hàm để tách phép tính khỏi dữ liệu đầu vào, xử lý nhãn giao dịch và danh sách dòng tiền, rồi đọc và ghi bản ghi trong tệp. Chương cuối kết hợp các kỹ năng đó trong ứng dụng tính tiết kiệm bằng Tkinter, giao diện của Python để xây dựng ứng dụng đồ họa. Ví dụ có lời giải và bài thực hành trên trình duyệt giúp bạn kiểm tra từng trường hợp trước khi ghép thành ứng dụng.",
    ],
    outcomes: [
      [
        "Write a Python program that validates an amount and applies the correct rule for a given balance or transaction.",
        "Viết chương trình Python kiểm tra số tiền và áp dụng đúng quy tắc cho từng số dư hoặc giao dịch.",
      ],
      [
        "Trace a loop by hand, find where its result goes wrong, and test the corrected logic on normal and boundary cases.",
        "Mô phỏng vòng lặp bằng tay, tìm bước phát sinh sai sót và kiểm tra bản sửa với trường hợp thông thường và trường hợp biên.",
      ],
      [
        "Use functions, lists, and files to summarize transaction records and check the totals.",
        "Dùng hàm, danh sách và tệp để tổng hợp bản ghi giao dịch và đối chiếu số liệu.",
      ],
      [
        "Connect a tested savings calculation to input fields and display the result in a small desktop interface.",
        "Kết nối phép tính tiết kiệm đã kiểm thử với các ô nhập và hiển thị kết quả trong một giao diện máy tính đơn giản.",
      ],
    ],
    preparation: [
      "No previous programming is required. You should be comfortable with arithmetic and percentages. Use the browser for built-in labs and a local Python installation for the desktop interface.",
      "Không cần biết lập trình trước. Bạn nên quen với số học và tỷ lệ phần trăm. Dùng trình duyệt cho bài thực hành tích hợp và Python cài trên máy để chạy giao diện đồ họa.",
    ],
  },
  microeconomics: {
    summary: [
      "Explain how households and firms make choices under constraints, how prices coordinate markets, and when market outcomes can change with policy or market power.",
      "Giải thích cách hộ gia đình và doanh nghiệp ra quyết định khi nguồn lực có hạn, vai trò của giá trong thị trường và tác động của chính sách hay quyền lực thị trường.",
    ],
    coverage: [
      "Begin with scarcity, opportunity cost, and the production possibilities frontier. Then build a supply-and-demand model, measure responsiveness with elasticity, and trace the effects of policy on buyers and sellers. Use budget constraints and preferences to analyze consumer choice, and production and cost curves to explain firms' decisions. Compare competition, monopoly, oligopoly, and factor markets. Worked calculations and adjustable diagrams show when a conclusion changes because prices, costs, or assumptions change.",
      "Bắt đầu từ khan hiếm, chi phí cơ hội và đường giới hạn khả năng sản xuất. Sau đó xây dựng mô hình cung cầu, đo mức độ phản ứng bằng độ co giãn và phân tích tác động của chính sách đến người mua và người bán. Dùng ràng buộc ngân sách và sở thích để phân tích lựa chọn tiêu dùng; dùng đường sản xuất và chi phí để giải thích quyết định của doanh nghiệp. So sánh cạnh tranh, độc quyền, độc quyền nhóm và thị trường yếu tố sản xuất. Bài tính có lời giải và đồ thị tương tác cho thấy kết luận thay đổi ra sao khi giá, chi phí hoặc giả định thay đổi.",
    ],
    outcomes: [
      [
        "Calculate opportunity cost, market equilibrium, and elasticity, and explain the units and economic meaning of each result.",
        "Tính chi phí cơ hội, cân bằng thị trường và độ co giãn; giải thích đơn vị và ý nghĩa kinh tế của từng kết quả.",
      ],
      [
        "Distinguish a shift of a curve from movement along it and use a diagram to predict the effect of a tax or price control.",
        "Phân biệt dịch chuyển đường với di chuyển dọc đường; dùng đồ thị dự đoán tác động của thuế hoặc kiểm soát giá.",
      ],
      [
        "Use marginal cost and revenue to compare a firm's choices under competition and market power.",
        "Dùng chi phí và doanh thu cận biên để so sánh lựa chọn của doanh nghiệp trong cạnh tranh và khi có quyền lực thị trường.",
      ],
      [
        "Explain who gains and loses in a market change and state the assumptions behind that interpretation.",
        "Giải thích ai được lợi, ai chịu thiệt khi thị trường thay đổi và nêu các giả định làm cơ sở cho nhận định.",
      ],
    ],
    preparation: [
      "Basic algebra, percentages, and reading a two-axis chart are sufficient. No programming is required.",
      "Chỉ cần đại số cơ bản, tỷ lệ phần trăm và kỹ năng đọc đồ thị hai trục. Không cần lập trình.",
    ],
  },
  "macroeconomics-1": {
    summary: [
      "Learn to read economy-wide indicators and use models to explain changes in output, employment, inflation, interest rates, and exchange rates.",
      "Học cách đọc chỉ tiêu toàn nền kinh tế và dùng mô hình giải thích biến động của sản lượng, việc làm, lạm phát, lãi suất và tỷ giá.",
    ],
    coverage: [
      "Follow readings from OpenStax's *Principles of Macroeconomics 3e*: national accounts and indicators, aggregate expenditure, fiscal policy, banking and monetary policy, inflation, and the open economy. MIT readings supplement the IS–LM model. Learn definitions, mechanisms and assumptions before using them in diagrams, calculations or cases. End each chapter with untimed questions and explained solutions before the graded review.",
      "Đọc các mục được chọn trong giáo trình *Principles of Macroeconomics 3e* của OpenStax: từ hạch toán quốc gia và các chỉ tiêu vĩ mô đến tổng chi tiêu, chính sách tài khóa, ngân hàng và chính sách tiền tệ, lạm phát và kinh tế mở. Mô hình IS–LM có thêm tài liệu của MIT. Nắm khái niệm, cơ chế và giả định trước khi đọc đồ thị, làm bài tính hoặc phân tích tình huống. Cuối mỗi chương có bài tự luyện kèm lời giải trước bài ôn tập tính điểm.",
    ],
    outcomes: [
      [
        "Compute real output, a price index, inflation, and unemployment measures from a small data table.",
        "Tính sản lượng thực, chỉ số giá, lạm phát và các chỉ tiêu thất nghiệp từ một bảng dữ liệu nhỏ.",
      ],
      [
        "Trace a change in government spending, taxation, or money supply through the relevant model and explain what stays fixed.",
        "Phân tích tác động của thay đổi chi tiêu nhà nước, thuế hoặc cung tiền trong mô hình phù hợp và giải thích những gì được giữ cố định.",
      ],
      [
        "Compare demand and supply shocks using output and price movements, distinguishing short-run from longer-run effects.",
        "So sánh cú sốc cầu và cung qua biến động sản lượng và giá, phân biệt tác động ngắn hạn với tác động dài hạn hơn.",
      ],
      [
        "Interpret an exchange-rate change using the stated quotation and explain a possible effect on trade or policy.",
        "Diễn giải biến động tỷ giá theo cách yết giá đã nêu và giải thích một tác động có thể xảy ra đối với thương mại hoặc chính sách.",
      ],
    ],
    preparation: [
      "Introductory microeconomics and basic algebra are helpful. The course uses diagrams and calculations rather than programming.",
      "Nên có kiến thức vi mô nhập môn và đại số cơ bản. Khóa học sử dụng đồ thị và bài tính, không yêu cầu lập trình.",
    ],
  },
  "research-methods-finance-banking": {
    summary: [
      "Turn a question about finance or banking into a feasible research proposal supported by a transparent literature search and a defensible study design.",
      "Chuyển một câu hỏi về tài chính hoặc ngân hàng thành kế hoạch nghiên cứu khả thi, có quy trình tìm tài liệu minh bạch và thiết kế nghiên cứu có căn cứ.",
    ],
    coverage: [
      "Move from a broad topic to a research question, then connect it to a conceptual framework, measurable variables, a sampling approach, and a plan for collecting and analyzing evidence. Practice selecting quantitative, qualitative, or mixed methods based on the question. Learn to search scholarly databases, document exclusions, evaluate journals and indexes, and manage verified references in EndNote. In the final project, bring the design, literature review, search log, and reference library together for rubric-based feedback.",
      "Đi từ chủ đề rộng đến câu hỏi nghiên cứu, rồi liên kết câu hỏi với khung khái niệm, biến có thể đo lường, cách lấy mẫu và kế hoạch thu thập, phân tích bằng chứng. Thực hành chọn phương pháp định lượng, định tính hoặc kết hợp theo câu hỏi. Học cách tìm tài liệu trong cơ sở dữ liệu học thuật, ghi lại lý do loại bài, đánh giá tạp chí và hệ thống chỉ mục, rồi quản lý tài liệu đã xác minh bằng EndNote. Dự án cuối khóa kết hợp thiết kế, tổng quan tài liệu, nhật ký tìm kiếm và thư viện tài liệu tham khảo để nhận phản hồi theo tiêu chí.",
    ],
    outcomes: [
      [
        "Write a focused research question and explain how your design would answer it without overstating causality.",
        "Viết câu hỏi nghiên cứu có trọng tâm và giải thích cách thiết kế trả lời câu hỏi mà không khẳng định nhân quả quá mức.",
      ],
      [
        "Run and record a reproducible academic search, then synthesize sources around a research gap.",
        "Thực hiện và ghi lại quy trình tìm tài liệu có thể lặp lại, rồi tổng hợp bằng chứng để xác định khoảng trống nghiên cứu.",
      ],
      [
        "Verify a journal's scope and indexing claims and build an EndNote library with complete citation metadata.",
        "Kiểm tra phạm vi và thông tin lập chỉ mục của tạp chí, rồi tạo thư viện EndNote với siêu dữ liệu trích dẫn đầy đủ.",
      ],
      [
        "Submit a coherent proposal that addresses measurement, access to data, ethics, analysis, and limitations.",
        "Nộp kế hoạch nghiên cứu nhất quán, trình bày cách đo lường, tiếp cận dữ liệu, đạo đức, phương pháp phân tích và giới hạn.",
      ],
    ],
    preparation: [
      "Introductory economics and corporate finance will help you interpret the examples. EndNote activities identify which steps require access to the application.",
      "Kiến thức kinh tế và tài chính doanh nghiệp nhập môn giúp bạn hiểu các ví dụ. Bài thực hành EndNote chỉ rõ bước nào cần sử dụng phần mềm.",
    ],
  },
  "python-data-science": {
    summary: [
      "Turn raw tables into reliable analytical reports with Python, NumPy, and pandas. Learn to inspect data, transform it, and verify the result.",
      "Dùng Python, NumPy và pandas để chuyển bảng dữ liệu thô thành báo cáo đáng tin cậy. Học cách khảo sát, biến đổi và kiểm tra kết quả.",
    ],
    coverage: [
      "Begin by describing a dataset's rows, columns, data types, and missing values. Use NumPy to select and calculate across arrays, and use pandas to filter, group, and summarize tabular data. Move from a single calculation to a multi-step report with reconciled totals and documented choices about missing values and groups. Guided examples and practice cases emphasize checking the result as well as producing it.",
      "Bắt đầu bằng việc mô tả hàng, cột, kiểu dữ liệu và giá trị thiếu của một tập dữ liệu. Dùng NumPy để chọn và tính toán trên mảng; dùng pandas để lọc, phân nhóm và tổng hợp bảng. Tiến từ một phép tính đơn lẻ đến báo cáo nhiều bước có số liệu đối chiếu và ghi rõ cách xử lý giá trị thiếu và cách phân nhóm. Ví dụ có hướng dẫn và bài thực hành chú trọng cả việc tạo kết quả lẫn kiểm tra kết quả.",
    ],
    outcomes: [
      [
        "Profile a table and identify unexpected types, missing values, and records that need investigation.",
        "Khảo sát bảng và phát hiện kiểu dữ liệu bất thường, giá trị thiếu và bản ghi cần kiểm tra.",
      ],
      [
        "Use array masks and grouped summaries to answer a question with the correct subset and denominator.",
        "Dùng mặt nạ lọc mảng và thống kê theo nhóm để trả lời câu hỏi với đúng tập con và mẫu số.",
      ],
      [
        "Build a readable report, reconcile its totals to the input, and explain which data decisions affected the findings.",
        "Lập báo cáo dễ đọc, đối chiếu tổng với dữ liệu đầu vào và giải thích quyết định xử lý nào ảnh hưởng đến kết quả.",
      ],
    ],
    preparation: [
      "Know Python variables, lists, loops, and functions. Use a local environment with NumPy and pandas for examples marked as local.",
      "Cần biết biến, danh sách, vòng lặp và hàm trong Python. Dùng môi trường trên máy có NumPy và pandas cho các ví dụ được đánh dấu chạy cục bộ.",
    ],
  },
  "data-mining": {
    summary: [
      "Find useful patterns in finance and business data, then test whether those patterns survive new records, different assumptions, or a stronger baseline.",
      "Tìm mẫu hình hữu ích trong dữ liệu tài chính và kinh doanh, rồi kiểm tra liệu chúng còn đúng với bản ghi mới, giả định khác hoặc phương án đối chứng mạnh hơn.",
    ],
    coverage: [
      "Start with a decision, define what one row represents, and check which information is available at the time of prediction. Prepare raw data, visualize distributions, choose features, and use principal component analysis to reduce dimension. Compare similarity measures and clustering methods, then diagnose overfitting and choose evaluation metrics suited to the decision. The final sections apply those habits to permitted web sources and text collections, with attention to permissions, provenance, and validation.",
      "Bắt đầu với một quyết định, xác định mỗi hàng biểu diễn gì và thông tin nào có tại thời điểm dự báo. Chuẩn bị dữ liệu thô, trực quan hóa phân phối, chọn đặc trưng và dùng phân tích thành phần chính để giảm chiều. So sánh độ đo tương đồng và phương pháp phân cụm, rồi chẩn đoán quá khớp và chọn chỉ số đánh giá phù hợp với quyết định. Các chương cuối vận dụng quy trình này vào dữ liệu web và tập văn bản được phép sử dụng, chú trọng quyền sử dụng, nguồn gốc và kiểm định.",
    ],
    outcomes: [
      [
        "Build a preparation plan that documents missing values, outliers, transformation choices, and possible leakage.",
        "Lập kế hoạch chuẩn bị dữ liệu ghi rõ giá trị thiếu, ngoại lai, lựa chọn biến đổi và nguy cơ rò rỉ thông tin.",
      ],
      [
        "Explain how scale, choice of features, and distance affect a clustering or dimension-reduction result.",
        "Giải thích thang đo, lựa chọn đặc trưng và khoảng cách ảnh hưởng thế nào đến kết quả phân cụm hoặc giảm chiều.",
      ],
      [
        "Compare models on a shared evaluation split and justify a threshold or metric using the costs of errors.",
        "So sánh mô hình trên cùng tập đánh giá và giải thích lựa chọn ngưỡng hoặc chỉ số dựa trên chi phí sai sót.",
      ],
      [
        "Extract a useful signal from an authorized text or web dataset and describe what the result does not establish.",
        "Rút ra tín hiệu hữu ích từ dữ liệu văn bản hoặc web được phép sử dụng và nêu điều mà kết quả chưa chứng minh được.",
      ],
    ],
    preparation: [
      "You should be comfortable reading tables and using basic descriptive statistics. Required practice uses a spreadsheet and Weka Explorer; no programming is required. The Python notebook is optional.",
      "Bạn nên biết đọc bảng số liệu và nắm thống kê mô tả cơ bản. Bài thực hành bắt buộc dùng bảng tính và Weka Explorer, không cần lập trình. Notebook Python là phần tự chọn.",
    ],
  },
  "financial-software-r": {
    summary: [
      "Use R to take a financial question from raw prices or cash flows to a checked calculation, an interpretable chart, and a reproducible result.",
      "Dùng R để giải quyết bài toán tài chính từ giá hoặc dòng tiền thô đến phép tính đã kiểm tra, biểu đồ dễ diễn giải và kết quả có thể tái lập.",
    ],
    coverage: [
      "Learn to work with R data structures, charts, time series, and financial calculations before analyzing returns and risk. Study asset-pricing models, portfolio trade-offs, futures hedges, and option payoffs. Compare technical signals and predictive models on data that respect the ordering of time. The examples distinguish a result that looks favorable in sample from an analysis you can defend after accounting for assumptions, costs, and uncertainty.",
      "Học cách dùng cấu trúc dữ liệu, biểu đồ, chuỗi thời gian và phép tính tài chính trong R trước khi phân tích tỷ suất sinh lợi và rủi ro. Tìm hiểu mô hình định giá tài sản, đánh đổi trong danh mục, phòng hộ bằng hợp đồng tương lai và dòng tiền quyền chọn. So sánh chỉ báo kỹ thuật và mô hình dự báo trên dữ liệu giữ đúng thứ tự thời gian. Ví dụ phân biệt kết quả có vẻ tốt trong mẫu với phân tích có thể bảo vệ sau khi xét giả định, chi phí và bất định.",
    ],
    outcomes: [
      [
        "Align financial observations by date and produce return summaries and charts from an auditable R workflow.",
        "Căn chỉnh quan sát tài chính theo ngày và tạo thống kê tỷ suất sinh lợi, biểu đồ bằng quy trình R có thể kiểm tra.",
      ],
      [
        "Interpret risk measures, asset-pricing estimates, and portfolio results in light of their assumptions.",
        "Diễn giải thước đo rủi ro, ước lượng định giá tài sản và kết quả danh mục dựa trên các giả định tương ứng.",
      ],
      [
        "Compare a futures hedge or option payoff under different price scenarios.",
        "So sánh hiệu quả phòng hộ bằng hợp đồng tương lai hoặc dòng tiền quyền chọn dưới các kịch bản giá.",
      ],
      [
        "Evaluate a trading signal or predictor without using future information in the decision.",
        "Đánh giá tín hiệu giao dịch hoặc mô hình dự báo mà không dùng thông tin tương lai cho quyết định.",
      ],
    ],
    preparation: [
      "You should know percentages, returns, and introductory statistics. The opening material introduces R syntax; activities that need additional packages say so.",
      "Nên biết tỷ lệ phần trăm, tỷ suất sinh lợi và thống kê nhập môn. Phần đầu giới thiệu cú pháp R; bài nào cần thêm thư viện sẽ ghi rõ.",
    ],
  },
  "financial-software-python": {
    summary: [
      "Extend your Python skills to real analytical workflows for financial tables, time series, asset pricing, volatility, and prediction.",
      "Mở rộng kỹ năng Python để phân tích bảng dữ liệu tài chính, chuỗi thời gian, định giá tài sản, biến động và dự báo.",
    ],
    coverage: [
      "Set up a reproducible environment. Use NumPy arrays for calculations and pandas tables for date alignment, joins, and summaries. Choose charts with Matplotlib and Seaborn to inspect distributions and compare series. Then move into cash-flow valuation, time-series forecasting, factor and panel models, volatility, and simulation. The final section compares machine-learning models on held-out data. Browser exercises isolate key calculations; local notebooks show complete workflows with synthetic data.",
      "Thiết lập môi trường có thể tái lập. Dùng mảng NumPy để tính toán và bảng pandas để căn ngày, nối bảng và tổng hợp. Chọn biểu đồ bằng Matplotlib và Seaborn để xem phân phối và so sánh chuỗi. Sau đó học định giá dòng tiền, dự báo chuỗi thời gian, mô hình nhân tố và dữ liệu bảng, biến động và mô phỏng. Chương cuối so sánh mô hình máy học trên dữ liệu để riêng cho đánh giá. Bài tập trình duyệt tách riêng các phép tính chính; notebook chạy trên máy minh họa quy trình hoàn chỉnh bằng dữ liệu mô phỏng.",
    ],
    outcomes: [
      [
        "Build a trustworthy financial dataset by checking dates, duplicate keys, and join results.",
        "Xây dựng tập dữ liệu tài chính đáng tin cậy bằng cách kiểm tra ngày, khóa trùng và kết quả nối bảng.",
      ],
      [
        "Discount cash flows and compare time-series forecasts against a baseline without looking ahead.",
        "Chiết khấu dòng tiền và so sánh dự báo chuỗi thời gian với mô hình đối chứng mà không dùng trước dữ liệu tương lai.",
      ],
      [
        "Interpret factor exposures and the difference between pooled estimates and estimates that account for repeated observations.",
        "Diễn giải mức độ nhạy với nhân tố và phân biệt ước lượng gộp với ước lượng có tính đến các quan sát lặp.",
      ],
      [
        "Compare volatility forecasts, simulated outcomes, and predictive errors without treating them as interchangeable measures.",
        "So sánh dự báo biến động, kết quả mô phỏng và sai số dự báo mà không đánh đồng các đại lượng này.",
      ],
    ],
    preparation: [
      "Builds on Introduction to Python in Finance or equivalent programming experience. Basic statistics and a local Python environment are recommended for the notebooks.",
      "Tiếp nối Nhập môn Python trong tài chính hoặc kinh nghiệm lập trình tương đương. Nên biết thống kê cơ bản và có môi trường Python trên máy để chạy notebook.",
    ],
  },
  "basic-data-analysis": {
    summary: [
      "Learn to turn business records into a checked description, estimate or prediction, without having to program.",
      "Học cách chuyển bản ghi kinh doanh thành mô tả, ước lượng hay dự đoán đã kiểm tra mà không cần lập trình.",
    ],
    coverage: [
      "Start with clear questions, sensible denominators and trustworthy samples. Work through probability, confidence intervals and hypothesis tests, then build and check regression and classification results. Compare the cost of classification errors and explore how distance affects clustering. Finish by reproducing classification and clustering in Weka Explorer using a downloadable synthetic appointments dataset. Use paper, a spreadsheet, and the site’s activities for the earlier calculations.",
      "Bắt đầu với câu hỏi rõ ràng, mẫu số hợp lý và mẫu đáng tin. Thực hành xác suất, khoảng tin cậy và kiểm định giả thuyết, rồi xây dựng và kiểm tra kết quả hồi quy, phân lớp. So sánh chi phí sai lầm phân lớp và khám phá cách khoảng cách ảnh hưởng gom cụm. Cuối khóa, tái lập phân lớp và gom cụm bằng Weka Explorer với bộ dữ liệu lịch hẹn mô phỏng tải về được. Dùng giấy, bảng tính và hoạt động trên trang cho các phép tính trước đó.",
    ],
    outcomes: [
      [
        "Define the unit of analysis and reconcile which records belong in each rate.",
        "Xác định đơn vị phân tích và đối soát bản ghi nào thuộc mẫu số của mỗi tỷ lệ.",
      ],
      [
        "Calculate and interpret conditional probabilities, a confidence interval and a regression residual in context.",
        "Tính và diễn giải xác suất có điều kiện, khoảng tin cậy và phần dư hồi quy trong ngữ cảnh.",
      ],
      [
        "Compare baseline and fitted classification models using matched data, a confusion matrix and error costs.",
        "So mô hình phân lớp mốc với mô hình đã khớp bằng dữ liệu tương đương, ma trận nhầm lẫn và chi phí sai lầm.",
      ],
      [
        "Profile clusters and produce an Explorer workflow that another analyst can reproduce.",
        "Lập hồ sơ cụm và tạo quy trình Explorer để người phân tích khác tái lập.",
      ],
    ],
    preparation: [
      "Basic arithmetic and a spreadsheet are enough to begin. Install the free Weka desktop application for the final module; no coding or prior statistics course is required.",
      "Chỉ cần số học cơ bản và bảng tính để bắt đầu. Cài ứng dụng Weka miễn phí cho chương cuối; không cần lập trình hoặc học thống kê trước.",
    ],
  },
  "machine-learning": {
    summary: [
      "Build and compare predictive models for finance and business, with special attention to validation, error costs, and what a model can generalize to.",
      "Xây dựng và so sánh mô hình dự báo cho tài chính và kinh doanh, chú trọng kiểm định, chi phí sai sót và khả năng khái quát hóa.",
    ],
    coverage: [
      "Start by framing a prediction problem, splitting data, and choosing a baseline. Study linear and logistic regression, then compare nearest neighbors, Naive Bayes, and support vector machines. Build and inspect decision trees and learn how random forests combine them. Interactive figures illustrate why model behavior changes with scale, threshold, margin, or tree depth. The Python labs bring those choices together in reproducible comparisons on synthetic datasets.",
      "Bắt đầu bằng xác định bài toán dự báo, chia dữ liệu và chọn mô hình đối chứng. Học hồi quy tuyến tính và logistic, rồi so sánh láng giềng gần nhất, Naive Bayes và máy vectơ hỗ trợ. Xây dựng và kiểm tra cây quyết định, sau đó tìm hiểu cách rừng ngẫu nhiên kết hợp nhiều cây. Hình tương tác giải thích vì sao hành vi mô hình thay đổi theo thang đo, ngưỡng, biên hoặc độ sâu của cây. Bài thực hành Python kết hợp các lựa chọn đó trong phép so sánh có thể tái lập trên dữ liệu mô phỏng.",
    ],
    outcomes: [
      [
        "Design a split and preprocessing pipeline that exclude information unavailable at prediction time.",
        "Thiết kế cách chia dữ liệu và quy trình tiền xử lý không dùng thông tin chưa có tại thời điểm dự báo.",
      ],
      [
        "Choose error metrics and a classification threshold that reflect the costs of missed cases and false alarms.",
        "Chọn chỉ số sai số và ngưỡng phân loại phản ánh chi phí bỏ sót và cảnh báo nhầm.",
      ],
      [
        "Explain the practical trade-offs among linear, distance-based, probabilistic, and tree-based models.",
        "Giải thích đánh đổi thực tế giữa các mô hình tuyến tính, dựa trên khoảng cách, xác suất và cây.",
      ],
      [
        "Use a shared test set to compare a model with its baseline and report where each model struggles.",
        "Dùng cùng tập kiểm tra để so sánh mô hình với đối chứng và báo cáo các trường hợp mỗi mô hình xử lý chưa tốt.",
      ],
    ],
    preparation: [
      "Introductory Python, algebra, basic probability, and familiarity with regression are recommended. Local labs specify their Python package requirements.",
      "Nên biết Python nhập môn, đại số, xác suất cơ bản và hồi quy. Bài thực hành chạy trên máy ghi rõ các thư viện Python cần dùng.",
    ],
  },
} satisfies Record<string, Introduction>;

export function formatCourseIntroduction(intro: Introduction, locale: 0 | 1) {
  return [
    intro.summary[locale],
    `### ${locale === 0 ? "What you will study" : "Nội dung khóa học"}\n\n${intro.coverage[locale]}`,
    `### ${locale === 0 ? "Learning outcomes" : "Kết quả học tập"}\n\n${intro.outcomes.map((outcome) => `- ${outcome[locale]}`).join("\n")}`,
    `### ${locale === 0 ? "Before you start" : "Chuẩn bị trước khi học"}\n\n${intro.preparation[locale]}`,
  ].join("\n\n");
}
