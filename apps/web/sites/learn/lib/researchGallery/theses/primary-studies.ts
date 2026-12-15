import { bi, type LocalText } from "../fields";
import type { Paper } from "./model";

const finance = {
  subject: bi("Finance", "Tài chính"), score: "5.9",
  rank: "https://journalindexes.com/cogent-economics-and-finance-23322039/",
  access: "https://www.tandfonline.com/journals/oaef20/about-this-journal",
};
const computing = {
  subject: bi("Computer science", "Khoa học máy tính"), score: "9.3",
  rank: "https://journalindexes.com/ieee-access-21693536/",
  access: "https://ieeeaccess.ieee.org/about/bibliometrics/",
};
type Primary = { paper: Paper; journal: typeof finance; license: "by" | "by-nc-nd"; analysis?: LocalText };
const cogent = (title: string, year: number, doi: string, analysis?: LocalText): Primary => ({
  paper: [title, "Cogent Economics & Finance · " + year, "10.1080/23322039." + doi], journal: finance, license: "by", analysis,
});

// Screening is per study. An author manuscript, an ABDC grade or an SJR quartile is not enough.
export const primaryStudies: Partial<Record<number, Primary>> = {
  7: cogent("Determinants of deposits in an emerging banking system: evidence from Mongolia", 2026, "2026.2653330"),
  16: {
    paper: ["Computer Vision-Based Framework for Data Extraction From Heterogeneous Financial Tables: A Comprehensive Approach to Unlocking Financial Insights", "IEEE Access · 2025", "10.1109/ACCESS.2024.3522141"],
    journal: computing, license: "by-nc-nd",
    analysis: bi("This four-module image pipeline preserves row and column relationships rather than stopping at table detection. The authors used augmentation and report 85% extraction accuracy on invoices, not bank statements. Use only real Vietnam filings. Compare structure-aware extraction with text rules on banks excluded from training, stratifying errors by scan quality, changes in reporting templates and unit. The invoice result is not a local accuracy target.",
      "Quy trình bốn mô-đun giữ quan hệ giữa dòng và cột thay vì chỉ khoanh vùng bảng. Tác giả tăng cường dữ liệu và báo độ chính xác trích xuất 85% trên hóa đơn, không phải báo cáo ngân hàng. Đề tài Việt Nam chỉ dùng hồ sơ thật. So cách đọc cấu trúc với quy tắc văn bản ở ngân hàng chưa dùng để học, phân lỗi theo chất lượng quét, thay đổi biểu mẫu và đơn vị. Không lấy 85% làm chuẩn cho báo cáo Việt Nam."),
  },
  27: cogent("A contribution to the study of the German treasury bills market", 2015, "2015.1024927",
    bi("The authors contrast yields that banks require at German bill tenders with yields sought by nonbank investors in secondary trading. Actual tenders let them compare bids with theoretical predictions. Vietnamese government bonds differ in maturity, and public allocations do not reveal bidder valuations. Use the paper to distinguish primary demand from secondary yields; test whether a dated secondary curve adds predictive value across maturities and reopening rounds. Do not claim individual bidding evidence.",
      "Bài báo đối chiếu lợi suất ngân hàng yêu cầu khi đấu thầu tín phiếu Đức với lợi suất nhà đầu tư ngoài ngân hàng đòi hỏi ở thị trường thứ cấp. Tác giả dùng kết quả đấu thầu thực để kiểm tra dự đoán lý thuyết. Trái phiếu Việt Nam khác về kỳ hạn và dữ liệu phân bổ không cho biết định giá riêng của người đấu thầu. Kiểm tra xem đường cong lợi suất thứ cấp có trước phiên có giúp dự báo theo kỳ hạn và đợt phát hành bổ sung không. Không suy ra chiến lược từng thành viên.")),
  31: cogent("Forecasting Ethereum’s volatility: an expansive approach using HAR models and structural breaks", 2024, "2023.2300925",
    bi("The paper compares HAR with variants adding breaks and external volatility measures, including Bitcoin, VIX and the S&P 500. The weekly out-of-sample improvement is marginal. Test whether that signal transfers from Ethereum to a dated universe of liquid coins. Re-estimate breaks using past data only; remove a coin’s own volatility from the external predictors when it becomes the target. Bitcoin is the single-file illustration below.",
      "Bài báo so HAR với các biến thể xét điểm gãy và biến động bên ngoài như Bitcoin, VIX và S&P 500. Mức cải thiện ngoài mẫu ở kỳ hạn tuần khá nhỏ. Hãy kiểm tra tín hiệu này trên nhóm đồng tiền đủ thanh khoản được xác định từng kỳ. Chỉ tìm điểm gãy bằng dữ liệu đã biết; bỏ biến động của chính đồng đang dự báo khỏi nhóm biến bên ngoài. Bitcoin bên dưới chỉ là ví dụ với một tệp.")),
  69: cogent("Ownership concentration, corporate risk-taking and performance: Evidence from Vietnamese listed firms", 2020, "2020.1732640",
    bi("Tran and Le study up to 502 Vietnamese nonfinancial firms. The ROA analysis uses 3,136 firm-years and controls for firm characteristics, industry and year. They find no profitability association with ownership concentration but a nonlinear valuation relationship. This distinction motivates a test of whether similar accounting returns conceal different operating risk. Their ownership data and valuation tests are not reproduced by a DuPont identity. Add point-in-time ownership disclosures before testing governance as a moderator.",
      "Tran và Le nghiên cứu tối đa 502 doanh nghiệp phi tài chính niêm yết ở Việt Nam. Phân tích ROA dùng 3.136 quan sát doanh nghiệp–năm, kiểm soát đặc điểm công ty, ngành và năm. Nhóm tác giả không tìm thấy liên hệ giữa tập trung sở hữu và khả năng sinh lời nhưng thấy quan hệ phi tuyến với định giá. Từ đó có thể hỏi liệu mức sinh lời tương tự có che khuất rủi ro hoạt động khác nhau không. Đẳng thức DuPont không tái lập kiểm định sở hữu và định giá. Phải bổ sung dữ liệu sở hữu đúng thời điểm nếu kiểm tra vai trò điều tiết của quản trị.")),
  75: cogent("Oil and non-energy commodity markets: An empirical analysis of volatility spillovers and hedging effectiveness", 2017, "2017.1324555",
    bi("Bivariate VAR–GARCH models distinguish spillovers across commodity markets. The authors report transmission from oil to metals and the non-energy aggregate but not the same evidence for agriculture. Compare oil pairs against preselected metal and agricultural benchmarks. Estimate conditional covariance on past observations and test variance reduction out of sample. A Brent–WTI chart alone measures a price difference, not hedge effectiveness.",
      "Mô hình VAR–GARCH hai biến giúp phân biệt lan truyền biến động giữa các thị trường hàng hóa. Bài báo ghi nhận ảnh hưởng từ dầu sang kim loại và chỉ số phi năng lượng, nhưng không thấy bằng chứng tương tự với nông sản. So các cặp dầu với nhóm kim loại và nông sản đã chọn trước. Ước lượng hiệp phương sai có điều kiện từ dữ liệu quá khứ rồi kiểm tra mức giảm phương sai ngoài mẫu. Đồ thị Brent–WTI chỉ đo chênh lệch giá.")),
  189: cogent("Financial development, inclusion, credit supply and economic growth: an empirical study of East Africa", 2026, "2025.2609348",
    bi("The paper uses annual observations for seven countries over 1990–2023, principal components and dynamic panels with heterogeneous responses. Credit supply matters in the short run; long-run patterns also involve development and inclusion. Compare Vietnam with eligible ASEAN and income peers, estimating index weights in training years only. Distinguish a drop in GDP from a surge in credit before labelling a divergence. The Vietnam chart is descriptive and does not establish the paper’s long-run relationships.",
      "Bài báo dùng dữ liệu năm của bảy nước giai đoạn 1990–2023, phân tích thành phần chính và mô hình bảng động cho phép phản ứng khác nhau. Trong ngắn hạn, cung tín dụng có vai trò nổi bật; dài hạn còn liên quan đến phát triển và bao trùm tài chính. Đối chiếu Việt Nam với các nước ASEAN và nhóm thu nhập tương đồng đủ dữ liệu. Chỉ ước lượng trọng số chỉ số trên các năm huấn luyện. Tách GDP giảm khỏi tín dụng tăng trước khi gắn nhãn lệch nhịp. Đồ thị Việt Nam không xác nhận quan hệ dài hạn của bài báo.")),
};
