import {
  macroTwoLesson as lesson,
  macroTwoPractice,
  t,
  type MacroTwoModule,
} from "./model";

export const macroTwoGrowth = {
  key: "growth",
  title: t(
    "Growth, productivity, and convergence",
    "Tăng trưởng, năng suất và hội tụ",
  ),
  lessons: [
    lesson({
      key: "growth-accounting",
      title: t(
        "Separate input growth from the productivity residual",
        "Tách phần tăng đầu vào khỏi phần dư năng suất",
      ),
      minutes: 25,
      concept: t(
        "An economy can produce more because workers put in more hours, they have more capital to work with, or it obtains more output from measured inputs. Growth accounting decomposes the total using a production model. The residual is informative, but it can reflect measurement, capacity utilization, and omitted changes as well as technical progress.",
        "Nền kinh tế có thể sản xuất nhiều hơn vì người lao động làm thêm giờ, có thêm vốn để làm việc, hoặc tạo được nhiều sản lượng hơn từ cùng lượng đầu vào đo được. Hạch toán tăng trưởng dùng một mô hình sản xuất để tách các phần đóng góp. Phần dư có ích, nhưng có thể phản ánh sai số đo lường, mức sử dụng công suất và các yếu tố bỏ sót, chứ không chỉ tiến bộ kỹ thuật.",
      ),
      method: t(
        "In the Cobb–Douglas benchmark Y = A K^α H^(1−α), H is labor hours and K is productive capital services. With growth expressed as changes in log values times 100, the identity is gY = gA + αgK + (1 − α)gH for fixed α. With ordinary percent rates the same arithmetic is an approximation. Keep the definition of hours and the price basis fixed. The contributions are in percentage points, not shares of the total.",
        "Trong mô hình Cobb–Douglas Y = A K^α H^(1−α), H là số giờ lao động và K là dịch vụ vốn sản xuất. Nếu tăng trưởng đo bằng chênh lệch log nhân 100, với α không đổi ta có gY = gA + αgK + (1 − α)gH. Nếu dùng tỷ lệ tăng thông thường thì phép tính này chỉ gần đúng. Hãy giữ cùng định nghĩa giờ lao động và cơ sở giá. Các phần đóng góp tính bằng điểm phần trăm, không phải tỷ trọng trong tổng.",
      ),
      worked: t(
        "Suppose log output growth is 5, capital services grow 6 and labor hours grow 2, with α = 0.4. Capital contributes 2.4 points, hours contribute 1.2 and the residual is 1.4. Output per hour grows 5 − 2 = 3 log points. Its rise is larger than the residual because output per hour also benefits from more capital per hour.",
        "Giả sử tăng trưởng log sản lượng là 5, dịch vụ vốn tăng 6 và giờ lao động tăng 2, với α = 0,4. Vốn đóng góp 2,4 điểm, giờ lao động đóng góp 1,2, phần dư là 1,4. Sản lượng mỗi giờ tăng 5 − 2 = 3 điểm log. Số này cao hơn phần dư vì người lao động còn có thêm vốn trên mỗi giờ làm việc.",
      ),
      variationTitle: t(
        "A revised input series changes the story",
        "Cập nhật số liệu đầu vào làm kết quả thay đổi",
      ),
      variation: t(
        "Suppose the statistics office revises labor-hour growth upward to 3 while measured output and capital growth are unchanged. The residual falls to 0.8 and output per hour grows by 2 instead of 3. No invention changed when the data were revised. Before labeling a residual as technology, inspect utilization, human capital, and measurement revisions.",
        "Giả sử cơ quan thống kê sửa tăng trưởng giờ lao động lên 3, còn số đo sản lượng và vốn không đổi. Phần dư giảm còn 0,8; sản lượng mỗi giờ tăng 2 thay vì 3. Việc sửa dữ liệu không làm công nghệ tự nhiên đổi. Trước khi gọi phần dư là tăng trưởng công nghệ, cần xem công suất, chất lượng lao động và những lần điều chỉnh số liệu.",
      ),
      practice: [
        t(
          "Output, capital and hours grow by 4, 5 and 1 log points, respectively. Use α = 0.3. Find the residual and compare it with output per hour. What would make you recheck the comparison?",
          "Sản lượng, vốn và số giờ tăng lần lượt 4, 5 và 1 điểm log. Dùng α = 0,3. Tính phần dư và so với mức tăng sản lượng mỗi giờ. Khi nào cần kiểm tra lại phép so?",
        ),
        t(
          "The contributions are 1.5 and 0.7; the residual is 1.8. Output per hour grows 3. A change in hours per worker, how capital services are measured, or the assumed income share can alter the interpretation.",
          "Vốn và giờ đóng góp lần lượt 1,5 và 0,7; phần dư là 1,8. Sản lượng mỗi giờ tăng 3. Số giờ trên một lao động, cách đo dịch vụ vốn hoặc tỷ trọng thu nhập vốn giả định có thể làm đổi cách diễn giải.",
        ),
      ],
      check: [
        t(
          "Which figure is the growth accounting residual in the worked example?",
          "Số nào là phần dư hạch toán tăng trưởng trong ví dụ?",
        ),
        0,
        t("1.4 points", "1,4 điểm"),
        t("3 points", "3 điểm"),
        t("5 points", "5 điểm"),
      ],
      reading: {
        path: "09-uneven-development-04-capital-accumulation-growth-rate.html",
        label: "§9.4, capital and output per worker",
        task: t(
          "Identify which comparison in the textbook is about capital per worker and why it does not alone explain differences in productivity.",
          "Tìm phép so vốn trên một lao động trong sách và nêu vì sao chỉ phép so đó chưa giải thích được chênh lệch năng suất.",
        ),
      },
    }),
    lesson({
      key: "capital-replacement",
      title: t(
        "How investment and depreciation change capital per worker",
        "Đầu tư và khấu hao làm vốn trên một lao động đổi ra sao?",
      ),
      minutes: 26,
      concept: t(
        "Buying machines does not necessarily increase the net capital stock. Some investment only replaces capital that wears out. This lesson follows a simplified economy with a fixed labor force and fixed productivity. Diminishing returns matter because the same savings rate creates less additional output for each extra unit of capital when the capital stock is already high.",
        "Mua máy móc chưa chắc làm lượng vốn ròng tăng. Một phần đầu tư chỉ thay số vốn hao mòn. Bài dùng nền kinh tế đơn giản, giữ nguyên lực lượng lao động và năng suất chung. Suất sinh lợi giảm dần quan trọng vì khi đã có nhiều vốn, mỗi đơn vị vốn bổ sung tạo thêm ít sản lượng hơn.",
      ),
      method: t(
        "All quantities here are per worker. Set y = A√k, gross investment to s × y, and replacement needs to δ × k. End-of-period capital, used as next period's opening capital, is k′ = k + sA√k − δk. Saving and depreciation are decimals. Assume a closed economy in which the share of output saved is invested, and no population growth. If entrants or effective labor grew, per-worker or per-effective-worker accounting would require an added dilution term.",
        "Các đại lượng trong bài đều tính trên một lao động. Đặt y = A√k, đầu tư gộp bằng s × y, phần cần bù hao mòn bằng δ × k. Vốn cuối kỳ, cũng là vốn đầu kỳ sau, bằng k′ = k + sA√k − δk. Tỷ lệ tiết kiệm và khấu hao viết dạng thập phân. Giả sử nền kinh tế đóng, phần sản lượng tiết kiệm được đem đầu tư và số lao động không tăng. Nếu lao động hoặc lao động hiệu quả tăng, cách tính trên một lao động cần thêm phần vốn bị chia mỏng.",
      ),
      worked: t(
        "At A = 1, k = 16, s = 0.25 and δ = 0.05, output is 4. Investment is 1 and replacement is 0.8. Net addition is 0.2, so next period begins at 16.2. Consumption in the current period is 3. Calculate output again from next period's opening capital; do not add current investment directly to current output.",
        "Với A = 1, k = 16, s = 0,25 và δ = 0,05, sản lượng bằng 4. Đầu tư bằng 1, bù hao mòn 0,8. Vốn tăng ròng 0,2 nên đầu kỳ sau có 16,2. Tiêu dùng kỳ này là 3. Hãy tính lại sản lượng từ vốn đầu kỳ sau, không cộng thẳng đầu tư kỳ này vào sản lượng kỳ này.",
      ),
      variationTitle: t(
        "The same saving rate can produce a contraction at high capital",
        "Cùng tỷ lệ tiết kiệm, vốn đang cao vẫn có thể giảm",
      ),
      variation: t(
        "At k = 36 with all other inputs unchanged, output is 6 and investment is 1.5, but replacement requires 1.8. Capital falls to 35.7 next period. Investment is larger in the high-capital case, yet its net change is lower because the replacement bill grows proportionally with capital.",
        "Tại k = 36 và các đầu vào khác giữ nguyên, sản lượng là 6, đầu tư 1,5 nhưng cần 1,8 để bù hao mòn. Vốn kỳ sau giảm còn 35,7. Đầu tư ở nơi có nhiều vốn cao hơn, nhưng thay đổi ròng thấp hơn vì phần phải bù tăng tỷ lệ thuận với vốn.",
      ),
      practice: [
        t(
          "Use k = 16 and A = 1 as before, but raise δ to 0.075 for this period. What happens to investment, replacement and next-period capital if s stays 0.25?",
          "Giữ k = 16, A = 1 nhưng tăng δ lên 0,075 trong kỳ này. Nếu s vẫn là 0,25, đầu tư, phần bù hao mòn và vốn kỳ sau đổi ra sao?",
        ),
        t(
          "Investment remains 1 because current output stays 4. Replacement rises to 1.2, so capital falls to 15.8. Lower net investment came from greater wear, not a change in gross saving.",
          "Đầu tư vẫn 1 vì sản lượng kỳ này vẫn 4. Phần bù hao mòn tăng lên 1,2 nên vốn giảm còn 15,8. Đầu tư ròng thấp hơn do hao mòn nhiều hơn, không phải do tiết kiệm gộp giảm.",
        ),
      ],
      check: [
        t(
          "In the exercise, gross investment equals replacement. What happens to next period's capital per worker?",
          "Trong bài, đầu tư gộp vừa bằng phần bù hao mòn. Vốn trên một lao động kỳ sau thay đổi thế nào?",
        ),
        2,
        t(
          "It rises by the gross investment amount.",
          "Tăng bằng mức đầu tư gộp.",
        ),
        t("It falls by the replacement amount.", "Giảm bằng phần bù hao mòn."),
        t("It is unchanged.", "Không đổi."),
      ],
      reading: {
        path: "09-uneven-development-05-investment-and-saving.html",
        label: "§9.5, gross and net investment",
        task: t(
          "Use the gross investment identity to explain why a positive investment figure can coincide with a fall in the capital stock.",
          "Dùng đẳng thức đầu tư gộp để giải thích vì sao số đầu tư dương vẫn có thể đi cùng lượng vốn giảm.",
        ),
      },
    }),
    lesson({
      key: "steady-state-level-growth",
      title: t(
        "A higher steady level is not permanent growth",
        "Mức dài hạn cao hơn không phải tăng trưởng mãi",
      ),
      minutes: 26,
      concept: t(
        "When productivity and labor are fixed, the simple model has a positive steady state where investment replaces depreciation exactly. Increasing the saving rate can lift the eventual output level and create growth during the transition. Once the new steady state is reached, the model does not keep growing without another change.",
        "Khi năng suất chung và lao động không đổi, mô hình có trạng thái dừng dương: đầu tư vừa đủ bù khấu hao. Tăng tỷ lệ tiết kiệm có thể nâng mức sản lượng dài hạn và tạo tăng trưởng lúc chuyển tiếp. Nhưng khi đạt trạng thái dừng mới, mô hình không còn tăng nếu không có thay đổi khác.",
      ),
      method: t(
        "Set sA√k = δk and divide by √k for a positive solution. Then k* = (sA/δ)² and y* = A√k*. For an initial k below the positive steady state, net investment is positive; above it, net investment is negative. When comparing a savings change, report initial consumption (1 − s)y separately from long-run consumption.",
        "Đặt sA√k = δk rồi chia cho √k để tìm nghiệm dương. Khi đó k* = (sA/δ)² và y* = A√k*. Nếu vốn ban đầu thấp hơn trạng thái dừng dương, đầu tư ròng dương; nếu cao hơn, đầu tư ròng âm. Khi so thay đổi tiết kiệm, hãy ghi riêng tiêu dùng ban đầu (1 − s)y và tiêu dùng dài hạn.",
      ),
      worked: t(
        "With A = 1, s = 0.25 and δ = 0.05, k* = 25, y* = 5 and steady consumption is 3.75. Raise s to 0.30 when k is still 25. Output is still 5 that period, so consumption falls from 3.75 to 3.5. In the new steady state k* is 36, y* is 6, and consumption is 4.2. Both steady states have zero growth per worker in this version.",
        "Với A = 1, s = 0,25 và δ = 0,05, k* = 25, y* = 5 và tiêu dùng ở trạng thái dừng là 3,75. Tăng s lên 0,30 khi k vẫn là 25. Sản lượng kỳ đó vẫn 5 nên tiêu dùng giảm từ 3,75 xuống 3,5. Ở trạng thái dừng mới, k* là 36, y* là 6 và tiêu dùng là 4,2. Trong phiên bản này, tăng trưởng trên lao động ở cả hai trạng thái dừng đều bằng 0.",
      ),
      variationTitle: t(
        "More capital does not always mean more steady consumption",
        "Nhiều vốn hơn chưa chắc tiêu dùng dài hạn cao hơn",
      ),
      variation: t(
        "Compare s = 0.5 with s = 0.6. Steady output rises from 10 to 12, but steady consumption falls from 5 to 4.8 because replacement requires more investment. The comparison does not prescribe a saving rate: transition costs, preferences, and assumptions all matter.",
        "So s = 0,5 với s = 0,6. Sản lượng ở trạng thái dừng tăng từ 10 lên 12, nhưng tiêu dùng giảm từ 5 xuống 4,8 vì phải đầu tư nhiều hơn để bù hao mòn. Phép so không đưa ra tỷ lệ tiết kiệm phải chọn: còn phải tính chi phí chuyển tiếp, sở thích và giả định của mô hình.",
      ),
      practice: [
        t(
          "Keep A = 1 and δ = 0.05. Compare steady output and consumption at s = 0.2 with the original s = 0.25. Would the change imply permanently negative growth per worker?",
          "Giữ A = 1 và δ = 0,05. So sản lượng và tiêu dùng ở trạng thái dừng khi s = 0,2 với s = 0,25 ban đầu. Tăng trưởng trên lao động có âm mãi không?",
        ),
        t(
          "Steady k is 16, y is 4 and consumption is 3.2, below the earlier output and consumption of 5 and 3.75. Output can fall during adjustment, but growth is zero once the new steady state is reached.",
          "Vốn dừng bằng 16, sản lượng bằng 4 và tiêu dùng bằng 3,2, đều thấp hơn mức sản lượng 5 và tiêu dùng 3,75 trước đó. Sản lượng có thể giảm trong quá trình điều chỉnh, nhưng tăng trưởng bằng 0 khi đến trạng thái mới.",
        ),
      ],
      check: [
        t(
          "At fixed A and labor, what does higher saving change in this model?",
          "Khi A và lao động không đổi, tiết kiệm cao hơn làm đổi gì trong mô hình?",
        ),
        1,
        t(
          "It creates permanently positive growth.",
          "Nó tạo tăng trưởng dương vĩnh viễn.",
        ),
        t(
          "It can raise steady output without raising the long-run growth rate.",
          "Nó có thể nâng sản lượng ở trạng thái dừng mà không nâng tốc độ tăng trưởng dài hạn.",
        ),
        t(
          "It raises current output even at fixed capital.",
          "Nó làm sản lượng hiện tại tăng dù vốn giữ nguyên.",
        ),
      ],
      reading: {
        url: "https://ocw.mit.edu/courses/14-05-intermediate-macroeconomics-fall-2025/resources/mit14_05_f25_lecture4_pdf/",
        label: "MIT OpenCourseWare, Lecture 4: The Solow Model",
        task: t(
          "Find the crossing of investment and replacement and compare the lecture's assumptions with the fixed-population example.",
          "Tìm giao điểm đầu tư và phần bù hao mòn rồi so giả định với ví dụ giữ số lao động cố định.",
        ),
      },
    }),
    lesson({
      key: "conditional-convergence-brief",
      title: t(
        "Growth brief: test whether poorer economies catch up",
        "Bản phân tích tăng trưởng: kiểm tra nền kinh tế nghèo có bắt kịp không",
      ),
      minutes: 34,
      workshop: true,
      concept: t(
        "An economy with less capital can grow faster than a richer one, but starting poorer does not give it the same destination. Conditional convergence compares economies with similar determinants of steady capital. The worksheet first changes opening capital alone and then varies productivity. It does not identify why productivity differs.",
        "Nền kinh tế có ít vốn có thể tăng nhanh hơn nền kinh tế giàu, nhưng nghèo hơn lúc đầu không có nghĩa sẽ đến cùng đích. Hội tụ có điều kiện so các nền kinh tế có chung các yếu tố quyết định vốn ở trạng thái dừng. Bảng này trước hết chỉ đổi vốn ban đầu, sau đó đổi năng suất. Bảng không xác định nguyên nhân khiến năng suất khác nhau.",
      ),
      method: t(
        `[Download the growth scenarios](${macroTwoPractice}/growth-scenarios.csv). For each economy record k, y = A√k, investment, depreciation and next year's k. After ten updates use the resulting k to calculate year 10 output. Carry full precision. Calculate steady k* and y* separately. Compare the output gaps between economies at both dates in the same per-worker units.`,
        `[Tải bảng tình huống tăng trưởng](${macroTwoPractice}/growth-scenarios.csv). Với mỗi nền kinh tế, ghi k, y = A√k, đầu tư, khấu hao và k năm sau. Sau mười lần cập nhật, dùng k vừa tính để xác định sản lượng năm 10. Chưa làm tròn khi chuyển kỳ. Tính riêng k* và y* ở trạng thái dừng. So chênh lệch sản lượng giữa các nền kinh tế tại cả hai thời điểm trong cùng đơn vị trên một lao động.`,
      ),
      worked: t(
        "`lower-start` and `higher-start` share A = 1, s = 0.25 and δ = 0.05. Output starts at 4 and 6, a gap of 2. In year 10 it is about 4.22 and 5.78, a gap of about 1.55 using unrounded results. Both approach steady output of 5. Some narrowing comes from the richer economy's decline toward its steady level, not only growth at the lower start.",
        "Hai đường `lower-start` và `higher-start` có cùng A = 1, s = 0,25 và δ = 0,05. Sản lượng ban đầu là 4 và 6, chênh 2. Năm 10 lần lượt khoảng 4,22 và 5,78; dùng số chưa làm tròn thì chênh khoảng 1,55. Cả hai tiến về sản lượng dừng bằng 5. Khoảng cách thu hẹp một phần vì bên giàu ban đầu giảm về trạng thái dừng, không chỉ vì bên ít vốn tăng.",
      ),
      variationTitle: t(
        "Same starting capital, different productivity",
        "Cùng vốn ban đầu, khác năng suất",
      ),
      variation: t(
        "`lower-productivity` starts at k = 16 like `lower-start`, but A = 0.8. It is already at its own steady k* = 16 and output stays 3.2, so its gap with `lower-start` expands. Separately, `higher-saving` reaches about 4.45 output in year 10 and has steady output of 6. It shares productivity with `lower-start` but not its saving rate.",
        "Dòng `lower-productivity` cũng bắt đầu tại k = 16 như `lower-start`, nhưng A = 0,8. Nền kinh tế đã ở k* riêng bằng 16, nên sản lượng giữ 3,2 và khoảng cách với `lower-start` tăng. Xét riêng `higher-saving`: sản lượng năm 10 khoảng 4,45 và mức dừng là 6. Nền kinh tế này có cùng năng suất với `lower-start` nhưng khác tỷ lệ tiết kiệm.",
      ),
      practice: [
        t(
          "Change only the saving rate in `lower-productivity` to 0.30. Find year 10 output and steady output. Does faster growth necessarily eliminate its long-run gap with `lower-start`?",
          "Chỉ tăng tỷ lệ tiết kiệm trong `lower-productivity` lên 0,30. Tính sản lượng năm 10 và mức ở trạng thái dừng. Tăng nhanh hơn có nhất thiết xóa khoảng cách dài hạn với `lower-start` không?",
        ),
        t(
          "Output rises from 3.2 to about 3.34 after ten updates. Steady capital is 23.04 and steady output is 3.84, still below 5. Faster growth during parts of a transition need not imply equal long-run levels. A real comparison needs evidence about productivity, investment and institutions.",
          "Sản lượng từ 3,2 lên khoảng 3,34 sau mười lần cập nhật. Vốn dừng là 23,04 và sản lượng dừng là 3,84, vẫn thấp hơn 5. Có thời kỳ tăng nhanh hơn không có nghĩa hai bên sẽ đạt cùng mức dài hạn. Nếu so bằng dữ liệu thật, cần bằng chứng về năng suất, đầu tư và thể chế.",
        ),
      ],
      check: [
        t(
          "Which comparison shows conditional convergence most directly?",
          "Phép so nào cho thấy hội tụ có điều kiện rõ nhất?",
        ),
        0,
        t(
          "Different starting capital with identical saving, depreciation and productivity.",
          "Vốn ban đầu khác nhau nhưng tiết kiệm, khấu hao và năng suất giống nhau.",
        ),
        t(
          "Only year 0 output for economies with different productivity.",
          "Chỉ so sản lượng năm 0 của hai nền kinh tế khác năng suất.",
        ),
        t(
          "Assume the same destination for every economy regardless of inputs.",
          "Mặc định mọi nền kinh tế cùng đến một đích bất kể đầu vào.",
        ),
      ],
      reading: {
        path: "09-uneven-development-07-institutions-and-catching-up.html",
        label: "§9.7, institutions and catching up",
        task: t(
          "Name two reasons countries might differ in investment or productivity and why an association need not be causal.",
          "Nêu hai lý do các nước có thể khác nhau về đầu tư hoặc năng suất, và vì sao tương quan chưa chứng minh nhân quả.",
        ),
      },
    }),
  ],
} satisfies MacroTwoModule;
