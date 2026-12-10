import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles } from "./contract";

const runtime =
  "python -m pip install pandas==2.2.3 matplotlib==3.11.2 notebook ipykernel";
const deltas = b(
  `| Week | Day coverage | Night coverage | Night on time among measured |
| ---: | ---: | ---: | ---: |
| 1 | 6/6 | 4/6 | 3/4 |
| 2 | 6/6 | 4/6 | 1/4 |
| 3 | 5/6 | 1/6 | 1/1 |
| 4 | 5/6 | 4/6 | 1/4 |`,
  `| Tuần | Ca ngày có số đo | Ca đêm có số đo | Ca đêm đúng hẹn trong nhóm có số đo |
| ---: | ---: | ---: | ---: |
| 1 | 6/6 | 4/6 | 3/4 |
| 2 | 6/6 | 4/6 | 1/4 |
| 3 | 5/6 | 1/6 | 1/1 |
| 4 | 5/6 | 4/6 | 1/4 |`,
);

export const readingNotebook = note(
  "notebook-check-scan-coverage",
  b(
    "Investigate a scan outage in a notebook",
    "Dùng notebook để tìm tuần thiếu dữ liệu quét",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A dispatcher sees a sudden improvement in DELTA's night-shift delivery rate. Before proposing staffing changes, compare the share of orders that have a measurement, and look at the change over time. The manifest is the sampling frame: even shipments without scans can be selected for manual verification.",
          "Người điều phối thấy tỷ lệ đúng hẹn ca đêm tại DELTA tăng đột ngột. Trước khi đề xuất đổi nhân sự, hãy so tỷ lệ đơn có số đo và xem nó thay đổi thế nào qua các tuần. Lấy mẫu từ danh sách điều phối để cả đơn không có lượt quét cũng có thể được chọn xác minh.",
        )[lang],
        method: b(
          `Download the [four-week manifest](${courseFiles}/dispatch-weeks.csv), [audit routines](${courseFiles}/dispatch-audit.py) and [Jupyter notebook](${courseFiles}/dispatch-exploration.ipynb) into the same folder. Run \`${runtime}\` in an isolated Python 3.12 environment. Launch **Jupyter Notebook** for that environment in Anaconda Navigator, or run \`jupyter notebook\` from the activated environment. Open the notebook with that environment's kernel, restart the kernel and run all cells. There are 144 original synthetic shipments, one per row. The dataset includes week, hub, shift, service, promised hours and elapsed hours; a blank duration is not zero or late.`,
          `Tải [danh sách bốn tuần](${courseFiles}/dispatch-weeks.csv), [mã đối chiếu](${courseFiles}/dispatch-audit.py) và [notebook Jupyter](${courseFiles}/dispatch-exploration.ipynb) vào cùng thư mục. Chạy \`${runtime}\` trong một môi trường riêng dùng Python 3.12. Mở **Jupyter Notebook** cho môi trường đó trong Anaconda Navigator, hoặc kích hoạt môi trường rồi chạy \`jupyter notebook\`. Mở tệp bằng kernel của môi trường này, khởi động lại kernel rồi chạy mọi ô từ đầu. Có 144 vận đơn giả lập, mỗi dòng một đơn. Tệp ghi tuần, điểm, ca, dịch vụ, thời gian cam kết và thời gian thực tế, tính bằng giờ. Thời gian để trống không phải 0 và không chứng minh giao trễ.`,
        )[lang],
        worked: [
          b(
            "The notebook verifies IDs, groups by hub, week and shift, then plots two weekly series with different denominators. An ordered line chart is useful for diagnosing a particular week. It does not show the distribution of individual delays. Read the denominators alongside the lines:",
            "Notebook kiểm tra mã, nhóm theo điểm, tuần và ca rồi vẽ hai chuỗi theo tuần dùng hai mẫu số khác nhau. Biểu đồ đường phù hợp để khoanh tuần bất thường, nhưng không cho thấy phân bố thời gian trễ của từng đơn. Hãy đọc cả mẫu số bên cạnh đường biểu diễn:",
          )[lang],
          deltas[lang],
          b(
            "The night-shift rate increases in week 3 while coverage falls sharply. Only shipment 0084 supplies the week-three night rate. Treat the jump as a reporting issue to investigate, not proof that operations improved. At seed 22, the manifest sample selects 0084 from the measured group and 0080 and 0083 from the five without measurements.",
            "Ca đêm tuần 3 có tỷ lệ đúng hẹn quan sát cao hơn trong khi tỷ lệ có số đo giảm mạnh. Chỉ đơn 0084 tạo nên tỷ lệ đúng hẹn đêm tuần 3. Hãy kiểm tra vấn đề ghi nhận này, đừng coi đó là bằng chứng vận hành tốt hơn. Với hạt giống 22, mẫu lấy đơn 0084 trong nhóm có số đo và chọn 0080, 0083 trong năm đơn còn thiếu.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Use another question to choose another chart",
          "Câu hỏi khác cần dạng biểu đồ khác",
        ),
        variation: b(
          "For differences between shifts in week 3 only, a labeled bar chart of coverage by hub makes the comparison direct. To investigate whether one unusually late parcel drives a mean, examine measured signed gaps with a dot plot or histogram and label how many parcels are missing. Do not use a time-series line through unordered hub names or fill gaps with fabricated zeros.",
          "Nếu chỉ so các ca trong tuần 3, dùng biểu đồ cột ghi rõ tỷ lệ có số đo ở từng điểm. Nếu nghi một đơn trễ bất thường kéo trung bình lên, dùng biểu đồ điểm hoặc biểu đồ phân bố của chênh lệch có dấu; ghi thêm bao nhiêu đơn thiếu số đo. Không vẽ đường thời gian qua tên các điểm không có thứ tự, cũng không tự điền 0 vào ô thiếu.",
        )[lang],
        practice: [
          b(
            "Change the follow-up scope to DELTA week 2 night. Predict how many IDs each stratum should contribute. Then change only the seed. Verify that the denominator table is unchanged and decide which independent record could resolve a missing outcome.",
            "Đổi phạm vi xác minh sang DELTA tuần 2 ca đêm. Dự đoán mỗi nhóm góp bao nhiêu mã. Sau đó chỉ đổi hạt giống ngẫu nhiên. Xác minh bảng mẫu số không đổi và chọn một nguồn độc lập có thể xác định kết quả còn thiếu.",
          ),
          b(
            "There are four measured and two unmeasured orders, so sample two from each. The IDs may change with the seed, but the sizes and counts do not. A recipient confirmation or a separate dispatch proof can establish elapsed time if it records the necessary times. Sampling both strata helps diagnosis but does not make the two strata equally common.",
            "Có bốn đơn đo được và hai đơn thiếu số đo, nên lấy hai đơn từ mỗi nhóm. Đổi hạt giống có thể đổi mã được chọn nhưng không đổi số đếm và cỡ mẫu. Xác nhận của người nhận hoặc chứng từ giao hàng độc lập có thể giúp tính thời gian nếu ghi đủ mốc giờ. Lấy cả hai nhóm giúp tìm lỗi, không có nghĩa hai nhóm phổ biến như nhau.",
          ),
        ],
        further: b(
          "Source: [pandas GroupBy](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.DataFrame.groupby.html). Review how named grouping columns identify the aggregation grain.",
          "Source (tiếng Anh): [GroupBy trong pandas](https://pandas.pydata.org/pandas-docs/version/2.2/reference/api/pandas.DataFrame.groupby.html). Xem các cột nhóm xác định mỗi dòng kết quả như thế nào.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which sampling frame can include all six DELTA night dispatches in week 3?",
    "Danh sách lấy mẫu nào có thể chứa đủ sáu đơn DELTA tuần 3 ca đêm?",
  ),
  [
    b(
      "The full dispatch manifest for that hub, week and shift.",
      "Danh sách điều phối đầy đủ của đúng điểm, tuần và ca.",
    ),
    b(
      "Only week 3 night shipments with measured durations.",
      "Chỉ các đơn ca đêm tuần 3 có thời gian thực tế.",
    ),
    b("Only the orders drawn from week 2.", "Chỉ các đơn đã lấy mẫu ở tuần 2."),
  ],
  { correct: 0, minutes: 40 },
);

export const readingNotebookToScript = note(
  "compare-notebook-and-command-line",
  b(
    "Reproduce notebook results without notebook state",
    "Tái lập kết quả mà không phụ thuộc trạng thái notebook",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A notebook cell can appear to work because it reads a variable left by an earlier run. Moving the data loading, summaries and sampling into functions gives the notebook and the command line the same logic. A fresh process then tests whether the report actually depends only on documented inputs.",
          "Một ô notebook có thể chạy được chỉ vì một biến vẫn còn từ lần trước. Đưa phần đọc dữ liệu, tổng hợp và lấy mẫu vào các hàm giúp notebook và lệnh chạy ngoài dùng cùng logic. Chạy trong tiến trình mới để kiểm tra báo cáo có thực sự chỉ phụ thuộc vào đầu vào đã ghi hay không.",
        )[lang],
        method: b(
          `Put [dispatch-weeks.csv](${courseFiles}/dispatch-weeks.csv) and [dispatch-audit.py](${courseFiles}/dispatch-audit.py) together. In an isolated Python 3.12 environment install \`pandas==2.2.3\` and \`matplotlib==3.11.2\` with pip. From that folder run \`python dispatch-audit.py dispatch-weeks.csv run-a\`, then repeat with \`run-b\`. Both output folders must be new. No notebook or Spark installation is required here.`,
          `Đặt [dispatch-weeks.csv](${courseFiles}/dispatch-weeks.csv) và [dispatch-audit.py](${courseFiles}/dispatch-audit.py) cùng thư mục. Dùng pip cài \`pandas==2.2.3\` và \`matplotlib==3.11.2\` trong môi trường riêng Python 3.12. Từ thư mục đó chạy \`python dispatch-audit.py dispatch-weeks.csv run-a\`, rồi thay bằng \`run-b\` và chạy lại. Hai thư mục kết quả phải chưa tồn tại. Bài này không cần cài notebook hay Spark.`,
        )[lang],
        worked: b(
          "Compare summary.csv and followup.csv as tables, and use run.json to confirm the same input fingerprint, scope, seed and package versions. DELTA week 3 night has six orders, one measured and one confirmed on time. The follow-up file lists three distinct IDs. Use the diagnostic.png chart to explain why that perfect rate has a denominator of one. The script accepts an input path and a new output directory, so an old chart cannot silently masquerade as this run.",
          "Đối chiếu hai bảng summary.csv và followup.csv, rồi xem run.json để xác nhận dấu vân tay đầu vào, phạm vi, hạt giống và phiên bản thư viện giống nhau. DELTA tuần 3 ca đêm có sáu đơn, một đơn đo được và một đơn đúng hẹn. Tệp lấy mẫu có ba mã khác nhau. Dùng diagnostic.png giải thích vì sao tỷ lệ 100% có mẫu số chỉ là một đơn. Mã nhận đường dẫn đầu vào và thư mục xuất mới, nên không thể âm thầm dùng lại biểu đồ cũ như kết quả lần này.",
        )[lang],
        variationHeading: b(
          "Test an input revision separately",
          "Kiểm tra riêng một thay đổi đầu vào",
        ),
        variation: b(
          "If a source export renames elapsed_hours, the expected schema check fails before any group is published. This is different from receiving the expected column with some blank values. Document the migration and explicitly map an approved new column name; do not treat schema changes as missing data to be filled.",
          "Nếu bản xuất đổi tên elapsed_hours, kiểm tra lược đồ không đạt trước khi công bố bảng nhóm. Việc này khác với vẫn có đúng cột nhưng một số ô trống. Ghi lại thay đổi và ánh xạ rõ tên cột mới đã được duyệt; đừng coi thay đổi lược đồ là dữ liệu thiếu rồi tự điền.",
        )[lang],
        practice: [
          b(
            "Run again with a new folder and --seed 23; compare summary.csv, followup.csv and run.json. Next, copy the input, reorder its data rows without changing any values, and rerun with the original seed. Identify which files reveal that difference.",
            "Chạy trong thư mục mới với --seed 23; so summary.csv, followup.csv và run.json. Sau đó sao chép đầu vào, đảo thứ tự các dòng nhưng giữ nguyên giá trị và chạy lại với hạt giống gốc. Tệp nào cho thấy sự khác biệt?",
          ),
          b(
            "Changing the seed does not change the grouped counts but may change the sample IDs and changes the run record. Reordering the source changes its fingerprint; explicit sorting by group and before sampling keeps the logical tables stable on this fixture. Equal outputs are useful, but they cannot prove the input bytes were identical.",
            "Đổi hạt giống không làm đổi số nhóm nhưng có thể đổi mã mẫu và sẽ đổi bản ghi lần chạy. Đổi thứ tự dòng làm đổi dấu vân tay đầu vào; sắp nhóm và sắp trước lúc lấy mẫu giúp hai bảng giữ nguyên trên bộ dữ liệu này. Kết quả giống nhau là dấu hiệu hữu ích, nhưng không chứng minh các byte đầu vào giống hệt.",
          ),
        ],
        further: b(
          "Source: [Running notebook code in order with NBClient](https://nbclient.readthedocs.io/en/latest/client.html). This is an optional automation reference; the command-line lab does not use NBClient.",
          "Source (tiếng Anh): [Chạy lần lượt các ô notebook với NBClient](https://nbclient.readthedocs.io/en/latest/client.html). Đây là tài liệu tự động hóa tham khảo; bài chạy lệnh không dùng NBClient.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "A seed change leaves the summary unchanged. What do you need to record to reproduce the follow-up selection?",
    "Đổi hạt giống nhưng bảng tổng hợp không đổi. Cần ghi gì để tái lập mẫu xác minh?",
  ),
  [
    b(
      "The input snapshot, scope, sample rule and seed.",
      "Bản dữ liệu đầu vào, phạm vi, quy tắc lấy mẫu và hạt giống.",
    ),
    b("Only the counts in summary.csv.", "Chỉ các số đếm trong summary.csv."),
    b(
      "Only the name of the analyst who ran the notebook.",
      "Chỉ tên người chạy notebook.",
    ),
  ],
  { correct: 0, minutes: 33 },
);
