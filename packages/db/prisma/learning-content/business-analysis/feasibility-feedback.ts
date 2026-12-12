import { t } from "./model";

export const feasibilityFeedback: Readonly<
  Record<string, ReturnType<typeof t>>
> = {
  "screen-three-kinds-of-feasibility": t(
    "Budget and technical checks can both pass while the organization is unable to run the service. The fallback needs a role authorized to use it. Until that responsibility is assigned, the operating arrangement is not feasible as proposed.",
    "Đủ ngân sách và chạy được về kỹ thuật không có nghĩa đơn vị vận hành được dịch vụ. Quy trình dự phòng cần người có quyền thực hiện. Khi chưa giao rõ trách nhiệm đó, phương án vẫn chưa khả thi về vận hành.",
  ),
  "construct-the-current-service-counterfactual": t(
    "Keep a future cost if the decision changes whether it is incurred. The exit fee is paid only if the change goes ahead, so it belongs in the incremental cash flow. Past costs and identical future costs do not distinguish the options.",
    "Tính khoản chi trong tương lai nếu quyết định làm thay đổi việc có phải chi hay không. Phí chấm dứt hợp đồng chỉ phát sinh khi đổi phương án nên phải đưa vào dòng tiền tăng thêm. Chi phí đã phát sinh hoặc chi phí tương lai giống nhau ở hai phương án không tạo chênh lệch.",
  ),
  "separate-staff-capacity-from-cash-benefits": t(
    "The same payroll now buys ten hours that can be used for review. That is released capacity. Report it in hours unless there is evidence of a lower payroll, fewer paid overtime hours, or another actual cash saving.",
    "Quỹ lương không đổi, nhưng có thêm mười giờ để xét hồ sơ. Đó là thời gian được giải phóng. Hãy báo theo giờ, trừ khi có bằng chứng quỹ lương giảm, bớt giờ làm thêm phải trả hoặc có khoản thực chi khác giảm.",
  ),
  "discount-incremental-cash-flows": t(
    "Money paid today is already measured at the valuation date. Enter it once as a negative year-zero cash flow. Discount future amounts back to today, not the payment already made at that date.",
    "Khoản trả hôm nay đã nằm đúng ngày định giá. Ghi một lần dưới dạng dòng tiền âm ở năm 0. Chỉ quy về hiện tại các khoản thu chi ở những kỳ sau.",
  ),
  "find-the-volume-that-changes-the-recommendation": t(
    "Break-even is a boundary under the estimated costs and prices. A forecast just above it leaves little room for lower demand or higher costs. Try a plausible downside case before concluding the plan can absorb a miss.",
    "Điểm hòa vốn là ngưỡng tính theo mức giá và chi phí đã giả định. Dự báo chỉ nhỉnh hơn ngưỡng thì ít dư địa nếu cầu thấp hơn hoặc chi phí tăng. Thử một tình huống bất lợi có căn cứ trước khi kết luận phương án chịu được sai lệch.",
  ),
  "separate-uncertain-risks-from-known-issues": t(
    "The installed version already lacks the interface, so the gap is a fact to resolve now. Whether the team can repair it before launch is still uncertain and can be tracked as a separate risk.",
    "Phiên bản đang cài thực sự thiếu giao diện kết nối, nên đây là vấn đề đã xảy ra cần xử lý. Việc có sửa kịp trước khi triển khai hay không vẫn chưa chắc và có thể theo dõi như một rủi ro riêng.",
  ),
  "aggregate-correlated-work-in-joint-demand-states": t(
    "An average combines light and busy periods. Several kinds of work can peak together, pushing the same team past capacity even when the mean is low. Compare capacity with total workload in each joint state and note its probability.",
    "Số bình quân gộp cả lúc vắng lẫn lúc đông. Nhiều loại việc có thể cùng tăng, khiến một nhóm thiếu người dù mức bình quân thấp. Với từng tình huống xảy ra đồng thời, so tổng việc với năng lực và ghi xác suất của tình huống đó.",
  ),
  "multiply-a-work-matrix-with-a-demand-vector": t(
    "Read one row for one role. Multiply that role's minutes per case type by the number of cases of each type, then add. Each result is total minutes for a role, not a new case count.",
    "Mỗi hàng ứng với một vai trò. Nhân số phút xử lý một hồ sơ của từng loại với số hồ sơ loại đó, rồi cộng lại. Mỗi phần tử là tổng số phút của một vai trò, không phải số hồ sơ.",
  ),
  "create-weekly-demand-series-before-forecasting": t(
    "A failed export means the period is unobserved. Zero would assert that no cases arrived. Keep the period in the time series, mark it missing, and record the export failure so it is not mistaken for a quiet week.",
    "Không xuất được dữ liệu nghĩa là chưa quan sát được kỳ đó. Ghi 0 lại có nghĩa không có hồ sơ nào đến. Giữ kỳ trong chuỗi thời gian, đánh dấu thiếu dữ liệu và ghi lý do để không nhầm với một tuần vắng.",
  ),
  "forecast-a-recurring-peak-and-check-errors": t(
    "A prior cutoff week is comparable and was already observed when the forecast had to be made. The future week's actual total can score the forecast later, but using it as an input would give the forecast information it could not have had.",
    "Tuần có mốc chốt gần nhất vừa tương đương vừa đã có số liệu khi lập dự báo. Có thể dùng số thực tế của tuần tương lai để chấm dự báo về sau, nhưng không được lấy làm đầu vào vì lúc dự báo chưa biết số đó.",
  ),
  "compare-forecast-bias-with-the-size-of-errors": t(
    "Mean absolute error discards the sign. Under actual minus forecast, a positive mean signed error indicates that actual values tend to exceed forecasts. Two methods can have equal absolute errors but opposite directions of bias.",
    "Sai số tuyệt đối bình quân bỏ dấu. Với quy ước lấy thực tế trừ dự báo, sai số có dấu bình quân dương cho thấy dự báo thường thấp hơn thực tế. Hai cách có thể sai lệch lớn như nhau nhưng lệch theo hai hướng ngược nhau.",
  ),
  "detect-when-the-forecast-no-longer-fits-the-service": t(
    "A change in dates, counting rules, or included claimants can produce an apparent jump with no real change in demand. First verify comparable measurements and groups, then investigate whether the process itself changed.",
    "Đổi kỳ theo dõi, cách đếm hoặc nhóm hồ sơ được đưa vào có thể làm số tăng vọt dù nhu cầu không đổi. Trước hết xác minh chỉ tiêu và nhóm được so là tương đương, rồi mới xem quy trình có thực sự thay đổi không.",
  ),
  "find-the-largest-interim-funding-shortfall": t(
    "The minimum verified running balance is the point most likely to violate the reserve requirement. If it meets the reserve, all other checked balances do too. A positive year-end balance alone says nothing about a bill due earlier.",
    "Số dư lũy kế thấp nhất đã xác minh là mốc dễ thiếu dự phòng nhất. Nếu mốc đó vẫn đủ mức dự phòng thì các mốc đã kiểm tra còn lại cũng đủ. Số dư cuối năm dương chưa cho biết có tiền trả hóa đơn đến sớm hơn không.",
  ),
  "compare-flexibility-when-investment-is-delayed": t(
    "A higher expected result does not override a mandatory loss limit. If immediate rollout fails that limit and staging passes, staging is the feasible choice of the two. Check the evidence again at the later commitment date.",
    "Kết quả kỳ vọng cao hơn không thay thế được giới hạn lỗ bắt buộc. Nếu làm ngay vượt giới hạn còn làm theo giai đoạn không vượt, chỉ phương án theo giai đoạn khả thi trong hai phương án. Kiểm lại bằng chứng trước khi cam kết bước sau.",
  ),
  "audit-the-payment-timetable-under-late-receipts": t(
    "The same receipts still arrive by closing, so closing cash is unchanged. Before the delayed money arrives, however, the service must pay the same bills. Recalculate the lowest dated balance to see the new funding need.",
    "Các khoản thu vẫn về đủ trước khi kết thúc, nên số dư cuối kỳ không đổi. Tuy nhiên, trước lúc tiền về muộn, đơn vị vẫn phải trả hóa đơn theo lịch. Tính lại số dư thấp nhất theo ngày để biết cần bù thêm bao nhiêu.",
  ),
  "compare-payback-with-value-after-the-payback-date": t(
    "Payback indicates when cumulative receipts recover the initial outlay. It ignores cash flows after that point. Full-horizon value includes later gains and costs, so an option can recover cash first but create less value overall.",
    "Thời gian hoàn vốn cho biết lúc các khoản thu bù được số tiền bỏ ra ban đầu. Chỉ tiêu đó không tính dòng tiền sau mốc hoàn vốn. Giá trị trong cả kỳ tính cả thu và chi về sau, nên phương án thu hồi vốn sớm hơn chưa chắc tạo nhiều giá trị hơn.",
  ),
  "compare-vendor-costs-over-an-equal-service-horizon": t(
    "Include the record retrieval cost when only the new offer requires it within the comparison horizon. Dropping it would compare incomplete costs. Do not charge it to both offers merely to make the rows look symmetric.",
    "Nếu chỉ phương án mới phải tốn tiền lấy lại hồ sơ khi kết thúc trong kỳ đang xét, hãy tính khoản đó vào phương án mới. Bỏ đi sẽ làm chi phí so sánh thiếu. Không cộng cho cả hai chỉ để bảng trông cân đối.",
  ),
  "find-where-a-criterion-weight-switches-the-ranking": t(
    "At the switching weight, the two feasible options have equal weighted scores using the stated ratings. On either side the ranking can change. That threshold does not tell the decision owner what importance they should assign to the criterion.",
    "Ở trọng số làm đổi thứ hạng, hai phương án khả thi có cùng điểm tổng hợp theo các điểm thành phần đã nêu. Qua ngưỡng, thứ tự có thể đảo. Ngưỡng này không quyết định tiêu chí nên được coi trọng đến mức nào.",
  ),
  "compare-service-gains-when-the-observation-window-is-uneven": t(
    "Beating B is a relative comparison. Release still requires A to meet the preset minimum with adequate, comparable follow-up. A can lead among observed cases and still fall short on that separate evidence requirement.",
    "A hơn B là kết quả so sánh tương đối. Muốn triển khai, A vẫn phải đạt mức tối thiểu đã đặt và có đủ thời gian theo dõi tương đương. A có thể dẫn trong số đã quan sát mà vẫn chưa đủ bằng chứng theo điều kiện riêng đó.",
  ),
  "screen-then-score-feasible-alternatives": t(
    "Screen the spending cap before ranking. The option can be shown with its score and the reason it was excluded, but the score cannot waive a binding cap. Rank only the alternatives that satisfy the mandatory conditions.",
    "Kiểm tra trần chi trước khi xếp hạng. Có thể ghi điểm của phương án bị loại và lý do loại, nhưng điểm cao không làm mất hiệu lực của trần chi. Chỉ xếp hạng các phương án đạt điều kiện bắt buộc.",
  ),
  "write-a-feasibility-brief-with-a-release-gate": t(
    "The sign-off covers the named pilot, within its scope and budget. It is permission to learn, not permission for broad rollout. Bring the pilot results and the remaining risks to the person who can approve adoption.",
    "Chữ ký chỉ duyệt thử nghiệm đã nêu, trong đúng phạm vi và ngân sách. Được thử để thu bằng chứng không có nghĩa được triển khai rộng. Sau khi thử, trình kết quả và rủi ro còn lại cho người có quyền duyệt áp dụng.",
  ),
};
