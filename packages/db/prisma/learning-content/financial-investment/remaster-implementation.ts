import { p } from "../textbook-path/model";

export const investmentImplementation = {
  "portfolio-duration": p(
    "Macaulay duration is the PV-weighted timing of cash flows; modified duration converts timing into a first-order percentage price sensitivity to yield. For Δy in decimal points, ΔP/P ≈ −D_mod Δy. Portfolio value weights combine sensitivities for a common yield shock, not for moves where each instrument faces a different shock. Convexity explains why equal positive and negative rate changes do not give symmetric exact price changes.",
    "Duration Macaulay là thời điểm nhận tiền bình quân theo trọng số giá trị hiện tại; duration điều chỉnh dùng để xấp xỉ độ nhạy phần trăm của giá với lợi suất. Khi Δy viết ở dạng thập phân, ΔP/P ≈ −D_mod Δy. Tính bình quân theo tỷ trọng thị giá chỉ cho độ nhạy của cú sốc chung, không thay cho từng cú sốc riêng. Độ lồi giải thích vì sao lãi suất tăng hay giảm cùng mức tạo ra biến động giá không đối xứng.",
  ),
  "key-rate-exposure": p(
    "A parallel shift is only one scenario. Measure a key-rate exposure by bumping a single curve node under a stated interpolation and repricing the entire position. Sum duration contributions for a specified set of bumps; for a twist use each node's own Δy. Two portfolios with the same total duration can have very different five- and ten-year exposures.",
    "Dịch chuyển song song chỉ là một kịch bản. Để đo độ nhạy theo kỳ hạn, dịch một nút trên đường cong, giữ cách nội suy đã nêu rồi định giá lại toàn bộ vị thế. Dùng từng Δy của mỗi nút nếu đường cong xoắn. Hai danh mục cùng tổng duration vẫn có thể khác xa về độ nhạy ở kỳ hạn 5 năm và 10 năm.",
  ),
  "spread-liquidity": p(
    "Split a corporate bond yield move into benchmark and spread. A stable government curve does not prevent a loss when the spread widens. Liquidity is distinct: bid–ask width, quote size and execution delay can change how much cash you can realize even if a model marks the bond unchanged. Do not add the same modeled spread loss again as a liquidity haircut without explaining what each covers.",
    "Tách biến động lợi suất doanh nghiệp thành phần của đường chuẩn và phần chênh lệch. Đường chuẩn không đổi vẫn có thể lỗ khi chênh lệch giãn ra. Thanh khoản là vấn đề riêng: chênh lệch mua–bán, khối lượng có thể khớp và độ trễ ảnh hưởng tiền thực thu dù giá mô hình giữ nguyên. Không tính hai lần cùng khoản lỗ bằng cách vừa giãn chênh lệch vừa trừ dự phòng thanh khoản mà không phân biệt cơ chế.",
  ),
  "liability-matching": p(
    "Match the date and cash amount before matching a summary duration. For an immunization strategy compare asset and liability present values and dollar durations, then monitor the gap as time and yields change. Equal percentage durations on unequal market values do not cancel currency losses. A curve twist or a cash obligation arriving before settlement can break a first-order match.",
    "So ngày và số tiền cần chi trước khi so một con số duration. Nếu dùng chiến lược miễn nhiễm lãi suất, đối chiếu giá trị hiện tại và duration quy ra tiền của tài sản và nghĩa vụ; sau đó theo dõi khoảng chênh khi ngày và lợi suất thay đổi. Hai duration phần trăm bằng nhau nhưng quy mô khác nhau không triệt tiêu lãi lỗ bằng tiền. Đường cong xoắn hoặc nghĩa vụ đến trước ngày tiền về có thể phá vỡ kết quả.",
  ),
  "currency-translation": p(
    "Quote FX explicitly as VND per unit of foreign currency. The base-currency growth factor is (1+R_local)(1+R_FX); the product term is part of the exact result. If the exchange-rate quote is inverted, calculate the change after inversion rather than negating its percentage change. Keep settlement dates and the reporting currency consistent across all sleeves.",
    "Ghi rõ tỷ giá là VND trên một đơn vị ngoại tệ. Hệ số tăng tài sản theo đồng tiền báo cáo là (1+R_nội tệ)(1+R_tỷ giá); tích hai tỷ suất là một phần của kết quả chính xác. Nếu nguồn yết theo chiều ngược, hãy lấy nghịch đảo rồi tính thay đổi, không đơn thuần đổi dấu phần trăm. Giữ cùng ngày thanh toán và đồng tiền báo cáo cho các nhóm tài sản.",
  ),
  "currency-forward": p(
    "A forward fixes the rate on the contracted notional, not on the future asset value. With no change in the hedge, gains or losses in the foreign asset leave residual exposure; resizing a hedge adds costs and basis or roll risk. Separate what the forward locks, how its settlement is funded, and whether the reporting-date return includes any execution cost.",
    "Hợp đồng kỳ hạn khóa tỷ giá cho số ngoại tệ đã cam kết, không khóa toàn bộ giá trị tài sản trong tương lai. Nếu không đổi quy mô phòng hộ, lãi hoặc lỗ của tài sản vẫn để lại phần ngoại tệ chưa được khóa; điều chỉnh hoặc đảo hợp đồng phát sinh chi phí và rủi ro. Tách rõ số tiền đã khóa tỷ giá, nguồn thanh toán và khoản phí đã tính vào kết quả.",
  ),
  "policy-and-drift": p(
    "With no flows, pre-trade weight is opening weight × (1+asset return) divided by portfolio growth. Drift is a change in exposure even when nobody trades. An index benchmark that drifts from its starting weights is not the same comparison as one restored to targets each period.",
    "Khi không có luồng tiền ngoài, tỷ trọng trước giao dịch bằng tỷ trọng đầu kỳ nhân (1+tỷ suất tài sản), chia cho hệ số tăng danh mục. Danh mục đổi độ nhạy dù không ai mua bán. Chuẩn để tỷ trọng tự trôi khác với chuẩn đưa tỷ trọng về mục tiêu ở mỗi kỳ.",
  ),
  "bands-and-resets": p(
    "Calendar rules trade at specified reviews; bands trade after an observable breach. A full reset returns to target; a partial reset returns to the boundary or a predeclared buffer. A narrow band reduces exposure drift but may increase turnover; a wide band leaves more risk to the market. Define whether equality counts as a breach and whether decisions and execution share the same timestamp.",
    "Quy tắc theo lịch giao dịch ở ngày đã định; quy tắc theo biên chỉ hành động khi quan sát thấy vượt ngưỡng. Có thể đưa tỷ trọng về đúng mục tiêu, về mép biên hoặc vào vùng đệm đã định. Biên hẹp giảm lệch nhưng dễ tăng vòng quay; biên rộng để rủi ro trôi nhiều hơn. Quy định khi chạm ngưỡng có tính là vi phạm không và lúc quyết định, thực hiện có phải cùng thời điểm không.",
  ),
  "cash-flows": p(
    "Use settled cash flows to reduce trading before forcing a sale, but do not count a future deposit before it is usable. Test an order of operations: recognize flows, reserve liabilities and costs, recalculate the denominator, then check bands. The same deposit may remove a concentration breach by changing the denominator or worsen a cash obligation if it arrives late.",
    "Ưu tiên dùng luồng tiền đã về để giảm mua bán, nhưng không tính khoản nộp tương lai trước khi dùng được. Thực hiện theo thứ tự: ghi nhận dòng tiền, giữ lại phần chi và phí, tính lại mẫu số, rồi kiểm tra biên. Khoản nộp có thể hết vượt trần tập trung nhờ làm tăng tổng tài sản, nhưng nếu về trễ vẫn không giải quyết được khoản chi.",
  ),
  "net-trades-and-turnover": p(
    "Define gross traded value as the sum of absolute buys and sells. Half that number is one-way turnover only under the stated convention; when external cash or costs make purchases differ from sales, report those amounts as well. Calculate costs on actual trade values and use post-cost wealth to check final weights, not an unchanged pre-trade denominator.",
    "Giá trị giao dịch gộp là tổng giá trị tuyệt đối của lệnh mua và lệnh bán. Chia đôi chỉ ra vòng quay một chiều theo quy ước đã nêu; nếu có dòng tiền ngoài hoặc phí làm tổng mua khác tổng bán, hãy báo cả hai. Tính phí trên giá trị thực giao dịch và dùng tài sản sau phí để kiểm tra tỷ trọng, không giữ nguyên mẫu số trước giao dịch.",
  ),
  "execution-shortfall": p(
    "Fix a decision price when the instruction is created. For a buy, compare executed cost plus fees against the paper purchase at that price and include opportunity loss for the unfilled portion under a chosen end price. Reverse the side for a sale. Using the fill price as the benchmark erases slippage; comparing execution costs alone does not assess the policy.",
    "Chốt giá tham chiếu tại lúc ra quyết định. Với lệnh mua, so tổng tiền đã khớp và phí với khoản mua giả định theo giá đó; phần không khớp được đo theo giá cuối kỳ đã quy định. Lệnh bán đổi chiều tính. Lấy chính giá khớp làm chuẩn sẽ xóa phần trượt giá; riêng chi phí thực hiện không đánh giá được cả chính sách.",
  ),
  "measuring-returns-with-flows": p(
    "Time-weighted return divides at external flows and links subperiod growth factors. Its purpose is to remove the timing of contributions and withdrawals from the manager's measured return. Money-weighted return instead solves a dated cash-flow equation from the investor's viewpoint. Sign-changing flows can create several roots or no usable root; inspect the cash-flow pattern and horizon instead of treating every spreadsheet IRR as meaningful.",
    "Tỷ suất theo thời gian chia kỳ tại các dòng tiền bên ngoài rồi nhân các hệ số tăng. Mục đích là không để ngày nộp hoặc rút tiền chi phối kết quả đo cho nhà quản lý. Tỷ suất theo tiền lại giải phương trình dòng tiền có ngày nhìn từ phía nhà đầu tư. Dòng tiền đổi dấu nhiều lần có thể cho nhiều nghiệm hoặc không có nghiệm dùng được; cần xem lịch tiền và kỳ hạn, không mặc định IRR nào Excel trả về cũng có ý nghĩa.",
  ),
  "benchmarks-and-net-returns": p(
    "First align benchmark and portfolio on valuation date, currency and income treatment. Next decide whose experience you measure: gross performance isolates some implementation costs, while investor experience usually calls for costs specified in the mandate. Report what was netted, and do not claim that adjusted-stock prices minus a price-only index measure comparable total-return alpha.",
    "Trước tiên thống nhất ngày định giá, đồng tiền và cách xử lý cổ tức, lãi trái phiếu của danh mục và chuẩn. Sau đó xác định đang đo cho ai: tỷ suất gộp loại bớt tác động một số chi phí, còn kết quả của nhà đầu tư thường phải trừ các khoản đã quy định. Ghi rõ đã trừ gì; không gọi chênh lệch giữa cổ phiếu theo giá điều chỉnh và chỉ số chỉ theo giá là alpha toàn phần.",
  ),
  "return-contribution": p(
    "Within a no-flow single period, starting weight times sleeve return is its contribution to portfolio return. Relative attribution asks a different question: what changes when comparing against benchmark weights and returns? A sleeve can contribute positively to absolute performance but detract relative to its benchmark. Reconcile both sums before giving the economic interpretation.",
    "Trong một kỳ không có dòng tiền ngoài, tỷ trọng đầu kỳ nhân tỷ suất nhóm là phần nhóm đóng góp vào tỷ suất danh mục. Phân tích tương đối hỏi câu khác: chênh lệch do đâu khi so cả tỷ trọng lẫn tỷ suất với chuẩn? Một nhóm có thể đóng góp dương vào danh mục nhưng kéo kết quả xuống khi so chuẩn. Đối chiếu cả hai tổng trước khi diễn giải.",
  ),
  "brinson-fachler": p(
    "Under the arithmetic Brinson–Fachler convention, allocation uses (w_P−w_B)(r_Bi−R_B), selection uses w_B(r_Pi−r_Bi), and interaction uses (w_P−w_B)(r_Pi−r_Bi). This reconciles to R_P−R_B when both weight sets sum to one and segment definitions match. A positive allocation effect means the weight difference aligned with benchmark relative segment performance. Do not sum single-period effects across time and call the result a geometrically linked attribution.",
    "Theo quy ước Brinson–Fachler số học, phần phân bổ là (w_P−w_B)(r_Bi−R_B), lựa chọn là w_B(r_Pi−r_Bi) và tương tác là (w_P−w_B)(r_Pi−r_Bi). Tổng bằng R_P−R_B khi hai bộ tỷ trọng đều cộng bằng một và nhóm tài sản khớp nhau. Phân bổ dương nghĩa là mức chênh tỷ trọng phù hợp với kết quả tương đối của nhóm trong chuẩn. Không cộng cơ học các hiệu ứng từng kỳ rồi gọi đó là phần đóng góp đã ghép theo lãi kép.",
  ),
  "risk-adjusted-appraisal": p(
    "Sharpe uses total volatility and the excess return over cash. The information ratio uses active mean over tracking error. Jensen alpha uses a specified CAPM regression. Switch the risk denominator and the ranking can change. If the denominator is zero the corresponding ratio is undefined, not a reason to claim perfect skill.",
    "Sharpe dùng độ biến động toàn danh mục và phần tỷ suất cao hơn tiền. Hệ số thông tin dùng chênh lệch bình quân so chuẩn chia tracking error. Alpha Jensen dùng hồi quy CAPM đã quy định. Đổi mẫu số rủi ro có thể làm đổi thứ hạng. Nếu mẫu bằng 0 thì hệ số không xác định, không phải bằng chứng năng lực hoàn hảo.",
  ),
  "monitoring-and-escalation": p(
    "Use a monitoring register with measurement, source, observation time, warning band, hard trigger and responsible officer. A warning changes review frequency; a hard breach calls for a specified action or documented exception. Keep the observed and corrected versions of data when a breach is caused by a reporting error rather than trading.",
    "Lập bảng theo dõi có chỉ tiêu, nguồn, giờ quan sát, mức cảnh báo, ngưỡng bắt buộc xử lý và người phụ trách. Cảnh báo có thể làm tăng tần suất xem; vượt ngưỡng cứng đòi hỏi hành động đã quy định hoặc ngoại lệ có hồ sơ. Khi vi phạm do sai dữ liệu chứ không phải giao dịch, lưu cả bản đã ghi nhận và bản đã sửa.",
  ),
  "policy-changes-and-exceptions": p(
    "A permanent policy amendment responds to changed objectives, liabilities, constraints or documented beliefs. A temporary exception addresses a dated implementation issue and states the permitted deviation, approver, expiry and restoration test. Neither decision should erase the benchmark used to judge an already closed period.",
    "Sửa chính sách lâu dài khi mục tiêu, nghĩa vụ, ràng buộc hoặc quan điểm đầu tư có căn cứ thay đổi. Ngoại lệ tạm thời giải quyết vướng mắc có thời hạn, nêu mức được lệch, người duyệt, ngày hết hạn và điều kiện quay về quy tắc. Cả hai không được xóa chuẩn từng dùng để đánh giá kỳ đã khóa.",
  ),
  "liquidity-by-cutoff": p(
    "A liquidity ladder compares usable cash with payments by cutoff, after settlement delay, currency conversion and realistic sale or collateral haircuts. End-of-day surplus does not cover a morning deficit. Recompute under stress if execution size falls or counterparties demand more margin.",
    "Bảng thanh khoản theo mốc giờ so tiền dùng được với số phải chi sau khi xét độ trễ thanh toán, đổi tiền và mức giảm giá hợp lý khi bán hoặc thế chấp. Dư cuối ngày không trả được khoản thiếu buổi sáng. Tính lại nếu thanh khoản giảm, khó bán đủ khối lượng hoặc đối tác đòi thêm ký quỹ.",
  ),
  "model-and-data-risk": p(
    "Separate a model's design error, stale or mismatched data, and a coding or spreadsheet error. Incident review should record which inputs were known by which date, recalculate independently, compare predicted and realized failures, and decide whether limits or estimates should change prospectively. Narrow confidence intervals do not fix a biased input.",
    "Tách lỗi thiết kế mô hình, dữ liệu cũ hoặc lệch ngày và lỗi công thức hay lập trình. Khi kiểm tra sự cố, ghi đầu vào nào đã biết ở ngày nào, tính độc lập, đối chiếu lỗi dự báo với lỗi thực tế rồi mới quyết định có đổi giới hạn hoặc cách ước lượng cho kỳ sau không. Khoảng tin cậy hẹp không sửa được đầu vào lệch.",
  ),
  "conflicts-and-decision-record": p(
    "Disclose the decision-maker's incentives, record what alternatives were available and identify who had authority to approve. A review record should let another analyst reconstruct the decision using contemporaneous evidence. Do not replace documented procedure with a better explanation invented after returns are known.",
    "Công bố lợi ích của người ra quyết định, ghi các phương án thực sự có lúc đó và xác định ai có quyền duyệt. Hồ sơ phải đủ để người khác dựng lại quyết định bằng bằng chứng đã có ở thời điểm đó. Không thay quy trình đã ghi bằng một lời giải thích hay hơn nghĩ ra sau khi biết kết quả.",
  ),
} as const;
