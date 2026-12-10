import type { Pair } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import {
  interpretationPool,
  sectionReview,
  type InterpretationCase,
} from "./review-tools";

const cases: readonly InterpretationCase[] = [
  [
    p(
      "A household survey reuses the same row numbers each year but draws new respondents.",
      "Khảo sát hộ tái dùng số thứ tự dòng mỗi năm nhưng chọn người trả lời mới.",
    ),
    p(
      "The data are repeated cross sections, not a household panel.",
      "Đây là dữ liệu chéo lặp lại, không phải dữ liệu bảng theo hộ.",
    ),
    p(
      "Do not calculate household changes unless the same respondents can be linked.",
      "Không tính thay đổi của từng hộ nếu không ghép được đúng người trả lời.",
    ),
    p(
      "Row numbers establish that the same households were interviewed.",
      "Số thứ tự dòng chứng minh cùng các hộ đã được phỏng vấn.",
    ),
    p(
      "Treat the fifth respondent in each year as the same household.",
      "Coi người trả lời ở dòng thứ năm mỗi năm là cùng một hộ.",
    ),
  ],
  [
    p(
      "A hospital ID is retained as admissions are aggregated into calendar quarters.",
      "Mã bệnh viện được giữ khi lượt nhập viện được tổng hợp theo quý.",
    ),
    p(
      "The candidate key for the panel is hospital and quarter.",
      "Cặp bệnh viện và quý có thể làm khóa của bảng.",
    ),
    p(
      "Check uniqueness for each hospital-quarter before merging capacity data.",
      "Kiểm tra tính duy nhất của từng cặp bệnh viện–quý trước khi ghép dữ liệu công suất.",
    ),
    p(
      "Each hospital ID must appear only once in the entire table.",
      "Mỗi mã bệnh viện chỉ được xuất hiện một lần trong cả bảng.",
    ),
    p(
      "Drop later quarters as duplicate hospital IDs.",
      "Xóa các quý sau vì mã bệnh viện lặp lại.",
    ),
  ],
  [
    p(
      "The same store IDs are observed over four years, although some stores open in the third year.",
      "Các cửa hàng được theo dõi qua bốn năm bằng cùng mã, nhưng một số chỉ mở cửa từ năm thứ ba.",
    ),
    p(
      "These records can form an unbalanced panel.",
      "Các bản ghi có thể tạo thành dữ liệu bảng không cân bằng.",
    ),
    p(
      "Report years at risk separately from periods with missing measurements.",
      "Báo riêng các năm đơn vị thuộc phạm vi theo dõi và các kỳ có số liệu bị thiếu.",
    ),
    p(
      "The late entry makes a panel impossible.",
      "Các đơn vị vào muộn khiến không thể có dữ liệu bảng.",
    ),
    p(
      "Assign zero outcomes to unobserved periods as a default.",
      "Mặc định gán kết quả bằng 0 cho các kỳ không quan sát.",
    ),
  ],
  [
    p(
      "An ID is reused after two branches with different locations are merged.",
      "Một mã được dùng lại sau khi gộp hai chi nhánh ở các địa điểm khác nhau.",
    ),
    p(
      "A row link based only on the reused ID may not represent the same unit.",
      "Chỉ ghép theo mã dùng lại có thể không nối đúng cùng một đơn vị.",
    ),
    p(
      "Review the unit definitions and construct a valid crosswalk before estimating changes.",
      "Xem lại định nghĩa đơn vị rồi lập bảng đối chiếu hợp lệ trước khi tính mức thay đổi.",
    ),
    p(
      "Retaining one identifier guarantees comparability after the merger.",
      "Giữ lại một mã bảo đảm các quan sát vẫn so sánh được sau sáp nhập.",
    ),
    p(
      "Assume any change after the merger is a within-branch change.",
      "Coi mọi biến động sau sáp nhập là thay đổi trong một chi nhánh.",
    ),
  ],
  [
    p(
      "Pooled OLS uses every branch-month row and includes neither branch nor date indicators.",
      "OLS gộp dùng từng dòng chi nhánh–tháng, không có chỉ báo chi nhánh hay thời gian.",
    ),
    p(
      "Its slope can combine differences between branches and changes within them.",
      "Hệ số có thể kết hợp khác biệt giữa các chi nhánh và biến động trong từng chi nhánh.",
    ),
    p(
      "Separate sources of variation before interpreting the pooled comparison.",
      "Tách các nguồn biến thiên trước khi diễn giải hệ số gộp.",
    ),
    p(
      "Using a panel table makes pooled OLS a within-branch estimator.",
      "Chỉ cần dùng dữ liệu bảng thì OLS gộp trở thành ước lượng trong chi nhánh.",
    ),
    p(
      "Interpret the pooled slope as conditioning on all stable branch differences.",
      "Diễn giải hệ số gộp như thể đã giữ cố định mọi khác biệt ổn định giữa chi nhánh.",
    ),
  ],
  [
    p(
      "A regression first averages all years for each region, then uses one row per region.",
      "Hồi quy trước hết lấy trung bình các năm của từng vùng, rồi dùng một dòng cho mỗi vùng.",
    ),
    p(
      "The comparison uses variation between region averages.",
      "Phép so sánh dùng biến thiên giữa các mức trung bình của vùng.",
    ),
    p(
      "Do not interpret the result as a response to changes over time within a region.",
      "Không diễn giải kết quả thành phản ứng với biến động theo thời gian trong cùng vùng.",
    ),
    p(
      "Averaging within regions makes the resulting regression an entity fixed-effects fit.",
      "Lấy trung bình theo vùng biến hồi quy sau đó thành mô hình tác động cố định.",
    ),
    p(
      "Recover annual exposure changes by regressing the region means alone.",
      "Dùng riêng hồi quy trung bình vùng để suy mức biến động hằng năm của biến đầu vào.",
    ),
  ],
  [
    p(
      "For each predictor and outcome, the analyst subtracts its mean within the entity on the same rows.",
      "Với từng biến giải thích và Y, chuyên viên trừ trung bình của biến đó trong cùng đơn vị trên đúng cùng mẫu.",
    ),
    p(
      "This removes additive entity constants from the transformed variables.",
      "Biến đổi này loại được phần hằng số cộng thêm theo đơn vị.",
    ),
    p(
      "Verify the slope against a fit with entity indicators on the same sample.",
      "Đối chiếu hệ số với mô hình có chỉ báo đơn vị trên cùng mẫu.",
    ),
    p(
      "Demeaning retains all differences between entity averages.",
      "Trừ trung bình giữ nguyên mọi chênh lệch giữa trung bình các đơn vị.",
    ),
    p(
      "Use means calculated on incompatible samples without checking alignment.",
      "Dùng trung bình tính từ các mẫu khác nhau mà không kiểm tra căn chỉnh.",
    ),
  ],
  [
    p(
      "A firm never changes its legal status in the observation window.",
      "Doanh nghiệp không thay đổi loại hình pháp lý trong thời gian quan sát.",
    ),
    p(
      "A time-constant legal status is absorbed by entity indicators in a firm-effects model.",
      "Loại hình pháp lý không đổi bị hấp thụ bởi chỉ báo doanh nghiệp trong mô hình tác động cố định.",
    ),
    p(
      "Use a separately justified cross-entity comparison if that coefficient is the target.",
      "Nếu cần hệ số của biến này, hãy dùng phép so sánh giữa doanh nghiệp có căn cứ riêng.",
    ),
    p(
      "A dropped coefficient proves the legal status has no effect.",
      "Hệ số bị bỏ chứng minh loại hình pháp lý không có tác động.",
    ),
    p(
      "Record the omitted legal-status slope as exactly zero.",
      "Ghi hệ số loại hình pháp lý bị bỏ là đúng bằng 0.",
    ),
  ],
  [
    p(
      "Retail hours barely change within stores, even though average hours differ sharply across stores.",
      "Giờ mở cửa hầu như không đổi trong từng cửa hàng, nhưng số giờ trung bình khác biệt rõ giữa các cửa hàng.",
    ),
    p(
      "A within-store slope may be weakly informed by the data.",
      "Hệ số trong cửa hàng có thể được xác định từ rất ít thông tin.",
    ),
    p(
      "Inspect remaining within-store variation and report uncertainty.",
      "Kiểm tra biến thiên còn lại trong cửa hàng và báo độ bất định.",
    ),
    p(
      "Strong variation between stores guarantees precise within-store estimation.",
      "Biến thiên lớn giữa cửa hàng bảo đảm ước lượng trong cửa hàng chính xác.",
    ),
    p(
      "Use the total range of store averages as the amount of within-store variation.",
      "Dùng khoảng biến thiên của trung bình các cửa hàng làm biến thiên trong từng cửa hàng.",
    ),
  ],
  [
    p(
      "A firm fixed-effects regression removes stable site differences but local demand varies by site and year.",
      "Hồi quy tác động cố định doanh nghiệp loại khác biệt địa điểm ổn định, nhưng cầu địa phương đổi theo cả địa điểm lẫn năm.",
    ),
    p(
      "Time-varying local demand can still confound the fit.",
      "Cầu địa phương thay đổi theo thời gian vẫn có thể gây nhiễu.",
    ),
    p(
      "Examine whether changing demand also affects the regressor.",
      "Kiểm tra cầu biến động có đồng thời ảnh hưởng đến biến giải thích không.",
    ),
    p(
      "Adding firm effects controls every observed and unobserved demand shock.",
      "Thêm tác động doanh nghiệp kiểm soát mọi cú sốc cầu quan sát được lẫn không quan sát được.",
    ),
    p(
      "Declare the slope causal as soon as its sign changes.",
      "Coi hệ số là nhân quả ngay khi nó đổi dấu.",
    ),
  ],
  [
    p(
      "A tax-rate change is the same for all sample cities at each date.",
      "Mức thay đổi thuế giống nhau ở mọi thành phố trong mẫu tại từng kỳ.",
    ),
    p(
      "Full date effects absorb a regressor that varies only by date.",
      "Tác động thời gian đầy đủ hấp thụ biến chỉ thay đổi theo thời gian.",
    ),
    p(
      "Seek variation not fully explained by the date indicators or change the design.",
      "Tìm biến thiên không bị các chỉ báo thời gian giải thích hoàn toàn hoặc đổi thiết kế.",
    ),
    p(
      "More cities at each date allow the common tax coefficient to be estimated separately.",
      "Có thêm thành phố mỗi kỳ sẽ tách được hệ số thuế chung.",
    ),
    p(
      "Report an automatically dropped tax coefficient as proof of zero effect.",
      "Dùng hệ số thuế bị phần mềm bỏ làm bằng chứng tác động bằng 0.",
    ),
  ],
  [
    p(
      "The same energy-price shock affects every firm in a year, and the model includes only firm indicators.",
      "Cú sốc giá năng lượng giống nhau tác động đến mọi doanh nghiệp trong một năm, nhưng mô hình chỉ có chỉ báo doanh nghiệp.",
    ),
    p(
      "The common year shock may remain in the firm-only model.",
      "Cú sốc chung theo năm có thể vẫn còn trong mô hình chỉ theo doanh nghiệp.",
    ),
    p(
      "Consider year indicators for an additive common effect, then check remaining variation.",
      "Xem xét chỉ báo năm cho tác động chung dạng cộng rồi kiểm tra biến thiên còn lại.",
    ),
    p(
      "Firm indicators necessarily absorb every common year shock.",
      "Chỉ báo doanh nghiệp chắc chắn hấp thụ mọi cú sốc chung theo năm.",
    ),
    p(
      "Use a firm identifier as a substitute for the calendar date.",
      "Dùng mã doanh nghiệp thay cho mốc thời gian.",
    ),
  ],
  [
    p(
      "One port has an interruption while the other ports function normally during the same week.",
      "Một cảng bị gián đoạn trong khi các cảng khác vẫn hoạt động bình thường trong cùng một tuần.",
    ),
    p(
      "A shared week effect does not fully represent a shock unique to one port.",
      "Tác động chung theo tuần không thể phản ánh đầy đủ cú sốc riêng của một cảng.",
    ),
    p(
      "Investigate port-specific timing and whether it is related to the exposure.",
      "Kiểm tra thời điểm riêng của cảng và xem nó có liên quan đến biến giải thích không.",
    ),
    p(
      "A week indicator absorbs all shocks with the same calendar date regardless of who experienced them.",
      "Chỉ báo tuần hấp thụ mọi cú sốc cùng ngày bất kể đơn vị nào chịu tác động.",
    ),
    p(
      "Ignore the port identity when documenting the interruption.",
      "Không cần ghi mã cảng khi mô tả gián đoạn.",
    ),
  ],
  [
    p(
      "A conventional random-effects model is proposed for plants with stronger long-term management and consistently higher investment.",
      "Mô hình tác động ngẫu nhiên thông thường được đề xuất cho các nhà máy quản lý tốt ổn định và luôn đầu tư nhiều hơn.",
    ),
    p(
      "The entity effect may be correlated with investment, threatening the random-effects assumption.",
      "Tác động không đổi của nhà máy có thể tương quan với đầu tư, đe dọa giả định của tác động ngẫu nhiên.",
    ),
    p(
      "Assess whether a within comparison can address stable additive management differences.",
      "Xem so sánh trong đơn vị có loại được khác biệt quản lý cố định dạng cộng không.",
    ),
    p(
      "Random effects permits any correlation between its entity effect and the regressor history.",
      "Tác động ngẫu nhiên cho phép tương quan bất kỳ giữa tác động đơn vị và lịch sử biến giải thích.",
    ),
    p(
      "Choose random effects simply because it appears more precise.",
      "Chọn tác động ngẫu nhiên chỉ vì kết quả có vẻ chính xác hơn.",
    ),
  ],
  [
    p(
      "Entity differences are plausibly uncorrelated with regressor history, and the random-effects model's other assumptions are supported.",
      "Khác biệt giữa đơn vị có căn cứ để xem là không tương quan với lịch sử biến giải thích, và các giả định còn lại của mô hình tác động ngẫu nhiên được hỗ trợ.",
    ),
    p(
      "Random effects can use both within-entity and between-entity information.",
      "Tác động ngẫu nhiên có thể dùng thông tin cả trong lẫn giữa các đơn vị.",
    ),
    p(
      "State why the additional between-entity information addresses the research question.",
      "Nêu vì sao thông tin bổ sung giữa các đơn vị phù hợp với câu hỏi nghiên cứu.",
    ),
    p(
      "Random effects is just the same demeaning operation as fixed effects.",
      "Tác động ngẫu nhiên chỉ là phép trừ trung bình giống hệt tác động cố định.",
    ),
    p(
      "Infer the assumption from equality of the observation counts alone.",
      "Suy giả định chỉ từ việc hai mô hình có cùng số dòng.",
    ),
  ],
  [
    p(
      "The fixed-effects and random-effects slopes are similar in one dataset with low within variation.",
      "Hai hệ số tác động cố định và ngẫu nhiên gần nhau trong một tập có ít biến thiên trong đơn vị.",
    ),
    p(
      "Similarity alone does not establish the random-effects orthogonality assumption.",
      "Hệ số gần nhau chưa chứng minh điều kiện không tương quan của tác động ngẫu nhiên.",
    ),
    p(
      "Check model assumptions and the available within information before selecting an interpretation.",
      "Kiểm tra giả định mô hình và lượng thông tin trong đơn vị trước khi chọn cách diễn giải.",
    ),
    p(
      "Similar slopes prove the entity effect is independent of all regressors.",
      "Hệ số gần nhau chứng minh tác động đơn vị độc lập với mọi biến giải thích.",
    ),
    p(
      "Ignore uncertainty in the compared slopes.",
      "Bỏ qua độ bất định của các hệ số đem so.",
    ),
  ],
  [
    p(
      "Reports from one employer share shocks across years even after employer indicators are fitted.",
      "Các báo cáo của cùng một nơi sử dụng lao động vẫn chịu chung cú sốc qua các năm dù đã thêm chỉ báo đơn vị.",
    ),
    p(
      "The error dependence can remain after controlling stable employer differences.",
      "Phụ thuộc giữa các sai số có thể còn sau khi kiểm soát khác biệt ổn định.",
    ),
    p(
      "Use an uncertainty method that accounts for within-employer dependence when the design supports it.",
      "Dùng cách tính độ bất định có xét phụ thuộc trong cùng đơn vị nếu phù hợp thiết kế.",
    ),
    p(
      "Fixed effects make all employer-year errors independent.",
      "Tác động cố định làm mọi sai số đơn vị–năm độc lập.",
    ),
    p(
      "Define a different cluster for every employer-year to reflect common employer shocks.",
      "Đặt mỗi đơn vị–năm là một cụm riêng để phản ánh cú sốc chung của đơn vị.",
    ),
  ],
  [
    p(
      "The dataset contains 600 rows from three independent policy regions, with shocks shared inside each region.",
      "Tập dữ liệu có 600 dòng từ ba vùng chính sách độc lập; các dòng trong vùng chịu chung cú sốc.",
    ),
    p(
      "The large row count does not imply many independent region-level groups.",
      "Nhiều dòng không đồng nghĩa có nhiều cụm độc lập cấp vùng.",
    ),
    p(
      "Assess few-cluster limitations before relying on asymptotic rejection thresholds.",
      "Đánh giá giới hạn do quá ít cụm trước khi dựa vào ngưỡng bác bỏ tiệm cận.",
    ),
    p(
      "Cluster inference is automatically accurate because there are 600 rows.",
      "Suy diễn theo cụm tự động chính xác vì có 600 dòng.",
    ),
    p(
      "Treat each row as an independent cluster to avoid the few-group problem.",
      "Coi mỗi dòng là cụm độc lập để tránh vấn đề ít cụm.",
    ),
  ],
  [
    p(
      "Treatment begins at the county level and outcomes are recorded for many farms in each county.",
      "Can thiệp được triển khai theo huyện; Y được ghi cho nhiều trang trại trong mỗi huyện.",
    ),
    p(
      "The assignment level matters when choosing the uncertainty calculation.",
      "Cấp phân bổ can thiệp quan trọng khi chọn cách tính độ bất định.",
    ),
    p(
      "Review within-county dependence rather than assuming farms provide independent assignments.",
      "Xem xét phụ thuộc trong huyện thay vì coi các trang trại nhận can thiệp độc lập.",
    ),
    p(
      "One row per farm guarantees farm-level independent treatment assignment.",
      "Một dòng cho mỗi trang trại bảo đảm phân bổ can thiệp độc lập ở cấp trang trại.",
    ),
    p(
      "Cluster by row because treatment is recorded on the row.",
      "Gom cụm theo dòng vì trạng thái can thiệp được ghi theo dòng.",
    ),
  ],
  [
    p(
      "A treatment effect is estimated only among firms still reporting after a recession.",
      "Tác động được ước lượng chỉ trên các doanh nghiệp còn báo cáo sau suy thoái.",
    ),
    p(
      "The changing sample can change the target population.",
      "Mẫu thay đổi có thể làm thay đổi tổng thể được mô tả.",
    ),
    p(
      "Document attrition and investigate whether it depends on the exposure or outcomes.",
      "Ghi nhận việc rời mẫu và xem nó có phụ thuộc vào biến giải thích hoặc Y không.",
    ),
    p(
      "Entity effects eliminate all sample-selection problems due to attrition.",
      "Tác động cố định đơn vị loại hết vấn đề chọn mẫu do rời mẫu.",
    ),
    p(
      "Fill missing years with the firm's observed outcome mean without examining why it left.",
      "Điền năm thiếu bằng trung bình của doanh nghiệp, không cần xem lý do rời mẫu.",
    ),
  ],
];

const match: readonly Pair[] = [
  [
    p("Unbalanced panel", "Dữ liệu bảng không cân bằng"),
    p(
      "Linked entities need not be observed in every scheduled period",
      "Không phải mọi đơn vị được ghép đều có quan sát ở mọi kỳ dự kiến",
    ),
  ],
  [
    p("Between comparison", "So sánh giữa đơn vị"),
    p(
      "Regression using one average observation per entity",
      "Hồi quy dùng một quan sát trung bình cho mỗi đơn vị",
    ),
  ],
  [
    p("Within transformation", "Biến đổi trong đơn vị"),
    p(
      "Subtract the entity's own sample mean from each relevant value",
      "Lấy từng giá trị liên quan trừ trung bình mẫu của chính đơn vị đó",
    ),
  ],
  [
    p("Time fixed effects", "Tác động cố định thời gian"),
    p(
      "Absorb an additive component common to entities at each date",
      "Hấp thụ một thành phần cộng vào chung cho các đơn vị tại mỗi kỳ",
    ),
  ],
  [
    p(
      "Conventional random-effects condition",
      "Điều kiện tác động ngẫu nhiên thông thường",
    ),
    p(
      "The entity component is uncorrelated with the entity's regressor history",
      "Thành phần riêng của đơn vị không tương quan với lịch sử biến giải thích của đơn vị đó",
    ),
  ],
  [
    p("Entity-clustered covariance", "Hiệp phương sai theo cụm đơn vị"),
    p(
      "Allows dependence within entities under appropriate assumptions about independent groups",
      "Cho phép phụ thuộc trong đơn vị khi thỏa điều kiện phù hợp về các cụm độc lập",
    ),
  ],
];
const diagnose: readonly Pair[] = [
  [
    p(
      "There are two records for one intended firm-year.",
      "Có hai bản ghi cho một cặp doanh nghiệp–năm.",
    ),
    p(
      "Resolve duplicate keys and distinguish branches from duplicate records.",
      "Xử lý khóa trùng và phân biệt chi nhánh với bản ghi lặp.",
    ),
  ],
  [
    p(
      "A predictor never changes within entities.",
      "Một biến giải thích không đổi trong từng đơn vị.",
    ),
    p(
      "Do not report a separate slope for that predictor from an entity-effects model.",
      "Không báo hệ số riêng của biến đó trong mô hình có tác động cố định đơn vị.",
    ),
  ],
  [
    p(
      "A policy switches on in the same period for all entities.",
      "Chính sách được bật ở cùng kỳ cho mọi đơn vị.",
    ),
    p(
      "Check absorption by date effects and seek a design with independent exposure variation.",
      "Kiểm tra chỉ báo thời gian có hấp thụ hết không và tìm thiết kế có biến thiên phơi nhiễm độc lập.",
    ),
  ],
  [
    p(
      "Stable firm quality likely tracks training levels.",
      "Chất lượng doanh nghiệp ổn định có thể biến thiên cùng mức đào tạo.",
    ),
    p(
      "Question the random-effects assumption and evaluate the available within comparisons.",
      "Xem lại giả định tác động ngẫu nhiên và đánh giá các phép so trong doanh nghiệp.",
    ),
  ],
  [
    p(
      "Multiple records share shocks inside each independent group.",
      "Nhiều bản ghi chịu chung cú sốc trong từng cụm độc lập.",
    ),
    p(
      "Use group-aware uncertainty and check the number of independent clusters.",
      "Dùng cách tính độ bất định theo cụm và kiểm tra số cụm độc lập.",
    ),
  ],
  [
    p(
      "Some units disappear systematically after the intervention.",
      "Một số đơn vị biến mất có hệ thống sau can thiệp.",
    ),
    p(
      "Trace attrition and state who remains in the estimation sample.",
      "Tìm nguyên nhân rời mẫu và nêu những đơn vị nào còn trong mẫu ước lượng.",
    ),
  ],
];

export function panelDataPool() {
  return interpretationPool("econometrics-panel", cases, match, diagnose);
}

export function panelDataReview() {
  return sectionReview(panelDataPool());
}
