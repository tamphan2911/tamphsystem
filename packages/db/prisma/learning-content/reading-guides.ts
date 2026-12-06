import type { Bilingual } from "../../../../apps/web/sites/learn/lib/economicsModels";
import manifest from "./reading-materials.json";

export type ReadingFile = keyof typeof manifest.files;
export const readingRoot = "/course-materials/further-reading";
export function readingLink(file: ReadingFile, language: 0 | 1) {
  const [source, title] = manifest.files[file] as [
    keyof typeof manifest.sources,
    string,
    ...number[],
  ];
  const details = manifest.sources[source];
  const label =
    source === "micro" || source === "macro"
      ? `OpenStax, ${title}`
      : details.title;
  return `[${label} (${language ? "PDF tiếng Anh" : "English PDF"})](${readingRoot}/${file}.pdf) · [${language ? "Nguồn gốc" : "Source"}](${details.page}), [${details.license}](${details.licenseUrl}).`;
}

type Guide = {
  anchor: string;
  background: Bilingual;
  reading?: ReadingFile;
};
function guide(
  anchor: string,
  en: string,
  vi: string,
  reading?: ReadingFile,
): Guide {
  return { anchor, background: [en, vi], reading };
}

// One concept-first anchor per module; investigate a causal change, not just a chart control.
export const financeGuides = [
  guide(
    "python-finance-setup-first-program",
    "A program turns a stated procedure into reproducible instructions. Its inputs are the facts you supply, its state is the values it holds during execution, and its output is what it returns or displays. A ledger program can start with cash on hand, apply receipts and payments in sequence, and report closing cash.",
    "Chương trình biến một quy trình thành các chỉ dẫn có thể lặp lại. Đầu vào là dữ kiện cung cấp, trạng thái là giá trị được giữ khi chạy, đầu ra là kết quả trả về hoặc hiển thị. Chương trình sổ tiền có thể nhận số dư đầu, lần lượt cộng thu trừ chi rồi báo số dư cuối.",
  ),
  guide(
    "python-finance-numbers-type-choices",
    "A type describes what a value represents and which operations are meaningful. For example, a branch code such as 007 is text, while 700 cents is an integer amount. If you convert both to numbers, the branch code loses a meaningful leading zero. Decide the unit and type before computing.",
    "Kiểu mô tả giá trị đại diện cho gì và phép toán nào có ý nghĩa. Mã chi nhánh 007 là văn bản, còn 700 cent là số tiền nguyên. Đổi cả hai sang số sẽ làm mất chữ số 0 có ý nghĩa ở mã. Hãy chọn đơn vị và kiểu trước khi tính.",
  ),
  guide(
    "python-finance-control-boolean-tests",
    "A Boolean expression is a proposition with exactly two outcomes, True or False. A condition uses that outcome to select a branch; a loop repeatedly checks or applies a rule. Translating bank policy into code starts by deciding which outcomes include the boundary, such as whether exactly zero is overdrawn.",
    "Biểu thức Boolean là mệnh đề chỉ có hai kết quả True hoặc False. Điều kiện dùng kết quả để chọn nhánh; vòng lặp kiểm tra hoặc áp dụng quy tắc nhiều lần. Khi chuyển chính sách ngân hàng thành mã, hãy xác định nhánh nào chứa điểm biên, chẳng hạn số dư đúng 0 có phải thấu chi không.",
  ),
  guide(
    "python-finance-functions-define-and-call",
    "A function is a named computation with an interface. A parameter is a name in the definition; an argument is the concrete value supplied by a caller. Return makes the value available to the caller, while print only displays it. Separate the interest calculation from how the result is shown.",
    "Hàm là phép tính có tên và giao diện. Tham số là tên trong định nghĩa; đối số là giá trị cụ thể khi gọi. Return đưa giá trị cho bên gọi, còn print chỉ hiển thị. Hãy tách phép tính lãi khỏi cách trình bày kết quả.",
  ),
  guide(
    "python-finance-strings-string-positions",
    "A string is an ordered sequence of characters, not a number. Indexes identify positions; a slice selects a range without changing the original. For a reference such as HCM-0042, treat the prefix and serial as fields. The leading zeros belong to the identifier.",
    "Chuỗi là dãy ký tự có thứ tự, không phải số. Chỉ số xác định vị trí; lát cắt chọn khoảng mà không đổi chuỗi gốc. Với mã HCM-0042, coi tiền tố và số thứ tự là hai trường. Các số 0 đầu là một phần của định danh.",
  ),
  guide(
    "python-finance-lists-list-edits",
    "A list stores an ordered collection that can change. A cash-flow list preserves chronology, including repeat values: two equal payments on different days are two events. Ask whether an operation changes the list in place or returns a separate value before using it in a running balance.",
    "Danh sách lưu tập hợp có thứ tự và thay đổi được. Danh sách dòng tiền giữ trình tự và giá trị lặp: cùng số tiền chi ở hai ngày là hai giao dịch. Trước khi tính số dư lũy kế, phân biệt phép sửa trực tiếp với phép trả giá trị mới.",
  ),
  guide(
    "python-finance-files-files-and-formats",
    "A file persists data after a process exits. A format describes how bytes represent records; a schema specifies what each field means and which values are valid. A comma-separated values (CSV) file may encode money as integer cents and keep an account code as text. Validate both before posting rows.",
    "Tệp giữ dữ liệu sau khi chương trình kết thúc. Định dạng mô tả cách biểu diễn bản ghi; lược đồ quy định ý nghĩa và giá trị hợp lệ của từng trường. Tệp CSV (giá trị phân cách bằng dấu phẩy) có thể dùng cent nguyên cho tiền và văn bản cho mã tài khoản. Hãy kiểm tra cả hai trước khi ghi sổ.",
  ),
  guide(
    "python-finance-tkinter-desktop-and-events",
    "A graphical user interface (GUI) displays state and responds to events. An event is an action such as a click; a callback is the function invoked for it. A withdrawal form should read and validate the entry, compute the result, then update the display only when the rule accepts it.",
    "Giao diện đồ họa (GUI) hiển thị trạng thái và phản hồi sự kiện. Sự kiện là hành động như bấm nút; callback là hàm được gọi khi xảy ra sự kiện. Biểu mẫu rút tiền nên đọc và kiểm đầu vào, tính kết quả rồi chỉ cập nhật màn hình khi quy tắc chấp nhận.",
  ),
] as const;

export const scienceGuides = [
  guide(
    "python-data-science-profile-guided-trace",
    "A data profile inventories shape, data types, missing values and plausible ranges before analysis. The unit of observation identifies what one row means; until that is clear, a count of rows can be mistaken for a count of distinct buyers. Treat a recorded zero differently from a missing value.",
    "Khảo sát dữ liệu kiểm hình dạng, kiểu, giá trị thiếu và miền hợp lý trước phân tích. Đơn vị quan sát cho biết một hàng nói về gì; nếu chưa rõ sẽ dễ nhầm số hàng với số người mua phân biệt. Phân biệt số 0 đã quan sát với giá trị thiếu.",
  ),
  guide(
    "python-data-science-numpy-guided-trace",
    "An array stores values indexed along one or more dimensions. NumPy arrays typically have one data type; shape gives the length along each axis. A Boolean mask gives one keep-or-drop decision per element. Inspect its shape and count the selected values before summarizing them.",
    "Mảng lưu giá trị được đánh chỉ số theo một hoặc nhiều chiều. Mảng NumPy thường có một kiểu dữ liệu; hình dạng cho độ dài mỗi trục. Mặt nạ Boolean cho một quyết định giữ hoặc bỏ mỗi phần tử. Kiểm tra hình dạng và đếm số phần tử giữ trước khi tổng hợp.",
  ),
  guide(
    "python-data-science-pandas-guided-trace",
    "A DataFrame is a labeled table with rows and columns. Grouping partitions rows by key; aggregation reduces each group to a statistic. Define the row grain, denominator, and missing-value policy before computing a group mean. Joining a non-unique lookup can duplicate rows before the aggregation.",
    "DataFrame là bảng có nhãn hàng và cột. Phân nhóm tách hàng theo khóa; tổng hợp rút mỗi nhóm thành chỉ tiêu. Xác định cấp hàng, mẫu số và quy tắc xử lý thiếu trước khi tính trung bình nhóm. Nối với bảng tra khóa trùng có thể nhân số hàng trước khi gộp.",
  ),
  guide(
    "python-data-science-audit-guided-trace",
    "A data audit tests whether a published result can be reproduced from specified inputs and rules. Reconcile counts, check missingness, and compare the current calculation with an independent baseline. A larger rate may reflect a smaller denominator rather than additional events.",
    "Kiểm toán dữ liệu xem kết quả công bố có tái lập được từ đầu vào và quy tắc đã nêu không. Đối chiếu số lượng, kiểm giá trị thiếu và so phép tính hiện tại với mốc độc lập. Tỷ lệ cao hơn có thể do mẫu số nhỏ đi chứ không phải thêm sự kiện.",
  ),
] as const;

export const microGuides = [
  guide(
    "scarcity",
    "Scarcity means that not all desired options can be taken at once. A feasible choice satisfies the resource constraint; its opportunity cost is the value of the best feasible alternative forgone, not the sum of every missed opportunity. Think of study time and paid work competing for the same hour.",
    "Khan hiếm nghĩa là không thể thực hiện mọi lựa chọn mong muốn cùng lúc. Lựa chọn khả thi thỏa ràng buộc nguồn lực; chi phí cơ hội là giá trị phương án khả thi tốt nhất bị bỏ, không phải tổng mọi cơ hội. Giờ học và giờ làm có thể tranh cùng một giờ.",
    "micro-choices",
  ),
  guide(
    "market-boundary",
    "A market is defined by a product, place, and time. Demand describes willingness and ability to buy at each possible price; supply describes willingness and ability to sell. To analyze a change, first decide whether it changed the price along a curve or changed the quantities offered at all prices.",
    "Thị trường được xác định theo hàng hóa, nơi và thời gian. Cầu là mức sẵn lòng và có khả năng mua ở mỗi giá; cung là mức sẵn lòng và có khả năng bán. Khi phân tích thay đổi, trước hết phân biệt đổi giá dọc đường với đổi lượng ở mọi giá.",
    "micro-market",
  ),
  guide(
    "preferences",
    "Preferences rank baskets; they do not tell us what the consumer can afford. An indifference curve groups equally preferred baskets. A budget line instead represents the prices and income constraint. The consumer chooses the most preferred affordable basket, which may be on a boundary.",
    "Sở thích xếp hạng giỏ hàng; không cho biết mua được gì. Đường bàng quan tập hợp các giỏ được ưa thích ngang nhau. Đường ngân sách biểu diễn mức giá và thu nhập. Người mua chọn giỏ ưa thích nhất có thể mua, đôi khi ở biên.",
    "micro-consumer",
  ),
  guide(
    "technology",
    "A production function relates feasible maximum output to inputs and technology. In the short run at least one input is fixed; in the long run all inputs can vary. If a bakery adds workers but keeps the same oven, measure additional loaves separately from output per worker.",
    "Hàm sản xuất liên hệ sản lượng tối đa khả thi với đầu vào và công nghệ. Ngắn hạn có ít nhất một đầu vào cố định; dài hạn mọi đầu vào thay đổi được. Nếu tiệm thêm lao động nhưng giữ lò cũ, hãy tách số bánh tăng thêm khỏi sản lượng bình quân mỗi người.",
    "micro-production",
  ),
  guide(
    "economic-cost",
    "Economic cost includes the value of resources the firm already owns, not just cash outlays. Fixed cost does not vary with current output in the period considered; sunk cost cannot be recovered even if the decision is reversed. These ideas answer different questions: what varies, and what can still be avoided?",
    "Chi phí kinh tế gồm giá trị nguồn lực hãng đã sở hữu, không chỉ tiền chi. Chi phí cố định không đổi theo sản lượng trong kỳ xét; chi phí chìm không thu hồi được khi đảo quyết định. Hai ý trả lời hai câu khác: khoản nào thay đổi và khoản nào còn tránh được?",
    "micro-costs",
  ),
  guide(
    "price-taking",
    "A price-taking firm is too small to affect the market price by changing its own output. Its marginal revenue equals the given price. It compares marginal revenue and marginal cost to choose output, then checks whether revenue covers avoidable costs before deciding whether to operate.",
    "Hãng nhận giá quá nhỏ để tác động giá thị trường khi đổi lượng của mình. Doanh thu cận biên bằng giá cho trước. Hãng so doanh thu và chi phí cận biên để chọn lượng, rồi kiểm doanh thu có bù chi phí tránh được trước khi quyết định hoạt động.",
    "micro-competition",
  ),
  guide(
    "barriers",
    "A monopoly is a single seller in a defined market without a close substitute. Barriers to entry may be legal, resource-based, or related to costs. A downward-sloping demand curve gives the seller a choice between price and quantity, not the ability to choose both freely.",
    "Độc quyền là một người bán trong thị trường xác định không có hàng thay thế gần. Rào cản gia nhập có thể do pháp lý, nguồn lực hoặc chi phí. Đường cầu dốc xuống buộc người bán đánh đổi giá và lượng, không tự do chọn cả hai.",
    "micro-monopoly",
  ),
  guide(
    "differentiation",
    "With differentiated products, buyers see imperfect substitutes. Under oligopoly there are few strategically significant sellers, so one seller's best choice may depend on the others. Distinguish product differentiation, market concentration, and strategic interdependence when describing a market.",
    "Với sản phẩm khác biệt, người mua thấy các hàng thay thế không hoàn hảo. Trong độc quyền nhóm có ít người bán đáng kể, nên lựa chọn tốt nhất của một hãng có thể tùy đối thủ. Hãy phân biệt khác biệt sản phẩm, mức tập trung và phụ thuộc chiến lược.",
    "micro-oligopoly",
  ),
  guide(
    "derived-labor",
    "Demand for an input is derived from demand for its output. What matters for one extra hour of work is the value of the additional output, not the average revenue of the whole team. Hold output price and other inputs fixed when isolating productivity.",
    "Cầu đầu vào phát sinh từ cầu đầu ra. Với một giờ làm thêm, điều quan trọng là giá trị sản lượng tăng thêm, không phải doanh thu bình quân của cả nhóm. Giữ giá đầu ra và đầu vào khác cố định khi xét riêng năng suất.",
    "micro-labor",
  ),
  guide(
    "reading-method",
    "A policy case has a baseline, a proposed change, and affected groups. Measure gains and losses against the same baseline. Economic efficiency asks about total surplus and avoidable losses; equity asks who receives the gains or bears the losses. One criterion does not answer the other.",
    "Tình huống chính sách có mốc gốc, thay đổi đề xuất và các nhóm chịu tác động. Đo lợi ích và tổn thất theo cùng mốc. Hiệu quả hỏi tổng thặng dư và tổn thất tránh được; công bằng hỏi ai hưởng lợi và ai chịu phí. Hai tiêu chí không thay cho nhau.",
    "micro-externalities",
  ),
] as const;

export const macroGuides = [
  guide(
    "indicators",
    "Keep three questions separate: how much the economy produces, how quickly the price level changes, and how many participants cannot find work. Output is measured over a period; the level and growth rate answer different questions. A rise in real output can coexist with falling employment in one sector.",
    "Tách ba câu hỏi: nền kinh tế sản xuất bao nhiêu, mức giá đổi nhanh ra sao và bao nhiêu người trong lực lượng lao động chưa có việc. Sản lượng được đo theo kỳ; mức và tốc độ tăng trả lời hai câu khác. Sản lượng thực có thể tăng dù một ngành giảm việc làm.",
    "macro-ad-as",
  ),
  guide(
    "gdp",
    "Gross domestic product counts production within the domestic territory during a specified period. Domestic describes location, not investor nationality. The expenditure, income and production approaches record the same activity from different sides. Identify which transaction adds a newly produced good or service before adding values.",
    "Tổng sản phẩm trong nước tính sản xuất trong lãnh thổ trong một kỳ. Trong nước chỉ địa điểm, không phải quốc tịch nhà đầu tư. Ba cách chi tiêu, thu nhập và sản xuất nhìn cùng hoạt động từ các phía. Xác định giao dịch nào có hàng hóa hoặc dịch vụ mới trước khi cộng.",
    "macro-output",
  ),
  guide(
    "consumption",
    "Consumption is household spending on goods and services. In a simple consumption equation, autonomous consumption does not depend on current disposable income; induced consumption changes when disposable income changes. Keep planned spending separate from production until the equilibrium condition is applied.",
    "Tiêu dùng là chi tiêu hộ gia đình cho hàng hóa và dịch vụ. Trong hàm đơn giản, tiêu dùng tự định không phụ thuộc thu nhập khả dụng hiện tại; tiêu dùng cảm ứng đổi theo thu nhập khả dụng. Tách chi dự kiến khỏi sản lượng cho đến khi áp điều kiện cân bằng.",
    "macro-expenditure",
  ),
  guide(
    "instruments",
    "Fiscal policy works through government purchases, taxes, and transfers. Purchases directly enter demand in the expenditure model; transfers and tax changes first alter households' disposable income. The eventual output response depends on how much additional income is spent domestically.",
    "Chính sách tài khóa tác động qua chi mua công, thuế và chuyển giao. Chi mua trực tiếp vào cầu trong mô hình chi tiêu; chuyển giao và thuế trước hết đổi thu nhập khả dụng. Phản ứng sản lượng còn tùy tỷ lệ thu nhập tăng được chi trong nước.",
    "macro-fiscal",
  ),
  guide(
    "definitions",
    "Money can be a medium of exchange, a unit of account, and a store of value. These functions are distinct: an asset may store purchasing power without being commonly accepted at checkout. Banks connect deposit, payment, and lending services; not every financial asset counts as money.",
    "Tiền có thể làm phương tiện trao đổi, đơn vị tính toán và phương tiện lưu giữ giá trị. Ba chức năng khác nhau: một tài sản có thể giữ sức mua mà không được nhận phổ biến khi thanh toán. Ngân hàng kết nối gửi tiền, thanh toán và cho vay; không phải mọi tài sản tài chính đều là tiền.",
    "macro-money",
  ),
  guide(
    "is",
    "**IS** stands for **investment–saving**: the curve collects combinations of real output and interest at which planned purchases equal production. In a simple closed economy without government, that equality implies planned investment equals saving. **LM** stands for **liquidity preference–money supply** and describes money-market equilibrium. Before combining them, derive the goods-market relationship alone with the price level taken as given.",
    "**IS** là **đầu tư–tiết kiệm** (investment–saving): đường tập hợp các cặp sản lượng thực và lãi suất mà tại đó chi mua dự kiến bằng sản lượng. Trong nền kinh tế đóng đơn giản không có chính phủ, điều này hàm ý đầu tư dự kiến bằng tiết kiệm. **LM** là **ưa thích thanh khoản–cung tiền** (liquidity preference–money supply), mô tả cân bằng thị trường tiền. Trước khi ghép, hãy dựng riêng quan hệ hàng hóa với mức giá cho trước.",
  ),
  guide(
    "inflation-types",
    "The price level summarizes the cost of a basket. Inflation is the rate at which that level rises; disinflation is a slowdown in the rate, and deflation is a fall in the level. A one-time price shock need not cause persistent inflation if it does not keep repeating or spread through expectations and costs.",
    "Mức giá tóm tắt chi phí một giỏ hàng. Lạm phát là tốc độ tăng mức đó; giảm tốc lạm phát là tỷ lệ tăng chậm lại, còn giảm phát là mức giá đi xuống. Cú sốc giá một lần không nhất thiết tạo lạm phát kéo dài nếu không lặp lại hay lan qua kỳ vọng và chi phí.",
    "macro-prices",
  ),
  guide(
    "trade",
    "Absolute advantage means using fewer resources to make a good; comparative advantage means giving up less of another good. Specialization is based on opportunity cost, even when one country is more productive in both goods. The exchange rate is a separate price, expressed with a stated currency convention.",
    "Lợi thế tuyệt đối nghĩa là dùng ít nguồn lực hơn để làm hàng; lợi thế so sánh nghĩa là phải bỏ ít hàng khác hơn. Chuyên môn hóa dựa trên chi phí cơ hội dù một nước có năng suất cao hơn ở cả hai hàng. Tỷ giá là một giá riêng, yết theo quy ước đồng tiền nêu rõ.",
    "macro-trade",
  ),
] as const;

export const researchGuides = [
  guide(
    "knowledge",
    "A research claim ties a well-defined question to evidence and a method. An observation describes what happened; an association compares patterns; a causal claim says the outcome would change under a different exposure. Use different evidence standards for each, including when evaluating a loan or payment policy.",
    "Luận điểm nghiên cứu nối câu hỏi có phạm vi rõ với bằng chứng và phương pháp. Quan sát mô tả điều đã xảy ra; liên hệ so mẫu hình; nhân quả nói kết cục sẽ đổi nếu mức tiếp xúc khác. Cần chuẩn bằng chứng khác nhau, kể cả khi đánh giá chính sách cho vay hay thanh toán.",
  ),
  guide(
    "scope",
    "A research design connects the question, target population, comparison, observation period, and measurement plan. A mechanism explains how the proposed relationship could arise; an estimand states what quantity you intend to learn. The claim should not extend beyond the population and evidence the design can support.",
    "Thiết kế nghiên cứu nối câu hỏi, quần thể đích, phép so sánh, thời kỳ và kế hoạch đo. Cơ chế giải thích quan hệ có thể xảy ra thế nào; đại lượng đích nêu bạn muốn ước lượng gì. Kết luận không nên vượt quần thể và bằng chứng thiết kế có thể hỗ trợ.",
  ),
  guide(
    "query",
    "A reproducible search records the question, expressions, platform, date, and selection criteria. Within one concept combine synonyms with OR; combine different concepts with AND. Then screen results against rules set before seeing the results and record exclusions separately from duplicates.",
    "Tìm kiếm tái lập ghi câu hỏi, biểu thức, nền tảng, ngày và tiêu chí chọn. Trong một khái niệm, nối từ đồng nghĩa bằng OR; nối khái niệm khác bằng AND. Sau đó sàng lọc theo quy tắc đặt trước, ghi bản bị loại riêng với bản trùng.",
  ),
  guide(
    "library",
    "A reference manager stores records and their metadata (information describing each work). An EndNote library is not merely a folder of downloaded PDFs. Structured fields such as author, year, and title drive citation output. An incorrect record remains incorrect even if the bibliography looks polished.",
    "Trình quản lý tài liệu lưu bản ghi và siêu dữ liệu mô tả tác phẩm. Thư viện EndNote không chỉ là thư mục PDF. Các trường như tác giả, năm và nhan đề tạo đầu ra trích dẫn. Bản ghi sai vẫn sai dù danh mục trình bày đẹp.",
  ),
  guide(
    "levels",
    "Operationalization turns an abstract concept into an observable measure. Measurement level describes which comparisons make sense: categories, order, equal intervals, or meaningful ratios. A risk class coded 1–5 has order but the difference between adjacent categories may not be constant.",
    "Thao tác hóa chuyển khái niệm trừu tượng thành thước đo quan sát được. Cấp đo cho biết phép so nào hợp lý: phân loại, thứ bậc, khoảng đều hoặc tỷ số có nghĩa. Hạng rủi ro mã 1–5 có thứ tự nhưng khoảng cách giữa hai hạng kề chưa chắc bằng nhau.",
  ),
  guide(
    "method-choice",
    "A qualitative design seeks meaning, processes, or mechanisms through evidence such as interviews. A quantitative design measures patterns or effects with a stated population and estimand. Mixed methods deliberately connect the two kinds of evidence; collecting both separately does not by itself integrate them.",
    "Thiết kế định tính tìm ý nghĩa, quy trình hay cơ chế qua bằng chứng như phỏng vấn. Định lượng đo mẫu hình hoặc tác động với quần thể và đại lượng đích rõ. Phương pháp hỗn hợp chủ động nối hai loại bằng chứng; chỉ thu thập song song chưa phải tích hợp.",
  ),
  guide(
    "data-audit",
    "Before modeling, reconcile one row with its unit of analysis, check allowable values and inspect missingness. Distinguish a data-quality error from a rare but valid value. An analysis report should name the rule used to exclude observations and show how the denominator changed.",
    "Trước khi lập mô hình, đối chiếu mỗi hàng với đơn vị phân tích, kiểm miền giá trị và mẫu thiếu. Tách lỗi dữ liệu khỏi giá trị hiếm nhưng hợp lệ. Báo cáo cần nêu quy tắc loại quan sát và cho thấy mẫu số đã đổi thế nào.",
  ),
  guide(
    "identity",
    "A journal carries articles, an owner or publisher manages it, and an index records it under specified coverage. Distinguish title, serial identifier, article identifier, and publication year. A logo or a rank quoted on a promotional page is not a substitute for checking the primary source.",
    "Tạp chí chứa bài, đơn vị sở hữu hoặc nhà xuất bản quản lý, còn chỉ mục ghi nhận với phạm vi nhất định. Phân biệt tên, mã ấn phẩm liên tục, mã bài và năm. Biểu trưng hoặc thứ hạng trên trang quảng bá không thay việc kiểm nguồn chính thức.",
  ),
  guide(
    "architecture",
    "A proposal is a plan for a study rather than a report of results that do not yet exist. Its question determines which studies are relevant, the methods show what evidence could answer it, and the limitations describe what the design cannot infer. Make the search and references reproducible.",
    "Đề cương là kế hoạch nghiên cứu chứ không phải báo cáo kết quả chưa tồn tại. Câu hỏi xác định tài liệu liên quan, phương pháp cho thấy bằng chứng nào trả lời được, và giới hạn nêu điều thiết kế không suy ra được. Hãy để người khác tái lập việc tìm và danh mục.",
  ),
] as const;
