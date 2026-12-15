import { bi as b, type LocalText } from "../fields";

// These are sampling frames, not claims about the size of a downloaded sample.
const frames = new Map<number, { label: LocalText; design: LocalText }>();
function scope(ids: number[], label: LocalText, design: LocalText) {
  for (const id of ids) {
    if (frames.has(id)) throw new Error("Duplicate research population for topic " + id);
    frames.set(id, { label, design });
  }
}
export const studyFrame = (id: number) => frames.get(id);
scope([7,8,16,101,102,103,104,105,106,107,108,109,110,111,112,121,126],
  b("Vietnam · commercial banks", "Việt Nam · ngân hàng thương mại"),
  b("Start with all commercial banks operating in Vietnam each year, listed and unlisted. Match the State Bank roster to filings by legal entity and period. Track mergers, entries, exits and missing accounts. Compare ownership, size and reporting regimes; reserve entire banks and later years for validation.",
    "Lập danh sách toàn bộ ngân hàng thương mại hoạt động tại Việt Nam từng năm, kể cả chưa niêm yết. Ghép danh sách của Ngân hàng Nhà nước với báo cáo theo pháp nhân và kỳ. Ghi nhận sáp nhập, gia nhập, rời thị trường và thiếu báo cáo. So theo sở hữu, quy mô và chế độ báo cáo; giữ riêng cả ngân hàng lẫn các năm cuối để kiểm định."));
scope([113,114], b("Vietnam · multi-bank credit", "Việt Nam · tín dụng nhiều ngân hàng"),
  b("Seek approvals across commercial banks of different ownership and scale. Define all eligible facilities at each participating lender, not just approved renewals or complete collateral files. Hold out a lender. If access is confined to one lender, limit inference to that institution.",
    "Xin phép nhiều ngân hàng khác nhau về sở hữu và quy mô. Xác định mọi khoản tín dụng đủ tiêu chí tại từng đơn vị, không chỉ hồ sơ đã gia hạn hoặc đủ chứng từ. Giữ riêng một ngân hàng để thử. Nếu chỉ có dữ liệu một nơi, chỉ kết luận trong phạm vi đó."));
scope([17,51,52,57,64,69,115,116,117,118,119,120,122,123,124,125,139,...Array.from({length:20},(_,i)=>149+i)],
  b("Vietnam · all listed firms", "Việt Nam · toàn bộ doanh nghiệp niêm yết"),
  b("Rebuild the HOSE and HNX listed issuer universe at every reporting date, retaining entrants and delisted firms. Treat UPCoM as a separate comparison group. Separate financial firms where accounting differs. For sector-specific measures show the full roster, the applicable industries and losses to missing disclosure. Compare across sectors and hold out a sector or calendar block.",
    "Khôi phục danh sách doanh nghiệp niêm yết trên HOSE và HNX tại từng kỳ, kể cả doanh nghiệp mới lên sàn và đã hủy niêm yết. Xét UPCoM riêng. Tách khối tài chính khi chế độ kế toán khác. Với chỉ tiêu đặc thù, báo số doanh nghiệp ban đầu, ngành áp dụng và số bị loại do thiếu công bố. So sánh liên ngành và giữ riêng một ngành hoặc giai đoạn để kiểm định."));
scope([18,19,20,21,23,53,54,55,56,58,59,60,61,62,63,65,66,67,68,70], b("US · public issuers", "Mỹ · doanh nghiệp đại chúng"),
  b("Use the historical SEC filing universe for each eligible form, not a present-day index. Link amendments, delistings and industry codes. Show the full-to-eligible sample reconciliation, then compare effects across industries, size bands and unseen filing years.",
    "Lấy toàn bộ hồ sơ SEC theo mẫu báo cáo hợp lệ từng kỳ, không dựa vào rổ chỉ số hiện nay. Nối bản sửa, mã ngành và thông tin hủy niêm yết. Giải thích từng bước thu hẹp mẫu rồi so theo ngành, quy mô và năm chưa dùng để ước lượng."));
scope([1,2,3,4,5,6,22], b("All eligible cohorts", "Toàn bộ nhóm đủ điều kiện"),
  b("Start with every eligible record in each available release. Report entities, cohorts and exclusions, not just row counts. Separate time or institution holdouts where possible. A single-provider dataset cannot support a market-wide conclusion; require independent replication for that claim.",
    "Xuất phát từ mọi hồ sơ đủ tiêu chí trong từng đợt công bố. Báo số đơn vị, nhóm và lý do loại bên cạnh số dòng. Tách thời gian hoặc tổ chức khi có thể. Một nguồn đơn lẻ không đủ để kết luận toàn thị trường; cần kiểm chứng bằng dữ liệu độc lập."));
scope([24,25,78,132,133,134,173,174,175,176,177,178,179,180,183,184], b("Vietnam · equity markets", "Việt Nam · thị trường cổ phiếu"),
  b("Construct a security-day roster for all listed shares on HOSE and HNX by date; test UPCoM separately. Match listings, suspensions, corporate actions and delistings. Use only eligible events for event tests. Compare venues, sectors and liquidity groups with pre-event membership fixed.",
    "Lập danh sách toàn bộ cổ phiếu niêm yết HOSE và HNX theo ngày, kiểm tra UPCoM riêng. Ghép ngày niêm yết, tạm ngừng, quyền và hủy niêm yết. Chỉ xét sự kiện đủ tiêu chí khi nghiên cứu sự kiện. Chốt thành phần trước sự kiện rồi so theo sàn, ngành và thanh khoản."));
scope([27,127,128,129,130,131,137,138,182], b("Vietnam · bond market", "Việt Nam · thị trường trái phiếu"),
  b("Cover every eligible issue, tenor and round over the continuous publication window. Separate sovereign and corporate segments. Retain failed auctions or early redemptions where relevant. Compare maturities and policy regimes and test on later rounds or unseen issuers.",
    "Lấy toàn bộ mã, kỳ hạn và đợt phát hành đủ điều kiện trong giai đoạn công bố liên tục. Tách trái phiếu chính phủ và doanh nghiệp. Giữ cả phiên không phân bổ hoặc mua lại sớm khi phù hợp. So theo kỳ hạn và chế độ chính sách rồi thử trên kỳ sau hoặc tổ chức phát hành khác."));
scope([29,140], b("Fund and broker filings", "Báo cáo quỹ và công ty chứng khoán"),
  b("Enumerate the entire reporting population for each period. Track inactive entities and changes of mandate. Compare peer groups by business model or portfolio type; score new entities separately.",
    "Liệt kê toàn bộ đơn vị thuộc diện báo cáo theo kỳ. Ghi nhận đơn vị ngừng hoạt động và thay đổi mục tiêu đầu tư. So nhóm theo mô hình kinh doanh hoặc loại danh mục, đánh giá riêng đơn vị mới."));
scope([31,32,33,34,35,36,141,142,143,144,145,146,147,148], b("Digital markets · cross-asset", "Thị trường số · nhiều tài sản"),
  b("Freeze eligibility using past liquidity and observable history on each venue or chain. Retain inactive assets and failed pegs or pools. Compare independent assets, chains or venues with compatible definitions. Hold out a full market cycle and one asset; a single trading pair is a worked example.",
    "Chốt tiêu chí theo thanh khoản quá khứ và lịch sử dữ liệu từng sàn hoặc chuỗi. Giữ tài sản ngừng giao dịch, đồng mất neo hoặc nhóm thanh khoản đóng cửa. So nhiều tài sản, chuỗi hoặc sàn có định nghĩa tương thích. Giữ riêng một chu kỳ và một tài sản để thử; một cặp giao dịch chỉ là ví dụ."));
scope([26,28,30,71,72,73,74,75,76,77,79,80,81,82,83,84,85,135,136,169,170,171,172,181], b("Markets · multiple regimes", "Thị trường · nhiều giai đoạn"),
  b("Include the full comparable series history, not a selected episode. Repeat the test across instruments, tenors or regional benchmarks with consistent calendars and units. Keep tranquil and stressed periods, predefine breaks and report performance on untouched regimes.",
    "Dùng toàn bộ lịch sử có thể đối chiếu, không chọn riêng một biến cố. Lặp phép thử trên nhiều công cụ, kỳ hạn hoặc mốc khu vực có cùng lịch và đơn vị. Giữ cả kỳ bình lặng lẫn căng thẳng, chốt trước mốc chia và đánh giá ở giai đoạn chưa dùng để xây mô hình."));
scope([...Array.from({length:15},(_,i)=>86+i),...Array.from({length:16},(_,i)=>185+i)], b("Cross-country panel", "Dữ liệu nhiều quốc gia"),
  b("Start from all economies reporting compatible series in the source. Exclude regional aggregates and document coverage by country and year. Benchmark Vietnam against comparable ASEAN economies when available. Repeat on a common time window and hold out countries as well as years.",
    "Xét tất cả nền kinh tế có chuỗi tương thích trong nguồn. Loại dòng tổng hợp khu vực và báo độ phủ theo quốc gia, năm. Khi có dữ liệu, đối chiếu Việt Nam với nhóm ASEAN phù hợp. Lặp lại trên khoảng thời gian chung và giữ riêng cả quốc gia lẫn năm để kiểm định."));
