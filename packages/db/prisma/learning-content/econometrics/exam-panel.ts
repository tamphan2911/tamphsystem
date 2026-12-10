import { item, pairs, type ExamSection } from "./exam-design";

export const panelExam = {
  "econometrics-panel": {
    cases: [
      item(
        "The same clinic IDs reappear each year, but some clinics miss a survey wave.|Cùng các mã phòng khám xuất hiện qua các năm, nhưng một số cơ sở thiếu một kỳ khảo sát.",
        "This is an unbalanced panel if the repeated IDs still refer to the same units.|Đây là dữ liệu bảng không cân bằng nếu mã lặp vẫn chỉ đúng cùng cơ sở.",
        "Tabulate which clinic-years are observed and investigate gaps.|Lập bảng các cặp phòng khám và năm quan sát được rồi tìm nguyên nhân các khoảng trống.",
        "The file cannot be a panel unless every clinic has every year.|Tệp chỉ là dữ liệu bảng nếu mọi phòng khám đều đủ mọi năm.",
        "Replace every missing clinic-year with a row of zeros.|Tự thêm dòng toàn số 0 cho mọi cặp phòng khám và năm bị thiếu.",
      ),
      item(
        "Bus depot location does not change within a depot over the sample. The analyst adds depot fixed effects.|Vị trí bến xe không thay đổi trong từng bến suốt kỳ mẫu. Nhà phân tích thêm hiệu ứng cố định theo bến.",
        "The time-invariant location cannot have a separate within-depot slope.|Vị trí không đổi theo thời gian nên không thể có hệ số riêng dựa trên biến động trong bến.",
        "Check within-depot variation before reporting a location coefficient.|Kiểm tra biến thiên trong bến trước khi báo hệ số vị trí.",
        "The fixed-effects loss of the location coefficient means location has no effect on any outcome.|Hiệu ứng cố định làm mất hệ số vị trí, chứng tỏ vị trí không tác động đến kết quả nào.",
        "Duplicate rows until the time-invariant location becomes estimable.|Nhân đôi dữ liệu đến khi vị trí bất biến có thể ước lượng.",
      ),
      item(
        "A national price index is identical for all firms in any given year. The regression includes unrestricted year effects.|Chỉ số giá quốc gia giống nhau cho mọi doanh nghiệp trong mỗi năm. Hồi quy có đầy đủ hiệu ứng năm.",
        "The national index is absorbed by year effects.|Chỉ số chung theo năm đã được các hiệu ứng năm hấp thụ.",
        "Check whether a separate term has variation beyond the year indicators before interpreting it.|Kiểm tra số hạng có biến thiên ngoài các biến giả năm hay không trước khi diễn giải.",
        "Repeating a national series for more firms independently identifies its coefficient.|Lặp chuỗi quốc gia cho nhiều doanh nghiệp hơn sẽ xác định riêng được hệ số của nó.",
        "Use the number of repeated national observations as proof of independent price variation.|Dùng số dòng lặp chỉ số quốc gia làm bằng chứng giá biến động độc lập.",
      ),
      item(
        "Firms that are persistently better managed also retain more experienced staff in every year.|Doanh nghiệp có chất lượng quản lý tốt hơn một cách ổn định thường giữ được nhiều nhân viên giàu kinh nghiệm hơn qua các năm.",
        "Pooling firms can confound staff experience with stable firm differences.|Gộp doanh nghiệp có thể làm lẫn ảnh hưởng của kinh nghiệm với khác biệt cố định giữa doanh nghiệp.",
        "Compare pooled and within-firm estimates on identical firm-years.|So ước lượng gộp và ước lượng trong doanh nghiệp trên cùng các dòng doanh nghiệp–năm.",
        "A larger pooled sample eliminates any effect of unmeasured management differences.|Mẫu gộp lớn hơn xóa mọi ảnh hưởng của khác biệt quản lý không đo được.",
        "Use a higher pooled R² to establish the exogeneity of experience.|Lấy R² gộp cao làm bằng chứng kinh nghiệm là ngoại sinh.",
      ),
      item(
        "A manager hires more staff in the same year that a branch receives an unrecorded demand shock.|Quản lý tuyển thêm nhân viên đúng năm chi nhánh gặp cú sốc cầu không có trong dữ liệu.",
        "Branch fixed effects alone do not remove time-varying confounding like that shock.|Chỉ dùng hiệu ứng cố định chi nhánh không loại được yếu tố gây nhiễu thay đổi theo thời gian như cú sốc này.",
        "Investigate demand timing or a design that addresses the time-varying shock.|Tìm hiểu thời điểm biến động cầu hoặc thiết kế phân tích xử lý cú sốc thay đổi theo thời gian.",
        "Removing branch means is sufficient to eliminate every omitted cause of staffing.|Trừ trung bình từng chi nhánh là đủ để loại mọi nguyên nhân tuyển dụng bị bỏ sót.",
        "Report the fixed-effects coefficient as causal solely because branch means were removed.|Gọi hệ số hiệu ứng cố định là nhân quả chỉ vì đã trừ trung bình chi nhánh.",
      ),
      item(
        "Unobserved long-term maintenance quality appears correlated with the machine age observed at each workshop.|Chất lượng bảo trì lâu dài không quan sát được có vẻ tương quan với tuổi máy ở từng xưởng.",
        "The basic random-effects orthogonality assumption is questionable.|Giả định không tương quan của mô hình hiệu ứng ngẫu nhiên cơ bản đáng nghi ngờ.",
        "Explain why within-workshop comparisons can remove stable workshop differences.|Giải thích vì sao so sánh trong xưởng có thể loại khác biệt cố định giữa các xưởng.",
        "The random-effects label guarantees the unobserved workshop effect is unrelated to machine age.|Tên gọi hiệu ứng ngẫu nhiên bảo đảm hiệu ứng xưởng không quan sát được không liên hệ với tuổi máy.",
        "Rank methods solely by whether they give a narrower interval.|Xếp phương pháp chỉ theo việc khoảng tin cậy có hẹp hơn không.",
      ),
      item(
        "Repeated observations inside the same fleet share persistent shocks; different fleets are assumed independent.|Các quan sát lặp trong một đội xe chịu cú sốc dai dẳng chung; các đội khác nhau được giả định độc lập.",
        "The number of rows overstates the number of independent clusters.|Số dòng lớn hơn số cụm độc lập.",
        "Consider clustering by fleet and check how many independent fleets are available.|Cân nhắc gom cụm theo đội xe và kiểm tra có bao nhiêu đội độc lập.",
        "HC1 alone handles arbitrary dependence inside each fleet.|Chỉ dùng HC1 sẽ xử lý được phụ thuộc bất kỳ trong từng đội xe.",
        "Create one cluster per row because each row has its own date.|Tạo một cụm mỗi dòng vì mỗi dòng có ngày riêng.",
      ),
      item(
        "One facility reports in only one year after rows with missing output are excluded.|Một cơ sở chỉ còn dữ liệu của một năm sau khi loại các dòng thiếu sản lượng.",
        "That facility has no within-unit change for identifying a one-way fixed-effects slope.|Cơ sở đó không có biến động nội bộ để xác định hệ số hiệu ứng cố định một chiều.",
        "Check usable periods per facility after dropping incomplete observations.|Đếm số kỳ dùng được trong từng cơ sở sau khi loại quan sát thiếu.",
        "A facility with one year contributes two distinct within-year changes.|Cơ sở chỉ có một năm vẫn cung cấp hai mức thay đổi nội bộ khác nhau.",
        "Invent a prior year from the pooled mean to create a change.|Dùng trung bình mẫu gộp để bịa giá trị năm trước nhằm tạo mức thay đổi.",
      ),
      item(
        "After a merge, a ferry appears twice in the same year because each source used a different unit for fuel.|Sau khi ghép, một phà xuất hiện hai lần trong cùng năm vì hai nguồn dùng đơn vị nhiên liệu khác nhau.",
        "The ferry-year key is not unique in the assembled panel.|Khóa phà–năm không duy nhất trong bảng đã ghép.",
        "Verify the units and resolve the duplicate before fitting.|Xác minh đơn vị và xử lý khóa trùng trước khi ước lượng.",
        "Both rows count as independent years because their fuel values differ.|Hai dòng là hai năm độc lập vì lượng nhiên liệu khác nhau.",
        "Fit the model first and resolve duplicates only when the coefficient changes sign.|Ước lượng trước, chỉ xử lý trùng nếu hệ số đổi dấu.",
      ),
      item(
        "The within estimator and an OLS model with entity indicators use the same sample and full-rank slope terms.|Ước lượng nội bộ và mô hình OLS có biến giả theo đơn vị dùng cùng mẫu và các biến hệ số góc có hạng đầy đủ.",
        "Their corresponding one-way fixed-effects slopes should agree.|Các hệ số góc hiệu ứng cố định một chiều tương ứng phải khớp nhau.",
        "Check coding, filters and transformations if the slopes disagree.|Kiểm tra mã hóa, lọc mẫu và phép biến đổi nếu hệ số không khớp.",
        "They estimate different outcomes even with the same outcome column and same specification.|Hai cách ước lượng hai kết quả khác nhau dù dùng cùng cột kết quả và đặc tả.",
        "Reconcile the estimates by arbitrarily averaging them.|Giải quyết chênh lệch bằng cách tùy ý lấy trung bình hai ước lượng.",
      ),
    ],
    match: pairs([
      [
        "Changes in staffing for the same library across two years|Số nhân viên đổi qua hai năm trong cùng thư viện",
        "Within-unit variation|Biến thiên trong đơn vị",
      ],
      [
        "Differences in mean staffing across libraries|Chênh lệch số nhân viên trung bình giữa các thư viện",
        "Between-unit variation|Biến thiên giữa các đơn vị",
      ],
      [
        "Entries for some library-years are missing but the keys remain valid|Một số thư viện–năm bị thiếu nhưng các khóa còn lại hợp lệ",
        "Unbalanced panel|Dữ liệu bảng không cân bằng",
      ],
      [
        "A common shock occurs in the same calendar year for all libraries|Mọi thư viện chịu một cú sốc chung trong cùng năm",
        "Year effects can account for a common additive shock|Hiệu ứng năm có thể kiểm soát cú sốc chung dạng cộng",
      ],
      [
        "The regression ignores unit identifiers and fits all rows together|Hồi quy bỏ qua mã đơn vị và ước lượng chung mọi dòng",
        "Pooled regression|Hồi quy gộp",
      ],
      [
        "The same library and year record occurs twice|Cùng một bản ghi thư viện và năm xuất hiện hai lần",
        "Duplicate panel key|Khóa bảng bị trùng",
      ],
    ]),
    diagnose: pairs([
      [
        "A location indicator never changes within the same branch.|Biến giả vị trí không đổi trong từng chi nhánh.",
        "Check for absorption by branch effects.|Kiểm tra biến đã được hiệu ứng chi nhánh hấp thụ chưa.",
      ],
      [
        "A countrywide tax rate varies only by year.|Thuế suất toàn quốc chỉ thay đổi theo năm.",
        "Check collinearity with the unrestricted year indicators.|Kiểm tra cộng tuyến với tập biến giả năm đầy đủ.",
      ],
      [
        "A unit disappears precisely after closure.|Đơn vị mất khỏi dữ liệu ngay sau khi đóng cửa.",
        "Investigate selective attrition and its effect on reported comparisons.|Kiểm tra đơn vị rời mẫu có chọn lọc và ảnh hưởng lên các phép so sánh.",
      ],
      [
        "Many observations share repeated provider-specific shocks.|Nhiều quan sát chịu các cú sốc lặp lại của cùng nhà cung cấp.",
        "Consider clustering at the provider level and assess the number of providers.|Cân nhắc gom cụm theo nhà cung cấp và xem có bao nhiêu nhà cung cấp.",
      ],
      [
        "A recorded intervention responds to a one-year demand spike.|Biện pháp can thiệp được thực hiện để phản ứng với cầu tăng đột biến trong một năm.",
        "Check time-varying confounding rather than assuming entity effects solve it.|Kiểm tra yếu tố gây nhiễu thay đổi theo thời gian thay vì cho rằng hiệu ứng đơn vị xử lý được.",
      ],
      [
        "The same entity and year appear in incompatible source records.|Cùng đơn vị và năm xuất hiện trong các bản ghi nguồn không khớp.",
        "Validate entity-year keys before using the records for within comparisons.|Xác minh khóa đơn vị–năm trước khi dùng bản ghi để so sánh trong đơn vị.",
      ],
    ]),
  },
} satisfies Record<string, ExamSection>;
