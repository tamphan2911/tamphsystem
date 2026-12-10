import { baLesson, t } from "./model";

export const feasibilityTradeoffs = [
  baLesson({
    key: "compare-payback-with-value-after-the-payback-date",
    title: t(
      "Compare payback with net present value",
      "So thời gian hoàn vốn với giá trị hiện tại ròng",
    ),
    minutes: 29,
    concept: t(
      "Simple payback is the first point when cumulative undiscounted inflows cover the initial outlay. It is easy to explain, but ignores later flows and the time value of money. Net present value includes all dated flows in the chosen horizon. A payback limit can be a financing condition, not a replacement for checking value.",
      "Thời gian hoàn vốn đơn giản là đến mốc dòng tiền cộng dồn chưa chiết khấu bù được khoản chi đầu tư. Dễ giải thích nhưng bỏ qua tiền sau mốc hoàn vốn và giá trị thời gian của tiền. Giá trị hiện tại ròng tính mọi khoản có thời điểm trong kỳ đã chọn. Điều kiện hoàn vốn nhanh có thể là ràng buộc tài trợ, không thay được phép đánh giá giá trị.",
    ),
    method: t(
      "Use incremental flows for the same baseline and horizon. Sum nominal flows by date to find payback. Discount year-end flows and add the initial flow to find NPV. If benefits arrive only at year-end, do not interpolate a fractional year without support.",
      "Dùng dòng tiền chênh lệch trên cùng cách làm mốc và cùng kỳ. Cộng dồn số chưa chiết khấu theo thời điểm để tìm hoàn vốn. Quy các khoản cuối năm về hiện tại rồi cộng với khoản ban đầu để tính NPV. Nếu tiền chỉ về cuối năm, không tự nội suy phần lẻ của năm.",
    ),
    worked: t(
      "Two options each cost 40 million VND today. A returns 40 at the end of year 1 and 5 at the end of year 2; B returns 15 and 40. A pays back in year 1 and B in year 2. At 10%, A's NPV is −40 + 40/1.10 + 5/1.21 ≈ 0.50 million. B's is −40 + 15/1.10 + 40/1.21 ≈ 6.69 million. B offers greater value under these assumptions, but does not satisfy a mandatory one-year payback requirement.",
      "Hai cách cùng chi 40 triệu hôm nay. A thu 40 cuối năm 1, thu 5 cuối năm 2; B thu 15 rồi 40. A hoàn vốn cuối năm 1, B cuối năm 2. Với 10%, NPV của A = −40 + 40/1,10 + 5/1,21 ≈ 0,50 triệu. Của B = −40 + 15/1,10 + 40/1,21 ≈ 6,69 triệu. B có giá trị cao hơn theo giả định này, nhưng không đạt điều kiện bắt buộc hoàn vốn trong một năm.",
    ),
    variation: t(
      "Add a 10 million exit cost to A at the end of year 2. Its year-one payback is unchanged, but NPV falls by 10/1.21. This is why early payback alone does not certify a valuable project.",
      "Thêm chi phí dừng 10 triệu vào cuối năm 2 của A. Mốc hoàn vốn lần đầu vẫn cuối năm 1, nhưng NPV giảm 10/1,21. Vì vậy hoàn vốn sớm chưa chứng minh phương án đáng làm.",
    ),
    practice: [
      t(
        "An option costs 30 million now and returns 20 at each of two year-ends. Find payback and NPV at 10%.",
        "Phương án chi 30 triệu ngay, thu 20 triệu cuối mỗi năm trong hai năm. Tính mốc hoàn vốn và NPV ở 10%.",
      ),
      t(
        "Payback is at the second receipt. NPV is −30 + 20/1.10 + 20/1.21 ≈ 4.71 million VND.",
        "Hoàn vốn ở lần thu thứ hai. NPV = −30 + 20/1,10 + 20/1,21 ≈ 4,71 triệu đồng.",
      ),
    ],
    check: [
      t("Why compare both measures?", "Vì sao cần xem cả hai chỉ số?"),
      t(
        "Early recovery and value over the full horizon are different.",
        "Thu hồi tiền sớm và giá trị trên cả kỳ là hai việc khác nhau.",
      ),
      t(
        "Payback discounts later receipts more accurately.",
        "Hoàn vốn chiết khấu khoản thu sau chính xác hơn.",
      ),
      t(
        "Positive NPV proves cash was available on every date.",
        "NPV dương chứng minh ngày nào cũng có đủ tiền.",
      ),
    ],
  }),
  baLesson({
    key: "compare-vendor-costs-over-an-equal-service-horizon",
    title: t(
      "Compare the full cost of building, buying, or keeping a service",
      "So đủ chi phí khi tự làm, mua ngoài hoặc giữ dịch vụ",
    ),
    minutes: 30,
    concept: t(
      "Total cost of ownership includes costs of starting, operating, changing and leaving an option. A quote may exclude integration, support and record export. Compare alternatives over the same horizon and service capability. Cheaper cost alone is not proof of equivalent coverage or control.",
      "Tổng chi phí sử dụng gồm chi để bắt đầu, vận hành, thay đổi và rời phương án. Báo giá có thể chưa có phí kết nối, hỗ trợ và xuất lịch sử. So các cách trong cùng kỳ và với cùng mức dịch vụ. Giá thấp chưa chứng minh hai bên có cùng phạm vi hoặc điều kiện kiểm soát.",
    ),
    method: t(
      "Record what each offer includes and what internal effort remains. Keep shared unavoidable costs separate from incremental ones. Compare timed cash flows if dates differ materially. Test an exit scenario and verify that records remain accessible without renewing the contract.",
      "Ghi mỗi báo giá bao gồm gì và đơn vị còn phải làm thêm gì. Tách khoản chắc chắn chi chung khỏi phần chênh lệch. Nếu thời điểm thu chi khác đáng kể, so dòng tiền có chiết khấu. Thử tình huống dừng hợp đồng và xác minh không cần gia hạn vẫn truy được hồ sơ.",
    ),
    worked: t(
      "For a two-year first screen with no discounting, River can build for 24 million upfront and 8 each year, total 40. A hosted contract costs 12 to start, 10 each year and 12 to export and exit, total 44. The hosted headline of 12 is not its two-year cost. Both estimates assume the same audit trail; if only one can export approval evidence in a usable form, compare feasibility before ranking costs.",
      "So sơ bộ hai năm chưa chiết khấu: River tự làm hết 24 triệu ban đầu và tám triệu mỗi năm, tổng 40. Thuê dịch vụ trả 12 ban đầu, 10 mỗi năm và 12 để xuất dữ liệu rồi dừng, tổng 44. Giá quảng cáo 12 không phải chi phí hai năm. Hai ước tính giả định có cùng bằng chứng lịch sử; nếu chỉ một bên xuất được dữ liệu duyệt ở dạng dùng được, kiểm khả thi trước khi xếp theo giá.",
    ),
    variation: t(
      "If the exit fee is payable only on early termination, include it in that scenario rather than treating it as certain in every case. Test whether the recommendation changes at the earliest likely exit.",
      "Nếu chỉ mất phí khi dừng sớm, tính vào kịch bản dừng sớm thay vì coi lúc nào cũng phải trả. Kiểm đề xuất có đổi ở thời điểm rời sớm có khả năng xảy ra không.",
    ),
    practice: [
      t(
        "The host offers a lower 7 million yearly fee but adds 6 million in fixed migration work. Other figures remain the same. What happens to two-year cost?",
        "Đơn vị cung cấp giảm phí mỗi năm còn bảy triệu nhưng thêm sáu triệu phí chuyển dữ liệu cố định. Các số khác giữ nguyên. Chi phí hai năm đổi ra sao?",
      ),
      t(
        "It stays at 12 + 2×7 + 12 + 6 = 44 million. The annual discount is offset by migration. Check the timing and capabilities before changing the recommendation.",
        "Vẫn là 12 + 2×7 + 12 + 6 = 44 triệu. Giảm phí năm bị bù hết bởi phí chuyển dữ liệu. Kiểm thời điểm chi và phạm vi dịch vụ trước khi đổi đề xuất.",
      ),
    ],
    check: [
      t(
        "What belongs in the cost comparison if the new offer alone would require it?",
        "Khoản nào cần tính nếu chỉ phương án mới phải chịu?",
      ),
      t(
        "A foreseeable cost to retrieve records on exit.",
        "Phí dự kiến để lấy lại hồ sơ khi dừng.",
      ),
      t(
        "An unrecoverable payment made years ago on both paths.",
        "Khoản đã trả nhiều năm trước, không thu hồi được ở cả hai cách.",
      ),
      t(
        "The full cost of an unrelated department.",
        "Toàn bộ chi phí của phòng không liên quan.",
      ),
    ],
  }),
  baLesson({
    key: "find-where-a-criterion-weight-switches-the-ranking",
    title: t(
      "Test how much the recommendation depends on the scoring weights",
      "Kiểm đề xuất thay đổi thế nào khi đổi trọng số",
    ),
    minutes: 30,
    concept: t(
      "A weighted score combines declared preferences over feasible alternatives. A sensitivity analysis tests whether a small reasonable change in weights reverses the recommendation. The switching weight identifies a tie, not a universally correct preference. Mandatory conditions stay outside the score.",
      "Điểm có trọng số gộp các mức ưu tiên đã nêu cho những phương án đủ điều kiện. Phân tích độ nhạy kiểm xem điều chỉnh trọng số trong phạm vi hợp lý có đảo kết quả không. Trọng số tại điểm đổi cho biết lúc hai cách bằng nhau, không phải mức ưu tiên đúng cho mọi người. Điều kiện bắt buộc vẫn xét riêng.",
    ),
    method: t(
      "Check both alternatives pass mandatory conditions. Use a common score scale. Express one weight as w and the other as 1 − w. Equate the two weighted totals, or calculate several weights in a spreadsheet. Ask whose preference the allowed range represents.",
      "Kiểm cả hai phương án đều đạt điều kiện bắt buộc. Cho điểm cùng thang. Gọi một trọng số là w, phần kia là 1 − w. Cho tổng điểm hai phương án bằng nhau, hoặc thử nhiều trọng số trong bảng tính. Hỏi khoảng trọng số được xét đại diện ưu tiên của ai.",
    ),
    worked: t(
      "River rates A at 8 for access and 4 for ease of operation; B scores 5 and 7. A gets 4 + 4w, B gets 7 − 2w, where w is the access weight. Tie at w = 0.50. At 0.60, scores are 6.4 and 5.8, favoring A. At 0.40, scores are 5.6 and 6.2, favoring B. Report the dependence rather than claiming A wins regardless of preferences.",
      "River chấm A được 8 về khả năng tiếp cận và 4 về dễ vận hành; B được 5 và 7. Điểm A là 4 + 4w, B là 7 − 2w, với w là trọng số tiếp cận. Bằng nhau khi w = 0,50. Ở 0,60, A được 6,4 và B 5,8: chọn A. Ở 0,40, A 5,6 và B 6,2: chọn B. Phải nêu sự phụ thuộc này, không khẳng định A luôn tốt hơn.",
    ),
    variation: t(
      "If B fails a mandatory access test, exclude it under the stated rule. Changing weights cannot restore eligibility.",
      "Nếu B trượt kiểm tiếp cận bắt buộc thì loại theo quy tắc đã chốt. Đổi trọng số không làm B đủ điều kiện.",
    ),
    practice: [
      t(
        "The owner accepts only access weights from 0.55 to 0.70. Does the previous ranking switch inside that range?",
        "Người có quyền chỉ chấp nhận trọng số tiếp cận từ 0,55 đến 0,70. Trong khoảng đó thứ hạng có đảo không?",
      ),
      t(
        "No. At 0.55 A scores 6.2 and B 5.9, and A's advantage grows with w. The result is robust only to that range and those scores.",
        "Không. Tại 0,55, A 6,2 và B 5,9; tăng w thì lợi thế A tăng. Kết quả chỉ vững trong khoảng đó và với điểm đã cho.",
      ),
    ],
    check: [
      t(
        "What does a switching weight tell the decision owner?",
        "Điểm đổi thứ hạng cho người có quyền biết gì?",
      ),
      t(
        "Where feasible alternatives tie under the stated scores.",
        "Tại mức ưu tiên nào các phương án đủ điều kiện có điểm bằng nhau.",
      ),
      t(
        "Which required safeguard can be waived.",
        "Điều kiện bắt buộc nào được bỏ.",
      ),
      t(
        "The probability an alternative will succeed.",
        "Xác suất phương án thành công.",
      ),
    ],
  }),
  baLesson({
    key: "compare-service-gains-when-the-observation-window-is-uneven",
    title: t(
      "Check whether a feasibility claim survives missing outcomes",
      "Kiểm đề xuất còn vững không khi thiếu kết quả quan sát",
    ),
    minutes: 31,
    concept: t(
      "A feasibility comparison can fail because its inputs are incomplete, not because an option performs poorly. Bounds ask what the result would be under the most and least favorable treatment of unknowns. If one option still wins under the least favorable scenario, the decision is more robust to that gap; bounds do not remove other biases.",
      "Phép so khả thi có thể chưa kết luận được vì thiếu dữ liệu, không phải vì phương án kém. Tính cận là xem kết quả thuận lợi nhất và bất lợi nhất khi xử lý ca chưa biết. Nếu một cách vẫn hơn ở trường hợp bất lợi, kết luận ít phụ thuộc vào phần thiếu đó; các thiên lệch khác vẫn còn.",
    ),
    method: t(
      "Define the same due cohort, outcome and cutoff for both options. Separate known successes, known failures and unknowns. For each option divide known successes by all cases for the lower bound, and known successes plus unknowns by all cases for the upper bound. Compare the result with the actual decision threshold.",
      "Dùng cùng định nghĩa nhóm đã đến hạn, kết quả và mốc chốt cho hai phương án. Tách đạt đã biết, không đạt đã biết và chưa rõ. Mỗi phương án lấy số đạt chia tổng làm cận dưới; lấy số đạt cộng ca chưa rõ chia tổng làm cận trên. So với đúng ngưỡng cần để ra quyết định.",
    ),
    worked: t(
      "Both River routes have 30 comparable due cases. A has 22 known successes, four unknowns. Its range is 22/30 to 26/30. B has 19 known successes, two unknowns. Its range is 19/30 to 21/30. Even the worst A is above the best B, but the minimum required 80% equals 24 of 30. A's lead over B is robust to these unknowns; A's compliance with the 80% threshold is not.",
      "Mỗi luồng River có 30 hồ sơ đã đến hạn tương đương. A có 22 chắc chắn đạt, bốn chưa rõ: khoảng 22/30 đến 26/30. B có 19 chắc chắn đạt, hai chưa rõ: 19/30 đến 21/30. A xấu nhất vẫn cao hơn B tốt nhất, nhưng mức bắt buộc 80% là 24 trên 30. Kết luận A hơn B vững trước phần thiếu này; chưa chứng minh A đạt 80%.",
    ),
    variation: t(
      "Two routes may process very different case mixes. These bounds address missing outcomes only. Compare relevant subgroups or use a common mix before attributing a difference to the route.",
      "Hai luồng có thể nhận cơ cấu hồ sơ rất khác. Các cận chỉ xử lý phần thiếu kết quả. So theo nhóm phù hợp hoặc quy về cùng cơ cấu mới bàn được chênh lệch có do luồng không.",
    ),
    practice: [
      t(
        "A route has 30 due cases, 23 known successes and one unknown. Can it meet 80%? How would reconciliation change the decision?",
        "Một luồng có 30 hồ sơ đến hạn, 23 chắc chắn đạt và một chưa rõ. Có thể đạt 80% không? Đối chiếu ca thiếu có đổi quyết định thế nào?",
      ),
      t(
        "It meets the limit only if the unknown succeeds: 24/30 exactly. If not, 23/30 falls short. Verify that case before claiming a pass.",
        "Chỉ đạt nếu ca chưa rõ đạt, khi đó đúng 24/30. Nếu không, 23/30 chưa đủ. Phải kiểm ca đó trước khi báo đạt.",
      ),
    ],
    check: [
      t(
        "Can A lead B but still lack enough evidence for release?",
        "A có thể hơn B mà vẫn chưa đủ bằng chứng để phát hành không?",
      ),
      t(
        "Yes. Relative ranking and a mandatory threshold are different tests.",
        "Có. Xếp hạng tương đối và đạt ngưỡng bắt buộc là hai phép kiểm khác nhau.",
      ),
      t(
        "No. The highest score automatically passes every gate.",
        "Không. Điểm cao nhất tự đạt mọi điều kiện.",
      ),
      t(
        "No. Unknown outcomes always count as successes.",
        "Không. Chưa biết lúc nào cũng tính đạt.",
      ),
    ],
  }),
];
