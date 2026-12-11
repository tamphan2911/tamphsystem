import { p } from "../textbook-path/model";
import {
  distributionsKey,
  waitCdfFigureId,
  waitDensityFigureId,
} from "./distributions-data";
import { visualBook, visualMaterials, visualUnit } from "./model";

const chapter = (slug: string) => `${visualBook.url}${slug}.html`;

function workshop(lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  return [
    p(
      "## Check two service wait distributions",
      "## Kiểm tra phân bố thời gian chờ của hai kênh",
    )[lang],
    p(
      "The fictional log contains one row per request from a separate pilot week. Each recorded wait is minutes from receipt to first response, not the time to resolve the request. The `minutes` field is blank if a time was not recorded. The desk has 10 recorded and two missing waits; online has 18 recorded and one missing. A true zero would mean immediate response and should not be confused with a blank. Do not merge this pilot with the earlier deadline counts.",
      "Nhật ký giả lập có một dòng cho mỗi yêu cầu trong một tuần thử nghiệm riêng. Thời gian chờ là số phút từ khi nhận đến phản hồi đầu tiên, không phải thời gian xử lý xong. Trường `minutes` để trống nếu chưa ghi thời gian. Tại quầy ghi được 10 lượt và thiếu hai; trực tuyến ghi được 18 lượt và thiếu một. Số 0 thật nghĩa là phản hồi ngay, không giống ô trống. Không gộp dữ liệu thử nghiệm này vào số liệu đúng hạn ở chương trước.",
    )[lang],
    p(
      `Put the [wait log CSV](${visualMaterials}/service-waits.csv) beside the [Jupyter starter](${visualMaterials}/distributions-starter-${locale}.ipynb). Use Jupyter Notebook with a Python kernel that has NumPy and Matplotlib 3.10 or later. Run the preparation cell, complete the two marked functions, and then run the verification and plotting cells.`,
      `Đặt [CSV nhật ký chờ](${visualMaterials}/service-waits.csv) cạnh [notebook khởi đầu](${visualMaterials}/distributions-starter-${locale}.ipynb). Mở Jupyter Notebook và dùng kernel Python có NumPy và Matplotlib từ 3.10. Chạy ô chuẩn bị, hoàn thành hai hàm đã đánh dấu rồi chạy các ô kiểm tra và vẽ hình.`,
    )[lang],
    p(
      "1. Report recorded and missing waits by channel. Use the common edges 0, 10, 20, 35, 60 minutes. Calculate bin density in percentage points per minute. Verify that height times bin width gives its observed share and that all bin areas sum to 100% in both channels. Redraw using 0, 15, 30, 45, 60; say what changes and what does not.\n2. Derive the empirical cumulative distribution function (ECDF) at or below 20 minutes. Use only the recorded waits and keep equality with the threshold. Compare its answers with what you can read from the binned histogram.\n3. Compare common-scale box plots with observed dots and the counts. Explain why the desk can have more recorded waits at or below 20 minutes and still contain the longest observed wait. Do not delete a point merely because it exceeds a box-plot fence.\n4. In the given scenario cell, append one recorded 60-minute online wait to a copy. Predict the new count and share at or below 20 and verify that the last histogram bin includes 60. Do not edit the input CSV.",
      "1. Báo số lượt có ghi và số lượt thiếu theo kênh. Dùng chung các mốc lớp 0, 10, 20, 35, 60 phút. Tính mật độ lớp bằng điểm phần trăm mỗi phút. Kiểm tra chiều cao nhân độ rộng cho ra tỷ trọng của lớp và tổng diện tích bằng 100% ở cả hai kênh. Vẽ lại với 0, 15, 30, 45, 60; nêu điều gì đổi và điều gì không.\n2. Tính hàm phân bố tích lũy thực nghiệm (ECDF) tại mốc không quá 20 phút. Chỉ dùng lượt có ghi thời gian và tính cả lượt đúng 20 phút. So câu trả lời với mức độ chi tiết đọc được từ histogram.\n3. So biểu đồ hộp và các điểm quan sát trên cùng thang, kèm số lượt. Giải thích vì sao tại quầy có tỷ lệ chờ không quá 20 phút cao hơn mà vẫn có lượt chờ dài nhất. Không xóa điểm chỉ vì nằm ngoài râu hộp.\n4. Trong ô thử, thêm một lượt trực tuyến chờ 60 phút vào bản sao. Dự đoán số lượt và tỷ lệ không quá 20 phút mới, rồi kiểm rằng lớp cuối có tính 60. Không sửa CSV gốc.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked notebook](${visualMaterials}/distributions-solution-${locale}.ipynb). The desk's first two unequal bins each contain four of ten recorded waits (40% each); the last two contain one each (10%). The 15-minute bin beginning at 20 has height 10/15, while the 25-minute final bin has height 10/25: different heights, same area. Changing edges changes the bars but not the original times, the ECDF, or how many are at or below 20. The inclusive comparison is 9/10 = 90% at the desk and 8/18 ≈ 44.44% online. The 56-minute desk wait and the high early share describe different parts of the same distribution. With a 60-minute online wait, the numerator stays eight and the denominator grows to 19 (about 42.11%); the last bin counts three rather than two. None of these observed rates establishes which channel performs better for future cases or how missing waits were distributed.`,
      `[Notebook lời giải](${visualMaterials}/distributions-solution-${locale}.ipynb). Hai lớp đầu tại quầy đều chứa bốn trên mười lượt có ghi (40% mỗi lớp); hai lớp cuối có một lượt mỗi lớp (10%). Lớp rộng 15 phút bắt đầu ở 20 có chiều cao 10/15, còn lớp cuối rộng 25 phút cao 10/25: chiều cao khác, diện tích bằng nhau. Đổi ranh giới làm đổi các cột nhưng không đổi thời gian gốc, ECDF hay số lượt không quá 20 phút. Tính cả mốc 20 cho kết quả tại quầy 9/10 = 90%, trực tuyến 8/18 ≈ 44,44%. Lượt chờ 56 phút tại quầy và tỷ lệ cao ở đầu phân bố mô tả hai phần khác nhau của cùng dữ liệu. Thêm lượt trực tuyến 60 phút thì tử số vẫn là tám, mẫu số tăng thành 19 (khoảng 42,11%); lớp cuối có ba lượt thay vì hai. Những tỷ lệ này không chứng minh kênh nào sẽ tốt hơn cho các lượt sau hay các lượt thiếu phân bố ra sao.`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const distributionsUnit = visualUnit(
  {
    moduleId: distributionsKey,
    introKey: "introduction",
    coreKeys: [],
    bookRange: p(
      "Fundamentals of Data Visualization, Chapters 7–9: histograms, ECDF and Q–Q plots, and comparison of multiple distributions.",
      "Fundamentals of Data Visualization, chương 7–9: histogram, ECDF, đồ thị Q–Q và so sánh nhiều phân bố.",
    ),
    map: p(
      "Separate recorded and missing cases before drawing a distribution. Use the plot that matches the question: density for shape, ECDF for a threshold, and box plots with observed values for a group overview.",
      "Tách lượt có ghi và lượt thiếu trước khi vẽ phân bố. Chọn hình theo câu hỏi: mật độ để xem hình dạng, ECDF để đọc tỷ lệ tại ngưỡng và biểu đồ hộp kèm điểm quan sát để so khái quát các nhóm.",
    ),
    concepts: [
      {
        key: "histogram-areas",
        after: "introduction",
        title: p(
          "Read histogram area when bins have different widths",
          "Đọc diện tích histogram khi các lớp rộng khác nhau",
        ),
        passage: [
          "Wilke Chapter 7: histograms and density plots",
          chapter("histograms-density-plots"),
        ],
        focus: p(
          "Check how changing break positions or smoothing changes the visual summary, not the observations.",
          "Xem đổi ranh giới lớp hay mức làm trơn thay đổi hình tóm tắt ra sao, chứ không đổi các quan sát.",
        ),
        theory: [
          [
            p(
              "A histogram uses intervals, not independent category labels",
              "Histogram dùng khoảng giá trị, không phải các nhóm rời rạc",
            ),
            p(
              "A histogram counts recorded numerical observations in contiguous intervals. Declare the units, the boundaries, and how you treat an observation on an edge. This course uses intervals including their left edge and excluding their right edge, except the last bin includes its right edge. For cross-group comparisons use common boundaries and report how many rows are missing. An empty measured bin differs from a wait that was never recorded.",
              "Histogram đếm các quan sát định lượng đã ghi trong các khoảng liên tiếp. Nêu đơn vị, ranh giới và cách xếp giá trị nằm đúng mốc. Bài này tính cạnh trái và không tính cạnh phải, trừ lớp cuối tính cả cạnh phải. Khi so các nhóm, dùng chung ranh giới lớp và báo số dòng thiếu. Lớp quan sát không có lượt nào khác với lượt chưa từng được ghi thời gian.",
            ),
          ],
          [
            p(
              "A bar's area must be proportional to the bin share",
              "Diện tích cột phải tỷ lệ với phần quan sát trong lớp",
            ),
            p(
              "With equal bins, raw counts as heights give areas proportional to counts. With unequal bins, that would visually overstate wider bins. To display observed percentage by area, divide each bin's percentage by its width. For example, 10% spread across 25 minutes has height 0.4 percentage points per minute. A smooth density estimate also integrates to its total probability, but its bandwidth affects peaks and tails. Do not read a smoothed peak as an observed pile of exact values.",
              "Với các lớp rộng bằng nhau, dùng số lượt làm chiều cao cho diện tích tỷ lệ với số lượt. Nếu lớp rộng khác nhau, làm vậy dễ thổi phồng lớp rộng. Muốn diện tích biểu diễn phần trăm quan sát, lấy phần trăm của lớp chia cho độ rộng. Ví dụ, 10% trải trên 25 phút thì chiều cao là 0,4 điểm phần trăm mỗi phút. Đường mật độ làm trơn cũng có diện tích bằng tổng xác suất, nhưng độ làm trơn ảnh hưởng đỉnh và đuôi. Không đọc một đỉnh làm trơn như thể nhiều lượt có đúng một giá trị đã quan sát.",
            ),
          ],
          [
            p(
              "Check equal areas with unequal heights",
              "Kiểm tra diện tích bằng nhau dù chiều cao khác nhau",
            ),
            p(
              `Both pilot channels use the same edges. Compare the last two desk bins before drawing conclusions from height alone.\n\n::reading-figure ${waitDensityFigureId}`,
              `Hai kênh thử nghiệm dùng chung ranh giới. Hãy so hai lớp cuối tại quầy trước khi kết luận chỉ từ chiều cao.\n\n::reading-figure ${waitDensityFigureId}`,
            ),
          ],
        ],
      },
      {
        key: "exact-thresholds",
        after: "histogram-areas",
        title: p(
          "Use cumulative shares for exact threshold questions",
          "Dùng tỷ lệ tích lũy để trả lời đúng tại ngưỡng",
        ),
        passage: ["Wilke Chapter 8: ECDF and Q–Q plots", chapter("ecdf-qq")],
        focus: p(
          "Read an empirical cumulative share at a threshold; contrast it with the axes of a Q–Q plot.",
          "Đọc tỷ lệ tích lũy quan sát tại một ngưỡng; phân biệt với hai trục của đồ thị Q–Q.",
        ),
        theory: [
          [
            p(
              "An ECDF counts every observed value at or below the threshold",
              "ECDF tính mọi giá trị quan sát không vượt ngưỡng",
            ),
            p(
              "At x, the empirical cumulative distribution is count(wait <= x) divided by the recorded sample size. It steps up at recorded values and is right-continuous. An observation equal to x is already included in the level at x, and tied observations produce a larger step. A histogram cannot generally tell how many values inside one bin fall below an interior threshold. A Q–Q plot answers a different question by comparing corresponding quantiles; it does not put cumulative percentages on its vertical axis.",
              "Tại x, hàm phân bố tích lũy thực nghiệm lấy số lượt chờ <= x chia cho số lượt có ghi thời gian. Đường nấc tăng tại giá trị quan sát và lấy mức sau bước nhảy tại chính giá trị đó. Lượt đúng x được tính; nhiều lượt trùng x làm bước nhảy lớn hơn. Histogram thường không cho biết chính xác bao nhiêu giá trị trong một lớp nằm dưới ngưỡng ở giữa lớp. Đồ thị Q–Q so các phân vị tương ứng, không dùng phần trăm tích lũy trên trục dọc.",
            ),
          ],
          [
            p(
              "Use the same threshold and disclose the denominator",
              "Dùng cùng ngưỡng và ghi rõ mẫu số",
            ),
            p(
              `The two curves can be compared at 20 minutes. The denominators are 10 and 18 recorded waits, not all pilot requests.\n\n::reading-figure ${waitCdfFigureId}`,
              `Có thể so hai đường tại 20 phút. Mẫu số là 10 và 18 lượt có ghi thời gian, không phải mọi yêu cầu của tuần thử nghiệm.\n\n::reading-figure ${waitCdfFigureId}`,
            ),
          ],
        ],
      },
      {
        key: "boxes-tails-and-missingness",
        after: "exact-thresholds",
        title: p(
          "Compare center, spread, tails, and missingness",
          "So vị trí trung tâm, độ phân tán, đuôi và dữ liệu thiếu",
        ),
        passage: [
          "Wilke Chapter 9: comparing many distributions",
          chapter("boxplots-violins"),
        ],
        focus: p(
          "Compare compact summaries with plots that display individual observations.",
          "So tóm tắt gọn với cách vẽ cho thấy từng quan sát.",
        ),
        theory: [
          [
            p(
              "A box is a summary, not the complete sample",
              "Hộp chỉ tóm tắt, không hiển thị hết mẫu",
            ),
            p(
              "The median is the middle quantile. The box spans the first to third quartiles, and its length is their difference, the interquartile range. With the common 1.5-IQR convention, whiskers reach the most extreme observed values still inside the fences; points beyond them are displayed separately. These points can be genuine long waits. Violin plots show a smoothed shape and depend on bandwidth, so for small groups add the actual dots and counts instead of trusting the smoothed silhouette alone.",
              "Trung vị là phân vị giữa. Hộp kéo từ tứ phân vị thứ nhất đến thứ ba; độ dài hộp là hiệu hai mốc, tức khoảng tứ phân vị. Theo quy ước 1,5 lần khoảng này, râu kéo đến giá trị quan sát xa nhất còn nằm trong hàng rào; điểm ngoài râu được vẽ riêng. Chúng có thể là lượt chờ dài có thật. Biểu đồ violin dùng hình phân bố làm trơn, phụ thuộc mức làm trơn. Với nhóm nhỏ, nên thêm các điểm thật và số lượt thay vì chỉ nhìn viền đã làm trơn.",
            ),
          ],
          [
            p(
              "A lower typical wait can coexist with a long tail",
              "Có thể chờ ít hơn ở phần lớn lượt nhưng vẫn có đuôi dài",
            ),
            p(
              "A channel with a lower median can still have an occasional very long wait. Report a center and a tail measure if both matter, and use common axes and comparable cohorts. A chart of observed waits is conditional on being recorded. If slow requests are more likely to be missing, both the plotted distribution and the threshold rate may be biased. Show missing counts and avoid a causal or general claim from one fictional week.",
              "Kênh có trung vị thấp hơn vẫn có thể có vài lượt đặc biệt lâu. Nếu cả mức điển hình lẫn đuôi đều quan trọng, hãy báo cả hai và dùng chung trục, cùng phạm vi so sánh. Biểu đồ thời gian chờ chỉ mô tả lượt đã ghi. Nếu lượt chờ lâu dễ bị thiếu hơn thì cả phân bố lẫn tỷ lệ tại ngưỡng có thể lệch. Hãy ghi số lượt thiếu và tránh kết luận nhân quả hay khái quát từ một tuần giả lập.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Two unequal-width bins contain the same shares. Which property of each bar should occupy the same amount of the chart?",
          "Hai lớp rộng khác nhau chứa cùng tỷ trọng. Thuộc tính nào của hai cột phải bằng nhau?",
        ),
        p(
          "The areas should match. Divide each share by its own width to get the corresponding height.",
          "Diện tích bằng nhau. Chia tỷ trọng từng lớp cho độ rộng của lớp đó để ra chiều cao.",
        ),
      ],
      [
        p(
          "The service question is 'at or below 20 minutes.' Where does a wait of exactly 20 belong in the ECDF and the [10,20), [20,35) histogram bins?",
          "Câu hỏi là 'không quá 20 phút'. Lượt đúng 20 được tính thế nào trong ECDF và hai lớp [10,20), [20,35)?",
        ),
        p(
          "It contributes to the ECDF at 20 because the query is inclusive. It belongs in [20,35) in the histogram convention. The two displays use different queries on the same observations.",
          "Lượt đó được tính vào ECDF tại 20 vì điều kiện tính cả ngưỡng. Trong histogram, nó thuộc [20,35). Hai hình hỏi hai điều khác nhau trên cùng dữ liệu.",
        ),
      ],
      [
        p(
          "A box plot shows a point beyond its upper whisker. What is an appropriate first response?",
          "Biểu đồ hộp có một điểm nằm ngoài râu trên. Nên làm gì trước?",
        ),
        p(
          "Check its source value and units. Keep it if valid and explain the tail; the graphical rule does not determine whether the record is an error.",
          "Kiểm tra giá trị và đơn vị ở nguồn. Nếu hợp lệ thì giữ và giải thích phần đuôi; quy tắc của biểu đồ không xác định bản ghi có sai hay không.",
        ),
      ],
      [
        p(
          "One channel has no recorded durations but several missing rows. Can you draw its 20-minute success share as zero?",
          "Một kênh không có lượt nào ghi thời gian, nhưng có nhiều dòng thiếu. Có thể vẽ tỷ lệ trong 20 phút là 0% không?",
        ),
        p(
          "No. It has no observed denominator for a rate or distribution. State the missing counts and leave the observed rate undefined.",
          "Không. Không có mẫu số quan sát để tính tỷ lệ hay phân bố. Báo số dòng thiếu và để tỷ lệ quan sát là chưa xác định.",
        ),
      ],
    ],
    reviewLinks: [
      [
        "Wilke Chapter 7: multiple distributions on a common scale",
        chapter("histograms-density-plots") + "#multiple-histograms-densities",
      ],
    ],
    practiceSource: p(
      "Use the chapter's alternative displays to see what overlap and smoothing can hide.",
      "Xem các cách vẽ khác trong chương để nhận ra phần có thể bị che khi hình chồng lên nhau hoặc được làm trơn.",
    ),
  },
  p("Visualizing distributions", "Trực quan hóa phân bố"),
  [
    p(
      "Choose comparable histogram edges and explain the relationship between bin width, density, and area.",
      "Chọn ranh giới histogram có thể so sánh và giải thích quan hệ giữa độ rộng, mật độ và diện tích.",
    ),
    p(
      "Read a cumulative rate at a stated threshold without changing the denominator.",
      "Đọc tỷ lệ tích lũy tại ngưỡng đã nêu mà không đổi mẫu số.",
    ),
    p(
      "Compare a distribution's center and tails while keeping missing values and limited evidence visible.",
      "So vị trí trung tâm và phần đuôi mà vẫn cho thấy dữ liệu thiếu và giới hạn bằng chứng.",
    ),
  ],
  {
    key: "compare-service-waits",
    title: p(
      "Compare wait time distributions with three chart types",
      "So phân bố thời gian chờ bằng ba loại biểu đồ",
    ),
    body: p(workshop(0), workshop(1)),
    minutes: 45,
  },
);
