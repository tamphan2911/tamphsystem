import {
  chart,
  number,
  one,
  pick,
  same as s,
  t,
  table,
  two,
  type CaseFamily,
} from "./model";

export const foundations: CaseFamily[] = [
  {
    key: "workflow",
    lessons: ["grain", "evidence", "cutoff", "decision"],
    build(n) {
      const late = pick(n, [3, 4, 5, 6, 7]);
      const found = late - 1;
      const calls = pick(Math.floor(n / 5), [8, 10, 12, 14, 16]);
      const market = pick(Math.floor(n / 25), [1, 2, 3]);
      return {
        context: t(
          `A lender's branch ${market} can review one queue on Monday. The table follows the same 100 accounts until the first payment is due. Some accounts have several transaction rows, but each can be reviewed only once. These are simulated counts.`,
          `Chi nhánh ${market} của đơn vị cho vay có thể rà soát một danh sách vào thứ Hai. Bảng theo dõi cùng 100 tài khoản đến hạn trả kỳ đầu. Một số tài khoản có nhiều dòng giao dịch, nhưng mỗi tài khoản chỉ được rà soát một lần. Đây là số liệu mô phỏng.`,
        ),
        evidence: table(
          [
            t("Decision", "Quyết định"),
            t("Paid late", "Trả chậm"),
            t("On time", "Đúng hạn"),
          ],
          [
            [t("Review", "Rà soát"), s(found), s(calls - found)],
            [
              t("Do not review", "Không rà soát"),
              s(1),
              s(100 - late - (calls - found)),
            ],
          ],
        ),
        items: [
          one(
            t(
              "Which unit should be counted in the review rate?",
              "Khi tính tỷ lệ rà soát, phải đếm theo đơn vị nào?",
            ),
            t(
              "One eligible account at the Monday cutoff.",
              "Một tài khoản đủ điều kiện tại mốc thứ Hai.",
            ),
            t(
              "One transaction row, including repeats of the same account.",
              "Một dòng giao dịch, kể cả khi cùng tài khoản xuất hiện nhiều lần.",
            ),
            t(
              "One account among late payers only.",
              "Một tài khoản, nhưng chỉ tính trong nhóm trả chậm.",
            ),
            t(
              "The policy allocates one review per eligible account.",
              "Quy tắc phân bổ tối đa một lượt rà soát cho mỗi tài khoản đủ điều kiện.",
            ),
          ),
          two(
            t(
              "Select two checks to make before claiming the rule will keep finding late accounts.",
              "Chọn hai việc cần kiểm tra trước khi khẳng định quy tắc tiếp tục tìm được ca trả chậm.",
            ),
            t(
              "Compare on a later cohort with the same review budget.",
              "So trên nhóm tài khoản kỳ sau với cùng số lượt rà soát.",
            ),
            t(
              "Wait for the later payment outcomes to become observable.",
              "Đợi đến khi có thể quan sát kết quả trả nợ của kỳ sau.",
            ),
            t(
              "Use the later labels to tune the rule, then call the same check independent.",
              "Dùng nhãn kỳ sau để chỉnh quy tắc, rồi gọi phép kiểm tra trên chính kỳ đó là độc lập.",
            ),
            t(
              "Count transactions instead of accounts in the later check.",
              "Đếm giao dịch thay vì đếm tài khoản ở kỳ kiểm tra sau.",
            ),
            t(
              "The later outcomes must be mature, and the comparison must reflect the same decision capacity.",
              "Phải đủ thời gian quan sát kết quả kỳ sau và phép so phải dùng cùng khả năng xử lý.",
            ),
          ),
          two(
            t(
              "Which two statements interpret these results correctly?",
              "Hai nhận định nào đọc đúng bảng kết quả?",
            ),
            t(
              "The queue's precision divides late accounts found by all accounts reviewed.",
              "Precision của danh sách lấy số tài khoản chậm được phát hiện chia cho tổng số tài khoản đã rà soát.",
            ),
            t(
              "The table does not establish that reviewing an account prevents a late payment.",
              "Bảng không chứng minh rằng rà soát một tài khoản sẽ ngăn việc trả chậm.",
            ),
            t(
              "The final payment record was known at the Monday review cutoff.",
              "Kết quả trả nợ cuối cùng đã có tại mốc rà soát thứ Hai.",
            ),
            t(
              "Recall uses the accounts reviewed as its denominator.",
              "Recall dùng số tài khoản được rà soát làm mẫu số.",
            ),
            t(
              "The queue identifies outcomes; whether acting changes them is a separate question.",
              "Danh sách giúp phát hiện kết quả; hành động có làm đổi kết quả hay không là câu hỏi riêng.",
            ),
          ),
          one(
            t(
              "A replacement queue uses the same number of slots and catches all late accounts in this cohort. What is the defensible next step?",
              "Danh sách mới dùng cùng số lượt và tìm đủ ca chậm trong nhóm này. Bước tiếp theo nào có cơ sở?",
            ),
            t(
              "Record one extra late account found at equal workload, then verify on a later cohort using only timely inputs.",
              "Ghi nhận tìm thêm một ca chậm với cùng tải, rồi kiểm chứng trên nhóm kỳ sau bằng đầu vào có sẵn đúng lúc.",
            ),
            t(
              "Announce that one late payment was prevented.",
              "Công bố đã ngăn được một ca trả chậm.",
            ),
            t(
              "Add payment outcomes to the Monday features to guarantee that gain.",
              "Đưa kết quả trả nợ vào đầu vào thứ Hai để bảo đảm mức cải thiện.",
            ),
            t(
              "The additional detected case is observed; prevention and future performance are not.",
              "Đã quan sát được một ca phát hiện thêm, chưa biết tác động ngăn trả chậm hoặc kết quả kỳ sau.",
            ),
          ),
        ],
      };
    },
  },
  {
    key: "preparation",
    lessons: ["types", "missing-outliers", "scale", "ordered-transform"],
    build(n) {
      const baseline = pick(n, [6, 7, 8, 9, 10]);
      const late = baseline + pick(Math.floor(n / 5), [10, 12, 14, 16, 18]);
      return {
        context: t(
          `A branch measures first-response time in minutes. The historical median is ${baseline} minutes; it was fixed before the new batch arrived. The export uses station codes stored as text. The last positive wait was checked against the source.`,
          `Chi nhánh đo thời gian phản hồi đầu tiên theo phút. Trung vị lịch sử là ${baseline} phút, được chốt trước khi nhận lô mới. Tệp lưu mã trạm dưới dạng văn bản. Thời gian chờ dương ở dòng cuối đã được đối chiếu với nguồn.`,
        ),
        evidence: table(
          [
            t("Station", "Trạm"),
            t("Month", "Tháng"),
            t("Observed minutes", "Số phút quan sát"),
          ],
          [
            [s("001"), s("03"), s(0)],
            [s("1"), s("03"), t("Blank", "Ô trống")],
            [s("001"), s("04"), s(late)],
          ],
        ),
        items: [
          one(
            t(
              "Which import preserves the observed distinctions?",
              "Cách nhập nào giữ đúng khác biệt trong dữ liệu gốc?",
            ),
            t(
              "Keep 001 and 1 as separate text codes and keep numeric 0 observable.",
              "Giữ 001 và 1 là hai mã văn bản khác nhau, giữ 0 là số đo.",
            ),
            t(
              "Make the codes integers and change 0 to missing.",
              "Đổi mã sang số nguyên và chuyển 0 thành giá trị thiếu.",
            ),
            t(
              "Use the median to replace both the observed zero and the blank.",
              "Dùng trung vị thay cả số 0 quan sát và ô trống.",
            ),
            t(
              "Identifiers are not quantities, and a recorded zero is not an absence of measurement.",
              "Mã không phải đại lượng và số 0 ghi nhận không phải thiếu phép đo.",
            ),
          ),
          two(
            t(
              "Which two actions preserve an auditable record?",
              "Hai cách làm nào giúp kiểm tra lại kết quả?",
            ),
            t(
              "Keep the original blank and indicate the fill in a new column.",
              "Giữ ô gốc trống và ghi dấu giá trị điền ở cột mới.",
            ),
            t(
              "Retain the last wait because the source confirmed it.",
              "Giữ thời gian chờ dòng cuối vì đã xác minh từ nguồn.",
            ),
            t(
              "Treat the measured zero as a missing response.",
              "Coi số 0 đo được là một lượt thiếu số liệu.",
            ),
            t(
              "Delete the largest measurement merely because it changes the average.",
              "Xóa số đo lớn nhất chỉ vì nó làm đổi trung bình.",
            ),
            t(
              "A fill is an estimate; a verified observation remains an observation.",
              "Giá trị điền là ước tính; số đo đã xác minh vẫn là quan sát.",
            ),
          ),
          two(
            t(
              "Which two statements about using the historical median are correct?",
              "Hai nhận định nào đúng về cách dùng trung vị lịch sử?",
            ),
            t(
              `Fill the missing entry with ${baseline} in the analytical column.`,
              `Điền ${baseline} vào mục thiếu trong cột phân tích.`,
            ),
            t(
              "Report the observed-only summary separately from the filled summary.",
              "Báo kết quả chỉ dùng số đo thật riêng với kết quả có điền.",
            ),
            t(
              "Recompute the reference from the new rows before evaluating the rule.",
              "Tính lại mốc từ lô mới rồi mới đánh giá quy tắc.",
            ),
            t(
              "Include the estimated entry in the count of observed responses.",
              "Đếm mục ước tính vào số phản hồi đã quan sát.",
            ),
            t(
              "Keeping the historical reference frozen prevents the evaluation batch from influencing the rule.",
              "Giữ mốc lịch sử cố định để lô đánh giá không ảnh hưởng đến quy tắc.",
            ),
          ),
          one(
            t(
              "For station 001, which comparison between March and April can be reported from the observations?",
              "Với trạm 001, có thể báo phép so nào giữa tháng 3 và tháng 4 từ các số đo?",
            ),
            t(
              `An increase of ${late} minutes; percentage growth from zero is undefined.`,
              `Tăng ${late} phút; không xác định được tăng trưởng phần trăm từ mốc 0.`,
            ),
            t(
              `An increase of ${late}%; zero is a valid denominator.`,
              `Tăng ${late}%; số 0 là mẫu số hợp lệ.`,
            ),
            t(
              "No change can be computed because the other station had a blank.",
              "Không tính được thay đổi vì trạm khác có ô trống.",
            ),
            t(
              "For the same station the difference is defined, but the earlier value is zero.",
              "Lấy hiệu giữa hai kỳ của cùng trạm được, nhưng giá trị kỳ trước bằng 0.",
            ),
          ),
        ],
      };
    },
  },
  {
    key: "visualization",
    lessons: ["encoding", "distribution", "scatter", "time-plots"],
    build(n) {
      const a = pick(n, [4, 6, 8, 10, 12]);
      const b = a + pick(Math.floor(n / 5), [2, 4, 6, 8, 10]);
      const attemptsA = 100;
      const attemptsB = Math.ceil(b / a) * 100 + 100;
      return {
        context: t(
          `This simulated service chart shows daily failures. On day 1 there were ${attemptsA} attempts; on day 2 there were ${attemptsB}; on day 4 there were 200. Day 3's report is missing, while day 4 has a verified zero failures.`,
          `Biểu đồ mô phỏng số lỗi dịch vụ theo ngày. Ngày 1 có ${attemptsA} lượt, ngày 2 có ${attemptsB} lượt, ngày 4 có 200 lượt. Ngày 3 thiếu báo cáo, còn ngày 4 xác nhận có 0 lỗi.`,
        ),
        evidence: chart(
          "lines",
          t("Failures over four days", "Số lỗi trong bốn ngày"),
          t("Day", "Ngày"),
          t("Failures", "Số lỗi"),
          [s(1), s(2), s(3), s(4)],
          [[t("Failures", "Số lỗi"), [a, b, null, 0]]],
        ),
        items: [
          one(
            t(
              "How should day 3 be encoded on this chart?",
              "Nên biểu diễn ngày 3 thế nào trên biểu đồ?",
            ),
            t(
              "Leave a gap: no day-3 observation is available.",
              "Để khoảng trống vì chưa có quan sát ngày 3.",
            ),
            t(
              "Plot zero: there are no recorded failures in the report.",
              "Vẽ điểm 0 vì báo cáo không có lỗi nào được ghi.",
            ),
            t(
              "Draw a continuous line and present it as observed performance.",
              "Nối đường liên tục và coi đường đó là kết quả đã quan sát.",
            ),
            t(
              "A missing report does not establish an observed zero.",
              "Thiếu báo cáo không xác nhận được số lỗi bằng 0.",
            ),
          ),
          two(
            t(
              "Suppose a histogram is added for delays in the observed attempts. What two choices make its distribution comparable with another week?",
              "Giả sử thêm histogram về thời gian chờ của các lượt đã quan sát. Hai cách nào giúp so phân bố với tuần khác?",
            ),
            t(
              "Keep the same bin edges and time units in both weeks.",
              "Giữ cùng ranh giới khoảng và đơn vị thời gian ở hai tuần.",
            ),
            t(
              "Use density for unequal widths so area represents the share, if normalized by total count.",
              "Dùng mật độ khi độ rộng khác nhau để diện tích biểu thị tỷ trọng nếu đã chuẩn hóa theo tổng số quan sát.",
            ),
            t(
              "Use bar height alone to compare shares in unequal-width bins.",
              "Chỉ nhìn chiều cao để so tỷ trọng giữa các khoảng rộng khác nhau.",
            ),
            t(
              "Shift bin boundaries independently until both charts have matching peaks.",
              "Dời ranh giới mỗi hình tùy ý đến khi hai đỉnh trùng nhau.",
            ),
            t(
              "The same bins and normalization keep the geometry comparable; with unequal widths, share is area.",
              "Ranh giới và cách chuẩn hóa giống nhau giúp so được hai hình; nếu độ rộng khác nhau thì tỷ trọng nằm ở diện tích.",
            ),
          ),
          two(
            t(
              "The analyst also plots each observed day's attempts against failures to investigate workload. Which two statements are sound?",
              "Người phân tích vẽ thêm đồ thị số lượt và số lỗi theo ngày có số liệu để tìm hiểu tải. Hai nhận định nào có cơ sở?",
            ),
            t(
              "A point must pair attempts and failures from the same day.",
              "Một điểm phải ghép số lượt và số lỗi của cùng một ngày.",
            ),
            t(
              "An upward association would not establish that more attempts caused failures.",
              "Liên hệ đi lên không chứng minh rằng tăng số lượt gây ra lỗi.",
            ),
            t(
              "The missing day's failures can be paired with the next day's attempts.",
              "Có thể ghép số lỗi của ngày thiếu với số lượt của ngày tiếp theo.",
            ),
            t(
              "A pooled trend proves the same relationship within every service group.",
              "Xu hướng gộp chứng minh quan hệ giống nhau trong mọi nhóm dịch vụ.",
            ),
            t(
              "Paired measurements and a clear scope are necessary; the scatterplot alone establishes neither causation nor subgroup behavior.",
              "Cần số đo theo cặp và phạm vi rõ ràng; đồ thị không tự chứng minh nhân quả hay quan hệ trong từng nhóm.",
            ),
          ),
          one(
            t(
              "How did day 2 compare with day 1, and what belongs in the overall rate for the observed days?",
              "Ngày 2 so với ngày 1 thế nào, và tính tỷ lệ chung của những ngày quan sát ra sao?",
            ),
            t(
              "Day 2 had more failures but a lower rate. Divide total observed failures by total observed attempts, including day 4.",
              "Ngày 2 có nhiều lỗi hơn nhưng tỷ lệ thấp hơn. Chia tổng số lỗi quan sát cho tổng số lượt quan sát, tính cả ngày 4.",
            ),
            t(
              "Day 2 had a higher rate because the chart rises. Average the daily ratios to obtain a rate per attempt.",
              "Ngày 2 có tỷ lệ cao hơn vì đường đi lên. Lấy trung bình các tỷ lệ ngày để ra tỷ lệ trên mỗi lượt.",
            ),
            t(
              "Day 2 had a lower rate. Count the unreported day as zero failures with a full day's attempts.",
              "Ngày 2 có tỷ lệ thấp hơn. Tính ngày thiếu là 0 lỗi với số lượt của một ngày đủ.",
            ),
            t(
              `Day 2 is ${number((100 * b) / attemptsB)[0]}% versus ${a}% on day 1. Counts and rates answer different questions.`,
              `Ngày 2 là ${number((100 * b) / attemptsB)[1]}% so với ${a}% ngày 1. Số đếm và tỷ lệ trả lời hai câu hỏi khác nhau.`,
            ),
          ),
        ],
      };
    },
  },
];
