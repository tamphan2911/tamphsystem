import type {
  Bilingual,
  EconomicsModelKey,
} from "../../../../apps/web/sites/learn/lib/economicsModels";
import { readingLink, type ReadingFile } from "./reading-guides";

const words: readonly (readonly [string, string, string])[] = [
  [
    "PPF",
    "Production possibilities frontier: the maximum feasible combinations of two outputs.",
    "Đường giới hạn khả năng sản xuất: các kết hợp tối đa khả thi của hai sản phẩm.",
  ],
  [
    "MRS",
    "Marginal rate of substitution: how much of one good the consumer would trade for another at equal satisfaction.",
    "Tỷ lệ thay thế cận biên: lượng một hàng người mua sẵn sàng đổi lấy hàng kia mà giữ mức thỏa mãn.",
  ],
  [
    "MRTS",
    "Marginal rate of technical substitution: how much of one input can replace another at fixed output.",
    "Tỷ lệ thay thế kỹ thuật cận biên: lượng một đầu vào có thể thay đầu vào kia khi giữ sản lượng.",
  ],
  [
    "MC",
    "Marginal cost: the extra cost of one more unit of output.",
    "Chi phí cận biên: chi phí tăng khi sản xuất thêm một đơn vị.",
  ],
  [
    "MR",
    "Marginal revenue: the extra total revenue from one more unit sold.",
    "Doanh thu cận biên: doanh thu tổng tăng thêm khi bán một đơn vị.",
  ],
  [
    "AC",
    "Average cost: cost per unit of output.",
    "Chi phí bình quân: chi phí mỗi đơn vị sản lượng.",
  ],
  [
    "ATC",
    "Average total cost: total cost divided by output.",
    "Tổng chi phí bình quân: tổng chi phí chia sản lượng.",
  ],
  [
    "AVC",
    "Average variable cost: variable cost per unit of output.",
    "Chi phí biến đổi bình quân: chi phí biến đổi mỗi đơn vị.",
  ],
  [
    "AFC",
    "Average fixed cost: fixed cost spread over each unit produced.",
    "Chi phí cố định bình quân: chi phí cố định chia số đơn vị sản xuất.",
  ],
  [
    "TR",
    "Total revenue: all revenue from the units sold.",
    "Tổng doanh thu: toàn bộ doanh thu do lượng bán tạo ra.",
  ],
  [
    "MRP",
    "Marginal revenue product: extra revenue attributable to one more unit of input.",
    "Sản phẩm doanh thu cận biên: doanh thu tăng do thêm một đơn vị đầu vào.",
  ],
  [
    "GDP",
    "Gross domestic product: the market value of final production within an economy during a period.",
    "Tổng sản phẩm trong nước: giá trị thị trường của sản xuất cuối cùng trong lãnh thổ trong một kỳ.",
  ],
  [
    "GNI",
    "Gross national income: domestic production income plus net primary income from abroad.",
    "Tổng thu nhập quốc gia: thu nhập từ sản xuất trong nước cộng thu nhập sơ cấp ròng từ nước ngoài.",
  ],
  [
    "CPI",
    "Consumer price index: a measure of what happens to the price of a consumer basket.",
    "Chỉ số giá tiêu dùng: đo thay đổi chi phí giỏ hàng và dịch vụ tiêu dùng.",
  ],
  [
    "AD",
    "Aggregate demand: real output demanded at each overall price level.",
    "Tổng cầu: lượng sản lượng thực được cầu ứng với từng mức giá chung.",
  ],
  [
    "AS",
    "Aggregate supply: output supplied at each overall price level.",
    "Tổng cung: sản lượng được cung ứng ứng với từng mức giá chung.",
  ],
  [
    "SRAS",
    "Short-run aggregate supply: the output-price relationship before all costs have adjusted.",
    "Tổng cung ngắn hạn: quan hệ sản lượng–giá trước khi mọi chi phí điều chỉnh.",
  ],
  [
    "LRAS",
    "Long-run aggregate supply: sustainable production after price and wage adjustment.",
    "Tổng cung dài hạn: sản lượng bền vững sau điều chỉnh giá và lương.",
  ],
  [
    "MPC",
    "Marginal propensity to consume: the fraction of an extra unit of disposable income spent on consumption.",
    "Xu hướng tiêu dùng cận biên: phần của một đơn vị thu nhập khả dụng tăng thêm dùng cho tiêu dùng.",
  ],
  [
    "MPS",
    "Marginal propensity to save: the fraction of an extra unit of disposable income saved.",
    "Xu hướng tiết kiệm cận biên: phần của một đơn vị thu nhập khả dụng tăng thêm được tiết kiệm.",
  ],
  [
    "IS",
    "Investment–saving: the curve of output and interest-rate pairs consistent with goods-market equilibrium.",
    "Đầu tư–tiết kiệm: đường các cặp sản lượng và lãi suất cho cân bằng thị trường hàng hóa.",
  ],
  [
    "LM",
    "Liquidity preference–money supply: the curve of output and interest-rate pairs that balance demand for money with supply.",
    "Ưa thích thanh khoản–cung tiền: đường các cặp sản lượng và lãi suất cân bằng cầu và cung tiền.",
  ],
  [
    "PPP",
    "Purchasing power parity: a comparison that takes account of relative price levels across economies.",
    "Ngang giá sức mua: so sánh có tính mức giá tương đối giữa các nền kinh tế.",
  ],
  [
    "NX",
    "Net exports: exports minus imports.",
    "Xuất khẩu ròng: xuất khẩu trừ nhập khẩu.",
  ],
  [
    "CSV",
    "Comma-separated values: a plain-text tabular format. Quoting protects delimiters inside a field.",
    "Giá trị phân cách bằng dấu phẩy: định dạng bảng dạng văn bản; dấu nháy bảo vệ dấu phân cách bên trong trường.",
  ],
  [
    "UTF-8",
    "Unicode Transformation Format (8-bit): a text encoding that preserves Vietnamese and other Unicode characters.",
    "Định dạng mã hóa Unicode theo byte: giữ được tiếng Việt có dấu và các ký tự Unicode khác.",
  ],
  [
    "IDE",
    "Integrated development environment: an editor bundled with tools for running and debugging code.",
    "Môi trường phát triển tích hợp: trình soạn thảo kèm công cụ chạy và gỡ lỗi mã.",
  ],
  [
    "GUI",
    "Graphical user interface: windows, buttons, and visual controls through which a person uses a program.",
    "Giao diện đồ họa: cửa sổ, nút và điều khiển trực quan để dùng chương trình.",
  ],
  [
    "API",
    "Application programming interface: a documented contract for software to request data or an operation.",
    "Giao diện lập trình ứng dụng: hợp đồng quy định cách phần mềm yêu cầu dữ liệu hoặc thao tác.",
  ],
  [
    "NaN",
    "Not a number: a floating-point marker often used in arrays to represent missing numeric observations.",
    "Không phải số: dấu chấm động thường dùng trong mảng để biểu diễn thiếu quan sát dạng số.",
  ],
  [
    "DOI",
    "Digital object identifier: a persistent identifier assigned to a work or object, not a quality rating.",
    "Mã định danh đối tượng số: mã bền vững cho tác phẩm hoặc đối tượng, không phải xếp hạng chất lượng.",
  ],
  [
    "ISSN",
    "International Standard Serial Number: identifies a serial title and its edition or medium.",
    "Mã số tiêu chuẩn quốc tế cho ấn phẩm nhiều kỳ: nhận diện tên và ấn bản hoặc phương tiện của ấn phẩm.",
  ],
  [
    "ISBN",
    "International Standard Book Number: identifies a book edition and format.",
    "Mã số tiêu chuẩn quốc tế cho sách: nhận diện ấn bản và định dạng sách.",
  ],
  [
    "RIS",
    "Research Information Systems tagged exchange format: transfers bibliographic fields between reference tools.",
    "Định dạng trao đổi gắn thẻ RIS: chuyển trường thư mục giữa các công cụ quản lý tài liệu.",
  ],
  [
    "CWYW",
    "Cite While You Write: EndNote’s tool for inserting linked citations into a document.",
    "Cite While You Write (trích dẫn trong khi viết): công cụ EndNote chèn trích dẫn liên kết vào văn bản.",
  ],
  [
    "VJOL",
    "Vietnam Journals Online: a platform for discovering Vietnamese journals and articles.",
    "Tạp chí Khoa học Việt Nam Trực tuyến: nền tảng tra cứu tạp chí và bài báo Việt Nam.",
  ],
  [
    "SSCI",
    "Social Sciences Citation Index: Clarivate’s social-science citation index.",
    "Chỉ mục Trích dẫn Khoa học Xã hội của Clarivate.",
  ],
  [
    "SCIE",
    "Science Citation Index Expanded: Clarivate’s expanded science citation index.",
    "Chỉ mục Trích dẫn Khoa học Mở rộng của Clarivate.",
  ],
  [
    "ESCI",
    "Emerging Sources Citation Index: an index within the Web of Science Core Collection.",
    "Chỉ mục Trích dẫn Nguồn Mới nổi trong Web of Science Core Collection.",
  ],
  [
    "JCR",
    "Journal Citation Reports: Clarivate’s journal-level indicators and rankings.",
    "Journal Citation Reports: báo cáo chỉ số và xếp hạng cấp tạp chí của Clarivate.",
  ],
  [
    "JIF",
    "Journal Impact Factor: a citation indicator computed for a journal, not for one article.",
    "Hệ số tác động tạp chí: chỉ số trích dẫn tính cho tạp chí, không phải cho từng bài.",
  ],
  [
    "SJR",
    "SCImago Journal Rank: a source-level citation indicator that weights citations by their origins.",
    "Xếp hạng tạp chí SCImago: chỉ số cấp nguồn sử dụng trọng số theo nguồn trích dẫn.",
  ],
  [
    "ABDC",
    "Australian Business Deans Council: publishes a discipline-oriented journal quality list.",
    "Hội đồng Trưởng khoa Kinh doanh Australia: công bố danh mục chất lượng tạp chí theo ngành.",
  ],
  [
    "OLS",
    "Ordinary least squares: estimates a linear relationship by minimizing squared residuals.",
    "Bình phương tối thiểu thông thường: ước lượng quan hệ tuyến tính bằng cách tối thiểu hóa tổng bình phương phần dư.",
  ],
  [
    "RCT",
    "Randomized controlled trial: assignment to study conditions is randomized.",
    "Thử nghiệm đối chứng ngẫu nhiên: phân vào các điều kiện nghiên cứu bằng ngẫu nhiên.",
  ],
  [
    "PRISMA",
    "Preferred Reporting Items for Systematic Reviews and Meta-Analyses: a reporting guideline, not a measure of study quality.",
    "Các mục báo cáo ưu tiên cho tổng quan hệ thống và phân tích gộp: hướng dẫn báo cáo, không phải thước đo chất lượng nghiên cứu.",
  ],
  [
    "VHLSS",
    "Vietnam Household Living Standards Survey: a source for studying conditions and indicators at household level.",
    "Khảo sát mức sống dân cư Việt Nam: nguồn để nghiên cứu điều kiện và chỉ tiêu ở cấp hộ gia đình.",
  ],
];

export function vocabulary(
  title: string,
  content: string,
  language: 0 | 1,
  family: string,
) {
  const wording = `${title}\n${content.replace(/```[\s\S]*?```|https?:\/\/[^\s)]+/g, "")}`;
  const economics = family === "micro" || family === "macro";
  const items = words.filter(([term, en]) => {
    if (
      ["IS", "LM", "AS", "AD", "TR", "AC", "MC", "MR", "NX"].includes(term) &&
      !economics
    )
      return false;
    const acronym = new RegExp(`(?<![A-Za-z0-9])${term}(?![A-Za-z0-9])`);
    return (
      acronym.test(wording) &&
      !wording.toLowerCase().includes(en.split(":")[0]!.toLowerCase())
    );
  });
  if (!items.length) return "";
  return `## ${language ? "Thuật ngữ cần biết" : "Key terms"}\n\n${items.map(([term, en, vi]) => `- **${term}**: ${language ? vi : en}`).join("\n")}`;
}

const macroReferences: Readonly<Record<string, ReadingFile>> = {
  "overview-aggregate-curves": "macro-ad-as",
  "measurement-gdp": "macro-output",
  "measurement-prices": "macro-prices",
  "measurement-jobs": "macro-jobs",
  "expenditure-inventories": "macro-expenditure",
  "fiscal-stabilizers": "macro-fiscal",
  "money-banks": "macro-banks",
  "money-definitions": "macro-money",
  "money-transmission": "macro-monetary",
  "inflation-inflation-types": "macro-prices",
  "inflation-expectations": "macro-phillips",
  "open-exchange-rates": "macro-rates",
  "open-trade": "macro-trade",
  "open-balance-of-payments": "macro-saving",
};

export function supplementalReading(
  family: string,
  section: string,
  key: string,
  resource: ReadingFile | undefined,
  lang: 0 | 1,
) {
  const lead = lang ? "Đọc thêm" : "Further reading";
  if (family === "macro" && section === "islm" && key === "is")
    return `${lang ? "Xem hoặc đọc bản chép lời" : "Watch or read the transcript"}: [MIT OpenCourseWare, ${lang ? "Bài giảng mở: mô hình IS–LM (tiếng Anh)" : "open lecture: the IS–LM model"}](https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/resources/1402-sp23-lecture-5-v2_mp4/).`;
  const file =
    family === "macro"
      ? macroReferences[`${section}-${key}`]
      : key === "price-elasticity"
        ? "micro-elasticity"
        : resource;
  return file ? `${lead}: ${readingLink(file, lang)}` : "";
}

const figure = (key: EconomicsModelKey, en: string, vi: string) =>
  [key, [en, vi]] as const;
export const readingFigures: Readonly<
  Record<string, readonly [EconomicsModelKey, Bilingual]>
> = {
  "micro-foundations-ppf": figure(
    "frontier",
    "Produce five more bicycles and read the change in helmets. Does moving along the frontier create extra resources?",
    "Tăng thêm năm xe đạp và đọc mức đổi số mũ. Di chuyển dọc đường giới hạn có tạo thêm nguồn lực không?",
  ),
  "micro-markets-equilibrium": figure(
    "market",
    "Increase the demand intercept while keeping supply fixed. Read both coordinates at the new intersection and explain why this differs from a movement along demand.",
    "Tăng tung độ gốc của cầu, giữ cung cố định. Đọc cả hai tọa độ ở giao điểm mới và giải thích vì sao khác di chuyển dọc đường cầu.",
  ),
  "micro-consumer-budget": figure(
    "budget",
    "Lower income without changing either price. Both intercepts move, but does the slope change? Explain that result using relative prices.",
    "Giảm thu nhập mà không đổi giá nào. Hai giao điểm trục dịch chuyển, nhưng độ dốc có đổi không? Giải thích bằng giá tương đối.",
  ),
  "micro-competition-profit-output": figure(
    "firm-cost",
    "Change the market price and locate its intersection with marginal cost. This separate illustration shows output choice, not whether fixed costs are recovered.",
    "Đổi giá thị trường và tìm giao điểm với chi phí cận biên. Ví dụ riêng minh họa chọn lượng, không chứng minh bù được chi phí cố định.",
  ),
  "micro-monopoly-optimal-price": figure(
    "monopoly",
    "Choose quantity where marginal revenue meets marginal cost, then read price from demand at that same quantity. Notice that the revenue curve is not the price curve.",
    "Chọn lượng tại giao doanh thu và chi phí cận biên, rồi đọc giá từ đường cầu ở cùng lượng. Đường doanh thu cận biên không phải đường giá.",
  ),
  "micro-factors-labor-equilibrium": figure(
    "factor-market",
    "Raise the demand intercept. Read how the market wage and employment move when labor supply stays fixed.",
    "Tăng tung độ gốc cầu. Đọc lương thị trường và việc làm đổi thế nào khi cung lao động giữ nguyên.",
  ),
  "macro-overview-aggregate-curves": figure(
    "ad-as",
    "Increase autonomous demand. At the new crossing, compare the price and output changes with the original equilibrium.",
    "Tăng tổng cầu tự định. Ở giao điểm mới, so mức đổi giá và sản lượng với cân bằng ban đầu.",
  ),
  "macro-overview-shocks": figure(
    "supply-shock",
    "Try an adverse cost shock at fixed demand. Output and the price level move in opposite directions here; compare that sign pattern with a demand contraction.",
    "Thử cú sốc chi phí bất lợi khi cầu cố định. Sản lượng và mức giá ở đây đổi ngược chiều; so mẫu dấu này với cú sốc cầu thu hẹp.",
  ),
  "macro-measurement-prices": figure(
    "deflator",
    "In this example, production and the base price are fixed. Raise the current price and compare the two valuations. Why do nominal output and the GDP deflator rise while real output stays the same?",
    "Trong ví dụ này, lượng sản xuất và giá gốc cố định. Tăng giá hiện hành rồi so sánh hai cách định giá. Vì sao sản lượng danh nghĩa và chỉ số giảm phát GDP tăng còn sản lượng thực không đổi?",
  ),
  "macro-expenditure-multiplier": figure(
    "keynesian-cross",
    "Change autonomous spending and read the horizontal equilibrium change where the planned-expenditure line meets the 45-degree line.",
    "Đổi chi tự định và đọc mức dịch ngang của cân bằng tại giao giữa đường chi dự kiến và đường 45 độ.",
  ),
  "macro-fiscal-instruments": figure(
    "fiscal-cross",
    "Compare two purchase levels at fixed other assumptions. The initial increase in spending shifts the schedule; later consumption rounds amplify the output change.",
    "So hai mức chi mua khi giữ giả định khác. Chi tiêu tăng ban đầu dịch đường chi; các vòng tiêu dùng sau khuếch đại thay đổi sản lượng.",
  ),
  "macro-islm-is": figure(
    "goods-market-is",
    "Start at interest 4% and output 240. Raise autonomous spending by 10 and see output rise to 280 at the same rate. This shifts the curve; an interest-rate change with spending unchanged would move along one curve.",
    "Bắt đầu với lãi suất 4% và sản lượng 240. Tăng chi tiêu tự định 10 để thấy sản lượng lên 280 tại cùng lãi suất. Đây là dịch đường; đổi lãi suất trong khi giữ chi tiêu sẽ di chuyển dọc một đường.",
  ),
  "macro-islm-lm": figure(
    "money-market",
    "This separate money-market illustration holds output fixed. Increase real money supply and record the equilibrium interest rate. Then think about how higher output would instead affect demand for money.",
    "Hình thị trường tiền riêng này giữ sản lượng cố định. Tăng cung tiền thực và ghi lãi cân bằng. Sau đó nghĩ xem sản lượng cao hơn tác động cầu tiền thế nào.",
  ),
  "macro-islm-joint": figure(
    "is-lm",
    "In this second numerical example, shift the goods-market curve and read both values at the intersection. Why is the output change different from the fixed-interest result?",
    "Trong ví dụ số thứ hai, dịch đường cân bằng hàng hóa và đọc hai giá trị ở giao điểm. Vì sao thay đổi sản lượng khác kết quả giữ lãi suất cố định?",
  ),
  "macro-inflation-expectations": figure(
    "phillips",
    "Change expected inflation while holding the unemployment gap fixed. Which relationship shifts, and why is it not a permanent choice between inflation and unemployment?",
    "Đổi lạm phát kỳ vọng và giữ khoảng cách thất nghiệp. Quan hệ nào dịch chuyển, và vì sao đây không phải lựa chọn đánh đổi vĩnh viễn?",
  ),
  "macro-open-exchange-rates": figure(
    "forex",
    "Move demand for foreign currency and read the price on the vertical axis using the stated quote convention. Say which currency appreciates; the opposite quote would move in the opposite direction.",
    "Dịch cầu ngoại tệ rồi đọc giá trên trục dọc theo quy ước yết đã nêu. Xác định đồng tiền lên giá; chiều yết nghịch đảo sẽ đổi ngược chiều.",
  ),
};
