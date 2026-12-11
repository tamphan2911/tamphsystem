import { composeAssessment } from "../assessment-banks";
import { words } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { comparisonsKey } from "./comparisons-data";
import { distributionsKey } from "./distributions-data";
import { encodingsUnit } from "./encodings-unit";
import { readabilityKey } from "./readability-data";
import { relationshipsKey } from "./relationships-data";
import { timeSeriesKey } from "./time-series-data";

// One concrete transfer case and the report repair its interpretation requires.
const cases = {
  [encodingsUnit.id]: [
    [
      "Two survey scores, 68 and 72, are drawn as bars starting at 65.|Hai điểm khảo sát 68 và 72 được vẽ thành cột bắt đầu tại 65.",
      "The lengths exaggerate the absolute difference.|Độ dài cột phóng đại chênh lệch tuyệt đối.",
      "Start the bars at zero or mark the values as points.|Cho cột bắt đầu từ 0 hoặc đánh dấu giá trị bằng điểm.",
      "Describe the longer visible bar as more than twice the actual score.|Mô tả điểm cao hơn gấp đôi chỉ vì phần cột nhìn thấy dài hơn.",
    ],
    [
      "The values 200, 400 and 800 are equally spaced on a log axis.|Các giá trị 200, 400 và 800 cách đều trên trục log.",
      "Equal plotted distances here indicate equal ratios.|Khoảng cách bằng nhau trên hình chỉ tỷ số bằng nhau.",
      "Label the scale and explain that each step doubles the amount.|Ghi rõ thang đo và giải thích mỗi bước làm giá trị gấp đôi.",
      "Describe the two steps as equal additions of 200.|Mô tả hai bước đều tăng 200 đơn vị.",
    ],
    [
      "Sales territories are labeled 10, 20 and 50, and those numbers are just identifiers.|Các vùng bán hàng có mã 10, 20 và 50; số chỉ là mã nhận diện.",
      "The codes are categories, not measurements of territory size.|Các mã là nhóm, không phải số đo quy mô vùng.",
      "Use discrete category labels rather than distances between codes.|Dùng nhãn nhóm rời, không dùng khoảng cách giữa các mã.",
      "Put the codes on a continuous size scale and compare them as volumes.|Đưa mã lên thang quy mô liên tục rồi so như số lượng.",
    ],
    [
      "A city map colors raw complaint totals, but the intended comparison is complaints per resident.|Bản đồ tô theo tổng số khiếu nại, nhưng cần so số khiếu nại trên dân số.",
      "Count and resident-normalized rate answer different questions.|Tổng số và tỷ lệ trên dân số trả lời hai câu hỏi khác nhau.",
      "Use population denominators and label the resulting rate.|Dùng dân số làm mẫu số và ghi đơn vị của tỷ lệ.",
      "Interpret the darkest raw-count district as the highest per-resident rate.|Coi quận đậm nhất theo tổng số là quận có tỷ lệ trên dân số cao nhất.",
    ],
    [
      "Two portfolio sizes are 10 and 20 million, but circle radius is doubled for the second.|Hai danh mục có giá trị 10 và 20 triệu, nhưng bán kính vòng tròn thứ hai gấp đôi.",
      "Doubling radius quadruples area.|Bán kính gấp đôi làm diện tích gấp bốn.",
      "Scale area to the amount or use a common position scale.|Cho diện tích tỷ lệ với số tiền hoặc dùng chung thang vị trí.",
      "Tell readers that the circle areas are in a 2:1 ratio as drawn.|Nói diện tích hai vòng trên hình đang theo tỷ lệ 2:1.",
    ],
  ],
  [comparisonsKey]: [
    [
      "Outlet A processes 90 of 100 eligible applications by its deadline; B processes 9 of 10.|Điểm A xử lý đúng hạn 90/100 hồ sơ đủ điều kiện; B xử lý 9/10.",
      "The shares match while the counts differ.|Tỷ lệ bằng nhau dù số lượt khác nhau.",
      "Show the denominator next to each rate.|Ghi mẫu số cạnh mỗi tỷ lệ.",
      "Rank A above B by the on-time share just because its numerator is larger.|Xếp tỷ lệ đúng hạn A cao hơn B chỉ vì tử số lớn hơn.",
    ],
    [
      "A 100% stack compares opened, resolved, and escalated reports at the cutoff.|Cột chồng 100% so báo cáo còn mở, đã xử lý và đã chuyển cấp tại mốc chốt.",
      "Shares describe composition, not total workload.|Tỷ trọng mô tả cơ cấu, không cho biết tổng khối lượng.",
      "Show total workload separately if management needs staffing volume.|Hiện tổng khối lượng riêng nếu quản lý cần biết quy mô công việc.",
      "Read equal stack heights as evidence of an equal number of reports.|Đọc các cột cao bằng nhau như bằng chứng số báo cáo bằng nhau.",
    ],
    [
      "A comparison focuses on the middle segment of several stacked bars.|Phép so tập trung vào phần giữa của nhiều cột chồng.",
      "Middle segments do not share a fixed left or bottom baseline.|Các phần giữa không có mốc trái hoặc mốc dưới chung.",
      "Move that share into aligned bars or dots for precise comparison.|Dùng cột hoặc điểm thẳng mốc để so tỷ trọng đó chính xác hơn.",
      "Compare the top edge of each middle segment as the segment's length.|Đọc mép trên của phần giữa như độ dài của phần đó.",
    ],
    [
      "Some cases are still open, so the analyst can count all eligible cases or only completed ones.|Một số hồ sơ còn mở nên người phân tích có thể lấy toàn bộ hồ sơ đủ điều kiện hoặc chỉ hồ sơ đã xử lý.",
      "The two denominator rules define different indicators.|Hai quy tắc mẫu số tạo hai chỉ tiêu khác nhau.",
      "Name the chosen indicator and report unknown or open outcomes.|Ghi định nghĩa chỉ tiêu đã chọn và báo trạng thái mở hay chưa biết.",
      "Treat the two measures as interchangeable without documenting the rule.|Coi hai chỉ tiêu như nhau mà không ghi quy tắc.",
    ],
    [
      "Three districts publish different-size samples and the city wants the combined observed rate.|Ba quận báo mẫu có cỡ khác nhau và thành phố muốn tỷ lệ gộp đã quan sát.",
      "The combined rate weights districts by eligible cases.|Tỷ lệ gộp tính trọng số theo số lượt đủ điều kiện ở từng quận.",
      "Sum successful cases and eligible cases separately before dividing.|Cộng riêng số lượt đạt và số lượt đủ điều kiện rồi mới chia.",
      "Use the unweighted mean and label it the share of all individual cases.|Lấy trung bình không trọng số rồi ghi là tỷ lệ trên toàn bộ lượt.",
    ],
  ],
  [distributionsKey]: [
    [
      "Two warehouse bins each contain 15% of observations; their widths are 3 and 6 kilograms.|Hai lớp khối lượng đều chứa 15% số lượt; độ rộng là 3 và 6 kg.",
      "The narrower density bar must be twice as high to represent the same area.|Cột mật độ hẹp phải cao gấp đôi để có cùng diện tích.",
      "Scale each height by the inverse of that bin's width.|Tính chiều cao theo tỷ trọng chia cho độ rộng lớp.",
      "Draw equal heights and claim the two areas are equal.|Vẽ chiều cao bằng nhau và nói hai diện tích bằng nhau.",
    ],
    [
      "An analyst needs the observed share of bills no greater than 100, including ties at 100.|Cần tỷ lệ hóa đơn quan sát không quá 100, kể cả đúng 100.",
      "Every bill exactly at 100 contributes at that point in the ECDF.|Mọi hóa đơn đúng 100 đều được tính vào ECDF tại mốc đó.",
      "Use the inclusive threshold with the recorded values.|Dùng ngưỡng có tính giá trị bằng trên các quan sát đã ghi.",
      "Read only the bin height where 100 appears.|Chỉ đọc chiều cao cột chứa giá trị 100.",
    ],
    [
      "A box plot of delivery times has two very long waits beyond its whisker.|Biểu đồ hộp thời gian giao hàng có hai lượt rất lâu nằm ngoài râu.",
      "The graph flags unusual values without determining whether they are errors.|Đồ thị đánh dấu giá trị khác thường nhưng không xác định chúng có sai không.",
      "Check the record and retain valid observations.|Kiểm tra bản ghi và giữ các quan sát hợp lệ.",
      "Delete both points solely because they lie beyond the whisker.|Xóa cả hai điểm chỉ vì nằm ngoài râu.",
    ],
    [
      "An insurance team needs to compare claim values at matching ranks between regions.|Nhóm bảo hiểm cần so giá trị bồi thường ở cùng vị trí phân vị giữa các vùng.",
      "The question asks for corresponding quantiles.|Câu hỏi cần các phân vị tương ứng.",
      "Use a Q–Q display and explain departures from equal quantiles.|Dùng hình Q–Q và giải thích chỗ các phân vị khác nhau.",
      "Read a scatterplot axis as a cumulative percentage without checking its labels.|Đọc trục biểu đồ phân tán như phần trăm tích lũy mà không kiểm nhãn.",
    ],
    [
      "Missing repair durations are common on complex cases.|Thời gian sửa chữa thường bị thiếu ở các ca phức tạp.",
      "A plot of recorded durations may miss that part of the population.|Hình từ các ca có số liệu có thể bỏ sót phần đó của tổng thể.",
      "Disclose missing counts and scope claims to recorded cases.|Báo số ca thiếu và giới hạn kết luận ở các ca có ghi.",
      "Assume every missing time is zero and include it in the density.|Coi mọi ca thiếu có thời gian bằng 0 rồi đưa vào mật độ.",
    ],
  ],
  [relationshipsKey]: [
    [
      "A health-service survey pairs travel distance and appointment delay for each patient.|Khảo sát dịch vụ y tế ghép quãng đường với thời gian chờ hẹn của từng bệnh nhân.",
      "Each point is a pair on one observational unit.|Mỗi điểm là cặp số đo của cùng một đơn vị quan sát.",
      "Keep the measurements paired by patient and label both units.|Giữ đúng cặp theo bệnh nhân và ghi đơn vị hai trục.",
      "Sort the two lists separately before pairing their values.|Sắp riêng hai danh sách rồi mới ghép giá trị.",
    ],
    [
      "A pooled rate of delay rises with volume, but each delivery zone shows a falling trend.|Khi gộp, tỷ lệ trễ tăng theo số đơn, nhưng trong từng vùng giao hàng xu hướng giảm.",
      "Within-zone and across-zone comparisons need not agree.|So trong vùng và so giữa các vùng không nhất thiết cùng chiều.",
      "Show zone-specific patterns on common axes and note the aggregate result separately.|Hiện xu hướng theo vùng trên cùng trục và ghi riêng kết quả gộp.",
      "Treat the pooled slope as the effect of increasing volume in any zone.|Coi hệ số gộp là tác động của tăng số đơn trong từng vùng.",
    ],
    [
      "A director wants an interval for the next store's daily receipts.|Giám đốc cần khoảng cho số tiền thu của một cửa hàng mới trong ngày.",
      "The target is an individual future observation rather than a fitted mean.|Đại lượng cần dự đoán là một quan sát tương lai, không phải trung bình khớp.",
      "Use an appropriate prediction interval and state its assumptions.|Dùng khoảng dự đoán phù hợp và nêu giả định.",
      "Use the confidence band of the mean without noting the change of target.|Dùng dải tin cậy cho trung bình mà không nói đã đổi đại lượng.",
    ],
    [
      "Group means are shown with two partly overlapping intervals.|Hai trung bình nhóm được vẽ kèm hai khoảng chồng một phần.",
      "Overlapping bars alone do not test the difference in means.|Chỉ nhìn các thanh chồng nhau không kiểm định được hiệu hai trung bình.",
      "Estimate the contrast and its own interval with the correct design.|Ước lượng hiệu và khoảng riêng theo thiết kế phù hợp.",
      "Conclude the population means are exactly equal based on the overlap.|Kết luận hai trung bình tổng thể bằng đúng nhau vì có phần chồng.",
    ],
    [
      "A sample mean's 95% interval omits several observed high amounts.|Khoảng 95% của trung bình mẫu không chứa một số giá trị quan sát cao.",
      "A mean interval does not aim to contain individual cases.|Khoảng cho trung bình không nhằm chứa từng quan sát.",
      "Present the raw spread and interval as different quantities.|Trình bày độ phân tán gốc và khoảng tin cậy như hai đại lượng khác nhau.",
      "Discard observations outside the interval to repair the chart.|Bỏ các quan sát ngoài khoảng để sửa hình.",
    ],
  ],
  [timeSeriesKey]: [
    [
      "A farm reports output in April and June but did not submit May.|Trang trại báo sản lượng tháng 4 và 6 nhưng chưa nộp tháng 5.",
      "Missing May is neither an observed zero nor a confirmed intermediate value.|Tháng 5 thiếu không phải số 0 quan sát hay giá trị nằm giữa đã xác nhận.",
      "Retain May as a gap on the monthly axis.|Giữ vị trí tháng 5 và ngắt đường ở đó.",
      "Connect through May and report the line value as actual output.|Nối qua tháng 5 rồi báo giá trị trên đường như sản lượng thực.",
    ],
    [
      "A seven-day average labeled Friday includes data from Saturday and Sunday.|Trung bình bảy ngày có nhãn thứ Sáu dùng số liệu cả thứ Bảy và Chủ nhật.",
      "The value cannot be produced in real time on Friday.|Không thể tính kết quả đó ngay trong ngày thứ Sáu.",
      "Use a trailing window to produce an indicator available by its label date.|Dùng cửa sổ tính đến ngày ghi nhãn để chỉ tiêu có sẵn vào hôm đó.",
      "Backtest with later data as if it were available on Friday.|Kiểm tra quá khứ với dữ liệu sau đó như thể thứ Sáu đã biết.",
    ],
    [
      "Two plants have different-size output series and the audience wants absolute monthly change.|Hai nhà máy có sản lượng khác quy mô và người đọc cần so thay đổi tuyệt đối theo tháng.",
      "Free y scales can make apparent slopes misleading across panels.|Thang y riêng có thể làm độ dốc nhìn thấy gây hiểu lầm.",
      "Use the same unit, time axis and y scale for direct comparison.|Dùng cùng đơn vị, trục thời gian và thang y để so trực tiếp.",
      "Compare the angles of independently rescaled lines directly.|So ngay góc của các đường đã đổi thang riêng.",
    ],
    [
      "An index rises from 100 to 112 while the base quantity is 50 units.|Chỉ số tăng từ 100 lên 112 khi mức gốc là 50 đơn vị.",
      "It increased 12% relative to its own base, not 12 units.|Mức tăng là 12% so với gốc của chính nó, không phải 12 đơn vị.",
      "Label the base period and report absolute quantities if required.|Ghi kỳ gốc và báo số lượng tuyệt đối khi cần.",
      "Write that the new quantity is 112 units.|Ghi giá trị mới là 112 đơn vị.",
    ],
    [
      "Restoring an earlier missing period leaves the base and final period unchanged.|Bổ sung một kỳ thiếu trước đó không làm đổi kỳ gốc và kỳ cuối.",
      "The final index keeps the same numerator and denominator.|Chỉ số kỳ cuối giữ nguyên tử số và mẫu số.",
      "Update only results whose input periods changed and check the endpoint.|Tính lại kết quả có kỳ đầu vào thay đổi và kiểm tra kỳ cuối.",
      "Change the final index just because one earlier period was added.|Đổi chỉ số kỳ cuối chỉ vì bổ sung một kỳ trước đó.",
    ],
  ],
  [readabilityKey]: [
    [
      "Borrower scores are rounded and many points coincide exactly.|Điểm người vay được làm tròn nên nhiều điểm trùng hẳn.",
      "Visible positions can understate the number of borrowers.|Số vị trí nhìn thấy có thể ít hơn nhiều so với số người vay.",
      "Stack tied observations or give their exact frequencies.|Xếp chồng các điểm trùng hoặc cung cấp tần số chính xác.",
      "Count visible positions as distinct borrower records.|Đếm số vị trí nhìn thấy như số hồ sơ người vay.",
    ],
    [
      "A grayscale report no longer distinguishes the solid colored series.|Trong bản xám, các đường liền khác màu không còn phân biệt được.",
      "Hue alone did not preserve the series identities.|Chỉ dựa vào màu không giữ được danh tính chuỗi.",
      "Add labels or distinguishable line styles and inspect the export.|Thêm nhãn hoặc kiểu nét dễ phân biệt rồi kiểm bản xuất.",
      "Replace one hue without adding any noncolor distinction.|Đổi một màu mà không thêm dấu hiệu ngoài màu.",
    ],
    [
      "A loan chart will be read without its surrounding report.|Biểu đồ khoản vay sẽ được đọc ngoài báo cáo gốc.",
      "The display needs enough context to stand on its own.|Hình cần đủ ngữ cảnh để đọc riêng.",
      "Include the period, units, source and meaning of any percent.|Ghi kỳ, đơn vị, nguồn và ý nghĩa của tỷ lệ phần trăm.",
      "Keep only the headline and remove all scope and units.|Chỉ giữ tiêu đề và xóa phạm vi, đơn vị.",
    ],
    [
      "A screenshot of a trend cannot be read by someone who does not see the lines.|Người không nhìn được các đường không thể đọc ảnh chụp xu hướng.",
      "The relationship and values need a nonvisual alternative.|Cần cách truyền đạt mối liên hệ và số liệu không phụ thuộc vào hình.",
      "Provide a concise text finding plus a labeled exact-value table.|Cung cấp mô tả ngắn và bảng số liệu chính xác có nhãn.",
      "Write only 'trend chart' next to the image.|Chỉ ghi 'biểu đồ xu hướng' cạnh ảnh.",
    ],
    [
      "An operations brief claims a queue policy caused lower waits from two observed months.|Báo cáo nói chính sách xếp hàng làm giảm chờ, dựa trên hai tháng quan sát.",
      "The reported decline is descriptive; it does not isolate the effect.|Mức giảm đã báo là mô tả, chưa tách được tác động chính sách.",
      "Report the observed change, scope and evidence still needed.|Báo thay đổi quan sát, phạm vi và bằng chứng còn cần.",
      "Remove competing explanations because they are not in the plot.|Bỏ các giải thích khác vì chúng không có trên hình.",
    ],
  ],
} as const;

export const visualizationExamScope = Object.keys(cases);
export const visualizationMidtermScope = visualizationExamScope.slice(0, 4);
const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);

function pool(id: string, kind: "MIDTERM" | "FINAL") {
  const cards = cases[id].map(
    ([s, fact, action, wrong]) =>
      [words(s), words(fact), words(action), words(wrong)] as const,
  );
  const scope =
    kind === "MIDTERM"
      ? p("Check the draft.", "Kiểm tra bản nháp.")
      : p(
          "Review the publication decision.",
          "Xem quyết định trước khi công bố.",
        );
  return analyticsPool(id, {
    easy: [
      {
        key: "evidence",
        cases: cards.map(([s, fact, action, wrong]) =>
          one(
            ask(
              s,
              `${scope[0]} Which statement describes the evidence, rather than a design action?`,
              `${scope[1]} Câu nào mô tả bằng chứng, không phải thao tác chỉnh hình?`,
            ),
            fact,
            wrong,
            action,
            p(
              "The headline alone resolves the question.",
              "Chỉ tiêu đề đã trả lời được câu hỏi.",
            ),
          ),
        ),
      },
      {
        key: "repair",
        cases: cards.map(([s, fact, action, wrong]) =>
          one(
            ask(
              s,
              `${scope[0]} What is the appropriate next action?`,
              `${scope[1]} Nên làm gì tiếp theo?`,
            ),
            action,
            wrong,
            fact,
            p(
              "Remove all numeric labels and release the graphic.",
              "Bỏ mọi nhãn số rồi công bố hình.",
            ),
          ),
        ),
      },
    ],
    medium: [],
    hard: [
      {
        key: "audit",
        cases: cards.flatMap(([s, , action, wrong], i) =>
          cards
            .slice(i + 1)
            .map(([t, , next, otherWrong]) =>
              both(
                p(
                  `${scope[0]} Figure A: ${s[0]} Figure B: ${t[0]} Select one appropriate action per figure.`,
                  `${scope[1]} Hình A: ${s[1]} Hình B: ${t[1]} Chọn một cách xử lý cho mỗi hình.`,
                ),
                action,
                next,
                wrong,
                otherWrong,
              ),
            ),
        ),
      },
    ],
    match: cards.map(([s, fact]) => [s, fact]),
    diagnose: cards.map(([s, , action]) => [s, action]),
  });
}

export function visualizationExam(kind: "MIDTERM" | "FINAL") {
  const ids =
    kind === "MIDTERM" ? visualizationMidtermScope : visualizationExamScope;
  return composeAssessment(
    `data-visualization-${kind.toLowerCase()}`,
    ids.map((id) => pool(id, kind)),
    kind,
  );
}
