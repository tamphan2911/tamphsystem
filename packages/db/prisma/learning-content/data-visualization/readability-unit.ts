import { p } from "../textbook-path/model";
import {
  capstoneId,
  overlapFigureId,
  readabilityKey,
} from "./readability-data";
import { visualBook, visualMaterials, visualUnit } from "./model";

const chapter = (name: string) => visualBook.url + name + ".html";
const overlap = chapter("overlapping-points");
const coding = chapter("redundant-coding");
const caption = chapter("figure-titles-captions");
const report = chapter("telling-a-story");
const title = p(
  "Readable charts and evidence",
  "Biểu đồ dễ đọc và kết luận có căn cứ",
);

function workshop(lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  return [
    p(
      `## Make repeated observations visible\n\nDownload the [calibration CSV](${visualMaterials}/caption-calibration.csv) and the [starter notebook](${visualMaterials}/readability-starter-${locale}.ipynb). Open them together in Jupyter Notebook with Python and Matplotlib. Each row is a fictional recorded wait; equal wait times can represent separate requests.`,
      `## Hiển thị đủ các quan sát trùng giá trị\n\nTải [CSV luyện tập](${visualMaterials}/caption-calibration.csv) và [notebook khởi đầu](${visualMaterials}/readability-starter-${locale}.ipynb) vào cùng thư mục. Mở bằng Jupyter Notebook, dùng Python có Matplotlib. Mỗi dòng là thời gian chờ giả lập của một yêu cầu; nhiều yêu cầu có thể chờ cùng số phút.`,
    )[lang],
    p(
      "1. Inspect the ordinary strip charts. Count how many observations appear to share a position. Repair the marked function so equal recorded waits in one channel stack vertically rather than overlap. Keep their exact x positions.\n2. Run both the color and grayscale versions. Check that both use the same scales and that channel labels and marker shapes still identify the groups. Use the printed frequency table to confirm every plotted observation.\n3. Explain what the vertical position means. Write a title and caption with the dataset source, unit, counts and one limitation. Add a desk wait of 5 minutes on a copy; verify that the desk now has four such observations and the online group is unchanged.",
      "1. Quan sát hai ô điểm chưa sửa. Xem ở đâu nhiều lượt có thể trùng vị trí. Sửa hàm đã đánh dấu để các lượt cùng số phút trong một kênh xếp chồng theo chiều dọc. Giữ đúng vị trí trên trục x.\n2. Chạy bản màu và bản xám. Kiểm tra hai bản dùng chung thang trục, vẫn nhận ra kênh qua tên ô và hình dạng điểm. Dùng bảng tần số in ra để đối chiếu đủ các quan sát.\n3. Giải thích vị trí theo chiều dọc biểu thị gì. Viết tiêu đề và chú thích có nguồn dữ liệu, đơn vị, số lượt và một giới hạn. Thêm một lượt tại quầy chờ 5 phút vào bản sao; kiểm tra tại quầy nay có bốn lượt ở mốc này và trực tuyến không đổi.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked notebook](${visualMaterials}/readability-solution-${locale}.ipynb). Before stacking, each channel has only four distinct x positions, despite having seven and eight requests. The repair retains all 15 observations. Desk has three at 5 minutes; online has one at 5 and three at 10. Adding another 5-minute desk wait raises that stack to four. A non-causal caption can describe the observed frequencies in the sample; neither panel estimates how often those waits occur for all customers.`,
      `[Notebook lời giải](${visualMaterials}/readability-solution-${locale}.ipynb). Trước khi xếp chồng, mỗi kênh chỉ có bốn vị trí x dù có bảy và tám lượt. Cách sửa giữ đủ 15 quan sát. Tại quầy có ba lượt ở 5 phút; trực tuyến có một lượt ở 5 phút và ba lượt ở 10 phút. Thêm một lượt tại quầy chờ 5 phút làm chồng tại đó cao đến bốn. Chú thích có thể mô tả tần số trong mẫu, nhưng hai hình không cho biết mức độ thường gặp của các thời gian chờ này trong toàn bộ khách hàng.`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const readabilityUnit = visualUnit(
  {
    moduleId: readabilityKey,
    introKey: "introduction",
    coreKeys: [],
    bookRange: p(
      "Fundamentals of Data Visualization, Chapters 18–20, 22–23, 28–29: overlapping marks, accessible encodings, captions, and communication.",
      "Fundamentals of Data Visualization, chương 18–20, 22–23, 28–29: điểm chồng, cách biểu diễn dễ đọc, chú thích và trình bày kết quả.",
    ),
    map: p(
      "First preserve observations and categories. Then add enough context to verify what the chart shows. Finally, decide what claim the evidence supports and what needs another dataset or study.",
      "Trước tiên giữ đủ quan sát và nhóm dữ liệu. Sau đó thêm ngữ cảnh để người đọc kiểm tra nội dung biểu đồ. Cuối cùng, xác định kết luận nào có căn cứ và câu hỏi nào cần dữ liệu hoặc nghiên cứu khác.",
    ),
    concepts: [
      {
        key: "overlap-and-color",
        after: "introduction",
        title: p(
          "Reveal overlaps and keep categories readable",
          "Làm rõ điểm chồng và giữ các nhóm dễ phân biệt",
        ),
        passage: ["Wilke Chapter 18: overlapping points", overlap],
        focus: p(
          "Compare transparency, jitter, and binned counts. Identify which approach reveals exact multiplicity.",
          "So độ trong suốt, dịch nhẹ điểm và đếm theo lớp. Xem cách nào cho biết chính xác bao nhiêu điểm trùng.",
        ),
        companion: {
          passage: ["Wilke Chapter 20: redundant coding", coding],
          focus: p(
            "Check how shapes and line styles preserve group meaning in grayscale.",
            "Xem hình dạng điểm và kiểu nét giữ ý nghĩa nhóm thế nào trong bản xám.",
          ),
        },
        theory: [
          [
            p(
              "A visible point may represent many records",
              "Một điểm nhìn thấy có thể che nhiều quan sát",
            ),
            p(
              "Overplotting occurs when marks cover one another. Transparency can hint at density, but a dark patch is not an exact count. A small jitter can reveal repeated values but changes apparent positions; use it only as a display aid, disclose it and do not use jittered coordinates for calculations. For a small set of rounded times, stacking at the exact recorded value or reporting a frequency table preserves the minutes and reveals multiplicity.",
              "Điểm bị chồng khi ký hiệu này che ký hiệu khác. Độ trong suốt có thể gợi nơi tập trung nhiều điểm, nhưng vùng đậm không cho biết số lượng chính xác. Dịch nhẹ các điểm có thể làm lộ giá trị trùng nhưng làm đổi vị trí nhìn thấy; chỉ dùng để hỗ trợ hiển thị, ghi rõ và không dùng tọa độ đã dịch để tính toán. Với ít thời gian được ghi theo phút nguyên, xếp chồng tại đúng giá trị hoặc dùng bảng tần số sẽ giữ số phút và cho thấy số lượt.",
            ),
          ],
          [
            p(
              "Do not leave color as the only way to read a category",
              "Không dùng màu làm dấu hiệu duy nhất để nhận biết nhóm",
            ),
            p(
              `Redundant encoding sends the same category signal through more than one visual channel. Combine color with labels, shapes, line styles or panels. Check the chart at its likely display size and in grayscale, then provide an exact-value alternative. In this example the two small panels also prevent one channel from covering the other.\n\n::reading-figure ${overlapFigureId}`,
              `Biểu diễn bổ sung dùng nhiều dấu hiệu thị giác cho cùng một thông tin về nhóm. Kết hợp màu với nhãn, hình dạng, kiểu nét hoặc các ô riêng. Kiểm tra ở kích thước dự kiến và ở bản xám, rồi cung cấp cách đọc số liệu chính xác. Trong ví dụ này, hai ô riêng còn giúp các điểm của kênh này không che điểm của kênh kia.\n\n::reading-figure ${overlapFigureId}`,
            ),
          ],
        ],
      },
      {
        key: "labels-and-alternatives",
        after: "overlap-and-color",
        title: p(
          "Write captions and exact-value alternatives",
          "Viết chú thích và cung cấp số liệu để đối chiếu",
        ),
        passage: ["Wilke Chapter 22: titles, captions and tables", caption],
        focus: p(
          "Compare captions intended for a report with a figure intended to travel alone.",
          "So chú thích của hình trong báo cáo với hình cần đọc được khi đứng riêng.",
        ),
        companion: {
          passage: [
            "Wilke Chapter 23: balance data and context",
            chapter("balance-data-context"),
          ],
          focus: p(
            "Identify reference lines and labels that help, rather than obscure, the comparison.",
            "Tìm đường tham chiếu và nhãn giúp làm rõ phép so sánh thay vì che lấp dữ liệu.",
          ),
        },
        theory: [
          [
            p(
              "Separate title, method and interpretation",
              "Tách tiêu đề, cách tính và diễn giải",
            ),
            p(
              "A title names the measure and comparison or states a supported takeaway. A caption can define the observation, source, period and units. Where results depend on a denominator, base date, missing rule, or interval method, name it. A visual reference such as zero for magnitude bars or 100 for a relative index is useful context; decoration that competes with the marks is not.",
              "Tiêu đề nêu chỉ tiêu và đối tượng so sánh, hoặc nêu một kết luận có căn cứ. Chú thích có thể ghi đơn vị quan sát, nguồn, thời kỳ và đơn vị đo. Nếu kết quả phụ thuộc mẫu số, kỳ gốc, quy tắc xử lý dữ liệu thiếu hoặc cách lập khoảng, hãy nói rõ. Mốc 0 của cột biểu diễn số lượng hay mốc 100 của chỉ số tương đối giúp người đọc đối chiếu; chi tiết trang trí lấn át dữ liệu thì không.",
            ),
          ],
          [
            p(
              "Offer an alternative without the graphic",
              "Cho phép hiểu kết quả mà không cần nhìn hình",
            ),
            p(
              "A short text alternative states the main relationship or contrast. An accessible table gives the exact values, units, row scope and missing-value labels. Avoid color-only annotations and do not rely on a dense caption to replace a table with many values. Check both the narrative and the table against the unrounded calculations.",
              "Mô tả ngắn bằng chữ nêu mối liên hệ hoặc chênh lệch chính. Bảng dễ tiếp cận cho biết trị số, đơn vị, phạm vi từng dòng và nhãn cho ô thiếu. Tránh chú thích chỉ dựa vào màu; cũng không dùng một đoạn chữ dày để thay cho bảng có nhiều số. Đối chiếu cả phần diễn giải và bảng với kết quả trước khi làm tròn.",
            ),
          ],
        ],
      },
      {
        key: "evidence-and-handoff",
        after: "labels-and-alternatives",
        title: p(
          "Keep the message within the evidence",
          "Giữ kết luận trong giới hạn của bằng chứng",
        ),
        passage: ["Wilke Chapter 29: communicating a finding", report],
        companion: {
          passage: [
            "Wilke Chapter 28: reproducible figures",
            chapter("choosing-visualization-software"),
          ],
          focus: p(
            "Distinguish recreating the reported values from recreating the exact pixels.",
            "Phân biệt tái tạo số liệu đã báo với việc tạo lại hình giống từng điểm ảnh.",
          ),
        },
        focus: p(
          "Find how a sequence of figures can develop one defensible point without hiding inconvenient observations.",
          "Xem một chuỗi hình có thể làm rõ một phát hiện có căn cứ mà không giấu các quan sát bất lợi như thế nào.",
        ),
        theory: [
          [
            p(
              "Distinguish a descriptive result from a decision",
              "Phân biệt kết quả mô tả với quyết định",
            ),
            p(
              "A descriptive claim can compare recorded groups, periods or thresholds. A causal claim needs a credible comparison of what would have happened without the change. A recommendation also needs a decision criterion, such as service cost or risk. Show the evidence leading to each conclusion and identify what is missing. Export figures with a readable caption and keep code, inputs, and checks so someone else can regenerate the same result.",
              "Kết luận mô tả có thể so các nhóm, kỳ hoặc ngưỡng đã quan sát. Kết luận nhân quả cần một cách so đáng tin cậy với tình huống không có thay đổi. Đề xuất hành động còn cần tiêu chí quyết định, chẳng hạn chi phí hoặc rủi ro dịch vụ. Cho thấy bằng chứng dẫn đến kết luận và chỉ rõ còn thiếu gì. Xuất hình kèm chú thích rõ ràng, giữ mã, dữ liệu và các bước kiểm tra để người khác có thể tạo lại kết quả.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Can a darker cluster of translucent points be read as an exact count?",
          "Có thể đọc số lượt chính xác từ một cụm điểm bán trong suốt đậm hơn không?",
        ),
        p(
          "No. Use an exact frequency table or separate repeated marks with stacking.",
          "Không. Hãy dùng bảng tần số chính xác hoặc xếp chồng các điểm trùng để nhìn từng điểm.",
        ),
      ],
      [
        p(
          "Two lines in an export differ only by color. How can you preserve their distinction?",
          "Hai đường trong hình xuất ra chỉ khác màu. Làm sao giữ được sự phân biệt?",
        ),
        p(
          "Use labeled lines, different styles or shapes, or separate labeled panels. Check the grayscale export.",
          "Dùng nhãn tên, kiểu nét hoặc hình dạng khác nhau, hoặc chia ô có nhãn. Kiểm tra bản xám.",
        ),
      ],
      [
        p(
          "What belongs in a caption for a percentage of eligible requests?",
          "Chú thích cho tỷ lệ phần trăm trên số yêu cầu đủ điều kiện cần ghi gì?",
        ),
        p(
          "Name the numerator, denominator, period, and treatment of missing or unresolved records.",
          "Ghi tử số, mẫu số, kỳ báo cáo và cách tính các lượt thiếu dữ liệu hoặc chưa xử lý xong.",
        ),
      ],
      [
        p(
          "Does a higher recorded completion share prove a new policy worked?",
          "Tỷ lệ hoàn thành đã ghi cao hơn có chứng minh chính sách mới hiệu quả không?",
        ),
        p(
          "No. The chart describes an observed difference. Other changes or selection may explain it; a causal comparison needs a defensible design.",
          "Không. Hình mô tả chênh lệch quan sát được. Các thay đổi khác hoặc cách chọn mẫu có thể giải thích chênh lệch; cần thiết kế so sánh phù hợp để kết luận nhân quả.",
        ),
      ],
    ],
    reviewLinks: [
      ["Wilke Chapter 22: captions and tables", caption],
      ["Wilke Chapter 29: communicating a finding", report],
    ],
    practiceSource: p(
      "Check the title, source, unit and finding as four different parts of a handoff.",
      "Kiểm tra tiêu đề, nguồn, đơn vị và phát hiện như bốn phần riêng khi bàn giao biểu đồ.",
    ),
  },
  title,
  [
    p(
      "Preserve the count behind overlapping marks.",
      "Giữ đủ số quan sát khi các ký hiệu chồng lên nhau.",
    ),
    p(
      "Publish chart meaning in text and exact values in a table.",
      "Trình bày ý nghĩa bằng chữ và đưa trị số chính xác vào bảng.",
    ),
    p(
      "Make defensible descriptive claims and state their limits.",
      "Nêu kết luận mô tả có căn cứ và chỉ rõ giới hạn.",
    ),
  ],
  {
    key: "repair-rounded-waits",
    title: p(
      "Repair a chart of rounded waits",
      "Sửa biểu đồ thời gian chờ làm tròn",
    ),
    body: p(workshop(0), workshop(1)),
    minutes: 40,
  },
);

function project(lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  return [
    p(
      "## Brief\n\nA service manager has circulated three draft claims: one channel is clearly best based on a cropped rate chart; every request is visible in a single strip of wait times; a missing report month can be joined across or set to zero. Audit the claims using a separate fictional quarter. Your job is a reproducible descriptive report, not a staffing recommendation.",
      "## Bối cảnh\n\nQuản lý dịch vụ đưa ra ba nhận định: một kênh rõ ràng tốt nhất dựa trên biểu đồ tỷ lệ cắt trục; mọi yêu cầu đều hiện rõ trên một dải điểm thời gian chờ; tháng thiếu báo cáo có thể nối qua hoặc ghi là 0. Dùng dữ liệu giả lập của một quý khác để kiểm tra. Bạn cần lập báo cáo mô tả có thể tái tạo, không phải đề xuất bố trí nhân sự.",
    )[lang],
    p(
      `## Files and scope\n\nUse the [audit log](${visualMaterials}/quarter-chart-audit.csv) and [capstone notebook](${visualMaterials}/chart-audit-project-${locale}.ipynb). One row is one eligible request from a reported channel-month. The status is as of the end of December 31, 2025, local time. Month refers to the intake cohort, not necessarily the completion month. A blank first-response time is unknown, not zero. Service operations confirmed that online November is unreported, not empty. Do not use the solved calibration exercise as your submission.`,
      `## Tệp và phạm vi\n\nDùng [nhật ký kiểm tra](${visualMaterials}/quarter-chart-audit.csv) và [notebook bài tổng hợp](${visualMaterials}/chart-audit-project-${locale}.ipynb). Mỗi dòng là một yêu cầu đủ điều kiện trong một tháng đã có báo cáo của kênh. Trạng thái được chốt vào cuối ngày 31/12/2025 theo giờ địa phương. Tháng trong tệp là tháng tiếp nhận, không nhất thiết là tháng hoàn thành. Ô thời gian phản hồi đầu tiên để trống nghĩa là chưa biết, không phải 0. Bộ phận vận hành xác nhận kênh trực tuyến thiếu báo cáo tháng 11, không phải không có yêu cầu. Không dùng lời giải bài luyện tập để nộp.`,
    )[lang],
    p(
      "## Required work\n\n1. Build an exact-value summary with on-time, late, open, eligible, recorded waits and missing waits by channel. Compute the on-time share among all eligible rows and explain the cutoff. Show a zero-baseline comparison or a clearly labeled position comparison.\n2. Show the observed wait distributions without hiding ties. Compare the recorded fraction at or below 8 minutes, including exactly 8. State the recorded denominators separately from all eligible requests. Use labels and a visual distinction that survives grayscale.\n3. By intake month, plot how many requests were completed by the cutoff (on-time plus late) on a common scale. Preserve the online November gap. Create an accessible table with month, count and a missing-data label.\n4. Rerun on a copy with one additional December desk request, still open with no recorded wait. Identify what changes in the share and what does not change in either wait or completed-count chart. Do not change the source.\n5. Explain which draft claims were unsupported. For each corrected figure supply a title, units, source, a short text alternative and a limitation. Explain why coverage differences and unresolved cases constrain any claim about channel performance.",
      "## Yêu cầu thực hiện\n\n1. Lập bảng số liệu theo kênh: đúng hạn, trễ hạn, đang mở, đủ điều kiện, có ghi và thiếu thời gian chờ. Tính tỷ lệ đúng hạn trên toàn bộ lượt đủ điều kiện và giải thích thời điểm chốt. Vẽ cột từ mốc 0 hoặc dùng điểm có ghi rõ thang trục.\n2. Thể hiện phân bố thời gian chờ đã ghi mà không giấu các lượt trùng. So tỷ lệ quan sát không quá 8 phút, tính cả đúng 8 phút. Ghi riêng mẫu số có thời gian, không dùng tổng lượt đủ điều kiện. Dùng nhãn và dấu hiệu vẫn phân biệt được trên bản xám.\n3. Theo tháng tiếp nhận, vẽ số lượt đã xử lý xong tính đến ngày chốt (đúng hạn cộng trễ hạn) trên cùng thang. Giữ đoạn thiếu ở tháng 11 trực tuyến. Tạo bảng dễ đọc có tháng, số lượt và nhãn dữ liệu thiếu.\n4. Tính lại trên bản sao sau khi thêm một yêu cầu tại quầy trong tháng 12 còn mở và chưa ghi thời gian chờ. Nêu phần nào của tỷ lệ thay đổi và phần nào của biểu đồ thời gian chờ, số lượt hoàn thành giữ nguyên. Không sửa nguồn.\n5. Giải thích nhận định nào chưa có căn cứ. Với mỗi hình đã sửa, thêm tiêu đề, đơn vị, nguồn, mô tả ngắn bằng chữ và một giới hạn. Nêu vì sao độ bao phủ khác nhau và yêu cầu chưa xử lý xong làm hạn chế kết luận về hiệu quả của kênh.",
    )[lang],
    p(
      "## Submission and marking\n\nSubmit two PDFs: a decision brief with the three corrected figures and accessible tables, and a reproducibility appendix with selectable Python code, output checks and the changed-sample run. Use a descriptive title and document the revision. The instructor scores five criteria out of two points each: denominator and source reconciliation; honest and readable encodings; treatment of ties and missingness; interpretation and limits; reproducible code and scenario check.",
      "## Nộp bài và chấm điểm\n\nNộp hai PDF: báo cáo ngắn có ba hình đã sửa và các bảng số liệu, cùng phụ lục tái tạo có mã Python ở dạng chữ có thể chọn, kết quả đối chiếu và lần chạy thử khi đổi dữ liệu. Đặt tiêu đề rõ nội dung và ghi những gì đã sửa. Giảng viên chấm năm tiêu chí, mỗi tiêu chí hai điểm: mẫu số và đối chiếu nguồn; cách biểu diễn đúng và dễ đọc; xử lý điểm trùng và dữ liệu thiếu; diễn giải và giới hạn; mã tái tạo và kiểm tra tình huống thay đổi.",
    )[lang],
  ].join("\n\n");
}

export const chartAuditCapstone = {
  id: capstoneId,
  type: "PROJECT" as const,
  estimatedMinutes: 100,
  title: "Capstone: Audit three service charts",
  titleVi: "Bài tổng hợp: Kiểm tra ba biểu đồ dịch vụ",
  content: project(0),
  contentVi: project(1),
};
