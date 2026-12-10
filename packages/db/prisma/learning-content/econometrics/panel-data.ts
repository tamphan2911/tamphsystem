import { independentPractice, readingSection } from "../reading-structure";
import { check, theory } from "../textbook-path/basic-data-statistics";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

const open = "https://www.econometrics-with-r.org/";
export const panelData: TextbookSection = {
  moduleId: "econometrics-panel",
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Wooldridge, *Introductory Econometrics*, 8e, Chs. 13–14. Open companion: Hanck et al. Ch. 10, plus the plm vignette for random effects.",
    "Wooldridge, *Introductory Econometrics*, ấn bản 8, chương 13–14. Tài liệu bổ trợ mở: Hanck và cộng sự, chương 10; tài liệu plm bổ sung về tác động ngẫu nhiên.",
  ),
  map: p(
    "Verify who is observed in each period, then distinguish pooled, between-unit and within-unit comparisons. Learn how firm and year effects change the available variation. Finally compare the stronger random-effects assumption and choose uncertainty that matches repeated observations.",
    "Kiểm tra đơn vị nào được quan sát trong từng kỳ, rồi phân biệt so sánh gộp, giữa các đơn vị và trong từng đơn vị. Tìm hiểu tác động cố định theo doanh nghiệp và theo năm làm thay đổi phần biến thiên nào. Sau cùng, so sánh giả định bổ sung của mô hình tác động ngẫu nhiên và chọn cách tính độ bất định phù hợp với dữ liệu lặp.",
  ),
  concepts: [
    theory(
      "pooled-cross-sections-and-panels",
      "introduction",
      p(
        "Panel units and repeated cross sections",
        "Đơn vị trong dữ liệu bảng và dữ liệu chéo lặp lại",
      ),
      ["Hanck et al. §10.1", open + "10.1-panel-data.html"],
      p(
        "Identify which identifiers make it possible to track an entity over time.",
        "Xác định mã nào cho phép theo dõi đúng một đơn vị qua thời gian.",
      ),
      [
        "A panel requires a link over time",
        "Dữ liệu bảng cần ghép được cùng đơn vị qua thời gian",
        "Pooled cross sections can combine comparable samples from different periods without observing the same units. A panel links repeated observations to the same entities. In an annual firm panel, firm and year together identify a row; each variable must be measured at that grain.",
        "Có thể gộp dữ liệu chéo có thể so sánh từ nhiều kỳ mà không quan sát lại cùng đơn vị. Dữ liệu bảng ghép các lần quan sát của cùng một đơn vị. Trong bảng doanh nghiệp theo năm, mã doanh nghiệp và năm cùng xác định một dòng; mọi biến trên dòng phải được đo ở cấp đó.",
      ],
      [
        "A gap is evidence about coverage",
        "Khoảng trống cho biết phạm vi quan sát",
        "A balanced panel observes every entity in every scheduled period; an unbalanced one does not. A missing firm-year is not zero output. A firm that stopped reporting and a firm not yet in business both create gaps, but imply different population questions and potential selection problems.",
        "Dữ liệu bảng cân bằng quan sát mọi đơn vị ở tất cả các kỳ dự kiến; bảng không cân bằng thì không. Thiếu một dòng doanh nghiệp–năm không có nghĩa sản lượng bằng 0. Doanh nghiệp ngừng báo cáo và doanh nghiệp chưa hoạt động đều tạo khoảng trống, nhưng dẫn tới câu hỏi về tổng thể và nguy cơ chọn mẫu khác nhau.",
      ],
      [
        "Verify links before estimating change",
        "Kiểm tra việc ghép trước khi ước lượng thay đổi",
        "A branch, a corporate group, and a renamed firm are not automatically the same analysis unit. Review duplicates and ID changes against the source. Only after fixing the unit can you decide whether a difference is within the same entity or between different entities.",
        "Chi nhánh, tập đoàn và doanh nghiệp đổi tên không mặc nhiên là cùng một đơn vị phân tích. Đối chiếu dòng trùng và mã bị đổi với nguồn. Chỉ sau khi xác định đúng đơn vị mới biết mức chênh lệch là của cùng đơn vị hay giữa các đơn vị khác nhau.",
      ],
    ),
    theory(
      "within-between-and-pooled",
      "introduction",
      p(
        "What pooled, between, and within estimates use",
        "Ước lượng gộp, giữa đơn vị và trong đơn vị dùng dữ liệu nào?",
      ),
      ["Hanck et al. §10.3", open + "10.3-fixed-effects-regression.html"],
      p(
        "Trace how subtracting entity means changes the interpretation of a slope.",
        "Theo dõi việc trừ trung bình từng đơn vị làm đổi cách đọc hệ số góc như thế nào.",
      ),
      [
        "Pooled and between comparisons",
        "So sánh gộp và so sánh giữa đơn vị",
        "Pooled OLS treats eligible entity-period rows as observations in one regression and can mix between-entity and within-entity variation. A between regression uses entity averages instead. If larger firms consistently train more and are more productive for reasons independent of training, those differences can enter the pooled and between slopes.",
        "OLS gộp đưa các dòng đơn vị–kỳ đủ điều kiện vào một hồi quy, nên có thể dùng lẫn biến thiên giữa đơn vị và trong cùng đơn vị. Hồi quy giữa đơn vị dùng trung bình của từng đơn vị. Nếu doanh nghiệp lớn thường đào tạo nhiều hơn và có năng suất cao hơn vì nguyên nhân không thuộc đào tạo, các khác biệt đó có thể đi vào hệ số gộp và hệ số giữa đơn vị.",
      ],
      [
        "Within comparisons remove additive fixed levels",
        "So sánh trong đơn vị loại phần mức cố định cộng vào",
        "Subtract each entity's own mean from its outcome and time-varying input on the estimation sample. In a one-way fixed-effects model, the slope from the transformed rows equals the slope from a regression including entity indicators. A time-constant characteristic disappears after demeaning and cannot have a separate coefficient in that model.",
        "Lấy kết quả và đầu vào thay đổi theo thời gian trừ đi trung bình tương ứng của chính đơn vị trong mẫu ước lượng. Trong mô hình tác động cố định một chiều, hệ số góc tính trên các dòng đã biến đổi bằng hệ số từ hồi quy có biến chỉ báo từng đơn vị. Đặc điểm không đổi theo thời gian biến mất sau khi trừ trung bình, nên không ước lượng được hệ số riêng của nó trong mô hình này.",
      ],
      [
        "Compare slopes without mistaking the difference for a treatment effect",
        "Không coi chênh lệch giữa các hệ số là tác động can thiệp",
        "A different within slope can reflect the removal of stable differences or a change in the variation used. It does not establish that all remaining time-varying confounders are controlled. If within-entity variation is limited, check how much information is actually left for the slope.",
        "Hệ số trong đơn vị khác hệ số gộp có thể do bỏ khác biệt cố định hoặc do dùng phần biến thiên khác. Điều đó không chứng minh đã kiểm soát hết yếu tố gây nhiễu thay đổi theo thời gian. Nếu một đơn vị ít thay đổi, hãy xem còn bao nhiêu thông tin thực sự dùng được để xác định hệ số.",
      ],
    ),
    theory(
      "entity-and-time-effects",
      "introduction",
      p(
        "Entity effects, common time shocks, and remaining variation",
        "Tác động theo đơn vị, cú sốc chung theo kỳ và phần biến thiên còn lại",
      ),
      [
        "Hanck et al. §10.4",
        open + "10.4-regression-with-time-fixed-effects.html",
      ],
      p(
        "Compare what entity indicators and time indicators remove.",
        "So sánh phần được loại bởi chỉ báo đơn vị và chỉ báo thời gian.",
      ),
      [
        "Entity and time effects are distinct controls",
        "Tác động theo đơn vị và theo thời gian kiểm soát hai loại khác biệt",
        "Entity effects capture additive differences that are stable within an entity. Time effects capture additive shocks shared by the observed entities in a period. A national year shock can remain in a model with firm effects alone. Including both sets leaves variation not explained by either set of indicators.",
        "Tác động cố định theo đơn vị nắm phần chênh lệch cộng thêm không đổi trong từng đơn vị. Tác động theo thời gian nắm phần cú sốc chung cộng vào mọi đơn vị quan sát được trong kỳ đó. Cú sốc chung cả nước trong một năm vẫn có thể còn trong mô hình chỉ có tác động theo doanh nghiệp. Thêm cả hai bộ chỉ báo chỉ còn phần biến thiên không do hai bộ chỉ báo này giải thích.",
      ],
      [
        "Common adoption can be absorbed",
        "Nếu tất cả áp dụng cùng lúc, hiệu ứng có thể bị hấp thụ",
        "If all firms adopt a policy at the same date with the same status, that status is a function of calendar time. Year indicators then absorb it. A planned model cannot separate a coefficient on status from the common date effects without new variation or a different design.",
        "Nếu mọi doanh nghiệp cùng áp dụng một chính sách tại một mốc và luôn có cùng trạng thái áp dụng, trạng thái đó chỉ là hàm của thời gian. Các chỉ báo năm hấp thụ biến trạng thái. Không thể tách hệ số của trạng thái khỏi tác động chung theo kỳ nếu không có thêm biến thiên hoặc thiết kế khác.",
      ],
      [
        "Time effects do not remove all shocks",
        "Tác động thời gian không loại hết cú sốc",
        "A demand shock unique to one firm in one year is not a common date effect. Nor does a common year indicator automatically remove different responses to a shock by sector. Check what additive structure the specification assumes and what evidence supports it.",
        "Cú sốc cầu chỉ xảy ra với một doanh nghiệp trong một năm không phải tác động chung theo kỳ. Chỉ báo năm cũng không tự loại các phản ứng khác nhau giữa các ngành trước cùng một cú sốc. Hãy xem đặc tả đang giả định những phần nào cộng vào giống nhau và có bằng chứng gì cho giả định đó.",
      ],
    ),
    theory(
      "random-effects-and-exogeneity",
      "introduction",
      p(
        "Random effects require an extra assumption",
        "Tác động ngẫu nhiên cần một giả định bổ sung",
      ),
      [
        "CRAN plm vignette: panel estimators",
        "https://cran.r-project.org/web/packages/plm/vignettes/A_plmPackage.html",
      ],
      p(
        "Compare how the within and random-effects models treat between-entity information.",
        "So cách mô hình trong đơn vị và mô hình tác động ngẫu nhiên dùng thông tin giữa các đơn vị.",
      ),
      [
        "Random effects is more than a different command",
        "Tác động ngẫu nhiên không chỉ là lệnh phần mềm khác",
        "A conventional random-effects model treats the time-constant entity effect as a random component uncorrelated with the entity's regressors across all observed periods. Under the model's assumptions, its generalized least-squares transformation uses some variation between entities as well as variation within them.",
        "Mô hình tác động ngẫu nhiên thông thường coi phần tác động không đổi của đơn vị là thành phần ngẫu nhiên không tương quan với các biến giải thích của đơn vị đó ở mọi kỳ quan sát. Khi các giả định đúng, phép biến đổi bình phương tối thiểu tổng quát tận dụng cả một phần biến thiên giữa đơn vị lẫn biến thiên trong đơn vị.",
      ],
      [
        "When stable differences and inputs move together",
        "Khi khác biệt cố định đi cùng đầu vào",
        "If persistent management quality is higher in firms that train more, the random-effects independence condition is doubtful. Firm fixed effects can remove additive time-constant quality even when it correlates with training. They still need an appropriate exogeneity condition for the time-varying disturbances, so they do not solve reverse causality or omitted changing demand.",
        "Nếu doanh nghiệp có chất lượng quản lý tốt ổn định cũng là nơi đào tạo nhiều hơn, giả định không tương quan của mô hình tác động ngẫu nhiên đáng nghi. Tác động cố định theo doanh nghiệp có thể loại phần chất lượng không đổi đi vào mô hình theo dạng cộng, dù nó tương quan với đào tạo. Tuy nhiên, vẫn cần điều kiện ngoại sinh phù hợp cho sai số thay đổi theo thời gian; cách này không tự xử lý tác động ngược hay bỏ sót cầu biến động.",
      ],
      [
        "Do not choose by a single fit statistic",
        "Không chọn mô hình chỉ bằng một chỉ số độ khớp",
        "Compare assumptions and the intended interpretation before comparing model output. A diagnostic comparison of slopes can flag sensitivity, but a failure to reject equality in one dataset is not proof that the random-effects assumption is true. Explain which source of variation serves the research question.",
        "So các giả định và cách diễn giải dự kiến trước khi so bảng kết quả. So hệ số có thể giúp phát hiện độ nhạy, nhưng không bác bỏ hai hệ số bằng nhau trong một mẫu không chứng minh giả định của mô hình tác động ngẫu nhiên đúng. Hãy giải thích phần biến thiên nào phù hợp với câu hỏi nghiên cứu.",
      ],
    ),
    theory(
      "uncertainty-in-repeated-unit-data",
      "introduction",
      p(
        "Uncertainty when observations repeat within firms",
        "Độ bất định khi cùng doanh nghiệp xuất hiện nhiều lần",
      ),
      ["Hanck et al. §10.5", open + "10.5-tferaaseffer.html"],
      p(
        "Distinguish inclusion of fixed effects from correction of within-entity dependence.",
        "Phân biệt việc thêm tác động cố định với việc tính đến phụ thuộc trong nội bộ đơn vị.",
      ),
      [
        "Additional rows need not be independent",
        "Dòng bổ sung chưa chắc là quan sát độc lập",
        "Repeated observations on one firm can share serial shocks even after the model controls for stable firm differences. Ordinary independent-observation standard errors can misstate uncertainty. A covariance estimate clustered by entity is often appropriate when different entities supply independent groups under the sampling design.",
        "Nhiều quan sát của một doanh nghiệp có thể chịu chung các cú sốc theo thời gian ngay cả khi mô hình đã kiểm soát khác biệt cố định. Sai số chuẩn giả định các dòng độc lập có thể mô tả sai độ bất định. Ước lượng hiệp phương sai theo cụm doanh nghiệp thường phù hợp khi thiết kế cho phép xem các cụm doanh nghiệp là độc lập với nhau.",
      ],
      [
        "Choose groups by the data-generating process",
        "Chọn cụm theo quá trình tạo ra dữ liệu",
        "If treatment is assigned at a larger unit, or shocks are shared across firms in the same market, clustering by individual row or only by firm may miss important dependence. Few independent groups can also weaken large-sample approximations. Identify the assignment and sampling structure before drawing an inference.",
        "Nếu can thiệp được phân bổ theo đơn vị lớn hơn, hoặc nhiều doanh nghiệp trong cùng thị trường chịu chung cú sốc, gom cụm theo dòng hoặc chỉ theo doanh nghiệp có thể bỏ sót phụ thuộc quan trọng. Khi số cụm độc lập ít, xấp xỉ mẫu lớn cũng có thể kém. Hãy xác định cách phân bổ và lấy mẫu trước khi suy diễn.",
      ],
      [
        "Keep verification claims appropriately narrow",
        "Chỉ kết luận trong phạm vi đã kiểm chứng",
        "The teaching lab verifies that two implementations give the same fixed-effects coefficient. That equality is not evidence about sampling uncertainty or causal validity. The fixture has four firms and no random sampling, so report the outputs as coefficient comparisons, not empirical p-values.",
        "Bài thực hành kiểm chứng hai cách triển khai cho cùng hệ số tác động cố định. Hai kết quả bằng nhau không phải bằng chứng về độ bất định do lấy mẫu hay tính hợp lệ nhân quả. Bảng chỉ có bốn doanh nghiệp và không lấy mẫu ngẫu nhiên, nên đọc kết quả như phép so hệ số, không phải giá trị p dùng để kết luận thực nghiệm.",
      ],
    ),
  ],
  review: [
    check(
      "An annual survey redraws participating firms and keeps no firm IDs. Can it estimate within-firm changes?",
      "Khảo sát hằng năm chọn lại doanh nghiệp và không giữ mã. Có ước lượng được thay đổi trong cùng doanh nghiệp không?",
      "Not from those records alone. It can compare annual group averages but cannot track a given firm.",
      "Không thể chỉ từ dữ liệu đó. Có thể so bình quân giữa các năm nhưng không theo dõi được từng doanh nghiệp.",
    ),
    check(
      "What does one-way demeaning do to a firm's region code if the firm never moves?",
      "Nếu doanh nghiệp không chuyển vùng, trừ trung bình theo doanh nghiệp làm gì với biến chỉ vùng?",
      "The corresponding fixed indicator has no remaining within-firm variation, so its separate coefficient is not estimated in the firm-effects model.",
      "Biến chỉ báo vùng không còn biến thiên trong doanh nghiệp nên không thể ước lượng riêng hệ số trong mô hình tác động cố định theo doanh nghiệp.",
    ),
    check(
      "A measure is identical across firms within every year. Can a full set of year effects and a separate coefficient on that measure both be estimated?",
      "Một biến có cùng giá trị ở mọi doanh nghiệp trong từng năm. Có ước lượng riêng hệ số biến đó cùng với tác động cố định năm đầy đủ không?",
      "No. Its variation is entirely explained by year indicators, so there is no independent variation for a separate slope.",
      "Không. Biến thiên của nó được giải thích hoàn toàn bởi chỉ báo năm, nên không còn biến thiên độc lập để ước lượng riêng hệ số.",
    ),
    check(
      "Which extra assumption is threatened when firms with permanently stronger management train more?",
      "Giả định bổ sung nào bị đe dọa nếu doanh nghiệp có năng lực quản lý tốt ổn định cũng đào tạo nhiều hơn?",
      "The conventional random-effects assumption that the time-constant firm effect is uncorrelated with its regressors across time.",
      "Giả định của tác động ngẫu nhiên thông thường rằng phần tác động không đổi của doanh nghiệp không tương quan với các biến giải thích qua các kỳ.",
    ),
    check(
      "Does adding firm fixed effects make each firm-year an independent observation for standard errors?",
      "Thêm tác động cố định doanh nghiệp có biến mỗi dòng doanh nghiệp–năm thành một quan sát độc lập khi tính sai số chuẩn không?",
      "No. Time-varying shocks can still be related within a firm. Choose uncertainty estimates that match the group structure and design.",
      "Không. Các cú sốc thay đổi theo thời gian trong cùng doanh nghiệp vẫn có thể liên hệ. Chọn cách tính độ bất định phù hợp với cấu trúc cụm và thiết kế.",
    ),
  ],
  reviewLinks: [
    [
      "Hanck et al. §10.7: panel-data exercises",
      open + "10.7-exercises-10.html",
    ],
  ],
  practiceSource: p(
    "Use the companion exercises on the panel index, entity effects, and time effects. First answer the original checks above, which require no additional dataset.",
    "Chọn các bài tập về khóa bảng, tác động cố định theo đơn vị và theo thời gian trong giáo trình bổ trợ. Trước hết làm các câu gốc ở trên; không cần bộ dữ liệu khác.",
  ),
};

export function panelDataRows() {
  const { texts, review } = lessonRows(panelData);
  const lab = (lang: 0 | 1) =>
    [
      readingSection(
        p(
          "Compare the variation each model uses",
          "So phần biến thiên mà mỗi mô hình sử dụng",
        ),
        lang
          ? "Mở [mã R chú thích tiếng Việt](/course-materials/practice/econometrics/panel-effects-vi.r) trong RStudio và chạy cả tệp; không cần cài gói. Dữ liệu giả lập ghi theo doanh nghiệp–năm, gồm số giờ đào tạo và sản lượng theo đơn vị sản phẩm trong năm. Hàm so hồi quy gộp, hồi quy giữa doanh nghiệp, tác động cố định doanh nghiệp và tác động cố định doanh nghiệp kèm năm. Nó cũng đối chiếu cách trừ trung bình doanh nghiệp với mô hình có chỉ báo doanh nghiệp."
          : "Open [the annotated R script](/course-materials/practice/econometrics/panel-effects.r) in RStudio and run the full file; no packages are needed. The fictional firm-year table records training hours and units of output for that year. The function compares pooled, between-firm, firm-effects and firm-plus-year-effects slopes. It also checks that firm demeaning and firm indicators yield the same one-way slope.",
        lang,
      ),
      independentPractice(
        [
          p(
            "Locate the four slopes and explain why each differs. Then remove firm C's 2023 row in a copy and rerun. Confirm the row counts, identify which slopes changed, and try replacing training hours in a second copy by the calendar year for every firm. Explain the rank error.",
            "Tìm bốn hệ số góc và giải thích vì sao chúng khác nhau. Sau đó bỏ dòng của doanh nghiệp C năm 2023 trong một bản sao rồi chạy lại. Kiểm tra số dòng, nêu hệ số nào đổi, rồi thử ở bản sao thứ hai đặt số giờ đào tạo bằng giá trị năm cho mọi doanh nghiệp. Giải thích lỗi hạng của mô hình.",
          ),
          p(
            "The original slopes are 9.17 pooled, 10.80 between, 2.65 with firm effects, and 2.00 with firm and year effects. Run `d <- make_panel(); compare_panel(d[!(d$firm == 'C' & d$year == 2023), ])`. Counts are 4, 4, 3, 4; the slopes become about 9.55, 10.99, 3.21 and 2.00. The last slope recovers the generator's value because the constructed data have additive firm and year effects. Run `d$training_hours <- d$year; compare_panel(d)` to see that common annual variation is absorbed by year effects. These deterministic outputs do not by themselves establish causal inference in actual data.",
            "Bốn hệ số ban đầu lần lượt là 9,17 (gộp), 10,80 (giữa doanh nghiệp), 2,65 (có tác động doanh nghiệp) và 2,00 (có cả doanh nghiệp và năm). Chạy `d <- make_panel(); compare_panel(d[!(d$firm == 'C' & d$year == 2023), ])`. Số dòng lần lượt là 4, 4, 3, 4; hệ số khoảng 9,55; 10,99; 3,21 và 2,00. Hệ số cuối thu lại giá trị đã đặt khi tạo dữ liệu vì bảng dựng theo tác động doanh nghiệp và năm dạng cộng. Chạy `d$training_hours <- d$year; compare_panel(d)` để thấy tác động năm hấp thụ biến thiên chung theo năm. Kết quả dựng sẵn này không tự xác định được tác động nhân quả trong dữ liệu thực tế.",
          ),
        ],
        lang,
      ),
    ].join("\n\n");
  return {
    introduction: {
      key: panelData.introKey,
      type: "LESSON_INTRODUCTION" as const,
      title: "Panel data: concepts and sequence",
      titleVi: "Dữ liệu bảng: nội dung và trình tự học",
      content: textbookMap(panelData, 0),
      contentVi: textbookMap(panelData, 1),
      estimatedMinutes: 5,
    },
    readings: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    lab: {
      key: "panel-effects-r-lab",
      type: "LESSON_WORKSHOP" as const,
      title: "R lab: Compare pooled and fixed-effects slopes",
      titleVi: "Thực hành R: so hệ số gộp và hệ số có tác động cố định",
      content: lab(0),
      contentVi: lab(1),
      estimatedMinutes: 24,
    },
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
