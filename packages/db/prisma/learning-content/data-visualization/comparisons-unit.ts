import { p } from "../textbook-path/model";
import {
  byBranch,
  comparisonsKey,
  compositionFigureId,
  rankingsFigureId,
  serviceMix,
} from "./comparisons-data";
import { visualBook, visualMaterials, visualUnit } from "./model";

const chapter = (slug: string, anchor = "") =>
  `${visualBook.url}${slug}.html${anchor}`;

const inputRows = (lang: 0 | 1) =>
  [
    lang
      ? "| Chi nhánh | Kênh | Đúng hạn | Hoàn tất trễ | Chưa hoàn tất |"
      : "| Branch | Channel | On time | Completed late | Still open |",
    "| --- | --- | ---: | ---: | ---: |",
    ...serviceMix.map(
      ({ branch, channel, on_time, late, open }) =>
        `| ${branch} | ${lang ? (channel === "desk" ? "Tại quầy" : "Trực tuyến") : channel === "desk" ? "Desk" : "Online"} | ${on_time} | ${late} | ${open} |`,
    ),
  ].join("\n");

function workshop(lang: 0 | 1) {
  const locale = lang === 0 ? "en" : "vi";
  return [
    p(
      "## Explain the workload, the outcome mix, and the within-channel rates",
      "## Giải thích khối lượng, cơ cấu kết quả và tỷ lệ theo từng kênh",
    )[lang],
    p(
      "This expands the previous fictional branch-week into branch by intake channel. Every eligible request had a deadline in the same week. At the review snapshot, exactly one outcome applies: completed by its deadline, completed after it, or not yet completed. Counts are requests, not customers or minutes. Both intake channels cover the same deadline cohort and snapshot.",
      "Bài này tách số liệu tuần giả lập ở chương trước theo chi nhánh và kênh tiếp nhận. Mọi yêu cầu được tính đều đến hạn trong cùng một tuần. Tại lúc chốt số liệu, mỗi yêu cầu có đúng một kết quả: xong đúng hạn, xong sau hạn hoặc chưa xong. Đơn vị là lượt yêu cầu, không phải số khách hay số phút. Hai kênh dùng cùng tuần đến hạn và cùng mốc chốt.",
    )[lang],
    inputRows(lang),
    `::reading-figure ${compositionFigureId}`,
    p(
      `Download the [branch-by-channel CSV](${visualMaterials}/branch-channel-week.csv) and [Jupyter starter](${visualMaterials}/comparisons-starter-${locale}.ipynb) to the same folder. Use Jupyter Notebook with a Python kernel that has matplotlib. Run the preparation cells, complete the marked function, and rerun the checks and charts. No extra files are needed.`,
      `Tải [CSV theo chi nhánh và kênh](${visualMaterials}/branch-channel-week.csv) và [notebook khởi đầu](${visualMaterials}/comparisons-starter-${locale}.ipynb) vào cùng thư mục. Mở bằng Jupyter Notebook và chọn kernel Python có matplotlib. Chạy các ô chuẩn bị, hoàn thành hàm đã đánh dấu, rồi chạy lại ô kiểm và các hình. Không cần tệp nào khác.`,
    )[lang],
    p(
      "1. Sum outcomes within each branch. Calculate its on-time rate using all its eligible requests. Produce a ranked count chart and a dot comparison of rates; note that sorting by count is not the same as sorting by rate.\n2. Check that all mutually exclusive outcome shares in each nonempty branch sum to 100%. Show a 100% stack for composition and label each branch's count. Compare A and B's late outcomes using both counts and shares.\n3. Compare A and B overall and within each channel, showing exact numerators and denominators. Explain how the channel mix changes the overall ranking without claiming that one branch's staff caused the difference.\n4. In the notebook's check, add two open requests to branch B's online row on a copy. Predict the new branch and network rates and whether B or C ranks higher overall. Do not edit the CSV.",
      "1. Cộng các kết quả trong từng chi nhánh. Tính tỷ lệ đúng hạn trên toàn bộ yêu cầu đến hạn của chi nhánh. Vẽ cột xếp theo số lượt và biểu đồ điểm theo tỷ lệ; ghi nhận thứ tự ở hai hình có giống nhau không.\n2. Kiểm tra các nhóm kết quả không trùng nhau cộng thành 100% ở từng chi nhánh có dữ liệu. Vẽ cột chồng 100% để đọc cơ cấu và ghi số lượt của từng chi nhánh. So kết quả hoàn tất trễ của A và B bằng cả số lượt lẫn tỷ trọng.\n3. So A với B trên toàn chi nhánh và trong từng kênh; ghi rõ tử số và mẫu số. Giải thích cơ cấu kênh làm đổi thứ tự tổng thể ra sao, không kết luận nhân viên chi nhánh nào gây ra chênh lệch.\n4. Trong ô kiểm, thêm hai yêu cầu chưa hoàn tất vào kênh trực tuyến của B trên bản sao. Dự đoán tỷ lệ mới của B và toàn mạng, rồi xem B hay C xếp cao hơn. Không sửa CSV gốc.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked notebook](${visualMaterials}/comparisons-solution-${locale}.ipynb). Workload ranks A (400), C (200), B (100); on-time rates rank B (92/100 = 92%), C (180/200 = 90%), A (352/400 = 88%). A has 37/400 late (9.25%); B has 5/100 late (5%). The network rate is 624/700 ≈ 89.14%, not the equal-weight branch average of 90%. B leads A overall despite trailing A online (25/30 ≈ 83.33% versus 264/300 = 88%); at the desk B leads (67/70 ≈ 95.71% versus 88/100 = 88%). Desk requests make up 70% of B's cohort and only 25% of A's, so the overall results weight the two channels differently. After adding open requests, B is 92/102 ≈ 90.20%, still above C; the network is 624/702 ≈ 88.89%. This describes the supplied requests, not what would happen if branches switched channels.`,
      `[Notebook lời giải](${visualMaterials}/comparisons-solution-${locale}.ipynb). Theo số lượt: A (400), C (200), B (100). Theo tỷ lệ đúng hạn: B (92/100 = 92%), C (180/200 = 90%), A (352/400 = 88%). A hoàn tất trễ 37/400 lượt (9,25%); B là 5/100 lượt (5%). Tỷ lệ toàn mạng là 624/700 ≈ 89,14%, không phải 90% là trung bình cho ba chi nhánh cùng trọng số. B cao hơn A khi tính chung, dù ở kênh trực tuyến B thấp hơn (25/30 ≈ 83,33% so với 264/300 = 88%); tại quầy B cao hơn (67/70 ≈ 95,71% so với 88/100 = 88%). Yêu cầu tại quầy chiếm 70% ở B nhưng chỉ 25% ở A, nên khi tính chung hai chi nhánh đặt trọng số khác nhau lên hai kênh. Sau khi thêm yêu cầu chưa xong, B còn 92/102 ≈ 90,20%, vẫn cao hơn C; tỷ lệ toàn mạng là 624/702 ≈ 88,89%. Đây là mô tả lô dữ liệu đã cho, không cho biết kết quả nếu các chi nhánh đổi kênh tiếp nhận.`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const comparisonsUnit = visualUnit(
  {
    moduleId: comparisonsKey,
    introKey: "introduction",
    coreKeys: [],
    bookRange: p(
      "Fundamentals of Data Visualization, Chapters 6, 10, and 11: amounts, proportions, and nested proportions.",
      "Fundamentals of Data Visualization, chương 6, 10 và 11: độ lớn, tỷ trọng và tỷ trọng trong nhóm lồng nhau.",
    ),
    map: p(
      "Define the comparison and the whole being divided. Learn when to rank magnitudes, when to align proportion marks, and how to retain the subgroup denominators that explain a combined rate.",
      "Xác định điều cần so và tổng thể đang chia. Học khi nào nên xếp theo độ lớn, khi nào cần đưa các tỷ lệ về chung mốc, và cách giữ mẫu số của từng nhóm để giải thích tỷ lệ chung.",
    ),
    concepts: [
      {
        key: "rank-amounts-and-rates",
        after: "introduction",
        title: p(
          "Compare counts, rates, and rankings",
          "So sánh số lượt, tỷ lệ và thứ tự xếp hạng",
        ),
        passage: [
          "Wilke Chapter 6: visualizing amounts",
          chapter("visualizing-amounts"),
        ],
        focus: p(
          "Compare sorted bars and grouped displays; let the order serve the task.",
          "So cột đã sắp thứ tự với hình chia nhóm; chọn thứ tự phục vụ câu hỏi cần đọc.",
        ),
        theory: [
          [
            p(
              "Amounts and rates answer different questions",
              "Số lượt và tỷ lệ trả lời hai câu hỏi khác nhau",
            ),
            p(
              "An amount is a total in its original units. A count of requests measures workload; the share completed on time measures outcome relative to workload. Always state what enters the denominator and which dates it covers. A branch with no eligible requests has an undefined rate. Showing it as zero misrepresents absence of evidence as observed failure.",
              "Độ lớn là tổng đo theo đơn vị gốc. Số yêu cầu cho biết khối lượng, còn tỷ lệ đúng hạn cho biết kết quả so với khối lượng. Hãy nêu mẫu số gồm những gì và bao phủ kỳ nào. Chi nhánh không có yêu cầu đến hạn thì chưa tính được tỷ lệ. Vẽ 0% sẽ khiến người đọc tưởng đã quan sát thấy không hoàn tất đúng hạn.",
            ),
          ],
          [
            p(
              "Choose order and alignment for the comparison",
              "Chọn thứ tự và mốc chung cho phép so sánh",
            ),
            p(
              "A zero-based bar chart ordered by count makes a volume ranking easy to read. If the task is to compare the same branches across several measures, hold their order stable rather than making readers rematch rows. Separate ranked views can use different orders if every label is explicit and the task is to compare ranks, not look across rows. A rate dot plot can use a closer labeled axis when dots encode position, not length.",
              "Cột từ 0 xếp theo số lượt giúp đọc thứ hạng khối lượng. Nếu cần so cùng chi nhánh qua nhiều chỉ tiêu, hãy giữ thứ tự ổn định để người đọc không phải dò lại dòng. Hai hình xếp hạng riêng có thể khác thứ tự nếu ghi rõ từng nhãn và mục đích là so thứ hạng, không phải dóng ngang giữa các dòng. Biểu đồ điểm tỷ lệ có thể dùng trục hẹp ghi rõ vì điểm biểu diễn vị trí, không phải độ dài.",
            ),
          ],
          [
            p("One week, two rankings", "Cùng một tuần, hai thứ tự"),
            p(
              `The synthetic branch data preserve the counts introduced in the first unit. Read the left panel for workload and the right panel for the observed rate.\n\n::reading-figure ${rankingsFigureId}`,
              `Dữ liệu chi nhánh giả lập giữ nguyên số đếm của chương đầu. Đọc hình trái để biết khối lượng và hình phải để biết tỷ lệ quan sát.\n\n::reading-figure ${rankingsFigureId}`,
            ),
          ],
        ],
      },
      {
        key: "part-to-whole-and-baselines",
        after: "rank-amounts-and-rates",
        title: p(
          "Read a part-to-whole chart without losing the whole",
          "Đọc biểu đồ cơ cấu mà không quên mẫu số",
        ),
        passage: [
          "Wilke §10.2: stacked and side-by-side bars",
          chapter("visualizing-proportions", "#side-by-side-bars"),
        ],
        focus: p(
          "Compare reading a whole composition with comparing one outcome across groups.",
          "Phân biệt đọc toàn bộ cơ cấu với so một loại kết quả giữa các nhóm.",
        ),
        theory: [
          [
            p(
              "Only exclusive, exhaustive parts make a complete whole",
              "Các phần phải không trùng nhau và bao phủ đủ tổng thể",
            ),
            p(
              "A part-to-whole display needs parts that do not overlap and together account for the denominator. At the review snapshot, the three status buckets on time, completed late, and open are disjoint. Adding 'all completed' as a fourth segment would count two groups twice. If some rows are missing or unclassified, say whether they form a separate segment or are excluded and why. Do not rescale incomplete categories without stating what changed.",
              "Hình cơ cấu cần các phần không chồng nhau và cộng lại đúng mẫu số. Tại lúc chốt, đúng hạn, hoàn tất trễ và chưa hoàn tất là ba nhóm không trùng. Thêm 'mọi yêu cầu đã hoàn tất' làm phần thứ tư sẽ đếm lại hai nhóm. Nếu có dòng chưa phân loại, ghi rõ chúng thành một phần riêng hay bị loại và vì sao. Không tự chuẩn hóa các nhóm chưa đầy đủ mà không nói đã đổi phạm vi.",
            ),
          ],
          [
            p(
              "A 100% stack compares mix, not volume",
              "Cột chồng 100% dùng để so cơ cấu, không so khối lượng",
            ),
            p(
              "A count stack preserves different overall heights: use it for totals and their parts. A normalized stack makes each group reach 100%, so height no longer encodes total size. Interior segments have moving baselines and are harder to compare than the first or last segment. If the decision concerns one share, put it on a common axis in a dot plot or aligned bars, and retain the underlying counts. If the task is to show one simple whole, directly labeled slices can work, but comparing similar slices across many charts is difficult.",
              "Cột chồng theo số lượt giữ được độ cao khác nhau, phù hợp khi cần xem cả tổng và từng phần. Cột chuẩn hóa cho mọi nhóm cao đến 100%, nên độ cao không còn cho biết tổng số lượt. Các phần ở giữa có mốc dưới thay đổi nên khó so hơn phần sát đáy hay sát đỉnh. Nếu quyết định dựa vào một tỷ trọng, hãy đưa tỷ trọng đó lên trục chung bằng điểm hoặc cột thẳng mốc, và giữ số đếm gốc. Nếu chỉ cần cho thấy cơ cấu đơn giản của một tổng, hình tròn có nhãn trực tiếp có thể dùng được; so nhiều lát gần bằng nhau giữa nhiều hình thì khó.",
            ),
          ],
        ],
      },
      {
        key: "nested-groups-and-weights",
        after: "part-to-whole-and-baselines",
        title: p(
          "Compare within groups before interpreting combined rates",
          "So trong từng nhóm trước khi diễn giải tỷ lệ chung",
        ),
        passage: [
          "Wilke Chapter 11: nested proportions",
          chapter("nested-proportions"),
        ],
        focus: p(
          "Trace which denominator each visual region or panel represents.",
          "Xác định mẫu số mà mỗi vùng hay mỗi hình con đại diện.",
        ),
        theory: [
          [
            p(
              "A subgroup changes the denominator",
              "Tách nhóm làm thay đổi mẫu số",
            ),
            p(
              "The overall on-time rate is all on-time requests divided by all eligible requests. A within-channel rate answers a different question: among eligible requests in this channel, what share was on time? To combine subgroup rates for all requests, weight each by its eligible count, or sum numerators and denominators separately. Averaging branch rates equally instead answers a question about a typical branch with equal branch weight. Never compare a share of the whole network with a share inside one channel as though they shared a denominator.",
              "Tỷ lệ đúng hạn chung lấy mọi lượt đúng hạn chia cho mọi lượt đến hạn. Tỷ lệ trong kênh trả lời câu khác: trong số yêu cầu đến hạn của kênh này, bao nhiêu phần được xử lý đúng hạn? Muốn gộp các tỷ lệ nhóm cho toàn bộ yêu cầu, hãy dùng số yêu cầu làm trọng số hoặc cộng riêng tử số và mẫu số. Trung bình tỷ lệ các chi nhánh với trọng số bằng nhau lại trả lời câu hỏi về chi nhánh khi mỗi nơi được tính ngang nhau. Không so tỷ trọng của toàn mạng với tỷ trọng trong một kênh như thể có cùng mẫu số.",
            ),
          ],
          [
            p(
              "Show the mixture before claiming an explanation",
              "Cho thấy cơ cấu trước khi nêu lời giải thích",
            ),
            p(
              "A branch can lead overall and trail another branch within a particular channel because the branches have different mixes of requests. Use aligned dots or small panels with the same rate scale, show the denominators, and note which comparisons are within channel. A mosaic can display nested shares and group sizes together, but small areas are hard to compare precisely. Different case severity, staffing or allocation may also matter; the observed mix does not prove an intervention or assign fault.",
              "Một chi nhánh có thể đứng trên khi tính chung nhưng đứng dưới ở một kênh vì hai nơi tiếp nhận cơ cấu yêu cầu khác nhau. Dùng các điểm dóng trên cùng trục hoặc hình nhỏ dùng chung thang tỷ lệ; ghi mẫu số và chỉ rõ phép so nào trong cùng kênh. Biểu đồ mosaic có thể cho thấy tỷ trọng lồng nhau và quy mô nhóm, nhưng khó so chính xác các ô nhỏ. Mức độ khó, nhân sự hay cách phân việc cũng có thể liên quan; cơ cấu quan sát được không chứng minh tác động hay cho biết bên nào có lỗi.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "A branch with more completed requests has a lower completion rate. How can both be true?",
          "Chi nhánh hoàn tất nhiều yêu cầu hơn nhưng tỷ lệ hoàn tất thấp hơn. Hai kết quả cùng đúng thế nào?",
        ),
        p(
          "It may have many more eligible requests. Compare completed counts for volume, and completed divided by eligible for the within-branch rate.",
          "Chi nhánh đó có thể có nhiều yêu cầu đến hạn hơn hẳn. So số lượt hoàn tất nếu hỏi khối lượng, và chia số hoàn tất cho số đến hạn nếu hỏi tỷ lệ trong chi nhánh.",
        ),
      ],
      [
        p(
          "Two groups share the same 100% stack height. Can you tell which group handled more requests? What would you add?",
          "Hai nhóm có cột chồng đều cao 100%. Có biết nhóm nào xử lý nhiều yêu cầu hơn không? Nên bổ sung gì?",
        ),
        p(
          "No. Add each group's denominator or a separate count chart. A normalized stack erases the absolute size by design.",
          "Không. Ghi mẫu số từng nhóm hoặc thêm hình số lượt. Cột chuẩn hóa cố ý không biểu diễn quy mô tuyệt đối.",
        ),
      ],
      [
        p(
          "A reader needs to compare the middle segment of several normalized stacks accurately. What can you show instead?",
          "Người đọc cần so chính xác phần giữa của nhiều cột chồng chuẩn hóa. Có thể dùng hình nào thay thế?",
        ),
        p(
          "Show that outcome alone as aligned dots or zero-based bars, with exact shares and denominators. Its lower boundary need not move between groups.",
          "Đưa loại kết quả đó ra riêng thành các điểm dóng cùng trục hoặc cột từ 0, kèm tỷ trọng và mẫu số. Mốc dưới không còn thay đổi giữa các nhóm.",
        ),
      ],
      [
        p(
          "The regional summary must describe a randomly chosen request, not an equally weighted branch. Which rate should it report?",
          "Tóm tắt vùng cần mô tả một yêu cầu chọn ngẫu nhiên, không phải chi nhánh có trọng số bằng nhau. Nên báo tỷ lệ nào?",
        ),
        p(
          "Sum on-time counts and all eligible counts separately, then divide. That is an eligible-count-weighted average of the branch rates.",
          "Cộng số đúng hạn và số đến hạn thành hai tổng riêng rồi chia. Đây là trung bình tỷ lệ chi nhánh có trọng số theo số yêu cầu đến hạn.",
        ),
      ],
    ],
    reviewLinks: [
      [
        "Wilke Chapter 10: applications and alternative proportion displays",
        chapter("visualizing-proportions"),
      ],
    ],
    practiceSource: p(
      "Compare your choices with the chapter's adjacent alternatives after checking the original answers.",
      "Sau khi đối chiếu lời giải, xem thêm các cách vẽ khác trong chương để tự kiểm lựa chọn.",
    ),
  },
  p(
    "Comparing amounts, proportions, and parts of a whole",
    "So sánh số lượng, tỷ lệ và cơ cấu",
  ),
  [
    p(
      "Choose a view that answers a workload, rate, or composition question without implying the other two.",
      "Chọn hình trả lời về khối lượng, tỷ lệ hay cơ cấu mà không đánh đồng ba câu hỏi.",
    ),
    p(
      "Use disjoint categories, accessible labels, and clearly identified denominators.",
      "Dùng các nhóm không chồng nhau, nhãn dễ đọc và mẫu số ghi rõ.",
    ),
    p(
      "Explain differences between within-channel and combined rates using observed counts.",
      "Dùng số đếm quan sát được để giải thích vì sao tỷ lệ trong kênh khác tỷ lệ gộp.",
    ),
  ],
  {
    key: "audit-service-mix",
    title: p(
      "Compare service workload and outcome mix",
      "So sánh khối lượng và cơ cấu kết quả dịch vụ",
    ),
    body: p(workshop(0), workshop(1)),
    minutes: 40,
  },
);
