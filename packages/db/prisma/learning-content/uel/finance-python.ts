import { decisionTopic as d, moduleBuilder, p } from "./module-kit";
import { financePythonLabs } from "./finance-python-labs";

const chapter = moduleBuilder("finance-python");

const python = chapter(
  "python",
  [
    d(
      "environment",
      p(
        "Interpreters and notebook kernels",
        "Trình thông dịch và nhân notebook",
      ),
      p(
        "A Python interpreter runs the program. A notebook kernel runs submitted cells in one interpreter, with its own packages and retained state.",
        "Trình thông dịch Python chạy chương trình. Nhân notebook chạy các ô bằng một trình thông dịch, có thư viện và trạng thái riêng.",
      ),
      p(
        "Use a project virtual environment and install dependencies through its interpreter. Record Python and package versions, use explicit inputs, then restart the kernel and run in order.",
        "Dùng môi trường ảo riêng cho dự án và cài thư viện qua trình thông dịch của nó. Ghi phiên bản Python và thư viện, nêu đầu vào rõ ràng, rồi khởi động lại nhân và chạy theo thứ tự.",
      ),
      p(
        "A script starts with import pandas. The terminal imports it but a notebook cannot. Printing sys.executable in both places reveals distinct interpreters, so copying the same script does not reproduce the environment.",
        "Mã mở đầu bằng import pandas. Terminal nhập được nhưng notebook không. In sys.executable ở hai nơi cho thấy hai trình khác nhau; sao chép mã không tái lập được môi trường.",
      ),
      p(
        "Installing a package into one environment does not change another kernel. A successful rerun can also mask stale variables until the kernel is restarted.",
        "Cài thư viện vào một môi trường không đổi nhân khác. Chạy lại thành công cũng có thể che biến cũ cho đến khi khởi động lại nhân.",
      ),
      p(
        "A colleague shares a valuation notebook whose last cell runs only when they have executed a hidden scratch cell first.",
        "Đồng nghiệp chia sẻ notebook định giá mà ô cuối chỉ chạy nếu đã chạy một ô nháp ẩn trước.",
      ),
      p(
        "Declare every input and use a clean-run check in the intended environment.",
        "Khai báo mọi đầu vào và kiểm tra chạy sạch trong môi trường dự kiến.",
      ),
      p(
        "Copy the final results into the output cell and keep the hidden state.",
        "Chép kết quả cuối vào ô đầu ra và giữ trạng thái ẩn.",
      ),
      p(
        "Record sys.executable and dependency versions; reproduce the result from a fresh kernel without manual intermediate edits.",
        "Ghi sys.executable và phiên bản thư viện; tái lập kết quả từ nhân mới mà không chỉnh tay giữa chừng.",
      ),
    ),
    d(
      "money-types",
      p("Numbers, rates and money units", "Kiểu số, tỷ lệ và đơn vị tiền"),
      p(
        "A variable binds a name to an object. Integer counts, binary floating-point rates and decimal accounting values have different purposes.",
        "Biến liên kết tên với đối tượng. Số đếm nguyên, tỷ lệ dấu phẩy động nhị phân và giá trị kế toán thập phân có mục đích khác.",
      ),
      p(
        "Keep integer minor units for exact whole-unit amounts or use Decimal from text when exact decimal representations matter. Convert 6% to 0.06 at the formula boundary.",
        "Giữ tiền nguyên theo đơn vị nhỏ nhất hoặc tạo Decimal từ chữ khi cần giá trị thập phân chính xác. Đổi 6% thành 0,06 ở biên công thức.",
      ),
      p(
        "At 2.5% interest on 100,000 VND, interest is 2,500 VND. Multiplying by 2.5 instead computes 250,000 VND because the percent scale was never removed.",
        "Lãi 2,5% trên 100.000 đồng là 2.500 đồng. Nhân với 2,5 cho 250.000 đồng vì chưa bỏ thang phần trăm.",
      ),
      p(
        "Even with Decimal, rounding conventions depend on the contract. Round at the required step rather than trusting default formatting.",
        "Ngay cả với Decimal, quy tắc làm tròn phụ thuộc hợp đồng. Làm tròn đúng bước thay vì tin định dạng mặc định.",
      ),
      p(
        "One feed stores fees in VND and another stores fees in thousands of VND; both columns are numeric.",
        "Một nguồn lưu phí theo đồng, nguồn khác theo nghìn đồng; cả hai cột đều là số.",
      ),
      p(
        "Document units, convert explicitly, and compare totals in one common unit.",
        "Ghi đơn vị, quy đổi rõ ràng rồi so tổng ở cùng đơn vị.",
      ),
      p(
        "Concatenate the columns without conversion because their Python types match.",
        "Ghép các cột không đổi đơn vị vì kiểu Python giống nhau.",
      ),
      p(
        "Trace at least one line from each source and reconcile the converted report with the source totals.",
        "Đối chiếu ít nhất một dòng mỗi nguồn và kiểm tổng báo cáo sau đổi đơn vị với tổng gốc.",
      ),
    ),
    d(
      "operators",
      p(
        "Operators and business-rule boundaries",
        "Toán tử và điểm biên nghiệp vụ",
      ),
      p(
        "Arithmetic builds quantities, comparisons return booleans, and and/or/not combine predicates. Membership in checks whether a value occurs in a container.",
        "Toán tử số học tạo đại lượng, so sánh trả logic, and/or/not kết hợp điều kiện. Toán tử in kiểm tra giá trị có thuộc tập chứa.",
      ),
      p(
        "Translate the business condition into explicit predicates. Test values just below, at and above a boundary, plus missing and invalid records.",
        "Chuyển điều kiện nghiệp vụ thành biểu thức rõ ràng. Kiểm giá trị ngay dưới, bằng và trên ngưỡng cùng bản ghi thiếu hoặc sai.",
      ),
      p(
        "A fee waiver applies only to an active account with amount >= 500_000. At exactly 500,000 VND, an inactive account still does not qualify.",
        "Miễn phí chỉ cho tài khoản hoạt động với số tiền >= 500_000. Đúng 500.000 đồng, tài khoản không hoạt động vẫn không đủ.",
      ),
      p(
        "Zero is falsy but can be a valid observation. A missing value is not interchangeable with zero, an empty category or an unchecked flag.",
        "Số 0 cho logic sai nhưng có thể là quan sát hợp lệ. Giá trị thiếu không đồng nghĩa 0, nhóm trống hay cờ chưa kiểm.",
      ),
      p(
        "A rule uses if balance to decide whether a balance was supplied, and silently skips genuine zero balances.",
        "Quy tắc dùng if balance để quyết định có số dư và vô tình bỏ số dư 0 thật.",
      ),
      p(
        "Use an explicit missing-value check before applying separate numeric rules.",
        "Kiểm giá trị thiếu tường minh trước khi áp điều kiện số riêng.",
      ),
      p(
        "Replace zero balances by a small positive amount to make the conditional run.",
        "Đổi số dư 0 thành số dương nhỏ để điều kiện chạy.",
      ),
      p(
        "Show expected results for None, zero and the waiver threshold as distinct cases.",
        "Nêu kết quả dự kiến với None, số 0 và ngưỡng miễn phí như ba trường hợp riêng.",
      ),
    ),
    d(
      "loops",
      p("Collections and ledger iteration", "Tập hợp và duyệt sổ giao dịch"),
      p(
        "A list preserves order, a tuple records a fixed group of values, a dictionary maps keys to values, and a set stores distinct elements.",
        "Danh sách giữ thứ tự, tuple lưu nhóm giá trị cố định, từ điển ánh xạ khóa, tập hợp chứa phần tử duy nhất.",
      ),
      p(
        "Iterate records without mutating their source collection. Use tuple keys such as (account, month) for grouping and a set to detect repeated transaction IDs.",
        "Duyệt bản ghi mà không sửa tập nguồn. Dùng khóa tuple như (tài khoản, tháng) để nhóm và set để phát hiện mã giao dịch lặp.",
      ),
      p(
        "Two unique payments of 80,000 VND must both count, even if their amounts match. A repeated transaction identifier from an import retry should be flagged separately.",
        "Hai khoản trả 80.000 đồng có mã riêng phải cùng được tính dù giá trị giống. Mã lặp khi nhập lại cần được đánh dấu riêng.",
      ),
      p(
        "A dict assignment at a repeated key replaces the old value unless the code explicitly accumulates. A set of amounts drops genuine equal-valued events.",
        "Gán lại khóa dict thay giá trị cũ trừ khi cộng dồn rõ ràng. Set theo số tiền làm mất giao dịch khác nhau có cùng giá trị.",
      ),
      p(
        "A summary grouped by account retains only the last transaction; management wants the total and count.",
        "Bảng nhóm theo tài khoản chỉ giữ giao dịch cuối; quản lý muốn tổng và số lượng.",
      ),
      p(
        "Accumulate amount and count per account and track the transaction ID separately.",
        "Cộng dồn số tiền và số lượt theo tài khoản, theo dõi mã giao dịch riêng.",
      ),
      p(
        "Use a dict of account to last value and call its length the transaction count.",
        "Dùng dict từ tài khoản đến giá trị cuối và gọi độ dài là số giao dịch.",
      ),
      p(
        "Verify conservation of totals after deduplication and test a case with two equal amounts but different IDs.",
        "Kiểm tổng trước và sau khử trùng rồi thử hai khoản bằng nhau nhưng khác mã.",
      ),
    ),
  ],
  [
    p(
      "A mock collections report mixes percentage fields and two currency units. A rerun from a fresh interpreter changes the reported totals.",
      "Báo cáo thu nợ mô phỏng trộn trường phần trăm và hai đơn vị tiền. Chạy bằng trình thông dịch mới làm đổi tổng báo.",
    ),
    p(
      "Write a data and environment contract, then trace fees and net cash on three boundary records before aggregating.",
      "Lập hợp đồng dữ liệu và môi trường, rồi lần theo phí và tiền ròng trên ba bản ghi biên trước khi gộp.",
    ),
    p(
      "Show a clean rerun, explicit percent and currency conversions, and distinct cases for valid zero, missing, and an exact threshold.",
      "Thể hiện chạy sạch, đổi tỷ lệ và tiền rõ ràng, tách trường hợp 0 hợp lệ, thiếu và đúng ngưỡng.",
    ),
  ],
  {
    name: p(
      "Net proceeds after proportional and fixed fees",
      "Tiền ròng sau phí tỷ lệ và phí cố định",
    ),
    definition: p(
      "Net proceeds are the gross sale amount less both fees. All money inputs are measured in thousand VND.",
      "Tiền thu ròng bằng doanh số gộp trừ hai loại phí. Mọi biến tiền đều tính nghìn đồng.",
    ),
    labels: [
      p("Gross amount (thousand VND)", "Tiền gộp (nghìn đồng)"),
      p("Fee rate (%)", "Tỷ lệ phí (%)"),
      p("Fixed fee (thousand VND)", "Phí cố định (nghìn đồng)"),
      p("Net proceeds (thousand VND)", "Tiền ròng (nghìn đồng)"),
    ],
    rule: p(
      "Convert the fee rate to a fraction, multiply by the gross amount, then subtract the proportional charge and fixed fee.",
      "Đổi tỷ lệ phí sang phần số, nhân tiền gộp rồi trừ phí tỷ lệ và phí cố định.",
    ),
    interpretation: p(
      "With the same sale and fixed charge, a larger proportional fee reduces the net amount.",
      "Cùng doanh số và phí cố định, mức phí tỷ lệ lớn hơn làm giảm tiền ròng.",
    ),
    examples: [
      [240, 3, 6],
      [240, 5, 6],
      [315, 2, 5],
    ],
    calculate: (a, b, c) => a * (1 - b / 100) - c,
    samples: (i) => [145 + 7 * i, 1 + (i % 7), 4 + (i % 6)],
    python: "answer = a * (1 - b / 100) - c",
  },
  {
    localLabs: financePythonLabs.python,
    reading: [
      "Python tutorial: virtual environments and packages",
      "https://docs.python.org/3/tutorial/venv.html",
      p(
        "Read the environment creation example and practice checking the interpreter rather than relying on the shell prompt.",
        "Đọc ví dụ tạo môi trường và tập kiểm trình thông dịch thay vì chỉ tin dấu nhắc terminal.",
      ),
    ],
  },
);

const collections = chapter(
  "collections",
  [
    d(
      "temporal-grain",
      p(
        "Cross sections, time series and panels",
        "Dữ liệu chéo, chuỗi thời gian và dữ liệu bảng",
      ),
      p(
        "A cross section measures many entities at one time, a time series follows one quantity over time, and a panel follows multiple entities over multiple periods.",
        "Dữ liệu chéo đo nhiều đối tượng tại một thời điểm, chuỗi thời gian theo một đại lượng qua thời gian, dữ liệu bảng theo nhiều đối tượng qua nhiều kỳ.",
      ),
      p(
        "Declare what one row means and test its key. An annual firm panel should have at most one row per firm and year unless the grain includes another dimension.",
        "Nêu mỗi dòng có nghĩa gì và kiểm khóa. Dữ liệu bảng doanh nghiệp-năm có tối đa một dòng mỗi doanh nghiệp và năm trừ khi còn chiều khác.",
      ),
      p(
        "A balance-sheet snapshot for 60 companies is a cross section; their quarterly balances over eight quarters form a panel. An aggregate market index over the same quarters is one series.",
        "Ảnh chụp bảng cân đối 60 công ty là dữ liệu chéo; số dư theo tám quý của chúng là dữ liệu bảng. Chỉ số thị trường gộp theo các quý là một chuỗi.",
      ),
      p(
        "An unbalanced panel is not automatically wrong. Missing periods can reflect entry, exit or reporting gaps, with different interpretations.",
        "Dữ liệu bảng không cân bằng không tự là sai. Kỳ thiếu có thể do gia nhập, rút lui hoặc lỗi báo, với cách hiểu khác.",
      ),
      p(
        "A company file has one row per firm-date except four duplicated firm-date combinations.",
        "Tệp doanh nghiệp có một dòng mỗi mã-ngày trừ bốn tổ hợp mã-ngày trùng.",
      ),
      p(
        "Audit the composite key and determine whether rows are duplicates or a finer reporting grain.",
        "Kiểm khóa ghép và xác định các dòng là trùng hay thuộc cấp báo cáo chi tiết hơn.",
      ),
      p(
        "Drop duplicate firm names and keep one row per firm regardless of date.",
        "Bỏ tên doanh nghiệp lặp và giữ mỗi doanh nghiệp một dòng bất kể ngày.",
      ),
      p(
        "Compute counts per firm and per period, and preserve verified observations rather than forcing a balanced panel.",
        "Đếm theo doanh nghiệp và kỳ, giữ quan sát đã xác minh không ép thành bảng cân bằng.",
      ),
    ),
    d(
      "structured",
      p(
        "Values, keys and schema in structured data",
        "Giá trị, khóa và lược đồ dữ liệu có cấu trúc",
      ),
      p(
        "Structured data follows an explicit schema of columns, types and constraints. A quoted numeric identifier must remain text when leading zeros carry meaning.",
        "Dữ liệu có cấu trúc theo lược đồ cột, kiểu và ràng buộc. Mã dạng số trong dấu nháy phải giữ là chữ khi số 0 đầu có ý nghĩa.",
      ),
      p(
        "Use a CSV parser for quoted delimiters rather than splitting strings on commas. Set field types and timezone conventions explicitly in loading or validation.",
        "Dùng trình phân tích CSV cho dấu phân cách trong ngoặc thay vì tách bằng dấu phẩy. Chốt kiểu trường và quy ước múi giờ khi nạp hoặc kiểm.",
      ),
      p(
        "A customer name contains a comma and one ID is '0007'. csv.DictReader preserves the field boundaries and lets the analyst keep the original string key.",
        "Tên khách có dấu phẩy và một mã là '0007'. csv.DictReader giữ ranh giới trường và cho giữ khóa chuỗi gốc.",
      ),
      p(
        "Sorting date strings works only with compatible formats and offsets. Record calendar interpretation rather than relying on display order.",
        "Sắp chuỗi ngày chỉ có tác dụng với định dạng và độ lệch múi giờ phù hợp. Ghi cách hiểu lịch thay vì dựa vào thứ tự hiển thị.",
      ),
      p(
        "A flat file with commas inside memo fields has lost half its rows in an ad hoc splitter.",
        "Tệp phẳng có dấu phẩy trong ghi chú làm mất nửa số dòng khi tách thủ công.",
      ),
      p(
        "Parse with csv.DictReader and validate named fields and original record count.",
        "Đọc bằng csv.DictReader rồi kiểm trường theo tên và số bản ghi gốc.",
      ),
      p(
        "Replace all commas with empty strings before importing.",
        "Xóa mọi dấu phẩy trước khi nhập.",
      ),
      p(
        "Confirm column count, date representation, amount type and an unmangled quoted memo.",
        "Xác nhận số cột, cách thể hiện ngày, kiểu tiền và ghi chú có ngoặc còn nguyên.",
      ),
    ),
    d(
      "nested",
      p(
        "Semi-structured JSON and normalization",
        "JSON bán cấu trúc và chuẩn hóa bảng",
      ),
      p(
        "JavaScript Object Notation (JSON) represents nested objects and arrays. Semi-structured files may omit fields or vary shape between rows.",
        "JSON biểu diễn đối tượng và mảng lồng. Tệp bán cấu trúc có thể thiếu trường hoặc đổi hình dạng giữa dòng.",
      ),
      p(
        "Parse with json, verify required keys and type, then normalize nested arrays to a separate child table with parent keys when needed.",
        "Đọc bằng json, kiểm khóa bắt buộc và kiểu, sau đó tách mảng lồng thành bảng con có khóa cha khi cần.",
      ),
      p(
        "A fund document has a name once and three holding objects in a list. Normalizing yields one fund row and three holding rows, not three copies of total fund assets.",
        "Tài liệu quỹ có tên một lần và danh sách ba vị thế. Chuẩn hóa cho một dòng quỹ và ba dòng vị thế, không phải ba bản tổng tài sản quỹ.",
      ),
      p(
        "Missing key, JSON null and empty array are distinct: unknown, explicitly absent and observed empty can imply different checks.",
        "Thiếu khóa, JSON null và mảng rỗng khác nhau: chưa biết, xác nhận vắng và quan sát rỗng có thể đòi kiểm khác nhau.",
      ),
      p(
        "A fee export missing the holdings key is counted as a verified zero-holding fund.",
        "Bản xuất phí thiếu khóa holdings bị tính là quỹ chắc chắn không có vị thế.",
      ),
      p(
        "Distinguish absent, null and empty arrays and inspect the documented meaning.",
        "Tách khóa vắng, null và mảng rỗng rồi xem ý nghĩa trong tài liệu.",
      ),
      p(
        "Coerce all missing and malformed arrays to an empty list during parsing.",
        "Ép mọi mảng thiếu và lỗi về danh sách rỗng khi đọc.",
      ),
      p(
        "Check parent-child row counts, identifier consistency and unexpected schema variants.",
        "Kiểm số dòng cha-con, tính nhất quán mã và biến thể lược đồ bất ngờ.",
      ),
    ),
    d(
      "text-source",
      p("Unstructured sources and provenance", "Nguồn phi cấu trúc và xuất xứ"),
      p(
        "Unstructured material such as policy notes has no fixed row-field schema; extracting a number requires evidence of its meaning and units.",
        "Tài liệu phi cấu trúc như ghi chú chính sách không có dòng-cột cố định; trích số cần bằng chứng ý nghĩa và đơn vị.",
      ),
      p(
        "Use authorized sources, keep the document date and section, and record whether a value was measured, reported, or interpreted. Review ambiguous fields manually.",
        "Dùng nguồn được phép, giữ ngày và mục, ghi giá trị đo được, báo cáo hay suy diễn. Rà thủ công trường mơ hồ.",
      ),
      p(
        "A note says 'the portfolio fee may decline to 1% next year.' It does not establish a realized fee of 1% this year.",
        "Ghi chú nói 'phí danh mục có thể giảm còn 1% năm sau'. Chưa chứng minh phí thực hiện kỳ này là 1%.",
      ),
      p(
        "A text field may contain personal or restricted information. Do not add it to an unrestricted financial dataset simply because it is technically readable.",
        "Trường văn bản có thể có thông tin cá nhân hoặc hạn chế. Không đưa vào dữ liệu tài chính không hạn chế chỉ vì đọc được.",
      ),
      p(
        "A proposed historical features table extracts numerical targets from dated management notes without marking forecasts.",
        "Bảng đặc trưng lịch sử định trích mục tiêu số từ ghi chú có ngày mà không đánh dấu dự báo.",
      ),
      p(
        "Store forecasts separately from actual outcomes and preserve provenance and publication cutoff.",
        "Lưu dự báo riêng kết quả thực tế, giữ nguồn gốc và mốc công bố.",
      ),
      p(
        "Use every extracted number as a realized outcome in its publication month.",
        "Dùng mọi số trích như kết quả thực hiện trong tháng công bố.",
      ),
      p(
        "Review the original sentence, units and allowed use for uncertain rows, and identify what was known at the forecast date.",
        "Rà câu gốc, đơn vị và quyền sử dụng của dòng chưa chắc, và xác định thông tin đã biết tại ngày dự báo.",
      ),
    ),
  ],
  [
    p(
      "A mock analyst combines a dated price series, a single cross-sectional rating table, and nested holding records from quarterly reports.",
      "Nhà phân tích mô phỏng ghép chuỗi giá có ngày, bảng xếp hạng chéo một kỳ và bản ghi vị thế lồng từ báo cáo quý.",
    ),
    p(
      "Draw a table-level model with one grain and key per source. Explain which observations can be combined for a dated portfolio snapshot.",
      "Vẽ mô hình mức bảng với một cấp và khóa mỗi nguồn. Giải thích quan sát nào ghép được vào ảnh chụp danh mục có ngày.",
    ),
    p(
      "Keep source timestamps and unique keys, distinguish genuinely empty records from unknown data, and count duplicate and missing combinations separately.",
      "Giữ mốc nguồn và khóa duy nhất, tách bản ghi thật sự rỗng khỏi chưa biết, đếm tổ hợp trùng và thiếu riêng.",
    ),
  ],
  {
    name: p(
      "Coverage of a financial panel",
      "Độ phủ của dữ liệu bảng tài chính",
    ),
    definition: p(
      "Panel coverage is the share of expected entity-period combinations that are observed, after resolving duplicates.",
      "Độ phủ bảng là tỷ lệ tổ hợp đối tượng-kỳ dự kiến có quan sát sau xử lý trùng.",
    ),
    labels: [
      p("Active entities", "Đối tượng hoạt động"),
      p("Expected periods per entity", "Số kỳ dự kiến mỗi đối tượng"),
      p(
        "Unique observed entity-periods",
        "Tổ hợp đối tượng-kỳ duy nhất đã thấy",
      ),
      p("Coverage (%)", "Độ phủ (%)"),
    ],
    rule: p(
      "Divide unique observed combinations by entities times expected periods, then multiply by 100. This miniature case uses a common reporting window for all entities.",
      "Chia số tổ hợp duy nhất đã thấy cho số đối tượng nhân số kỳ dự kiến rồi nhân 100. Giả định mọi đối tượng cùng cửa sổ báo cáo.",
    ),
    interpretation: p(
      "Low coverage calls for a missingness audit, not automatic filling with zero. Check which entities or dates are absent.",
      "Độ phủ thấp cần kiểm lý do thiếu, không tự điền 0. Xem đối tượng hoặc ngày nào vắng.",
    ),
    examples: [
      [12, 4, 42],
      [12, 4, 36],
      [15, 6, 73],
    ],
    calculate: (a, b, c) => (100 * c) / (a * b),
    samples: (i) => [15 + i, 6 + (i % 3), 67 + 4 * i],
    python: "answer = 100 * c / (a * b)",
  },
  { localLabs: financePythonLabs.collections },
);

const numpy = chapter(
  "numpy",
  [
    d(
      "ndarray",
      p("Array creation, dtype and indexing", "Tạo mảng, dtype và chỉ mục"),
      p(
        "A NumPy ndarray holds data of one dtype and a shape. A one-dimensional array of n prices has shape (n,), not (n,1).",
        "ndarray NumPy giữ dữ liệu một kiểu dtype và một hình dạng. Mảng n mức giá một chiều có shape (n,), không phải (n,1).",
      ),
      p(
        "Create an array with np.array and an explicit dtype when amount precision matters. Inspect shape and dtype before indexing, updating or calculating.",
        "Tạo bằng np.array và chỉ kiểu rõ ràng khi độ chính xác tiền quan trọng. Kiểm shape, dtype trước khi truy xuất, cập nhật hoặc tính.",
      ),
      p(
        "If prices = np.array([100, 105, 102], dtype=float), prices[0] is the first price and prices[-1] is the last. prices[1:] includes exactly two later prices.",
        "Nếu prices = np.array([100, 105, 102], dtype=float), prices[0] là giá đầu và prices[-1] là giá cuối. prices[1:] có đúng hai giá sau.",
      ),
      p(
        "An integer array can truncate fractional values on assignment. A mixed numeric/text initializer can produce a string array instead of numeric storage.",
        "Mảng nguyên có thể cắt phần lẻ khi gán. Tạo từ số lẫn chữ có thể sinh mảng chuỗi thay vì số.",
      ),
      p(
        "A return assigned into an integer array displays as zero.",
        "Tỷ suất gán vào mảng nguyên hiển thị thành 0.",
      ),
      p(
        "Use a dtype suitable for fractional returns and verify the resulting values, leaving integer monetary amounts in a separate data object.",
        "Dùng dtype phù hợp tỷ suất lẻ và kiểm giá trị; lưu tiền nguyên riêng.",
      ),
      p(
        "Multiply every return by a thousand without explaining their new units.",
        "Nhân mọi tỷ suất với một nghìn mà không giải thích đơn vị mới.",
      ),
      p(
        "Check type and shape explicitly, and print a small non-integer example before applying the transformation in bulk.",
        "Kiểm kiểu và hình dạng tường minh, in ví dụ lẻ nhỏ trước khi áp dụng hàng loạt.",
      ),
    ),
    d(
      "axes",
      p(
        "Axes, multidimensional arrays and broadcasting",
        "Trục, mảng nhiều chiều và broadcasting",
      ),
      p(
        "Axes locate dimensions, not their financial meaning. Broadcasting aligns shapes from the right, accepting equal dimensions or size one.",
        "Trục chỉ chiều, không tự nói nghĩa tài chính. Broadcasting căn shape từ phải; chiều phải bằng nhau hoặc có kích thước một.",
      ),
      p(
        "Write the axes and units before each operation. For a date-by-asset matrix, subtract a feature-by-asset vector across dates, and reduce axis 0 for per-asset summaries.",
        "Ghi trục và đơn vị trước mỗi phép. Với ma trận ngày-tài sản, trừ vectơ theo tài sản trên các ngày và tổng hợp trục 0 cho mỗi tài sản.",
      ),
      p(
        "A 3 × 2 return matrix times a length-two weight vector scales columns. Summing along axis 1 then gives one portfolio return per date.",
        "Ma trận tỷ suất 3 × 2 nhân vectơ hai trọng số làm đổi từng cột. Cộng theo trục 1 cho một tỷ suất danh mục mỗi ngày.",
      ),
      p(
        "A square fixture can allow a transposition bug to pass a shape check. Include fixtures with different numbers of dates and assets.",
        "Bộ thử vuông có thể làm lỗi chuyển vị vượt kiểm shape. Dùng bộ có số ngày và tài sản khác nhau.",
      ),
      p(
        "Your first test has two dates and two assets, and an incorrect axis still returns two values.",
        "Bộ thử đầu có hai ngày và hai tài sản, nên trục sai vẫn trả hai giá trị.",
      ),
      p(
        "Use a rectangular case, label axes, and verify a date-level result by hand.",
        "Dùng bộ chữ nhật, ghi trục và kiểm tính tay một ngày.",
      ),
      p(
        "Trust the array shape alone because it has two rows and two columns.",
        "Chỉ tin shape vì mảng có hai dòng và hai cột.",
      ),
      p(
        "Check vector length, meaning and weight order against the sorted asset labels before computing the weighted result.",
        "Kiểm độ dài, ý nghĩa và thứ tự trọng số so với nhãn tài sản đã sắp trước khi tính.",
      ),
    ),
    d(
      "views",
      p("Slices, copies and reshaping", "Cắt lát, sao chép và đổi dạng"),
      p(
        "A view can access the same underlying buffer as the original array. A copy owns separate data. A reshape changes the layout interpretation without necessarily copying.",
        "View có thể dùng cùng vùng lưu với mảng gốc. Bản sao có dữ liệu riêng. Reshape đổi cách hiểu bố cục mà không nhất thiết sao chép.",
      ),
      p(
        "Treat a simple slice as potentially shared and call copy() before scenario updates. Use reshape only when total element count and ordering match the new axes.",
        "Coi lát cắt đơn có thể dùng chung dữ liệu và gọi copy() trước khi sửa kịch bản. Chỉ reshape nếu tổng số phần tử và thứ tự khớp chiều mới.",
      ),
      p(
        "When scenario = returns[:, 0] is a basic slice, changing scenario[0] can change returns[0,0]. Creating a copy first protects the reference path.",
        "Khi scenario = returns[:, 0] là lát cắt cơ bản, sửa scenario[0] có thể đổi returns[0,0]. Sao chép trước bảo vệ đường gốc.",
      ),
      p(
        "The number of elements can match while date and asset ordering is wrong. A reshape is not a join or a transpose.",
        "Số phần tử có thể khớp nhưng thứ tự ngày và tài sản sai. Reshape không phải nối hay chuyển vị.",
      ),
      p(
        "A stress test is run twice and the second result is lower even when the stress input is unchanged.",
        "Chạy kiểm tra sốc hai lần và lần hai thấp hơn dù đầu vào sốc không đổi.",
      ),
      p(
        "Check for in-place mutation of a view and copy the baseline data before applying the shock.",
        "Kiểm sửa tại chỗ trên view rồi sao dữ liệu chuẩn trước khi áp sốc.",
      ),
      p(
        "Accept the second run as the correct stress because it is newer.",
        "Coi lần sau là đúng vì chạy sau.",
      ),
      p(
        "Keep an unchanged fixture and compare baseline values before and after running the scenario.",
        "Giữ bộ mẫu bất biến và so đường chuẩn trước và sau chạy kịch bản.",
      ),
    ),
    d(
      "vector-returns",
      p(
        "Vectorized returns and missing prices",
        "Tỷ suất vectơ hóa và giá thiếu",
      ),
      p(
        "Vectorization applies an array expression to all aligned values. Simple returns are successive price ratios minus one; a missing pair is not evidence of a zero return.",
        "Vectơ hóa áp biểu thức mảng cho mọi giá trị đã căn. Tỷ suất đơn là tỷ số giá liên tiếp trừ một; cặp thiếu không chứng minh tỷ suất 0.",
      ),
      p(
        "Use prices[1:] / prices[:-1] - 1 only after verifying ordered, aligned and valid positive prices. Keep a mask to report invalid pairs.",
        "Dùng prices[1:] / prices[:-1] - 1 chỉ sau khi kiểm giá dương hợp lệ, đúng thứ tự và đã căn. Giữ mặt nạ để báo cặp lỗi.",
      ),
      p(
        "In a matrix of prices on day rows, P[1:, :] and P[:-1, :] compare adjacent days for the same columns. A missing Wednesday price makes neighboring daily returns incomplete.",
        "Với ma trận giá dòng ngày, P[1:, :] và P[:-1, :] so ngày liền kề trên cùng cột. Thiếu giá thứ tư làm tỷ suất ngày liền kề không đầy đủ.",
      ),
      p(
        "Using a nan-aware reducer changes the denominator. Report included rows and check whether missingness is concentrated in one asset.",
        "Hàm tổng hợp bỏ nan đổi mẫu số. Báo số dòng dùng và kiểm thiếu tập trung vào một tài sản hay không.",
      ),
      p(
        "A nine-price series contains one unobserved price in the middle. A calculation reports eight returns, including two zeros.",
        "Chuỗi chín giá có một giá ở giữa chưa quan sát. Phép tính báo tám tỷ suất, trong đó hai bằng 0.",
      ),
      p(
        "Mark the two undefined daily comparisons, and report the observed denominator separately.",
        "Đánh dấu hai so sánh ngày không xác định và báo riêng mẫu số đã quan sát.",
      ),
      p(
        "Replace all missing prices with the average price and describe the returns as observed.",
        "Điền mọi giá thiếu bằng giá trung bình rồi gọi tỷ suất là đã quan sát.",
      ),
      p(
        "Verify the valid-pair mask and compare one positive and one negative return manually.",
        "Kiểm mặt nạ cặp hợp lệ và đối chiếu tay một tỷ suất dương và một tỷ suất âm.",
      ),
    ),
  ],
  [
    p(
      "A two-asset return array is used for portfolio summaries. The weight vector came from a differently ordered sheet, and a stress slice mutates the baseline.",
      "Mảng tỷ suất hai tài sản dùng tổng hợp danh mục. Vectơ trọng số từ bảng thứ tự khác và lát sốc sửa đường gốc.",
    ),
    p(
      "Build an explicit axis contract, reindex the weights, verify a numeric row, and test that a stress run leaves the original data intact.",
      "Lập hợp đồng trục, sắp lại trọng số theo nhãn, đối chiếu một dòng số và kiểm chạy sốc không sửa dữ liệu gốc.",
    ),
    p(
      "Use three dates and two assets, verify shape and units, compare one weighted row to a hand calculation, and keep snapshots unchanged.",
      "Dùng ba ngày và hai tài sản, kiểm shape và đơn vị, so một dòng có trọng số với tính tay và giữ bản gốc.",
    ),
  ],
  {
    name: p("Weighted two-asset return", "Tỷ suất có trọng số của hai tài sản"),
    definition: p(
      "The portfolio holds only two assets. The weight of B is one minus the weight of A, and both returns are for the same period.",
      "Danh mục chỉ giữ hai tài sản. Trọng số B bằng một trừ trọng số A, hai tỷ suất cùng kỳ.",
    ),
    labels: [
      p("Return A (%)", "Tỷ suất A (%)"),
      p("Return B (%)", "Tỷ suất B (%)"),
      p("Weight on A (%)", "Trọng số A (%)"),
      p("Portfolio return (%)", "Tỷ suất danh mục (%)"),
    ],
    rule: p(
      "Divide the A weight by 100. Multiply each return by its corresponding weight and add. Returns retain percentage units.",
      "Chia trọng số A cho 100. Nhân mỗi tỷ suất với trọng số tương ứng rồi cộng. Kết quả vẫn tính phần trăm.",
    ),
    interpretation: p(
      "With nonnegative weights summing to one, the result lies between the two asset returns.",
      "Với hai trọng số không âm có tổng bằng một, kết quả nằm giữa hai tỷ suất.",
    ),
    examples: [
      [8, -2, 60],
      [8, -2, 30],
      [-4, 6, 75],
    ],
    calculate: (a, b, c) => (a * c + b * (100 - c)) / 100,
    samples: (i) => [2 + i, -(i % 11), 20 + (i % 67)],
    python: "answer = (a * c + b * (100 - c)) / 100",
  },
  {
    localLabs: financePythonLabs.numpy,
    reading: [
      "NumPy fundamentals: broadcasting, indexing, copies and views",
      "https://numpy.org/doc/stable/user/basics.html",
      p(
        "Read the rules for right-aligned broadcasting and check when a basic slice is a view.",
        "Đọc quy tắc broadcasting căn phải và xem khi nào lát cắt cơ bản là view.",
      ),
    ],
  },
);

const pandas = chapter(
  "pandas",
  [
    d(
      "series-index",
      p(
        "Series labels and DataFrame axes",
        "Nhãn Series và các trục DataFrame",
      ),
      p(
        "A Series pairs values with an index; a DataFrame organizes columns sharing a row index. Arithmetic aligns labels, not necessarily input positions.",
        "Series ghép giá trị với chỉ mục; DataFrame chứa cột chung chỉ mục dòng. Phép số căn nhãn, không nhất thiết theo vị trí đầu vào.",
      ),
      p(
        "Use .loc for labels and .iloc for positions. Check index uniqueness before arithmetic or reindexing, and inspect indices after filtering.",
        "Dùng .loc theo nhãn và .iloc theo vị trí. Kiểm chỉ mục duy nhất trước khi tính hoặc reindex, xem chỉ mục sau lọc.",
      ),
      p(
        "Returns labeled A and B multiplied by weights labeled B and A are matched by name. Converting both with to_numpy() discards labels and changes the result if the order differs.",
        "Tỷ suất nhãn A, B nhân trọng số nhãn B, A được ghép theo tên. Đổi cả hai bằng to_numpy() mất nhãn và đổi kết quả nếu thứ tự khác.",
      ),
      p(
        "Alignment can introduce missing results when only one side has a label. A unique integer index after filtering is not necessarily consecutive.",
        "Căn nhãn có thể tạo kết quả thiếu nếu nhãn chỉ ở một phía. Chỉ mục nguyên duy nhất sau lọc không nhất thiết liên tiếp.",
      ),
      p(
        "Two asset Series have their labels in opposite order. An analyst proposes multiplication of the arrays produced by .values.",
        "Hai Series tài sản có nhãn thứ tự ngược. Nhà phân tích đề xuất nhân hai mảng từ .values.",
      ),
      p(
        "Check the asset sets and multiply by label, or explicitly align before positional multiplication.",
        "Kiểm tập mã và nhân theo nhãn hoặc căn rõ trước khi nhân theo vị trí.",
      ),
      p(
        "Assume the same lengths imply the same order.",
        "Giả định độ dài bằng nhau nghĩa là cùng thứ tự.",
      ),
      p(
        "Reconcile a named asset's contribution against the original labeled return and weight.",
        "Đối chiếu đóng góp của một mã cụ thể với tỷ suất và trọng số gốc theo nhãn.",
      ),
    ),
    d(
      "load-join",
      p(
        "Load and join financial records safely",
        "Nạp và nối bản ghi tài chính đúng cách",
      ),
      p(
        "A join combines tables using declared keys. Cardinality describes whether each key is unique or repeated on either side.",
        "Phép nối ghép bảng theo khóa khai báo. Lực lượng quan hệ mô tả khóa duy nhất hay lặp ở mỗi phía.",
      ),
      p(
        "Read CSV with known types and parse dates explicitly. Join with validate and indicator where useful; audit null keys and unmatched records before aggregating.",
        "Đọc CSV với kiểu đã biết và phân tích ngày tường minh. Nối với validate, indicator khi cần; kiểm khóa null và dòng không khớp trước tổng hợp.",
      ),
      p(
        "Joining a transaction table to a single asset reference row is many-to-one. Two reference rows for the same asset would duplicate each matching transaction.",
        "Nối bảng giao dịch với một dòng tham chiếu mỗi tài sản là nhiều-một. Hai dòng tham chiếu cùng mã sẽ nhân đôi mỗi giao dịch khớp.",
      ),
      p(
        "pandas can match missing keys on both sides; this is not the usual null join behavior in SQL. Check null keys separately.",
        "pandas có thể ghép khóa thiếu hai phía; không giống xử lý null thường gặp trong SQL. Kiểm khóa thiếu riêng.",
      ),
      p(
        "A join inflates total exposure and there are null codes in both inputs.",
        "Phép nối làm phình tổng phơi nhiễm và hai đầu vào đều có mã null.",
      ),
      p(
        "Audit nulls and reference duplicates, declare the intended many-to-one join and reconcile totals.",
        "Kiểm null và tham chiếu trùng, khai báo nối nhiều-một dự kiến và đối chiếu tổng.",
      ),
      p(
        "Drop duplicates after aggregating and assume the exposure total is fixed.",
        "Bỏ trùng sau tổng hợp và giả định đã sửa được tổng phơi nhiễm.",
      ),
      p(
        "Compare row counts, unmatched labels and pre/post-join amounts by group.",
        "So số dòng, nhãn không khớp và số tiền trước/sau nối theo nhóm.",
      ),
    ),
    d(
      "nulls",
      p(
        "Missing values and aggregation denominators",
        "Giá trị thiếu và mẫu số tổng hợp",
      ),
      p(
        "Missing data records an unobserved field, not zero. In pandas, reductions can skip missing values, while size counts rows and count counts nonmissing values.",
        "Dữ liệu thiếu là trường chưa quan sát, không phải 0. Trong pandas, phép tổng hợp có thể bỏ giá trị thiếu; size đếm mọi dòng, count đếm giá trị đã có.",
      ),
      p(
        "Compare isna() rates by date and segment. For totals use min_count where absence of all values should remain missing; show observed counts alongside means.",
        "So tỷ lệ isna() theo ngày và nhóm. Với tổng, dùng min_count nơi tất cả thiếu phải giữ thiếu; báo số quan sát cùng trung bình.",
      ),
      p(
        "Fees [10, NA, 20] have a mean of 15 for two observed rows. Dividing the observed total by three assumes the missing row represents zero.",
        "Phí [10, NA, 20] có trung bình 15 trên hai dòng quan sát. Chia tổng đã biết cho ba giả định dòng thiếu bằng 0.",
      ),
      p(
        "Filling prices forward can create artificial zero returns and transfer a change into a later period. Justify any interpolation and keep an observed-data flag.",
        "Điền giá trước sang sau có thể tạo tỷ suất 0 giả và dời thay đổi sang kỳ sau. Giải thích mọi nội suy và giữ cờ dữ liệu quan sát.",
      ),
      p(
        "A segment has four rows, all fees missing. A sum of zero appears on the report.",
        "Nhóm có bốn dòng, mọi phí đều thiếu. Báo cáo hiện tổng bằng 0.",
      ),
      p(
        "Set a minimum observed count and flag the reported sum as unavailable for that segment.",
        "Đặt số quan sát tối thiểu và đánh dấu tổng báo chưa có cho nhóm.",
      ),
      p(
        "Treat the segment as confirmed fee-free because its default sum is zero.",
        "Coi nhóm chắc chắn miễn phí vì tổng mặc định bằng 0.",
      ),
      p(
        "Show group size, observed count and data availability note, and verify calculations under zero and missing fixtures.",
        "Hiện số dòng, số quan sát, ghi chú khả dụng và kiểm trường hợp 0 thật, thiếu.",
      ),
    ),
    d(
      "pivot-group",
      p("Group, reshape and reconcile", "Phân nhóm, đổi dạng và đối chiếu"),
      p(
        "Groupby splits rows by keys, applies reductions and combines results. Pivot reshapes an axis into columns; aggregating pivots need a declared summary rule.",
        "Groupby tách theo khóa, tổng hợp rồi ghép kết quả. Pivot đổi một chiều thành cột; pivot có tổng hợp cần quy tắc đã nêu.",
      ),
      p(
        "Confirm whether count, sum, mean or weighted mean answers the question. Use tidy long data for plots and keep missing and no-activity cases distinct.",
        "Xác nhận đếm, tổng, trung bình hay trung bình có trọng số trả lời câu hỏi. Dùng dữ liệu dài gọn để vẽ và tách thiếu khỏi không hoạt động.",
      ),
      p(
        "At branch A, 6 of 20 applications are approved; at B, 10 of 100. Averaging the ratios gives 20%, while pooled approval equals 16/120 or 13.33%.",
        "A duyệt 6/20 hồ sơ; B duyệt 10/100. Trung bình hai tỷ lệ là 20%, còn tỷ lệ gộp 16/120 hay 13,33%.",
      ),
      p(
        "Pivot can fail on duplicate keys. Pivot_table can aggregate them but should not substitute for fixing unexpected duplicates.",
        "Pivot có thể lỗi khi khóa trùng. Pivot_table tổng hợp được nhưng không thay kiểm lại trùng bất ngờ.",
      ),
      p(
        "Reporting asks for overall conversion. Branch counts differ by an order of magnitude.",
        "Báo cáo hỏi chuyển đổi chung. Số lượt theo chi nhánh chênh một bậc độ lớn.",
      ),
      p(
        "Sum numerators and denominators over the intended population before dividing.",
        "Cộng tử và mẫu trên tổng thể cần xét rồi mới chia.",
      ),
      p(
        "Average branch percentages equally regardless of record counts.",
        "Trung bình phần trăm nhóm như nhau bất kể số bản ghi.",
      ),
      p(
        "Reconstruct the overall result from underlying counts and show counts next to the published ratios.",
        "Tính lại kết quả chung từ số gốc và hiện số đếm cạnh tỷ lệ công bố.",
      ),
    ),
  ],
  [
    p(
      "A mock cash pipeline joins transactions to a reference table and reports fees by branch. A missing branch fee and duplicate reference row both arrived this month.",
      "Quy trình tiền mô phỏng nối giao dịch với tham chiếu và báo phí theo chi nhánh. Tháng này có phí một nhánh thiếu và một dòng tham chiếu trùng.",
    ),
    p(
      "Design a typed data load, a checked join and a summary showing denominators and missingness; explain how an outer audit would reveal unmatched codes.",
      "Thiết kế nạp đúng kiểu, nối có kiểm và tóm tắt có mẫu số, giá trị thiếu; giải thích kiểm nối ngoài phát hiện mã không khớp.",
    ),
    p(
      "Reconcile unique keys and monetary totals, distinguish no fee from no observation, and report how many records each statistic represents.",
      "Đối chiếu khóa duy nhất và tổng tiền, tách miễn phí khỏi không quan sát, và nêu mỗi thống kê đại diện bao nhiêu dòng.",
    ),
  ],
  {
    name: p(
      "Mean fee after separating missing rows",
      "Phí trung bình sau khi tách dòng thiếu",
    ),
    definition: p(
      "The numerator is the sum of observed fees; it includes valid zeros. The denominator must exclude only rows without an observed fee.",
      "Tử số là tổng phí quan sát, gồm số 0 hợp lệ. Mẫu số chỉ loại dòng không quan sát được phí.",
    ),
    labels: [
      p("Observed fee total (thousand VND)", "Tổng phí quan sát (nghìn đồng)"),
      p("Total rows", "Tổng số dòng"),
      p("Rows with missing fees", "Dòng thiếu phí"),
      p(
        "Mean observed fee (thousand VND)",
        "Phí quan sát trung bình (nghìn đồng)",
      ),
    ],
    rule: p(
      "Subtract missing-fee rows from all rows, then divide the observed sum by this strictly positive count.",
      "Trừ dòng thiếu phí khỏi số dòng, rồi chia tổng quan sát cho số dương còn lại.",
    ),
    interpretation: p(
      "A change in observed mean may reflect a different set of recorded charges; it is not a correction for missingness bias.",
      "Đổi trung bình quan sát có thể do tập phí đã ghi khác, không tự sửa sai lệch vì thiếu.",
    ),
    examples: [
      [600, 60, 10],
      [600, 60, 20],
      [372, 50, 19],
    ],
    calculate: (a, b, c) => a / (b - c),
    samples: (i) => [280 + 9 * i, 42 + 2 * i, 3 + (i % 9)],
    python: "answer = a / (b - c)",
  },
  {
    localLabs: financePythonLabs.pandas,
    reading: [
      "pandas User Guide: merging and validation",
      "https://pandas.pydata.org/docs/user_guide/merging.html",
      p(
        "Focus on merge validation and the merge indicator.",
        "Tập trung vào kiểm cardinality và cột chỉ thị kết quả nối.",
      ),
    ],
    video: {
      title: p(
        "Reading and exploring a pandas table",
        "Đọc và khám phá bảng pandas",
      ),
      credit: "Daniel Chen, PyCon 2016",
      id: "dye7rDktJ2E",
      minutes: 15,
      focus: p(
        "Use the first 15 minutes to trace how a DataFrame's rows and columns are inspected. Translate one example to the course's mock transaction table.",
        "Xem 15 phút đầu để theo dõi cách kiểm dòng, cột DataFrame. Chuyển một ví dụ sang bảng giao dịch mô phỏng của học phần.",
      ),
      summary: p(
        "Inspect structure and types before aggregation. The workshop below uses current pandas APIs; do not assume the historic tutorial's display or defaults are identical.",
        "Kiểm cấu trúc và kiểu trước tổng hợp. Bài thực hành dùng API pandas hiện hành; không giả định hiển thị và mặc định của video cũ giống hệt.",
      ),
    },
  },
);

const plots = chapter(
  "plots",
  [
    d(
      "figure-axes",
      p(
        "Matplotlib Figure, Axes and time order",
        "Figure, Axes của Matplotlib và thứ tự thời gian",
      ),
      p(
        "A Figure is the whole drawing; an Axes is a plotting area with scales and labels. A line connects rows in the supplied order.",
        "Figure là toàn hình; Axes là một vùng vẽ có thang và nhãn. Đường nối dòng theo đúng thứ tự đầu vào.",
      ),
      p(
        "Sort dates within each series. Pass real dates to plot, label period and units, and use missing values to break lines when data is unavailable.",
        "Sắp ngày trong từng chuỗi. Đưa ngày thật vào plot, ghi kỳ và đơn vị, dùng thiếu để ngắt đường khi không có dữ liệu.",
      ),
      p(
        "If February and January are received out of order, a plotted line can backtrack despite the right-looking labels. The fix is to sort observations, not to manipulate axis text.",
        "Nếu nhận tháng hai trước tháng một, đường vẽ có thể quay ngược dù nhãn đúng. Cần sắp quan sát, không sửa chữ trục.",
      ),
      p(
        "Raw price lines of assets trading at different price levels do not reveal relative performance without a common base and date.",
        "Đường giá gốc của tài sản khác mặt bằng không cho thấy hiệu quả tương đối nếu thiếu gốc và ngày chung.",
      ),
      p(
        "A chart of price paths uses prices in different currencies, unequal histories and no benchmark note.",
        "Đồ thị đường giá dùng tiền tệ khác, lịch khác và không chú thích chuẩn.",
      ),
      p(
        "State currency basis, align the comparison start, and show what is not observed rather than interpolating silently.",
        "Nêu cơ sở tiền tệ, căn ngày đầu và hiển thị chỗ không quan sát thay vì nội suy âm thầm.",
      ),
      p(
        "Compare whichever line has the largest raw ending value.",
        "So đường nào có giá cuối thô cao nhất.",
      ),
      p(
        "Audit date order, first comparable observation and exact series units before interpreting slope.",
        "Kiểm thứ tự ngày, quan sát đầu cùng thời điểm và đơn vị chính xác trước khi đọc độ dốc.",
      ),
    ),
    d(
      "tails",
      p(
        "Histograms, box plots and tail events",
        "Histogram, biểu đồ hộp và sự kiện đuôi",
      ),
      p(
        "A histogram summarizes frequency or density over numeric bins. A box plot summarizes quartiles, while points beyond its whiskers are flagged by a rule, not declared errors.",
        "Histogram tóm tắt tần số hoặc mật độ theo khoảng số. Biểu đồ hộp tóm tắt tứ phân vị; điểm ngoài râu bị đánh dấu theo quy tắc, không mặc định sai.",
      ),
      p(
        "Use common bins and scales across groups, show sample sizes, and compare quantiles when studying financial losses. Use density for unequal-sized samples when the goal is shape.",
        "Dùng khoảng và thang chung giữa nhóm, ghi cỡ mẫu và so phân vị khi xét lỗ tài chính. Dùng mật độ cho mẫu khác cỡ nếu cần so hình dạng.",
      ),
      p(
        "One fund has twice as many daily observations. Its taller count histogram alone does not prove its distribution is more concentrated.",
        "Một quỹ có số ngày quan sát gấp đôi. Cột đếm cao hơn không chứng minh phân phối tập trung hơn.",
      ),
      p(
        "A box plot can conceal multiple modes or date dependence. Inspect time order and a distribution plot together.",
        "Biểu đồ hộp có thể che nhiều đỉnh hoặc phụ thuộc thời gian. Xem cả thứ tự thời gian và dạng phân phối.",
      ),
      p(
        "An analyst deletes all box-plot points beyond the whiskers from a downside-risk report.",
        "Nhà phân tích xóa mọi điểm ngoài râu khỏi báo cáo rủi ro phía giảm.",
      ),
      p(
        "Check source records and retain genuine tail events; show quartiles and tail counts explicitly.",
        "Đối chiếu dòng gốc và giữ sự kiện đuôi thật; thể hiện tứ phân vị và số sự kiện đuôi.",
      ),
      p(
        "Remove every flagged value because visual outliers are data errors.",
        "Xóa mọi giá trị bị đánh dấu vì điểm ngoại lai trực quan là lỗi dữ liệu.",
      ),
      p(
        "Compare risk statistics with and without any verified correction and explain the source of the difference.",
        "So thống kê rủi ro trước và sau sửa lỗi đã xác minh và giải thích nguồn chênh.",
      ),
    ),
    d(
      "scatter-plot",
      p(
        "Scatter plots, fitted lines and confounding",
        "Đồ thị phân tán, đường khớp và nhiễu",
      ),
      p(
        "A scatter plot shows two measured quantities per matched observation. A fitted line describes association conditional on its specification.",
        "Đồ thị phân tán thể hiện hai đại lượng cho một quan sát khớp. Đường khớp mô tả liên hệ phụ thuộc đặc tả.",
      ),
      p(
        "Match by date, specify units and inspect unusual groups. Use annotations or facets for regimes that can dominate pooled association.",
        "Khớp theo ngày, ghi đơn vị và xem nhóm bất thường. Chú thích hoặc chia ô cho chế độ có thể chi phối liên hệ gộp.",
      ),
      p(
        "During stress both series fall together, while in ordinary periods the clouds look flat. A large pooled slope can reflect the stress regime's location.",
        "Khi sốc hai chuỗi cùng giảm, còn kỳ thường đám điểm phẳng. Độ dốc gộp lớn có thể phản ánh vị trí chế độ sốc.",
      ),
      p(
        "A line through the observed points does not make a relationship causal or imply stable beta in future periods.",
        "Đường xuyên đám điểm không biến liên hệ thành nhân quả hay ngụ ý beta tương lai ổn định.",
      ),
      p(
        "A single unusual day drives the relationship between two returns in a pooled scatter plot.",
        "Một ngày lạ chi phối quan hệ giữa hai tỷ suất ở đồ thị gộp.",
      ),
      p(
        "Check that day's inputs, show diagnostics with verified observations retained, and explain its influence.",
        "Kiểm đầu vào ngày đó, hiện chẩn đoán giữ quan sát đã xác minh và giải thích ảnh hưởng.",
      ),
      p(
        "Keep only the fitted line and remove point markers to make the relationship look stable.",
        "Chỉ giữ đường khớp, bỏ điểm để quan hệ trông ổn định.",
      ),
      p(
        "Report cohort annotations, fit sensitivity and time-aligned data coverage.",
        "Báo chú thích nhóm, độ nhạy đường khớp và độ phủ dữ liệu đã căn thời gian.",
      ),
    ),
    d(
      "facets",
      p("Seaborn grids and common scales", "Lưới Seaborn và thang đo chung"),
      p(
        "A facet grid repeats a chart across subsets of a long-form table. Comparable panels encode the same axes, categories and units.",
        "Lưới facet lặp biểu đồ trên các nhóm của bảng dài. Ô so sánh được dùng cùng trục, nhóm, đơn vị.",
      ),
      p(
        "Choose row and column variables with meaningful levels; keep common ranges unless independent scales are labeled. Add a numeric alternative and consistent legends.",
        "Chọn biến hàng, cột có mức ý nghĩa; giữ khoảng chung trừ khi ghi rõ thang riêng. Thêm bảng số thay thế và chú giải nhất quán.",
      ),
      p(
        "Two sector panels auto-scale to different y ranges, which makes a 0.5-point swing look equal to a 5-point swing. Shared limits show the magnitude difference.",
        "Hai ô ngành tự dùng khoảng y khác, khiến dao động 0,5 điểm trông bằng 5 điểm. Giới hạn chung cho thấy độ lớn khác.",
      ),
      p(
        "Shared limits can hide very small within-group movement. If using separate scales for that question, disclose the switch and do not compare visual heights.",
        "Trục chung có thể che dao động rất nhỏ trong nhóm. Nếu dùng thang riêng để xem, nêu thay đổi và không so chiều cao trực quan.",
      ),
      p(
        "A grid explicitly asks students to compare the magnitude of returns across two portfolios.",
        "Lưới yêu cầu so độ lớn tỷ suất giữa hai danh mục.",
      ),
      p(
        "Use identical limits and units; label the zero reference and keep data labels and sample counts readable.",
        "Dùng giới hạn và đơn vị giống nhau; ghi đường 0 và giữ nhãn, số mẫu dễ đọc.",
      ),
      p(
        "Allow every panel to autoscale and omit the tick labels.",
        "Cho mỗi ô tự đổi thang và bỏ nhãn mốc.",
      ),
      p(
        "Confirm axes and date intervals match, and provide a small summary table for the comparison.",
        "Kiểm trục và khoảng ngày khớp, kèm bảng số tóm tắt cho phép so.",
      ),
    ),
  ],
  [
    p(
      "An analyst is asked to compare two funds' returns for the same six dates and describe which months generated the largest gap.",
      "Nhà phân tích được yêu cầu so tỷ suất hai quỹ trên cùng sáu ngày và giải thích tháng nào tạo chênh lớn nhất.",
    ),
    p(
      "Prepare indexed price lines, a small-multiple distribution plot, and a one-paragraph explanation of scales and omitted observations.",
      "Chuẩn bị đường giá quy gốc, đồ thị phân phối nhiều ô nhỏ và đoạn giải thích thang, quan sát không có.",
    ),
    p(
      "Use aligned base dates, matched axes and units, disclose missing observations, and verify a figure with a numeric comparison.",
      "Dùng ngày gốc căn nhau, trục và đơn vị khớp, công bố quan sát thiếu và dùng so số để kiểm hình.",
    ),
  ],
  {
    name: p(
      "Rebase a price and compare to a benchmark",
      "Quy gốc giá và so với chỉ số chuẩn",
    ),
    definition: p(
      "Rebasing sets the initial reference price to an index of 100. The benchmark input is already indexed to 100 at the same start date.",
      "Quy gốc đặt giá tham chiếu đầu thành chỉ số 100. Mốc chuẩn đầu vào đã quy về 100 ở cùng ngày.",
    ),
    labels: [
      p("Ending asset price", "Giá cuối tài sản"),
      p("Starting asset price", "Giá đầu tài sản"),
      p("Ending benchmark index", "Chỉ số chuẩn cuối"),
      p("Gap vs. benchmark (index points)", "Chênh chuẩn (điểm chỉ số)"),
    ],
    rule: p(
      "Compute 100 times ending price divided by starting price, then subtract the ending benchmark index.",
      "Tính 100 nhân giá cuối chia giá đầu rồi trừ chỉ số chuẩn cuối.",
    ),
    interpretation: p(
      "A positive gap indicates the indexed asset price grew more from the shared start. It excludes distributions unless the price already reflects them.",
      "Chênh dương cho thấy giá tài sản quy gốc tăng hơn từ ngày chung. Chưa tính phân phối nếu giá chưa phản ánh.",
    ),
    examples: [
      [60, 50, 110],
      [60, 50, 125],
      [111, 100, 114],
    ],
    calculate: (a, b, c) => (100 * a) / b - c,
    samples: (i) => [45 + 4 * i, 39 + i, 95 + (i % 19)],
    python: "answer = 100 * a / b - c",
  },
  { localLabs: financePythonLabs.plots },
);

const series = chapter(
  "series",
  [
    d(
      "calendar",
      p("Calendars, lags and resampling", "Lịch, độ trễ và đổi tần suất"),
      p(
        "A lag retrieves a prior observation. Resampling converts a series from one time frequency to another, distinguishing counts and sums from last observed levels.",
        "Độ trễ lấy quan sát trước. Đổi tần suất chuyển chuỗi sang kỳ khác, phân biệt số lượt và tổng với mức quan sát cuối.",
      ),
      p(
        "Use the market calendar rather than guessing from row number. Aggregate transaction flows with sum, end-of-period balances with last, and align both before computing rates.",
        "Dùng lịch thị trường thay vì đoán theo số dòng. Gộp dòng giao dịch bằng tổng, số dư cuối kỳ bằng mức cuối rồi căn trước khi tính tỷ lệ.",
      ),
      p(
        "Daily cash inflows of 10 and 15 million VND total 25 million for the two days. Balances of 100 and 115 million describe levels; their sum does not describe money held.",
        "Hai ngày tiền vào 10 và 15 triệu đồng cho tổng 25 triệu. Số dư 100 và 115 triệu là mức; cộng không thể hiện số tiền đang giữ.",
      ),
      p(
        "An observation after a weeklong outage is not a one-day comparison without a defensible convention. Do not silently forward-fill missing trading prices.",
        "Quan sát sau một tuần sự cố không phải so sánh một ngày nếu không có quy ước có lý. Không tự điền giá giao dịch thiếu bằng giá trước.",
      ),
      p(
        "A summary uses mean for all columns, including net deposits and balances. Some apparent daily changes span a holiday.",
        "Bản tóm tắt dùng trung bình mọi cột, kể cả nạp ròng và số dư. Vài thay đổi ngày biểu kiến đi qua ngày nghỉ.",
      ),
      p(
        "Choose aggregations by economic definition and validate the trading calendar before calculating lags.",
        "Chọn phép gộp theo định nghĩa kinh tế và xác minh lịch giao dịch trước khi tính trễ.",
      ),
      p(
        "Uniformly convert every field to a daily average.",
        "Đổi mọi trường thành trung bình ngày.",
      ),
      p(
        "Reconcile daily flow totals with the period sum, final balances with source statements, and dates with the official or specified calendar.",
        "Đối chiếu tổng dòng ngày với tổng kỳ, số dư cuối với bản nguồn và ngày với lịch chính thức hoặc đã khai báo.",
      ),
    ),
    d(
      "decomposition",
      p("Trend, seasonality and residuals", "Xu hướng, mùa vụ và phần dư"),
      p(
        "An additive decomposition writes observed value as trend plus seasonality plus remainder. STL uses local smoothing to estimate seasonal and trend parts.",
        "Phân rã cộng tách quan sát thành xu hướng, mùa vụ và phần còn lại. STL dùng làm trơn cục bộ để ước hai thành phần đầu.",
      ),
      p(
        "Use a regular interval and a defensible seasonal period. To predict future observations, estimate decomposition inside each past-only training period.",
        "Dùng khoảng cách đều và chu kỳ mùa vụ có lý. Để dự báo tương lai, ước lượng phân rã bên trong từng tập huấn luyện chỉ có quá khứ.",
      ),
      p(
        "For a monthly count with trend 100 and seasonal component +20, an observed value 114 leaves a remainder of −6. That is not evidence that February itself had too few customers.",
        "Với số đếm tháng có xu hướng 100 và mùa vụ +20, quan sát 114 còn phần dư −6. Không chứng minh riêng tháng Hai có quá ít khách.",
      ),
      p(
        "Decomposing all dates first can leak endpoint or future information into features. Multiplicative patterns can suggest log scale when values are positive.",
        "Phân rã toàn bộ trước có thể làm lộ điểm cuối hoặc dữ liệu tương lai. Mùa vụ dạng nhân gợi thang log khi giá trị dương.",
      ),
      p(
        "Monthly fee revenue has a twelve-month pattern. A student fits a decomposition to all dates and then forecasts the earlier holdout.",
        "Doanh thu phí tháng có mẫu mười hai tháng. Học viên phân rã mọi ngày rồi dự báo mẫu giữ lại trước đó.",
      ),
      p(
        "Refit decomposition inside each training cutoff and compare a seasonal naive forecast.",
        "Ước lượng lại phân rã bên trong mỗi mốc học và so dự báo ngây thơ mùa vụ.",
      ),
      p(
        "Use full-series trend and seasonal estimates as if they were known at earlier dates.",
        "Dùng xu hướng và mùa vụ toàn chuỗi như thể đã biết ở ngày trước.",
      ),
      p(
        "Verify the reconstruction of trend, seasonal and residual components in the training slice and report holdout forecast errors separately.",
        "Kiểm cộng lại xu hướng, mùa vụ, phần dư trong phần học và báo lỗi dự báo ngoài mẫu riêng.",
      ),
    ),
    d(
      "arima-python",
      p(
        "Stationarity, autocorrelation and ARIMA",
        "Tính dừng, tự tương quan và ARIMA",
      ),
      p(
        "Weak stationarity means constant mean and variance with covariance depending only on lag. Autocorrelation measures association across lags. ARIMA combines autoregressive terms, differencing and lagged-innovation terms.",
        "Dừng yếu nghĩa là trung bình, phương sai cố định và hiệp phương sai chỉ phụ thuộc trễ. Tự tương quan đo liên hệ qua trễ. ARIMA kết hợp tự hồi quy, sai phân và nhiễu trễ.",
      ),
      p(
        "Inspect levels and differences, use the Augmented Dickey–Fuller test with a relevant deterministic specification, then compare models on a chronological holdout; inspect residual autocorrelation after fitting.",
        "Xem mức và sai phân, dùng Dickey–Fuller tăng cường với thành phần tất định phù hợp, sau đó so mô hình trên kỳ giữ lại theo thời gian; kiểm tự tương quan phần dư sau khớp.",
      ),
      p(
        "For an ARIMA(0,1,0) without drift, one-step forecasts equal the latest observed level. Try an alternative lag order only against this baseline and on the same prediction dates.",
        "ARIMA(0,1,0) không trôi dự báo một bước bằng mức mới nhất. Chỉ thử bậc trễ khác khi so chuẩn này trên cùng ngày dự báo.",
      ),
      p(
        "Failure to reject the unit-root null does not prove a unit root. Breaks and small samples can weaken tests, and excessive differencing adds noise.",
        "Không bác bỏ giả thuyết nghiệm đơn vị không chứng minh có nghiệm. Điểm gãy và mẫu nhỏ làm kiểm định yếu; sai phân quá mức thêm nhiễu.",
      ),
      p(
        "A model predicts next month's balances. Training fit is strong but the residual autocorrelation function has a repeating lag-12 spike.",
        "Mô hình dự báo số dư tháng sau. Khớp nội mẫu mạnh nhưng hàm tự tương quan phần dư có đỉnh lặp ở trễ 12.",
      ),
      p(
        "Inspect the remaining seasonality and compare a seasonal alternative using time-ordered forecasts.",
        "Kiểm mùa vụ còn lại và so phương án mùa vụ bằng dự báo theo thứ tự thời gian.",
      ),
      p(
        "Select ARIMA order using final holdout performance and report that score as independent.",
        "Chọn bậc ARIMA bằng kết quả tập kiểm tra cuối rồi báo điểm đó là độc lập.",
      ),
      p(
        "Report model assumptions, forecast horizons, comparable baseline and later-period residual or forecast errors.",
        "Báo giả định, kỳ hạn, chuẩn so được và lỗi phần dư hoặc dự báo trên kỳ sau.",
      ),
    ),
    d(
      "npv",
      p("Present value, timing and NPV", "Hiện giá, thời điểm và NPV"),
      p(
        "Net present value (NPV) is the sum of signed cash flows discounted to one reference date. The cash flow at time zero is undiscounted.",
        "Giá trị hiện tại thuần NPV là tổng dòng tiền có dấu chiết khấu về một mốc. Dòng tiền kỳ 0 không chiết khấu.",
      ),
      p(
        "Write the cash-flow timeline and match the rate to the period. For equally spaced payments sum CF[t] / (1+r)**t. State whether payment is at the start or end of a period.",
        "Viết trục dòng tiền và khớp lãi suất với kỳ. Với dòng đều kỳ, cộng CF[t] / (1+r)**t. Nêu dòng ở đầu hay cuối kỳ.",
      ),
      p(
        "Pay 100 today and receive 110 in one year at a 10% annual discount rate. The 110 becomes 100 today and NPV is zero.",
        "Trả 100 hôm nay và nhận 110 sau một năm với chiết khấu 10% năm. Hiện giá khoản 110 bằng 100 và NPV bằng 0.",
      ),
      p(
        "Standard equal-period functions do not automatically handle unequal calendar intervals. Use a documented year-fraction convention for irregular schedules.",
        "Hàm chuẩn theo kỳ đều không tự xử lý khoảng ngày bất đều. Dùng quy ước phần năm đã ghi cho lịch không đều.",
      ),
      p(
        "Cash flows are monthly, but the calculation applies 12% annual effective interest to every month.",
        "Dòng tiền theo tháng nhưng phép tính áp lãi hiệu dụng 12% năm vào mỗi tháng.",
      ),
      p(
        "Convert to the matching effective monthly rate, then discount using month indices.",
        "Đổi sang lãi hiệu dụng tháng phù hợp rồi chiết theo chỉ số tháng.",
      ),
      p(
        "Leave the annual rate unchanged and change only the column label to monthly.",
        "Giữ nguyên lãi năm và chỉ đổi nhãn cột thành tháng.",
      ),
      p(
        "Check the t=0 cash flow and verify one discounted installment directly from the timeline.",
        "Kiểm dòng tiền t=0 và đối chiếu một khoản chiết khấu trực tiếp từ trục thời gian.",
      ),
    ),
    d(
      "irr",
      p(
        "Internal rate of return and ambiguity",
        "Tỷ suất hoàn vốn nội bộ và tính không duy nhất",
      ),
      p(
        "An internal rate of return (IRR) solves NPV(r)=0 for the cash-flow sequence. It is a root of the NPV curve, not the same as portfolio total return.",
        "Tỷ suất hoàn vốn nội bộ IRR giải NPV(r)=0 cho chuỗi dòng tiền. Đây là nghiệm đường NPV, không đồng nghĩa tổng tỷ suất danh mục.",
      ),
      p(
        "Check the sign changes and economic rate range before interpreting a root. Evaluate NPV at the cost of capital and compare scenarios in monetary units.",
        "Kiểm số lần đổi dấu và miền lãi có nghĩa trước khi đọc nghiệm. Tính NPV ở chi phí vốn và so kịch bản bằng đơn vị tiền.",
      ),
      p(
        "With cash flows [−100, 230, −132], both 10% and 20% make present value zero. A library may report only one root; the project still needs a comparison at the chosen hurdle rate.",
        "Với dòng [−100, 230, −132], cả 10% và 20% đều cho hiện giá thuần 0. Thư viện có thể báo một nghiệm; dự án vẫn cần so tại suất chiết khấu yêu cầu.",
      ),
      p(
        "Projects of different scale or timing can rank differently by IRR and NPV. A single IRR can fail to describe value or be unavailable.",
        "Dự án khác quy mô hay thời điểm có thể xếp khác theo IRR và NPV. Một IRR có thể không mô tả giá trị hoặc không tồn tại.",
      ),
      p(
        "A mock project pays an initial cost, generates receipts, then requires a large cleanup payment.",
        "Dự án mô phỏng chi phí đầu, tạo tiền thu rồi cần khoản xử lý cuối lớn.",
      ),
      p(
        "Inspect the NPV curve and compare monetary NPV at the specified hurdle rate rather than relying on one IRR.",
        "Kiểm đường NPV và so NPV tiền tại lãi yêu cầu thay vì dựa một IRR.",
      ),
      p(
        "Choose the largest computed IRR regardless of the NPV curve and cash-flow pattern.",
        "Chọn IRR lớn nhất bất kể đường NPV và dạng dòng tiền.",
      ),
      p(
        "Show cash-flow signs by date and substitute candidate roots back into NPV to check them.",
        "Hiện dấu dòng tiền theo ngày và thế nghiệm ứng viên trở lại NPV để kiểm.",
      ),
    ),
  ],
  [
    p(
      "A business forecast affects a two-period cash-flow proposal. The forecast notebook includes future data in its decomposition, and the valuation uses the wrong discount period.",
      "Dự báo ảnh hưởng đề xuất dòng tiền hai kỳ. Notebook phân rã có dữ liệu tương lai, định giá dùng sai kỳ chiết khấu.",
    ),
    p(
      "Rebuild a time-safe forecast and a valuation timeline. Compare a benchmark and a modeled forecast, then evaluate NPV at two compatible rates.",
      "Làm lại dự báo đúng mốc và trục định giá. So chuẩn với mô hình rồi đánh giá NPV ở hai lãi phù hợp.",
    ),
    p(
      "Show the training cutoff, forecast origin, time-zero treatment, discount horizon and monetary differences under both scenarios.",
      "Nêu mốc học, mốc dự báo, xử lý thời điểm 0, kỳ chiết và chênh tiền ở hai kịch bản.",
    ),
  ],
  {
    name: p("Two-period net present value", "Giá trị hiện tại thuần hai kỳ"),
    definition: p(
      "A mock investment has one outlay today and equal receipts at the end of each of the next two periods.",
      "Khoản đầu tư mô phỏng có một chi hôm nay và hai khoản thu bằng nhau vào cuối hai kỳ sau.",
    ),
    labels: [
      p("Initial outlay (million VND)", "Chi ban đầu (triệu đồng)"),
      p("Receipt per period (million VND)", "Thu mỗi kỳ (triệu đồng)"),
      p("Discount rate per period (%)", "Lãi chiết khấu mỗi kỳ (%)"),
      p("NPV (million VND)", "NPV (triệu đồng)"),
    ],
    rule: p(
      "Discount the first receipt by one period and the second by two, then subtract the undiscounted initial outlay.",
      "Chiết khoản thu đầu một kỳ, khoản hai hai kỳ, rồi trừ khoản chi ban đầu chưa chiết.",
    ),
    interpretation: p(
      "Holding positive future receipts fixed, a higher discount rate lowers their present value and the NPV.",
      "Giữ dòng thu tương lai dương, lãi chiết khấu tăng làm giảm hiện giá và NPV.",
    ),
    examples: [
      [100, 60, 10],
      [100, 60, 18],
      [150, 90, 8],
    ],
    calculate: (a, b, c) => b / (1 + c / 100) + b / (1 + c / 100) ** 2 - a,
    samples: (i) => [95 + i, 45 + 2 * i, 5 + (i % 9)],
    python: "rate = c / 100\nanswer = b / (1 + rate) + b / (1 + rate)**2 - a",
  },
  {
    localLabs: financePythonLabs.series,
    reading: [
      "statsmodels: ARIMA tutorial",
      "https://www.statsmodels.org/stable/examples/notebooks/generated/autoregressive_integrated_moving_average.html",
      p(
        "Focus on time-ordered training and evaluation, and distinguish estimating the model from forecasting.",
        "Tập trung vào huấn luyện và đánh giá theo thời gian, phân biệt khớp mô hình với dự báo.",
      ),
    ],
  },
);

const panels = chapter(
  "panels",
  [
    d(
      "capm",
      p(
        "CAPM, excess returns and regression",
        "CAPM, tỷ suất vượt trội và hồi quy",
      ),
      p(
        "The Capital Asset Pricing Model (CAPM) relates expected excess return to market beta and the market risk premium. A time-series regression estimates exposures from observed returns.",
        "Mô hình định giá tài sản vốn CAPM liên hệ kỳ vọng tỷ suất vượt trội với beta thị trường và phần bù rủi ro. Hồi quy chuỗi ước lượng phơi nhiễm từ tỷ suất đã thấy.",
      ),
      p(
        "Align asset, market and risk-free returns on the same calendar and unit. Regress asset excess return on market excess return with an intercept for an empirical diagnostic.",
        "Căn tỷ suất tài sản, thị trường và phi rủi ro cùng lịch và đơn vị. Hồi quy vượt trội tài sản theo vượt trội thị trường với hệ số chặn để chẩn đoán thực nghiệm.",
      ),
      p(
        "Suppose the risk-free rate is 2%, market premium is 5% and beta is 1.2 in the classroom model. The model's expected total return is 2% + 1.2 × 5% = 8%.",
        "Trong mô hình bài tập, phi rủi ro 2%, phần bù thị trường 5% và beta 1,2. Kỳ vọng tổng là 2% + 1,2 × 5% = 8%.",
      ),
      p(
        "An estimated beta or alpha has uncertainty; CAPM is a benchmark model, not a guarantee of the next realized return.",
        "Beta hoặc alpha ước lượng có bất định; CAPM là mô hình chuẩn, không bảo đảm tỷ suất kỳ tới.",
      ),
      p(
        "The asset return is monthly but the market premium inputs were reported annually.",
        "Tỷ suất tài sản theo tháng còn phần bù thị trường được báo theo năm.",
      ),
      p(
        "Align units and periods before estimating beta or applying the model.",
        "Căn đơn vị và kỳ trước khi ước beta hoặc áp mô hình.",
      ),
      p(
        "Use the estimate unchanged because both columns are labeled percent.",
        "Dùng nguyên giá trị vì hai cột cùng ghi phần trăm.",
      ),
      p(
        "Reconstruct one excess return and one fitted value from the exact aligned inputs and state the comparison window.",
        "Tính lại một tỷ suất vượt trội và một giá trị khớp từ đầu vào đã căn, nêu cửa sổ so.",
      ),
    ),
    d(
      "fama-french",
      p(
        "Fama–French market, size and value factors",
        "Nhân tố thị trường, quy mô và giá trị Fama–French",
      ),
      p(
        "The three-factor specification uses market excess return, small minus big (SMB) and high minus low book-to-market (HML) factor returns.",
        "Mô hình ba nhân tố dùng tỷ suất thị trường vượt trội, chênh nhỏ trừ lớn SMB và chênh tỷ số giá trị sổ sách trên thị trường cao trừ thấp HML.",
      ),
      p(
        "Use a region and frequency appropriate to the assets, align dates without future data, and estimate partial factor slopes holding other included factors fixed.",
        "Chọn vùng và tần suất phù hợp tài sản, căn ngày không dùng tương lai, và ước độ dốc riêng phần giữ nhân tố khác đã đưa vào.",
      ),
      p(
        "A positive HML loading means fitted returns tend to rise with the published value factor, conditional on market and size factors. It does not equal the firm's own book-to-market ratio.",
        "Hệ số tải HML dương nghĩa là tỷ suất khớp có xu hướng cùng tăng với nhân tố giá trị công bố khi giữ thị trường và quy mô. Không phải tỷ lệ sổ sách/thị trường của doanh nghiệp.",
      ),
      p(
        "Factor construction may vary by dataset and region. Factor slopes and intercepts are estimates sensitive to sample and benchmark changes.",
        "Cách tạo nhân tố có thể khác bộ dữ liệu và vùng. Độ dốc và chặn ước lượng nhạy với mẫu và chuẩn.",
      ),
      p(
        "A report uses annual company book-to-market values as the monthly HML series.",
        "Báo cáo dùng tỷ lệ sổ sách/thị trường theo năm của công ty làm chuỗi HML tháng.",
      ),
      p(
        "Use the published HML factor return or an explicitly documented classroom proxy; keep firm characteristics distinct.",
        "Dùng tỷ suất HML công bố hoặc biến thay thế mô phỏng ghi rõ; tách khỏi đặc điểm doanh nghiệp.",
      ),
      p(
        "Treat any value ratio as the published HML return.",
        "Coi mọi tỷ lệ giá trị là tỷ suất HML công bố.",
      ),
      p(
        "Record factor construction and date coverage, and compare one- and three-factor fits on identical observations.",
        "Ghi cách tạo nhân tố, độ phủ ngày và so mô hình một/ba nhân tố trên cùng quan sát.",
      ),
    ),
    d(
      "pooled-fixed",
      p("Pooled OLS and fixed effects", "OLS gộp và tác động cố định"),
      p(
        "Pooled ordinary least squares (OLS) treats firm-period rows as one regression. Entity fixed effects absorb unobserved time-constant differences between entities.",
        "Bình phương tối thiểu gộp OLS xem dòng doanh nghiệp-kỳ như một hồi quy. Tác động cố định hấp thụ khác biệt không quan sát và không đổi theo thời gian giữa đối tượng.",
      ),
      p(
        "Set an entity-time index and verify unique rows. Estimate within-entity changes for time-varying inputs, and consider whether time effects and clustered errors fit the design.",
        "Đặt chỉ mục đối tượng-thời gian và kiểm dòng duy nhất. Ước đổi trong đối tượng với biến theo thời gian, xét tác động thời gian và sai số chuẩn cụm phù hợp.",
      ),
      p(
        "If firms with a permanently strong brand invest more and also earn higher returns, a pooled slope can mix the brand gap with investment effects. Entity effects remove the constant brand difference, not all possible confounding.",
        "Nếu doanh nghiệp có thương hiệu mạnh thường đầu tư và lãi nhiều hơn, dốc gộp có thể trộn chênh thương hiệu với đầu tư. Tác động cố định bỏ chênh thương hiệu hằng, không bỏ mọi nhiễu.",
      ),
      p(
        "A fixed-effect estimate cannot separately identify a time-constant company attribute within each firm. Time-varying confounding can remain.",
        "Mô hình tác động cố định không nhận dạng riêng thuộc tính bất biến trong từng công ty. Nhiễu thay theo thời gian vẫn có thể còn.",
      ),
      p(
        "A panel with sectors constant per firm uses entity fixed effects and tries to interpret a separate time-constant sector slope.",
        "Dữ liệu bảng có ngành cố định theo doanh nghiệp dùng tác động cố định và định diễn giải hệ số ngành bất biến riêng.",
      ),
      p(
        "Recognize that entity effects absorb the time-invariant sector variable and focus on a separately identified question.",
        "Nhận ra tác động đối tượng hấp thụ biến ngành bất biến, chuyển sang câu hỏi nhận dạng riêng.",
      ),
      p(
        "Interpret the missing sector coefficient as proof that sectors never matter.",
        "Coi hệ số ngành không có là chứng minh ngành không bao giờ quan trọng.",
      ),
      p(
        "Check within-entity variation, residual clustering and whether each contrast is estimable before interpreting coefficients.",
        "Kiểm biến thiên nội đối tượng, cụm phần dư và khả năng ước lượng từng tương phản trước diễn giải.",
      ),
    ),
    d(
      "random-effects",
      p(
        "Random effects and model selection",
        "Tác động ngẫu nhiên và chọn mô hình",
      ),
      p(
        "A random-effects panel model represents entity differences as a random component. Standard consistency depends on the entity component being uncorrelated with regressors among other assumptions.",
        "Mô hình bảng tác động ngẫu nhiên xem khác biệt đối tượng là thành phần ngẫu nhiên. Tính nhất quán chuẩn phụ thuộc thành phần đó không tương quan với biến giải thích cùng các giả định khác.",
      ),
      p(
        "Use a common sample to compare pooled, fixed and random effects. Explain within versus between variation, standard errors, and why the assumption might fail in this domain.",
        "Dùng cùng mẫu so gộp, cố định và ngẫu nhiên. Giải thích biến thiên nội/giữa, sai số chuẩn, và vì sao giả định có thể không phù hợp ngành.",
      ),
      p(
        "If each firm's permanent credit quality is associated with its lending rates, random effects can mix persistent risk with the conditional rate relationship. A within-firm analysis asks a different comparison.",
        "Nếu chất lượng tín dụng dài hạn của doanh nghiệp liên hệ lãi vay, tác động ngẫu nhiên có thể trộn rủi ro dai dẳng với quan hệ lãi điều kiện. Phân tích nội doanh nghiệp hỏi phép so khác.",
      ),
      p(
        "A favorable model test or fit statistic does not prove exogeneity or a causal design. Measurement timing can affect all estimators.",
        "Kiểm định hoặc độ khớp thuận lợi không chứng minh ngoại sinh hay nhân quả. Mốc đo ảnh hưởng mọi ước lượng.",
      ),
      p(
        "The random-effects slope is twice the fixed-effects slope. A team proposes choosing it based on the larger estimate alone.",
        "Hệ số ngẫu nhiên gấp đôi cố định. Đội muốn chọn chỉ vì ước lượng lớn hơn.",
      ),
      p(
        "Investigate the within/between contrast and the correlation assumption, and report both estimates with uncertainty.",
        "Kiểm tương phản nội/giữa và giả định tương quan, báo cả hai với bất định.",
      ),
      p(
        "Always choose the estimator with the larger coefficient.",
        "Luôn chọn ước lượng cho hệ số lớn hơn.",
      ),
      p(
        "Report sample, model assumptions, standard errors and a substantive explanation for differences.",
        "Báo mẫu, giả định, sai số chuẩn và giải thích nội dung cho chênh lệch.",
      ),
    ),
  ],
  [
    p(
      "An analyst estimates a CAPM beta for a mock asset and differences among firm-period observations. The first table joins unequal factor dates and the second does not identify firm effects.",
      "Nhà phân tích ước beta CAPM tài sản mô phỏng và khác biệt quan sát doanh nghiệp-kỳ. Bảng đầu ghép ngày nhân tố không khớp, bảng sau chưa nhận diện tác động doanh nghiệp.",
    ),
    p(
      "Build a factor-alignment audit and compare pooled, fixed and random effects on an equivalent panel sample. Explain each coefficient's interpretation.",
      "Lập kiểm căn nhân tố và so gộp, cố định và ngẫu nhiên trên cùng mẫu bảng. Giải thích ý nghĩa từng hệ số.",
    ),
    p(
      "Use consistent excess-return units and unique time keys; state within and between variation, estimator assumptions and uncertainty.",
      "Dùng đơn vị vượt trội thống nhất, khóa thời gian duy nhất; nêu biến thiên nội/giữa, giả định và bất định.",
    ),
  ],
  {
    name: p("CAPM benchmark expected return", "Tỷ suất kỳ vọng chuẩn CAPM"),
    definition: p(
      "In this toy CAPM scenario, total expected return is the risk-free rate plus beta times the assumed market premium. All rates share one horizon.",
      "Trong CAPM mô phỏng, kỳ vọng tổng bằng lãi phi rủi ro cộng beta nhân phần bù thị trường giả định. Mọi tỷ lệ cùng kỳ.",
    ),
    labels: [
      p("Risk-free rate (%)", "Lãi phi rủi ro (%)"),
      p("Market premium (%)", "Phần bù thị trường (%)"),
      p("Beta × 100", "Beta × 100"),
      p("Expected return (%)", "Tỷ suất kỳ vọng (%)"),
    ],
    rule: p(
      "Divide the scaled beta by 100, multiply by the market premium, then add the risk-free rate.",
      "Chia beta đã thang hóa cho 100, nhân phần bù thị trường rồi cộng lãi phi rủi ro.",
    ),
    interpretation: p(
      "This is a conditional model benchmark. Sensitivity to beta is proportional to the assumed premium, not evidence about a realized future return.",
      "Đây là chuẩn mô hình có điều kiện. Độ nhạy theo beta tỷ lệ với phần bù giả định, không chứng minh tỷ suất tương lai.",
    ),
    examples: [
      [2, 5, 120],
      [2, 5, 80],
      [3, 7, 95],
    ],
    calculate: (a, b, c) => a + (b * c) / 100,
    samples: (i) => [1 + (i % 7), 3 + i, 76 + (i % 45)],
    python: "answer = a + b * c / 100",
  },
  {
    localLabs: financePythonLabs.panels,
    reading: [
      "Kenneth French Data Library: benchmark factor construction",
      "https://mba.tuck.dartmouth.edu/pages/faculty/Ken.French/Data_Library/f-f_bench_factor.html",
      p(
        "Read the definitions of Rm−Rf, SMB and HML. The exercises use synthetic factor values, not live investment data.",
        "Đọc định nghĩa Rm−Rf, SMB và HML. Bài tập dùng nhân tố mô phỏng, không dùng dữ liệu đầu tư đang chạy.",
      ),
    ],
  },
);

const volatility = chapter(
  "volatility",
  [
    d(
      "conditional-variance",
      p("Volatility clustering and ARCH", "Cụm biến động và ARCH"),
      p(
        "Volatility is the standard deviation of returns. Conditional variance describes forecast uncertainty using information available at the forecast time. ARCH stands for autoregressive conditional heteroskedasticity.",
        "Biến động là độ lệch chuẩn tỷ suất. Phương sai có điều kiện mô tả bất định dự báo theo thông tin sẵn có. ARCH là phương sai thay đổi có điều kiện dạng tự hồi quy.",
      ),
      p(
        "Separate the conditional mean from its innovations. In ARCH, positive coefficients multiply previous squared innovations, so both positive and negative shocks can increase forecast variance.",
        "Tách trung bình điều kiện khỏi nhiễu. Trong ARCH, hệ số dương nhân nhiễu bình phương trước, vì vậy sốc dương và âm đều có thể làm tăng dự báo phương sai.",
      ),
      p(
        "With variance constant 0.5 and first shock coefficient 0.20, a previous shock of −3 percentage points gives the same variance update as +3: 0.5 + 0.20 × 9.",
        "Với hằng số phương sai 0,5 và hệ số sốc đầu 0,20, nhiễu −3 điểm phần trăm cho cập nhật giống +3: 0,5 + 0,20 × 9.",
      ),
      p(
        "Raw volatility estimated from squared returns can mix mean structure, outliers and regime changes. Check scaled or standardized residuals after fitting.",
        "Biến động thô từ bình phương tỷ suất có thể trộn cấu trúc trung bình, ngoại lai và đổi chế độ. Kiểm phần dư đã chuẩn hóa sau ước lượng.",
      ),
      p(
        "A large negative shock is assigned a negative contribution to forecast variance because the shock is used without squaring.",
        "Sốc âm lớn được tính đóng góp âm vào dự báo phương sai vì dùng trực tiếp chưa bình phương.",
      ),
      p(
        "Use squared innovations and keep all variance quantities in consistent squared return units.",
        "Dùng nhiễu bình phương và giữ mọi đại lượng phương sai cùng đơn vị tỷ suất bình phương.",
      ),
      p(
        "Treat a negative variance forecast as a normal consequence of large losses.",
        "Coi phương sai dự báo âm là hệ quả bình thường của lỗ lớn.",
      ),
      p(
        "Reproduce an equal-magnitude, opposite-sign shock pair and verify identical forecast variances.",
        "Tái tính hai sốc cùng độ lớn trái dấu và kiểm phương sai dự báo giống nhau.",
      ),
    ),
    d(
      "garch",
      p("GARCH persistence and diagnostics", "Độ dai dẳng GARCH và chẩn đoán"),
      p(
        "Generalized ARCH (GARCH) adds past conditional variance to the shock term. In GARCH(1,1), one squared shock and one lagged variance drive the next update.",
        "ARCH tổng quát GARCH thêm phương sai điều kiện trễ vào phần sốc. GARCH(1,1) dùng một sốc bình phương và một phương sai trễ.",
      ),
      p(
        "Inspect α and β jointly: in the usual positive stationary specification they are nonnegative and sum to less than one. Compare one-step forecast errors and standardized residual behavior.",
        "Xem chung α và β: trong đặc tả dừng dương thường dùng, chúng không âm và tổng nhỏ hơn một. So lỗi dự báo một bước và hành vi phần dư chuẩn hóa.",
      ),
      p(
        "A model with α=0.1 and β=0.8 reacts immediately to the squared shock and carries much of last period's conditional variance forward.",
        "Mô hình α=0,1 và β=0,8 phản ứng ngay với sốc bình phương và mang phần lớn phương sai điều kiện kỳ trước sang.",
      ),
      p(
        "A near-unit persistence estimate can be hard to distinguish from breaks in the volatility process. Fit warnings are not evidence of a converged model.",
        "Dai dẳng gần một khó tách khỏi điểm gãy quá trình biến động. Cảnh báo khớp không phải bằng chứng mô hình đã hội tụ.",
      ),
      p(
        "Two fits converge under different return scales and one forecast is a variance of percentage-point returns; the report compares it directly to decimal volatility.",
        "Hai mô hình hội tụ ở thang khác nhau, một dự báo phương sai của tỷ suất điểm phần trăm; báo cáo so trực tiếp với biến động thập phân.",
      ),
      p(
        "Convert both to the same variance or standard-deviation units before comparing timing and performance.",
        "Đưa về cùng đơn vị phương sai hoặc độ lệch chuẩn trước khi so mốc và hiệu quả.",
      ),
      p(
        "Compare raw forecast numbers because each tool calls them risk.",
        "So số thô vì cả hai công cụ gọi là rủi ro.",
      ),
      p(
        "Check convergence, variance positivity, residual diagnostics and comparable evaluation horizons.",
        "Kiểm hội tụ, phương sai dương, chẩn đoán phần dư và kỳ đánh giá so được.",
      ),
    ),
    d(
      "gbm",
      p(
        "Geometric Brownian motion and calibration",
        "Chuyển động Brown hình học và hiệu chỉnh",
      ),
      p(
        "Geometric Brownian motion (GBM) assumes constant drift and volatility and independent normal log-return innovations. Prices are positive and terminal prices are lognormal under the model.",
        "GBM giả định độ trôi và biến động cố định, nhiễu tỷ suất log chuẩn độc lập. Giá dương và giá cuối kỳ có phân phối log chuẩn trong mô hình.",
      ),
      p(
        "For a step Δt, multiply the price by exp((μ−σ²/2)Δt + σ√Δt Z), for standard normal Z. Estimate or specify μ and σ with a compatible annual time basis.",
        "Với bước Δt, nhân giá với exp((μ−σ²/2)Δt + σ√Δt Z), Z chuẩn tắc. Ước hoặc đặt μ và σ cùng cơ sở thời gian năm.",
      ),
      p(
        "Starting at 100 with zero drift and zero volatility, every simulated price remains 100. At positive volatility, the median can fall even though the model mean with zero drift stays at 100.",
        "Bắt đầu 100, trôi và biến động 0 thì mọi giá mô phỏng vẫn 100. Khi biến động dương, trung vị có thể giảm dù kỳ vọng với trôi 0 giữ 100.",
      ),
      p(
        "Real returns can jump, have changing volatility or heavier tails. A GBM scenario should not be presented as a forecast guarantee.",
        "Tỷ suất thật có thể nhảy, biến động đổi hoặc đuôi dày. Không trình bày kịch bản GBM như bảo đảm dự báo.",
      ),
      p(
        "A simulation uses annual volatility but puts one day equal to Δt=1.",
        "Mô phỏng dùng biến động năm nhưng nhập một ngày bằng Δt=1.",
      ),
      p(
        "Use a time step based on the documented calendar convention and scale the random term by its square root.",
        "Dùng bước thời gian theo quy ước lịch đã ghi và nhân phần ngẫu nhiên với căn của bước.",
      ),
      p(
        "Scale volatility linearly by the number of elapsed trading days.",
        "Đổi biến động tuyến tính theo số phiên đã qua.",
      ),
      p(
        "Test a zero-volatility case, record the drift and step units, and compare simulated moments with the analytic benchmark.",
        "Thử trường hợp biến động 0, ghi đơn vị trôi và bước, so mô men mô phỏng với chuẩn giải tích.",
      ),
    ),
    d(
      "monte-carlo",
      p(
        "Monte Carlo uncertainty and forecast intervals",
        "Bất định Monte Carlo và khoảng dự báo",
      ),
      p(
        "Monte Carlo estimates model summaries from simulated draws. A path quantile describes model uncertainty; a Monte Carlo standard error describes the noise of the estimate.",
        "Monte Carlo ước thống kê mô hình từ mẫu mô phỏng. Phân vị đường mô tả bất định mô hình; sai số chuẩn Monte Carlo mô tả nhiễu của ước lượng.",
      ),
      p(
        "Use a reproducible pseudo-random generator, many independent paths and a predeclared horizon. Report terminal mean and quantiles, then vary assumptions as a separate stress test.",
        "Dùng bộ sinh giả ngẫu nhiên tái lập, nhiều đường độc lập và kỳ đã chốt. Báo trung bình, phân vị giá cuối rồi đổi giả định trong kiểm sốc riêng.",
      ),
      p(
        "With terminal-price standard deviation 25 and 2,500 independent paths, the Monte Carlo standard error of the estimated mean is 25/50 = 0.5, much smaller than path uncertainty.",
        "Độ lệch giá cuối 25 với 2.500 đường độc lập cho sai số chuẩn Monte Carlo của trung bình 25/50 = 0,5, nhỏ hơn nhiều bất định đường giá.",
      ),
      p(
        "More simulations reduce simulation noise but not misspecification, historical parameter uncertainty or unforeseeable regime changes.",
        "Thêm mô phỏng giảm nhiễu mô phỏng chứ không sửa đặc tả, bất định tham số lịch sử hay đổi chế độ không lường được.",
      ),
      p(
        "A report says the price will be within ±0.5 because the Monte Carlo standard error of its mean is 0.5.",
        "Báo giá sẽ nằm trong ±0,5 vì sai số chuẩn Monte Carlo của kỳ vọng là 0,5.",
      ),
      p(
        "Report the terminal distribution interval and estimation uncertainty separately, and state the model and horizon.",
        "Báo riêng khoảng phân phối cuối và bất định ước lượng, nêu mô hình và kỳ.",
      ),
      p(
        "Use the standard error of the mean as the future price's prediction interval.",
        "Dùng sai số chuẩn của trung bình làm khoảng dự báo giá.",
      ),
      p(
        "Re-run with a fixed seed and more paths, and show how a volatility shock changes the terminal quantiles.",
        "Chạy lại cùng seed và nhiều đường hơn, thể hiện sốc biến động đổi phân vị cuối thế nào.",
      ),
    ),
  ],
  [
    p(
      "A mock market-risk team fits GARCH to return shocks, then uses GBM for a separate simplified terminal-price exercise. A report confuses variance, volatility and simulation noise.",
      "Đội rủi ro mô phỏng khớp GARCH theo sốc tỷ suất rồi dùng GBM cho bài giá cuối đơn giản riêng. Báo cáo nhầm phương sai, biến động và nhiễu mô phỏng.",
    ),
    p(
      "Explain the distinct questions each model answers, compare forecasts at a common horizon, and show uncertainty linked to units and model assumptions.",
      "Giải thích câu hỏi riêng mỗi mô hình, so dự báo cùng kỳ và thể hiện bất định gắn đơn vị, giả định.",
    ),
    p(
      "Verify one update numerically, show independence and time-unit assumptions for GBM, and distinguish the terminal quantiles from standard error of the mean.",
      "Kiểm một cập nhật bằng số, nêu giả định độc lập và đơn vị thời gian GBM, tách phân vị cuối khỏi sai số chuẩn trung bình.",
    ),
  ],
  {
    name: p(
      "GARCH forecast: from variance to volatility",
      "Dự báo GARCH: từ phương sai sang biến động",
    ),
    definition: p(
      "Use a one-lag classroom model with shock weight 0.10 and persistence weight 0.80. The reported volatility is the square root of forecast variance.",
      "Dùng mô hình một trễ với hệ số sốc 0,10 và dai dẳng 0,80. Biến động báo là căn phương sai dự báo.",
    ),
    labels: [
      p("Constant variance × 100", "Hằng số phương sai × 100"),
      p(
        "Previous innovation (percentage points)",
        "Nhiễu kỳ trước (điểm phần trăm)",
      ),
      p(
        "Previous variance (points squared)",
        "Phương sai kỳ trước (bình phương điểm)",
      ),
      p(
        "Forecast volatility (percentage points)",
        "Biến động dự báo (điểm phần trăm)",
      ),
    ],
    rule: p(
      "Divide the constant by 100. Add 0.10 times the squared shock and 0.80 times last variance. Take the square root after adding all terms.",
      "Chia hằng số cho 100. Cộng 0,10 nhân sốc bình phương và 0,80 nhân phương sai trước. Lấy căn sau khi cộng đủ.",
    ),
    interpretation: p(
      "The variance update responds to shock magnitude, not sign. The square root restores the unsquared return unit.",
      "Cập nhật phương sai phản ứng với độ lớn sốc, không theo dấu. Căn bậc hai đưa về đơn vị tỷ suất chưa bình phương.",
    ),
    examples: [
      [20, -3, 4],
      [20, -5, 4],
      [30, 4, 7],
    ],
    calculate: (a, b, c) => Math.sqrt(a / 100 + 0.1 * b * b + 0.8 * c),
    samples: (i) => [14 + (i % 7), 2 + i, 3 + (i % 9)],
    python:
      "from math import sqrt\nvariance = a / 100 + 0.10 * b**2 + 0.80 * c\nanswer = sqrt(variance)",
  },
  { localLabs: financePythonLabs.volatility },
);

const machine = chapter(
  "python-ml",
  [
    d(
      "targets",
      p(
        "Financial targets, features and baselines",
        "Nhãn, đặc trưng và đối chứng tài chính",
      ),
      p(
        "Supervised learning fits a relationship from features to labeled outcomes. A baseline is a simple reference prediction, such as last observed value.",
        "Học có giám sát khớp quan hệ từ đặc trưng đến kết quả có nhãn. Đối chứng là dự báo tham chiếu đơn giản, ví dụ mức quan sát cuối.",
      ),
      p(
        "Specify what one row means, what is known at the feature cutoff, target horizon and metric. Keep simple and complex models on the same evaluation dates.",
        "Nêu ý nghĩa một dòng, thông tin có ở mốc đặc trưng, kỳ hạn nhãn và chỉ số. Giữ mô hình đơn giản và phức tạp trên cùng ngày đánh giá.",
      ),
      p(
        "For one-month-ahead branch cash need, previous month's net flow is eligible if published at decision time. Next month's realized fee revenue is not.",
        "Dự báo nhu cầu tiền tháng sau, dòng ròng tháng trước dùng được nếu đã công bố tại mốc. Doanh thu phí thực hiện tháng sau không được dùng.",
      ),
      p(
        "Strong prediction does not imply an action changes the target. Review feature availability and compare accuracy to usefulness under real constraints.",
        "Dự báo mạnh không ngụ ý hành động làm đổi nhãn. Xem đầu vào có sẵn và so độ chính xác với tính hữu ích dưới ràng buộc thật.",
      ),
      p(
        "A model trained on cash data uses next month's reconciled totals to predict cash needs today.",
        "Mô hình tiền dùng tổng đối chiếu tháng sau để dự báo nhu cầu hôm nay.",
      ),
      p(
        "Remove the future inputs and replay an evaluation that uses only as-of records.",
        "Bỏ đầu vào tương lai và đánh giá lại chỉ với dữ liệu đã có tại mốc.",
      ),
      p(
        "Keep the future totals because they produce low RMSE.",
        "Giữ tổng tương lai vì cho RMSE thấp.",
      ),
      p(
        "Provide a timestamp for every source and compare against a baseline available at the same decision origin.",
        "Ghi mốc từng nguồn và so chuẩn đã có ở cùng mốc quyết định.",
      ),
    ),
    d(
      "linear-model",
      p("Linear regression for prediction", "Hồi quy tuyến tính để dự báo"),
      p(
        "Linear regression predicts an additive combination of features. For pure prediction, training loss is only a fit criterion; out-of-sample loss judges usefulness.",
        "Hồi quy tuyến tính dự báo bằng tổ hợp cộng của các đặc trưng. Với dự báo, lỗi học chỉ là tiêu chí khớp; lỗi ngoài mẫu đánh giá hữu ích.",
      ),
      p(
        "Fit on past training rows, predict later labeled rows, and check average error plus residual shape. Standardize features within folds only when the estimator or penalty requires it.",
        "Khớp trên dòng học quá khứ, dự báo dòng có nhãn sau rồi xem lỗi trung bình và dạng phần dư. Chỉ chuẩn hóa bên trong phần học khi ước lượng hoặc phạt cần.",
      ),
      p(
        "A forecast 35 against actual 42 gives a signed residual +7 and absolute error 7. Even if average residual is zero, large misses matter.",
        "Dự báo 35, thực tế 42 cho phần dư có dấu +7 và lỗi tuyệt đối 7. Dù phần dư trung bình 0, dự báo lệch lớn vẫn quan trọng.",
      ),
      p(
        "Linear predictions can extrapolate outside realistic ranges. Financial targets may require non-negativity, monotonicity or other explicit constraints.",
        "Dự báo tuyến tính có thể ngoại suy ngoài miền hợp lý. Nhãn tài chính có thể cần không âm, đơn điệu hoặc ràng buộc tường minh.",
      ),
      p(
        "A second predictor improves training fit but worsens error on the next quarter.",
        "Biến thứ hai cải thiện nội mẫu nhưng làm lỗi quý sau tăng.",
      ),
      p(
        "Compare out-of-sample results and check split stability and feature availability before keeping it.",
        "So ngoài mẫu, kiểm ổn định qua phần chia và biến sẵn có trước khi giữ.",
      ),
      p(
        "Keep it solely because in-sample error decreased.",
        "Giữ chỉ vì lỗi nội mẫu giảm.",
      ),
      p(
        "Report error in original currency units and the dates where each prediction is produced.",
        "Báo lỗi bằng đơn vị tiền gốc và ngày lập từng dự báo.",
      ),
    ),
    d(
      "nonlinear",
      p(
        "Nonlinear features and capacity",
        "Đặc trưng phi tuyến và năng lực mô hình",
      ),
      p(
        "A nonlinear fitted curve can arise from polynomial features in a linear estimator or from a nonlinear estimator. Either increases the range of patterns the model can fit.",
        "Đường khớp phi tuyến có thể từ đặc trưng đa thức trong ước lượng tuyến tính hoặc từ ước lượng phi tuyến. Cả hai tăng phạm vi mẫu mô hình khớp được.",
      ),
      p(
        "Compare linear and nonlinear candidates within the same training, validation and test design. Keep preprocessing and hyperparameter selection inside training folds.",
        "So ứng viên tuyến tính và phi tuyến theo cùng thiết kế học, kiểm định và kiểm tra. Giữ tiền xử lý và chọn tham số trong phần học.",
      ),
      p(
        "Fees may grow with volume up to a discount threshold and then flatten. Polynomial features or a tree-based model can capture curvature, but test the estimate near the boundary.",
        "Phí có thể tăng theo lượng đến ngưỡng ưu đãi rồi phẳng. Đặc trưng đa thức hoặc mô hình cây có thể nắm độ cong, nhưng cần kiểm gần ngưỡng.",
      ),
      p(
        "High-degree polynomials can oscillate or extrapolate sharply. A flexible model with fewer data points is more likely to capture noise.",
        "Đa thức bậc cao có thể dao động hoặc ngoại suy rất mạnh. Mô hình linh hoạt với ít điểm dễ khớp nhiễu.",
      ),
      p(
        "A polynomial of degree nine fits every historical record but its evaluation window is small.",
        "Đa thức bậc chín khớp mọi dòng lịch sử nhưng cửa sổ đánh giá nhỏ.",
      ),
      p(
        "Evaluate a simpler model and a low-degree alternative on identical held-out dates; check predictions around and outside the training support.",
        "Đánh giá mô hình đơn giản và bậc thấp trên cùng ngày giữ lại; kiểm dự báo quanh và ngoài miền học.",
      ),
      p(
        "Infer the nine-degree curve is economically correct because all historical points match.",
        "Suy đường bậc chín đúng về kinh tế vì khớp mọi điểm lịch sử.",
      ),
      p(
        "Show error curves, parameter choices and a boundary-case stress using plausible levels of the input feature.",
        "Hiện đường lỗi, tham số và thử điểm biên với mức đặc trưng hợp lý.",
      ),
    ),
    d(
      "walk-forward",
      p(
        "Walk-forward tests and leakage controls",
        "Kiểm thử cuốn chiếu và kiểm soát rò rỉ",
      ),
      p(
        "Walk-forward evaluation fits on a past window and evaluates on a later block, then advances the cutoff. A holdout is separate from any tuning data.",
        "Đánh giá cuốn chiếu khớp cửa sổ quá khứ và đánh giá khối sau rồi tiến mốc. Mẫu giữ lại tách khỏi mọi dữ liệu chọn tham số.",
      ),
      p(
        "Use an ordered split and account for labels that span the cutoff. Fit imputation, encoding and scalers inside pipelines, then run on the next block without refitting there.",
        "Dùng chia có thứ tự và xử lý nhãn cắt qua mốc. Ước điền thiếu, mã hóa, chuẩn hóa trong pipeline rồi áp khối sau không khớp lại.",
      ),
      p(
        "A 30-day outcome for a training day just before test begins extends into the test window. Restrict training labels to fully observed windows or insert an appropriate gap.",
        "Nhãn 30 ngày cho ngày học ngay trước kiểm tra kéo qua cửa sổ kiểm tra. Giữ nhãn học đã quan sát đủ hoặc thêm khoảng cách phù hợp.",
      ),
      p(
        "A gap in row counts does not correspond to a fixed gap in days if timestamps are irregular. Use actual observation and outcome dates.",
        "Khoảng cách theo số dòng không tương đương số ngày cố định nếu mốc bất đều. Dùng ngày của quan sát và kết quả thật.",
      ),
      p(
        "A scientist standardizes the whole dataset once, then uses TimeSeriesSplit and reports the score.",
        "Nhà phân tích chuẩn hóa toàn bộ dữ liệu một lần, rồi dùng TimeSeriesSplit và báo điểm.",
      ),
      p(
        "Fit scalers separately within each training split and keep the final period untouched until the model is fixed.",
        "Ước chuẩn hóa riêng trong từng phần học và giữ kỳ cuối chưa xem đến khi chốt mô hình.",
      ),
      p(
        "Leave preprocessing on the full data because the model itself uses chronological splits.",
        "Giữ tiền xử lý trên toàn bộ vì mô hình vẫn chia thời gian.",
      ),
      p(
        "Save the cutoff and transformer parameters for each run and report fold error and final holdout separately.",
        "Lưu mốc và tham số biến đổi mỗi lần chạy, báo lỗi qua phần chia riêng lỗi cuối.",
      ),
    ),
  ],
  [
    p(
      "A simulated finance team compares a last-value baseline, linear model and polynomial model to plan next month's operating cash. Highest training fit looks attractive.",
      "Đội tài chính mô phỏng so chuẩn mức trước, tuyến tính và đa thức để lập kế hoạch tiền tháng sau. Độ khớp học cao nhất trông hấp dẫn.",
    ),
    p(
      "Run matched walk-forward comparisons, inspect large-error periods and defend the simplest model that meets a stated tolerance.",
      "So cuốn chiếu trên cùng mốc, xem kỳ lỗi lớn và bảo vệ mô hình đơn giản nhất đạt dung sai đã nêu.",
    ),
    p(
      "Use only features released by cutoff, preserve a locked final period, and report currency error, worst period and deployment limits separately.",
      "Chỉ dùng biến đã công bố tại mốc, giữ kỳ cuối khóa, báo lỗi tiền, kỳ tệ nhất và giới hạn triển khai riêng.",
    ),
  ],
  {
    name: p("Out-of-sample error improvement", "Cải thiện lỗi ngoài mẫu"),
    definition: p(
      "Compare mean absolute error (MAE) for a candidate and baseline on the same test observations. Improvement is relative to the baseline error.",
      "So sai số tuyệt đối trung bình MAE giữa ứng viên và chuẩn trên cùng quan sát kiểm tra. Cải thiện tính tương đối so lỗi chuẩn.",
    ),
    labels: [
      p("Sum of baseline absolute errors", "Tổng lỗi tuyệt đối chuẩn"),
      p("Sum of candidate absolute errors", "Tổng lỗi tuyệt đối ứng viên"),
      p("Test observations", "Số quan sát kiểm tra"),
      p("Relative MAE improvement (%)", "Cải thiện MAE tương đối (%)"),
    ],
    rule: p(
      "Divide each error total by the same test count. Subtract candidate MAE from baseline MAE, divide by the positive baseline MAE and multiply by 100.",
      "Chia từng tổng lỗi cho số quan sát chung. Lấy MAE chuẩn trừ MAE ứng viên, chia MAE chuẩn dương rồi nhân 100.",
    ),
    interpretation: p(
      "A negative value means the candidate is worse on this holdout. Changing only the common record count changes both means by the same factor, not their relative improvement.",
      "Giá trị âm nghĩa ứng viên kém hơn trên tập này. Chỉ đổi số dòng chung đổi cả hai trung bình cùng hệ số, không đổi cải thiện tương đối.",
    ),
    examples: [
      [200, 160, 20],
      [200, 230, 20],
      [320, 275, 25],
    ],
    calculate: (a, b, c) => (100 * (a / c - b / c)) / (a / c),
    samples: (i) => [105 + 3 * i, 88 + 2 * i, 8 + (i % 21)],
    python:
      "baseline_mae = a / c\ncandidate_mae = b / c\nanswer = 100 * (baseline_mae - candidate_mae) / baseline_mae",
  },
  {
    localLabs: financePythonLabs.machine,
    reading: [
      "scikit-learn: common pitfalls and pipelines",
      "https://scikit-learn.org/stable/common_pitfalls.html",
      p(
        "Read the sections on inconsistent preprocessing and data leakage.",
        "Đọc phần tiền xử lý không nhất quán và rò rỉ dữ liệu.",
      ),
    ],
    video: {
      title: p(
        "Least squares and gradient descent",
        "Bình phương tối thiểu và hạ gradient",
      ),
      credit: "StatQuest with Josh Starmer",
      id: "sDv4f4s2SB8",
      minutes: 16,
      focus: p(
        "Watch how a step direction follows the loss slope. Distinguish optimizing training loss from evaluating the resulting model on new dates.",
        "Theo dõi chiều bước đi theo độ dốc hàm lỗi. Phân biệt tối ưu lỗi học và đánh giá mô hình ở ngày mới.",
      ),
      summary: p(
        "Gradient descent updates parameters to reduce an objective. An optimizer can reduce training loss without improving generalization; use the course's time split to verify usefulness.",
        "Hạ gradient cập nhật tham số để giảm mục tiêu. Tối ưu có thể giảm lỗi học mà không cải thiện khái quát hóa; dùng chia thời gian của học phần để kiểm.",
      ),
    },
  },
);

export const financePythonModules = [
  python,
  collections,
  numpy,
  pandas,
  plots,
  series,
  panels,
  volatility,
  machine,
] as const;
