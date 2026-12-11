import { p } from "../textbook-path/model";
import { baselineFigureId, branches, encodingsKey } from "./encodings-data";
import { visualBook, visualMaterials, visualUnit } from "./model";

const topic = (slug: string) => visualBook.url + slug + ".html";
const table = (lang: 0 | 1) =>
  [
    lang
      ? "| Chi nhánh | Số yêu cầu | Hoàn tất đúng hạn | Tỷ lệ |"
      : "| Branch | Requests | On time | Rate |",
    "| --- | ---: | ---: | ---: |",
    ...branches.map(
      ({ code, received, onTime }) =>
        `| ${code} | ${received} | ${onTime} | ${(100 * onTime) / received}% |`,
    ),
  ].join("\n");

function workshopBody(lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  return [
    p(
      "## Audit a service chart before sharing it",
      "## Kiểm tra biểu đồ dịch vụ trước khi gửi",
    )[lang],
    p(
      "A fictional service team compares the share of requests completed by their own deadline in one week. Each row below is one branch for that week. The denominator is every request whose deadline falls in the week, including those not completed on time. These are complete counts for this fictional week, not a random sample. A branch with no eligible requests would have an undefined rate, not a zero rate.",
      "Một nhóm dịch vụ giả lập muốn so tỷ lệ yêu cầu hoàn tất đúng hạn trong một tuần. Mỗi dòng là một chi nhánh của tuần đó. Mẫu số gồm mọi yêu cầu có hạn xử lý rơi vào tuần, kể cả yêu cầu không xong đúng hạn. Đây là toàn bộ số đếm của một tuần giả lập, không phải mẫu ngẫu nhiên. Nếu chi nhánh không có yêu cầu đến hạn, tỷ lệ chưa xác định, không phải 0%.",
    )[lang],
    table(lang),
    `::reading-figure ${baselineFigureId}`,
    p(
      `Put the [original CSV](${visualMaterials}/branch-service-week.csv) in the same folder as the [Jupyter starter](${visualMaterials}/encodings-starter-${locale}.ipynb). Open it in Jupyter Notebook and use a Python kernel with matplotlib installed. Run the preparation cells, then edit the two marked scale choices. The notebook runs locally; the example above can also be inspected without installing anything.`,
      `Đặt [tệp CSV gốc](${visualMaterials}/branch-service-week.csv) cùng thư mục với [notebook khởi đầu](${visualMaterials}/encodings-starter-${locale}.ipynb). Mở bằng Jupyter Notebook và chọn kernel Python có matplotlib. Chạy các ô chuẩn bị rồi sửa hai lựa chọn thang đo đã đánh dấu. Notebook chạy trên máy; em vẫn có thể xem hình trên Learn mà không cần cài gì.`,
    )[lang],
    p(
      "1. Reproduce the two panels. Note the baseline on each. Compare B with A using the exact rates and percentage points, then compare their visible bar lengths above 80%.\n2. Replace the misleading bars with correctly scaled bars. If the intended question is a precise comparison near 90%, make a clearly labeled dot plot instead of cropping bar lengths. Keep the branch labels, fixed 90% reference and original row values.\n3. Run the final check cell. Report the branch rates, chosen scale, B–A gap and one limitation. Keep denominators next to the figure. Do not call the gap a performance effect.\n4. Change the copy of B's numerator from 92 to 89 in the notebook's scenario cell and rerun it. Predict B's rate and its ordering relative to A and C before looking at the output; leave the original CSV unchanged.",
      "1. Vẽ lại hai hình và ghi mốc đầu trục mỗi hình. So B với A bằng tỷ lệ chính xác và chênh lệch theo điểm phần trăm, rồi so độ dài phần cột nhìn thấy phía trên 80%.\n2. Thay cột gây hiểu nhầm bằng cột có thang đo đúng. Nếu cần đọc chênh lệch nhỏ quanh 90%, dùng biểu đồ điểm có ghi rõ thang đo thay vì cắt phần chân cột. Giữ nhãn chi nhánh, đường tham chiếu 90% và giá trị gốc.\n3. Chạy ô kiểm tra cuối. Ghi tỷ lệ từng chi nhánh, thang đã chọn, chênh lệch B–A và một giới hạn. Giữ số mẫu số cạnh hình. Không gọi chênh lệch này là tác động lên kết quả phục vụ.\n4. Trong ô thử thay đổi, sửa số đúng hạn của B từ 92 xuống 89 trên bản sao rồi chạy lại. Dự đoán tỷ lệ của B và vị trí so với A, C trước khi xem kết quả; không sửa tệp CSV gốc.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked notebook](${visualMaterials}/encodings-solution-${locale}.ipynb). A is 352/400 = 88%; B is 92/100 = 92%; C is 180/200 = 90%. B exceeds A by 4 percentage points. Above the cropped 80% baseline, the shown lengths are 12 for B and 8 for A; B's visible bar is 1.5 times A's, but its rate is not. For a proportion shown with bars, keep 0–100%. A 90% line calls out the target without changing the baseline. A dot plot with a labeled 85–95% scale accurately shows the B–A gap by position. In the scenario B is 89%, between A (88%) and C (90%). These rates describe one week; the denominator is smaller in B, and we cannot infer a lasting improvement from this comparison.`,
      `[Notebook lời giải](${visualMaterials}/encodings-solution-${locale}.ipynb). A là 352/400 = 88%; B là 92/100 = 92%; C là 180/200 = 90%. B cao hơn A 4 điểm phần trăm. Nếu chỉ nhìn từ mốc 80%, độ dài phần hiện ra là 12 ở B và 8 ở A: cột B dài gấp 1,5 lần cột A, nhưng tỷ lệ thật không gấp như vậy. Nếu vẽ tỷ lệ bằng cột, giữ thang 0–100%. Đường ở 90% cho biết mốc cần đạt mà không thay trục. Biểu đồ điểm với thang 85–95% ghi rõ vẫn cho thấy chênh lệch qua vị trí. Trong phép thử, B là 89%, nằm giữa A (88%) và C (90%). Kết quả chỉ mô tả một tuần; B có mẫu số nhỏ hơn, và so sánh này không chứng minh chất lượng cải thiện lâu dài.`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const encodingsUnit = visualUnit(
  {
    moduleId: encodingsKey,
    introKey: "introduction",
    coreKeys: [],
    bookRange: p(
      "Fundamentals of Data Visualization, Chapters 2–4, with targeted checks from Chapters 6 and 19.",
      "Fundamentals of Data Visualization, chương 2–4, đối chiếu thêm những mục phù hợp ở chương 6 và 19.",
    ),
    map: p(
      "Start with what a row and a task represent. Map variables to visual channels, choose position and color scales, and then verify a real figure against the underlying values.",
      "Bắt đầu từ ý nghĩa của một dòng dữ liệu và câu hỏi cần trả lời. Chọn cách biểu diễn biến trên hình, đặt thang vị trí và thang màu, rồi kiểm tra biểu đồ bằng số liệu gốc.",
    ),
    concepts: [
      {
        key: "map-variables-to-visual-channels",
        after: "introduction",
        title: p(
          "Map data to position, length, and shape",
          "Biểu diễn dữ liệu bằng vị trí, độ dài và hình dạng",
        ),
        passage: [
          "Wilke §2.1: aesthetics and types of data",
          topic("aesthetic-mapping") + "#aesthetics-and-types-of-data",
        ],
        focus: p(
          "Identify which properties of a mark carry data and which are just decoration.",
          "Xác định thuộc tính nào của dấu vẽ mang dữ liệu, thuộc tính nào chỉ để trình bày.",
        ),
        theory: [
          [
            p(
              "Name the observation before choosing a mark",
              "Nêu đối tượng quan sát trước khi chọn dấu vẽ",
            ),
            p(
              "The grain states what one row represents: a request, a branch-week, or a monthly region total. A mark is what appears in the graphic: a point, line, or rectangle. A visual channel is the property that carries information, such as horizontal position, vertical position, bar length, hue, or shape. If a point represents one branch-week, do not label it as one request. Aggregate or filter explicitly before mapping data to marks.",
              "Cấp dữ liệu cho biết một dòng đại diện cho một yêu cầu, một chi nhánh trong một tuần hay một vùng trong một tháng. Dấu vẽ là thứ ta thấy trên hình: điểm, đường hoặc cột. Kênh thị giác là thuộc tính mang thông tin, như vị trí ngang, vị trí dọc, độ dài cột, màu hay hình dạng. Nếu một điểm đại diện cho một chi nhánh trong một tuần, đừng gắn nhãn như một yêu cầu riêng. Hãy ghi rõ bước gộp hoặc lọc trước khi đưa dữ liệu lên hình.",
            ),
          ],
          [
            p(
              "Match a channel to the variable and task",
              "Chọn cách biểu diễn theo loại biến và việc cần làm",
            ),
            p(
              "Branch names are categories without an inherent numerical distance. Service priority levels may be ordered without equal gaps. A percentage is quantitative, and four points has a defined numerical meaning. For fine comparisons, place values on a common axis or use aligned lengths. For IDs, do not treat an encoded number as a quantity or map it to a continuous light-to-dark scale. Use connecting lines only when the order and links carry meaning.",
              "Tên chi nhánh là nhóm không có khoảng cách số học. Các mức ưu tiên có thứ tự nhưng khoảng giữa hai mức chưa chắc bằng nhau. Tỷ lệ là biến định lượng; chênh bốn điểm phần trăm có nghĩa xác định. Nếu cần so chênh lệch nhỏ, đặt giá trị trên cùng trục hoặc dùng các độ dài chung mốc. Đừng coi mã dạng số là đại lượng hay đưa lên thang màu đậm nhạt liên tục. Chỉ nối các điểm khi thứ tự và đoạn nối có ý nghĩa.",
            ),
          ],
        ],
      },
      {
        key: "choose-a-position-scale",
        after: "map-variables-to-visual-channels",
        title: p(
          "Choose a position scale and a meaningful baseline",
          "Chọn thang vị trí và mốc so sánh có ý nghĩa",
        ),
        passage: [
          "Wilke Chapter 3: coordinate systems and axes",
          topic("coordinate-systems-axes"),
        ],
        focus: p(
          "Compare a linear and a logarithmic axis; identify the meaning of equal spacing.",
          "So trục tuyến tính với trục logarit và xem khoảng cách bằng nhau biểu thị điều gì.",
        ),
        companion: {
          passage: ["Wilke Chapter 6: amounts", topic("visualizing-amounts")],
          focus: p(
            "Use aligned bars and compare their length from a common baseline.",
            "Quan sát cách so độ dài các cột từ một mốc chung.",
          ),
        },
        theory: [
          [
            p(
              "A scale defines how numerical differences appear",
              "Thang đo quy định chênh lệch hiện lên thế nào",
            ),
            p(
              "On a linear axis, equal distances represent equal differences. On a log axis, equal distances represent equal ratios: from 10 to 20 and from 20 to 40 are the same distance on a base-2 log scale. The standard log transformation requires strictly positive values. Do not silently discard zero or negative observations, add an arbitrary constant, or interpret equal log distances as equal currency amounts. Label the units and scale explicitly.",
              "Trên trục tuyến tính, hai đoạn dài bằng nhau biểu thị hai mức chênh tuyệt đối bằng nhau. Trên trục log, chúng biểu thị hai tỷ số bằng nhau: từ 10 đến 20 và từ 20 đến 40 dài bằng nhau trên thang log cơ số 2. Phép log thông thường chỉ dùng cho số dương. Không tự bỏ số 0 hay số âm, tự cộng một hằng số hoặc xem hai đoạn log dài bằng nhau là hai khoản tiền tăng bằng nhau. Hãy ghi rõ đơn vị và loại thang.",
            ),
          ],
          [
            p(
              "Distinguish a length comparison from a position comparison",
              "Phân biệt so độ dài với so vị trí",
            ),
            p(
              "A magnitude bar draws length from a baseline. If rate bars start at 80% but the reader assumes they start at zero, differences can appear much larger. Use zero for bars encoding full rates or amounts. To inspect a small difference, a dot plot can use a narrower, clearly labeled position axis because the dots do not encode length. When comparing panels, align domains for the same measure unless separate scales are clearly disclosed and serve a different question.",
              "Cột biểu diễn độ lớn bằng độ dài tính từ một mốc. Nếu trục tỷ lệ bắt đầu ở 80% nhưng người đọc tưởng bắt đầu ở 0, chênh lệch dễ có vẻ lớn hơn. Dùng mốc 0 cho cột biểu diễn toàn bộ tỷ lệ hay số tiền. Để nhìn chênh lệch nhỏ, biểu đồ điểm có thể dùng trục hẹp ghi rõ vì điểm biểu diễn vị trí, không phải độ dài. Khi so các hình nhỏ cùng chỉ tiêu, giữ chung khoảng trục, trừ khi có mục đích khác và ghi rõ từng thang.",
            ),
          ],
        ],
      },
      {
        key: "color-and-readable-labels",
        after: "choose-a-position-scale",
        title: p(
          "Use color for a purpose and keep labels readable",
          "Dùng màu đúng mục đích và giữ nhãn dễ đọc",
        ),
        passage: ["Wilke Chapter 4: color scales", topic("color-basics")],
        focus: p(
          "Separate colors for groups, ordered values, and emphasis.",
          "Phân biệt màu để nhận nhóm, thể hiện thứ tự giá trị và làm nổi bật.",
        ),
        companion: {
          passage: [
            "Wilke Chapter 19: common pitfalls of color",
            topic("color-pitfalls"),
          ],
          focus: p(
            "Check whether the conclusion survives when color alone is unavailable.",
            "Kiểm tra người đọc còn hiểu kết luận khi không phân biệt được màu hay không.",
          ),
        },
        theory: [
          [
            p(
              "Choose qualitative, sequential, or diverging color deliberately",
              "Chọn bảng màu phân nhóm, tuần tự hoặc phân kỳ có chủ đích",
            ),
            p(
              "Use distinct hues to identify unordered categories. Use a sequential lightness scale for ordered values from low to high, with a linked legend. Use a diverging scheme when a meaningful midpoint splits two directions, such as percentage points above or below a target. A midpoint should come from the task, not automatically from the center of the observed range. If the job is only to highlight one branch, a neutral baseline and one accent usually communicate more directly than one color per bar.",
              "Dùng các màu phân biệt để nhận diện nhóm không có thứ tự. Dùng dải đậm nhạt tuần tự cho đại lượng từ thấp đến cao, kèm chú giải. Dùng màu phân kỳ nếu có mốc giữa có ý nghĩa, như số điểm phần trăm cao hơn hay thấp hơn mục tiêu. Mốc giữa lấy từ câu hỏi phân tích, không tự lấy trung điểm của khoảng quan sát. Nếu chỉ cần làm nổi một chi nhánh, màu trung tính và một màu nhấn thường dễ hiểu hơn mỗi cột một màu.",
            ),
          ],
          [
            p(
              "The chart must still work without its colors",
              "Biểu đồ vẫn phải đọc được khi không dựa vào màu",
            ),
            p(
              "Use labels on categories, shape or line styles for multiple series, and explicit units and dates. Put numerical values in a nearby table, a readable text alternative, or both. Make the target understandable by text and line style as well as color. A title should name the measured outcome and time period; a caption should state the source and a consequential limitation. Do not call a descriptive rate a trend or intervention effect without a design that supports it.",
              "Gắn nhãn cho từng nhóm; nếu có nhiều chuỗi thì thêm hình dạng hoặc kiểu đường, ghi rõ đơn vị và thời gian. Đặt số liệu trong bảng gần hình hoặc phần mô tả chữ dễ đọc. Dùng chữ và kiểu đường để nhận ra mốc mục tiêu, không chỉ đổi màu. Tiêu đề nêu chỉ tiêu và kỳ; chú thích nêu nguồn và giới hạn quan trọng. Không gọi tỷ lệ mô tả là xu hướng hay tác động của can thiệp nếu dữ liệu chưa đủ để kết luận.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Three product identifiers happen to be 51, 52, and 91. Which channel would make the products distinguishable without implying numeric distance?",
          "Ba mã sản phẩm là 51, 52 và 91. Dùng cách biểu diễn nào để phân biệt mà không ngụ ý có khoảng cách số học?",
        ),
        p(
          "Treat them as category labels with positions or shapes that carry no distance interpretation. A sequential color scale would suggest that 91 is a larger quantity.",
          "Dùng nhãn phân nhóm với vị trí hoặc hình dạng không mang nghĩa khoảng cách. Thang màu tuần tự sẽ gợi nhầm 91 là đại lượng lớn hơn.",
        ),
      ],
      [
        p(
          "A chart shows complete rates at 88% and 92% with bars starting at 80%. What would you change for a magnitude comparison? What alternative would you use for a close comparison?",
          "Biểu đồ dùng cột bắt đầu ở 80% để vẽ tỷ lệ 88% và 92%. Sửa gì nếu muốn so độ lớn? Dùng gì nếu cần nhìn chênh lệch nhỏ?",
        ),
        p(
          "Start bars at zero for full rates. Use a labeled narrow dot plot for a close comparison, and retain exact values and units in both.",
          "Cho cột bắt đầu ở 0 để so toàn bộ tỷ lệ. Dùng biểu đồ điểm với trục hẹp ghi rõ nếu cần nhìn chênh nhỏ. Cả hai đều cần giá trị và đơn vị chính xác.",
        ),
      ],
      [
        p(
          "One chart encodes deviation around a fixed 90% target. How would you choose the color midpoint and avoid a color-only label?",
          "Biểu đồ biểu diễn lệch so với mục tiêu cố định 90%. Chọn mốc giữa của màu thế nào và làm sao không chỉ dựa vào màu?",
        ),
        p(
          "Use zero deviation, equivalent to 90% on the original scale, as the midpoint. Keep a labeled reference and signed values or a table, so below versus above does not require distinguishing hues.",
          "Lấy độ lệch bằng 0, tương ứng 90% trên thang gốc, làm mốc giữa. Giữ đường tham chiếu có nhãn và giá trị có dấu hoặc bảng số liệu, để người đọc không cần phân biệt màu mới biết dưới hay trên ngưỡng.",
        ),
      ],
    ],
    reviewLinks: [
      [
        "Wilke Chapter 5: choose a chart by analytical task",
        topic("directory-of-visualizations"),
      ],
    ],
    practiceSource: p(
      "After trying the checks, use this open chart directory to look up alternatives by task.",
      "Sau khi tự trả lời, dùng danh mục mở để tìm loại biểu đồ khác phù hợp với câu hỏi.",
    ),
  },
  p(
    "Encodings, scales, and honest comparisons",
    "Cách biểu diễn, thang đo và so sánh không gây hiểu nhầm",
  ),
  [
    p(
      "Identify what a row and a mark represent and match visual channels to variable types.",
      "Xác định mỗi dòng và mỗi dấu vẽ đại diện cho gì, rồi chọn cách biểu diễn đúng với loại biến.",
    ),
    p(
      "Distinguish a zero-based length comparison from a labeled position comparison on a narrow scale.",
      "Phân biệt so độ dài từ mốc 0 với so vị trí trên trục hẹp có nhãn.",
    ),
    p(
      "Choose a color scale deliberately and show exact rates without depending on color alone.",
      "Chọn thang màu có chủ đích và trình bày tỷ lệ chính xác mà không chỉ dựa vào màu.",
    ),
  ],
  {
    key: "audit-a-cropped-chart",
    title: p(
      "Audit and rebuild a branch service chart",
      "Kiểm tra và vẽ lại biểu đồ dịch vụ theo chi nhánh",
    ),
    body: p(workshopBody(0), workshopBody(1)),
    minutes: 32,
  },
);
