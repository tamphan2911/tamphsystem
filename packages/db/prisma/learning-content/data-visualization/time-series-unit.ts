import { p } from "../textbook-path/model";
import {
  monthlyCountsId,
  monthlyRollingId,
  monthlyTrendsId,
  timeSeriesKey,
} from "./time-series-data";
import { visualBook, visualMaterials, visualUnit } from "./model";

const time = visualBook.url + "time-series.html";
const trends = visualBook.url + "visualizing-trends.html";
const facets = visualBook.url + "multi-panel-figures.html";
const title = p(
  "Time series and small multiples",
  "Chuỗi thời gian và biểu đồ nhiều ô",
);

function workshop(lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  return [
    p(
      "## Repair the service-volume report",
      "## Sửa báo cáo số yêu cầu đã xử lý",
    )[lang],
    p(
      "This fictional CSV gives monthly totals of requests completed at the desk and online. The month is the reporting period, not the date a request arrived. The report spans January to September 2025. There is no online row for April, but the March desk row explicitly records zero.",
      "CSV giả lập ghi tổng số yêu cầu đã xử lý xong trong từng tháng, cho kênh tại quầy và trực tuyến. Tháng là kỳ báo cáo, không phải tháng tiếp nhận yêu cầu. Báo cáo từ tháng 1 đến tháng 9 năm 2025. Kênh trực tuyến không có dòng tháng 4, còn dòng tháng 3 của kênh tại quầy ghi rõ số 0.",
    )[lang],
    p(
      `Download the [monthly CSV](${visualMaterials}/monthly-service-counts.csv) and the [starter notebook](${visualMaterials}/time-series-starter-${locale}.ipynb) together. Open in Jupyter Notebook using Python with NumPy and Matplotlib. Complete the calendar and rolling-window calculations before running the plotting cells.`,
      `Tải [CSV theo tháng](${visualMaterials}/monthly-service-counts.csv) và [notebook khởi đầu](${visualMaterials}/time-series-starter-${locale}.ipynb) vào cùng một thư mục. Mở bằng Jupyter Notebook, dùng Python có NumPy và Matplotlib. Hoàn thành phần lập lịch và tính cửa sổ trượt trước khi chạy các ô vẽ hình.`,
    )[lang],
    p(
      "1. Align both channels to all nine calendar months. Keep the desk zero and the missing online April distinct. Draw both raw count panels on a shared scale.\n2. Calculate the trailing three-month average only when all three calendar months are observed. Align it to the third month. Leave January and February undefined and show the gap in the online averages.\n3. Plot each index relative to January on shared scales, with the reference at 100. Compare September's count change and relative change and state which channel leads on each measure. Explain why March is not a valid common base period.\n4. In the scenario cell, add the confirmed April online count of 184 to a copy. List which averages become available and check what happens to the September index. Leave the CSV unchanged.",
      "1. Xếp cả hai kênh theo đủ chín tháng. Giữ riêng số 0 tại quầy và tháng 4 thiếu báo cáo của kênh trực tuyến. Vẽ hai ô số lượt trên cùng thang trục.\n2. Chỉ tính trung bình trượt ba tháng khi cả ba tháng theo lịch đều có số liệu. Ghi kết quả tại tháng thứ ba. Để trống tháng 1 và tháng 2, đồng thời cho thấy đoạn thiếu của đường trung bình trực tuyến.\n3. Vẽ chỉ số của mỗi kênh so với tháng 1 trên cùng thang trục, có mốc 100. So mức tăng theo số lượt và theo tỷ lệ đến tháng 9, rồi nêu kênh nào tăng nhiều hơn theo từng cách. Giải thích vì sao không thể dùng tháng 3 làm mốc chung.\n4. Trong ô thử, thêm báo cáo tháng 4 đã xác nhận là 184 lượt trực tuyến vào bản sao. Liệt kê những tháng nay tính được trung bình, rồi kiểm tra chỉ số tháng 9 có đổi không. Không sửa CSV.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked notebook](${visualMaterials}/time-series-solution-${locale}.ipynb). The March desk value is 0 and its March average is 28. Online averages exist in March (168) and July–September, but not April–June. April's recovery restores those three averages to 176, 183⅓ and 188⅔. September is unchanged: the desk goes from 40 to 60 (+20 requests, +50%) and online from 160 to 220 (+60 requests, +37.5%). The desk has a zero March base, so a March-based index is undefined there. These totals show recorded throughput, not whether demand or service quality improved.`,
      `[Notebook lời giải](${visualMaterials}/time-series-solution-${locale}.ipynb). Tại quầy, số lượt tháng 3 là 0 và trung bình ba tháng tại đó là 28. Kênh trực tuyến tính được trung bình tháng 3 (168) và các tháng 7–9, nhưng không tính được tháng 4–6. Khi bổ sung tháng 4, ba trung bình này lần lượt là 176, 183⅓ và 188⅔. Tháng 9 không đổi: tại quầy từ 40 lên 60 (+20 lượt, +50%), trực tuyến từ 160 lên 220 (+60 lượt, +37,5%). Mốc tháng 3 tại quầy bằng 0 nên không tính được chỉ số của kênh này theo mốc đó. Các tổng này cho biết số lượt xử lý đã ghi, không cho biết nhu cầu hay chất lượng dịch vụ có cải thiện hay không.`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const timeSeriesUnit = visualUnit(
  {
    moduleId: timeSeriesKey,
    introKey: "introduction",
    coreKeys: [],
    bookRange: p(
      "Fundamentals of Data Visualization, Chapters 13, 14 and 21: time order, trend displays and small multiples.",
      "Fundamentals of Data Visualization, chương 13, 14 và 21: thứ tự thời gian, biểu diễn xu hướng và biểu đồ nhiều ô.",
    ),
    map: p(
      "Define the reporting period and show missing periods before drawing a trend. Choose a smoothing window and date placement. Then compare levels or percentage changes, using common axes and a stated base.",
      "Xác định kỳ báo cáo và thể hiện kỳ thiếu trước khi vẽ xu hướng. Chọn độ dài cửa sổ làm trơn và tháng ghi kết quả. Sau đó so số lượt hoặc tỷ lệ thay đổi trên cùng thang trục và nêu rõ mốc gốc.",
    ),
    concepts: [
      {
        key: "calendar-and-gaps",
        after: "introduction",
        title: p(
          "Build the calendar before connecting points",
          "Lập lịch đủ kỳ trước khi nối điểm",
        ),
        passage: ["Wilke Chapter 13: time series", time],
        focus: p(
          "Distinguish observations from the segments that connect them in Figures 13.1–13.3.",
          "Phân biệt giá trị quan sát với đoạn nối trong Hình 13.1–13.3.",
        ),
        theory: [
          [
            p(
              "A time axis should respect elapsed periods",
              "Trục thời gian phải phản ánh khoảng cách giữa các kỳ",
            ),
            p(
              "A time series records the same measure at ordered times or over ordered periods. A stock is measured at a date, such as month-end inventory. A flow is counted over a period, such as requests completed during a month. Check the calendar and units before joining series. For month-to-month summaries, each month can occupy one equally spaced slot. If elapsed days are the subject, use actual dates and spacing instead of rank.",
              "Chuỗi thời gian ghi cùng một chỉ tiêu tại các thời điểm hoặc theo các kỳ có thứ tự. Chỉ tiêu thời điểm được đo tại một ngày, như tồn kho cuối tháng. Chỉ tiêu thời kỳ được cộng trong một khoảng, như số yêu cầu xử lý xong trong tháng. Kiểm tra lịch và đơn vị trước khi ghép chuỗi. Với báo cáo theo tháng, có thể đặt các tháng cách đều nhau. Nếu cần phân tích số ngày đã qua, hãy đặt theo ngày thực và khoảng cách thực thay vì theo thứ tự dòng.",
            ),
          ],
          [
            p(
              "Zero, missing and out of scope are not interchangeable",
              "Phân biệt số 0, số liệu thiếu và kỳ ngoài phạm vi",
            ),
            p(
              "Zero means a reported measurement of zero. Missing means the quantity is unknown; a skipped row can hide it unless the calendar is rebuilt. A month outside the report window is not expected in the series. Use marks for observations and break the line where an expected period is missing. If an analysis truly needs imputation, identify the method and show estimated values separately.",
              "Số 0 là giá trị đã được báo cáo. Thiếu nghĩa là chưa biết; nếu không lập lại lịch đủ kỳ, một dòng vắng có thể bị bỏ qua. Tháng ngoài phạm vi báo cáo thì không phải kỳ cần có số liệu. Dùng điểm cho quan sát và ngắt đường ở chỗ thiếu một kỳ dự kiến. Nếu phân tích thực sự cần điền giá trị, hãy ghi phương pháp và thể hiện riêng phần ước tính.",
            ),
          ],
          [
            p(
              "Read the gap rather than filling it by eye",
              "Nhận ra chỗ thiếu thay vì tự nối qua",
            ),
            p(
              `The two panels share all nine months. Locate the plotted zero and the blank position. Do not compare the changes across the two points on either side of the blank as if they were adjacent months.\n\n::reading-figure ${monthlyCountsId}`,
              `Hai ô có đủ chín mốc tháng. Tìm điểm bằng 0 và vị trí không có quan sát. Không đọc chênh lệch giữa hai điểm hai bên chỗ trống như chênh lệch giữa hai tháng liền kề.\n\n::reading-figure ${monthlyCountsId}`,
            ),
          ],
        ],
      },
      {
        key: "trailing-window",
        after: "calendar-and-gaps",
        title: p(
          "Smooth with a stated window and alignment",
          "Làm trơn với cửa sổ và cách gán tháng rõ ràng",
        ),
        passage: ["Wilke Chapter 14: smoothing and moving averages", trends],
        focus: p(
          "Compare how trailing and centered windows place their results in Figure 14.2.",
          "So cách đặt kết quả của cửa sổ lấy về trước và cửa sổ đặt giữa trong Hình 14.2.",
        ),
        theory: [
          [
            p(
              "A window uses periods, not a count of available rows",
              "Cửa sổ tính theo kỳ, không theo số dòng có dữ liệu",
            ),
            p(
              "A trailing three-month mean at month t uses t−2, t−1 and t. A centered three-month mean at t uses t−1, t and t+1. A centered curve can describe historical patterns but is not available in real time at t. A longer window usually damps brief changes more but can hide turning points. A trailing curve can lag rapid changes. Show raw observations together with the trend and label the window and alignment.",
              "Trung bình trượt ba tháng tính đến tháng t dùng t−2, t−1 và t. Trung bình đặt giữa tháng t dùng t−1, t và t+1. Đường đặt giữa hữu ích khi mô tả quá khứ, nhưng tại thời điểm t chưa có số tháng sau. Cửa sổ dài thường giảm các biến động ngắn rõ hơn, nhưng có thể che điểm đổi chiều. Đường lấy về trước có thể phản ứng chậm khi dữ liệu đổi nhanh. Vẽ cả chuỗi gốc và đường làm trơn, ghi độ dài và tháng gán kết quả.",
            ),
          ],
          [
            p(
              "Missing months invalidate complete windows",
              "Kỳ thiếu làm cửa sổ không đủ dữ liệu",
            ),
            p(
              `The convention here requires three consecutive observed months, including genuine zeros. April's missing online count therefore affects three successive window endpoints. An average computed from only the available months would estimate something different and needs its own label. A single year's short series cannot establish a repeating seasonal pattern.\n\n::reading-figure ${monthlyRollingId}`,
              `Quy ước của bài là phải có số liệu cho ba tháng liên tiếp, tính cả số 0 thật. Vì vậy, thiếu tháng 4 trực tuyến làm ba tháng cuối cửa sổ liên tiếp không tính được. Nếu chỉ lấy trung bình các tháng có số, kết quả mang ý nghĩa khác và cần ghi nhãn riêng. Chuỗi ngắn trong một năm chưa đủ để xác định tính mùa vụ lặp lại.\n\n::reading-figure ${monthlyRollingId}`,
            ),
          ],
        ],
      },
      {
        key: "facets-and-base",
        after: "trailing-window",
        title: p(
          "Compare levels and indexed change in separate views",
          "Tách hình so số lượt và hình so mức tăng theo chỉ số",
        ),
        passage: ["Wilke Chapter 21: small multiples", facets],
        focus: p(
          "Compare the reading decisions behind shared axes and independently scaled panels.",
          "Xem dùng trục chung hay thang riêng giúp trả lời câu hỏi nào.",
        ),
        theory: [
          [
            p(
              "Small multiples repeat the same chart for data slices",
              "Biểu đồ nhiều ô lặp cùng kiểu hình cho từng nhóm",
            ),
            p(
              "A small multiple repeats the axes and encoding for each subset. Use the same periods and y-axis limits when comparing levels or absolute changes across panels. Separate scales can make local patterns visible, but the apparent angle or height no longer supports direct comparisons. Label the panel variable, keep order meaningful, and prefer a shared scale or a second relative view when comparing groups.",
              "Biểu đồ nhiều ô lặp cách biểu diễn cho từng nhóm dữ liệu. Khi so mức tuyệt đối hoặc chênh lệch theo số lượt, dùng cùng kỳ và cùng giới hạn trục y. Thang riêng có thể giúp nhìn biến động trong từng nhóm, nhưng không thể so trực tiếp độ dốc nhìn thấy hay chiều cao giữa các ô. Ghi rõ mỗi ô thuộc nhóm nào, xếp ô có chủ đích và thêm hình chung thang hoặc hình tương đối nếu cần so nhóm.",
            ),
          ],
          [
            p(
              "An index changes the comparison, not the data",
              "Chỉ số đổi cách so sánh, không đổi số liệu",
            ),
            p(
              `For base 100, divide each observed value by its own group's value in a common, meaningful base period, then multiply by 100. A missing or zero base does not produce a valid index. An index of 150 means 50% above that group's base; it is not a count of 150 or an increase of 150%. Keep the base date and show raw counts when readers need the operational volume.\n\n::reading-figure ${monthlyTrendsId}`,
              `Muốn đặt kỳ gốc bằng 100, lấy giá trị quan sát chia cho giá trị kỳ gốc của chính nhóm đó, rồi nhân 100. Chọn cùng một kỳ gốc có ý nghĩa. Không lập chỉ số nếu giá trị kỳ gốc thiếu hoặc bằng 0. Chỉ số 150 nghĩa là cao hơn mức gốc của nhóm 50%, không phải 150 lượt hay tăng 150%. Ghi rõ kỳ gốc và giữ hình số lượt nếu người đọc cần biết quy mô hoạt động.\n\n::reading-figure ${monthlyTrendsId}`,
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "A missing July row lies between June and August. Should the line go through zero in July?",
          "Dữ liệu thiếu dòng tháng 7 giữa tháng 6 và tháng 8. Có nên cho đường đi qua số 0 tại tháng 7 không?",
        ),
        p(
          "No. Retain July on the axis and show a gap. A confirmed zero would have a plotted point.",
          "Không. Giữ tháng 7 trên trục và ngắt đường. Chỉ vẽ điểm số 0 nếu giá trị đó đã được xác nhận.",
        ),
      ],
      [
        p(
          "Which months form the trailing three-month mean at June?",
          "Trung bình trượt ba tháng tính đến tháng 6 dùng những tháng nào?",
        ),
        p(
          "April, May and June. If any is missing, do not substitute an earlier observed month under the complete-window rule.",
          "Tháng 4, 5 và 6. Theo quy tắc đủ kỳ, nếu thiếu một tháng thì không lấy một tháng có số liệu trước đó để thay.",
        ),
      ],
      [
        p(
          "Why can a centered moving average not be used as a real-time indicator for its label date?",
          "Vì sao không thể dùng trung bình trượt đặt giữa làm chỉ tiêu có sẵn ngay tại tháng ghi nhãn?",
        ),
        p(
          "It uses at least one later observation. A trailing version uses only available past and current periods.",
          "Vì phép tính dùng ít nhất một quan sát sau kỳ ghi nhãn. Cửa sổ tính đến tháng hiện tại chỉ dùng kỳ trước và kỳ hiện tại.",
        ),
      ],
      [
        p(
          "Does an indexed series of 150 imply a larger count than one of 137.5?",
          "Chỉ số 150 có nghĩa số lượt lớn hơn một kênh có chỉ số 137,5 không?",
        ),
        p(
          "No. It indicates greater relative growth since the base period. Compare unindexed counts to determine volume.",
          "Không. Chỉ số đó cho biết mức tăng tương đối lớn hơn so với kỳ gốc. Muốn biết quy mô, hãy so số lượt gốc.",
        ),
      ],
    ],
    reviewLinks: [
      ["Wilke Chapter 14: smoothing", trends],
      ["Wilke Chapter 21: shared scales", facets],
    ],
    practiceSource: p(
      "Compare panels and identify which visual features remain comparable when scales change.",
      "So các ô và xác định phần nào còn so được khi đổi thang đo.",
    ),
  },
  title,
  [
    p(
      "Build a reporting calendar and distinguish a missing observation from a zero.",
      "Lập lịch báo cáo và phân biệt kỳ thiếu số liệu với kỳ bằng 0.",
    ),
    p(
      "Compute a complete-window average and label when its inputs were available.",
      "Tính trung bình trên cửa sổ đủ kỳ và ghi rõ khi nào các đầu vào có sẵn.",
    ),
    p(
      "Choose between shared count panels and a common-base index.",
      "Chọn giữa các ô số lượt chung thang và chỉ số theo cùng kỳ gốc.",
    ),
  ],
  {
    key: "audit-monthly-service-charts",
    title: p(
      "Audit monthly service charts",
      "Kiểm tra biểu đồ dịch vụ theo tháng",
    ),
    body: p(workshop(0), workshop(1)),
    minutes: 45,
  },
);
