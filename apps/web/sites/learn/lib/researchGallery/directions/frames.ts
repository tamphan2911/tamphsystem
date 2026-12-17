import type { LocalText } from "../fields";

type Frame = { access: "assemble" | "restricted" | "mixed"; scope: LocalText; sources: [string,string][] };

const exchanges: [string,string][] = [["HOSE","https://www.hsx.vn/"],["HNX","https://www.hnx.vn/"]];
const stats: [string,string] = ["National Statistics Office","https://www.nso.gov.vn/"];
const bank: [string,string] = ["State Bank of Vietnam","https://www.sbv.gov.vn/"];
const wdi: [string,string] = ["World Development Indicators","https://databank.worldbank.org/source/world-development-indicators"];
const trade: [string,string] = ["UN Comtrade","https://comtradeplus.un.org/"];

export const accessNames = {
  assemble:["Public sources to assemble","Cần tổng hợp nguồn công khai"],
  restricted:["Partner data required","Cần dữ liệu từ đối tác"],
  mixed:["Additional access to verify","Cần xác minh quyền truy cập"],
} as const;

// Scope describes a target population, not an assertion of data availability.
export const frames = {
  banks: {
    access:"mixed", sources:[bank,["Vietnamese banking dataset","https://doi.org/10.3390/data7090120"]],
    scope:["Start with every commercial bank operating in Vietnam over at least 15 years. Rebuild membership each year from licensing and merger records, including exits. Link dated audited reports by legal entity. Tabulate available banks, missing disclosures and usable events by year. The historical dataset is a starting point, not a complete sample for this question.",
      "Lập danh sách toàn bộ ngân hàng thương mại hoạt động tại Việt Nam trong ít nhất 15 năm. Dựng lại danh sách từng năm từ hồ sơ cấp phép, sáp nhập và rút khỏi thị trường. Nối báo cáo kiểm toán theo pháp nhân và ngày công bố. Thống kê số ngân hàng, phần thiếu và sự kiện dùng được từng năm. Bộ dữ liệu lịch sử chỉ là điểm xuất phát."],
  },
  listed: {
    access:"mixed", sources:exchanges,
    scope:["Start with all firms ever listed on HOSE or HNX over at least ten consecutive years. Reconstruct entry, delisting, ticker changes and transfers. Link annual reports and notes by issuer and release date. Show how many firms remain on each exchange after each exclusion, including any restriction to nonfinancial firms.",
      "Bắt đầu từ tất cả doanh nghiệp từng niêm yết trên HOSE hoặc HNX trong ít nhất mười năm liên tiếp. Dựng lịch sử niêm yết, hủy niêm yết, đổi mã và chuyển sàn. Nối báo cáo thường niên và thuyết minh theo tổ chức phát hành và ngày công bố. Báo số doanh nghiệp còn lại từng sàn sau mỗi lần lọc, kể cả khi chỉ xét doanh nghiệp phi tài chính."],
  },
  market: {
    access:"mixed", sources:exchanges,
    scope:["Use every equity listed on HOSE and HNX at each date over ten years or more, including exits, suspensions and exchange transfers. Reconstruct corporate actions and the trading calendar. Obtain licensed historical quotes if needed. Report nontrading days separately from zero returns.",
      "Lập danh sách cổ phiếu trên cả HOSE và HNX tại từng thời điểm trong ít nhất mười năm, kể cả mã hủy niêm yết, tạm ngừng và chuyển sàn. Điều chỉnh sự kiện doanh nghiệp, dựng lịch giao dịch và kiểm tra giấy phép dữ liệu giá. Tách ngày không giao dịch khỏi ngày lợi suất bằng không."],
  },
  private: {
    access:"restricted", sources:[],
    scope:["Secure a data agreement before committing. Request anonymized records across multiple providers and regions, including closed accounts or exits. Target at least ten years of dated cohorts. Count independent units, events and untreated comparisons, not just transactions. If access or overlap fails, do not substitute simulated records.",
      "Xác nhận quyền sử dụng trước khi chốt đề tài. Xin dữ liệu đã ẩn danh từ nhiều đơn vị và địa bàn, kể cả trường hợp đã rời mẫu. Đặt mục tiêu theo dõi các nhóm theo thời điểm trong ít nhất mười năm. Đếm đơn vị độc lập, sự kiện và nhóm đối chứng, không chỉ số giao dịch. Nếu không đủ quyền hoặc thời gian quan sát, không dùng dữ liệu giả lập thay thế."],
  },
  province: {
    access:"mixed", sources:[stats],
    scope:["Build a Vietnam-wide local panel for ten years or more. Harmonize changing provincial and district boundaries before calculating growth. Record denominators and breaks. Local administrative files or provider agreements may be essential; a national total cannot replace them.",
      "Lập dữ liệu bảng theo địa phương trên cả nước trong ít nhất mười năm. Quy đổi địa giới tỉnh và huyện về cùng phạm vi trước khi tính tăng trưởng. Ghi mẫu số và các điểm đứt chuỗi. Có thể phải xin hồ sơ địa phương hoặc dữ liệu đối tác; số tổng cả nước không thay thế được."],
  },
  global: {
    access:"mixed", sources:[wdi,trade],
    scope:["Include Vietnam and a multi-region comparison panel. Target at least 15 observed years per economy. Exclude aggregates, document series breaks and publish the country-year intersection for the variables actually used. If a shorter series is decisive, reassess feasibility before estimation.",
      "Đưa Việt Nam vào mẫu so sánh gồm nhiều khu vực. Mục tiêu là ít nhất 15 năm quan sát cho từng nền kinh tế. Loại số tổng hợp, ghi các điểm đổi định nghĩa và báo các cặp quốc gia và năm có đủ biến. Nếu biến chính chỉ có chuỗi ngắn, cần đánh giá lại trước khi ước lượng."],
  },
  macro: {
    access:"assemble", sources:[stats,bank],
    scope:["Target 20 years of Vietnamese monthly releases or at least 80 quarters. Record observation period, first publication date and later revisions separately. Preserve gaps and reserve the latest full cycle for evaluation.",
      "Thu thập số liệu Việt Nam theo tháng trong 20 năm hoặc ít nhất 80 quý. Tách kỳ quan sát, ngày công bố đầu tiên và các lần điều chỉnh. Giữ nguyên khoảng trống và dành chu kỳ gần nhất trọn vẹn để đánh giá."],
  },
  trade: {
    access:"mixed", sources:[trade],
    scope:["Start with at least ten years of exports to all destinations. Reconcile product-code revisions and units, then request licensed shipment and certification records. Aggregate trade tables cannot identify individual exporters.",
      "Thu thập ít nhất mười năm xuất khẩu tới mọi thị trường. Chuẩn hóa thay đổi mã sản phẩm và đơn vị, sau đó xin hồ sơ lô hàng và chứng nhận. Bảng thương mại tổng hợp không xác định được từng doanh nghiệp xuất khẩu."],
  },
} satisfies Record<string,Frame>;
