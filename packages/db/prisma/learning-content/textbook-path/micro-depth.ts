import { microDepthFoundations } from "./micro-depth-foundations";
import { microDepthModels } from "./micro-depth-models";
import { microFoundations } from "./micro-foundations";
import { microModels } from "./micro-models";
import { chapterExercises, openStax, p, type TextbookSection } from "./model";

const topics = { ...microDepthFoundations, ...microDepthModels };
type Unit = keyof typeof topics;
type Pair = ReturnType<typeof p>;

const addedChapterChecks = {
  markets: [
    [
      p(
        "A subsidy increases trade and makes both buyers and sellers better off. Is that enough to conclude that total surplus increased?",
        "Trợ cấp làm lượng giao dịch tăng và cả người mua lẫn người bán đều có lợi hơn. Như vậy đã đủ kết luận tổng thặng dư tăng chưa?",
      ),
      p(
        "No. Count the government's payment and compare the marginal benefits and costs of the extra units. In a competitive market without external benefits, the extra units can cost more to make than buyers value them, even though both traders gain after the transfer.",
        "Chưa. Phải tính cả khoản ngân sách chi và so lợi ích biên với chi phí biên của những đơn vị bán thêm. Trong thị trường cạnh tranh không có lợi ích ngoại tác, các đơn vị bán thêm có thể tốn nhiều chi phí hơn mức người mua sẵn lòng trả, dù hai bên đều có lợi sau khi nhận trợ cấp.",
      ),
    ],
  ],
  consumer: [
    [
      p(
        "At a high price only one of two consumers buys a good. At a lower price both buy it. Why can the market demand curve have a kink even if each consumer's demand falls smoothly while they buy?",
        "Ở mức giá cao chỉ một trong hai người mua hàng. Ở mức giá thấp hơn, cả hai đều mua. Vì sao đường cầu thị trường có thể gãy khúc dù lượng cầu của mỗi người thay đổi đều theo giá trong khoảng họ còn mua?",
      ),
      p(
        "At each price, add only quantities actually chosen at that price. Once the second consumer starts buying, their response also contributes to the market response. The two price ranges need not have the same slope.",
        "Tại mỗi mức giá, chỉ cộng lượng mà từng người chọn mua ở giá đó. Khi người thứ hai bắt đầu mua, phản ứng của họ cũng làm lượng cầu thị trường thay đổi. Hai khoảng giá vì vậy không nhất thiết có cùng độ dốc.",
      ),
    ],
  ],
} satisfies Partial<Record<Unit, TextbookSection["review"]>>;

const chapters: Record<
  Unit,
  { order: readonly string[]; map: Pair; tryNext: Pair }
> = {
  foundations: {
    order: ["scope-and-models", "budget-set", "production-frontier-efficiency"],
    map: p(
      "Ch. 1: questions and models. Ch. 2: scarcity, budgets and the production frontier. Then use the existing workshop to practice distinguishing positive from normative claims.",
      "Chương 1: câu hỏi kinh tế và mô hình. Chương 2: khan hiếm, ngân sách và đường giới hạn khả năng sản xuất. Sau đó, dùng bài thực hành để phân biệt nhận định thực chứng với nhận định chuẩn tắc.",
    ),
    tryNext: p(
      "In Ch. 1, start with questions on what a model explains. In Ch. 2, choose the questions on budget shifts, opportunity cost and points inside or on the production frontier.",
      "Ở chương 1, chọn câu hỏi về vai trò giải thích của mô hình. Ở chương 2, làm các câu về thay đổi ngân sách, chi phí cơ hội và các điểm nằm trong hoặc trên đường giới hạn khả năng sản xuất.",
    ),
  },
  markets: {
    order: [
      "market-adjustment",
      "price-rules-and-surplus",
      "elasticity-and-slope",
    ],
    map: p(
      "Ch. 3: market schedules and equilibrium, followed by controls and gains from trade. Ch. 5: elasticity and the response of quantities, revenues and tax burdens.",
      "Chương 3: biểu cung, cầu và cân bằng, rồi đến kiểm soát giá và lợi ích từ giao dịch. Chương 5: độ co giãn và mức phản ứng của lượng, doanh thu và gánh nặng thuế.",
    ),
    tryNext: p(
      "Ch. 3 self-checks 2–4 and 7–11 cover assumptions, shifts and price controls. In Ch. 5, use review questions 15–20 for responsiveness and tax burden, then 21–22 to distinguish income from cross-price elasticity.",
      "Câu tự kiểm tra 2–4 và 7–11 ở chương 3 ôn giả định, dịch chuyển và kiểm soát giá. Ở chương 5, dùng câu ôn tập 15–20 để ôn mức độ phản ứng và gánh nặng thuế, rồi làm câu 21–22 để phân biệt độ co giãn theo thu nhập và theo giá chéo.",
    ),
  },
  consumer: {
    order: [
      "marginal-utility",
      "consumer-income-price",
      "consumer-indifference",
    ],
    map: p(
      "Ch. 6: utility and the allocation rule, then income and price effects. Appendix B extends the model to indifference curves, after the main chapter.",
      "Chương 6: lợi ích và cách phân bổ ngân sách, rồi đến ảnh hưởng của thu nhập và giá. Học phần mở rộng về đường bàng quan ở phụ lục B sau nội dung chính.",
    ),
    tryNext: p(
      "Try Ch. 6 review questions 7–10 on marginal utility and the allocation rule, and 11–12 on price and income changes. Use Appendix B to revisit the smooth tangency graph; do not use tangency as a rule for every possible choice.",
      "Làm câu ôn tập 7–10 ở chương 6 về lợi ích cận biên và quy tắc phân bổ chi tiêu, rồi làm câu 11–12 về thay đổi giá và thu nhập. Xem lại hình điểm tiếp xúc trơn trong phụ lục B; không coi tiếp xúc là điều kiện cho mọi lựa chọn.",
    ),
  },
  production: {
    order: ["product-measures", "short-and-long-run"],
    map: p(
      "Ch. 7 §§7.2 and 7.4: first vary one input while keeping another fixed, then vary scale. The existing input-mix material is a course extension and follows those prerequisites.",
      "Chương 7, mục 7.2 và 7.4: trước hết thay đổi một đầu vào và giữ đầu vào khác cố định, rồi xét thay đổi quy mô. Phần chọn tổ hợp đầu vào của khóa học là nội dung mở rộng, học sau hai mục này.",
    ),
    tryNext: p(
      "In Ch. 7, start with self-check 5 and the review questions on production horizons and marginal product. Save the cost tables for the next section.",
      "Ở chương 7, bắt đầu bằng câu tự kiểm tra 5 và các câu ôn tập về thời hạn sản xuất và sản phẩm cận biên. Dành các bài bảng chi phí cho phần tiếp theo.",
    ),
  },
  costs: {
    order: ["avoidable-vs-sunk", "cost-curves-and-scale"],
    map: p(
      "Return to §7.1 for explicit and implicit costs, then compare short-run cost in §7.3 with long-run cost in §7.5. Production measures from the previous section are prerequisites.",
      "Quay lại mục 7.1 để học chi phí hiện và chi phí ẩn, rồi so chi phí ngắn hạn ở mục 7.3 với chi phí dài hạn ở mục 7.5. Cần nắm các thước đo sản xuất ở phần trước.",
    ),
    tryNext: p(
      "Choose Ch. 7 self-checks 1–4 on profit and cost measures. Use questions 6–8 for the choice of scale or technology. Explain what the result means before moving to another cost table.",
      "Chọn câu tự kiểm tra 1–4 ở chương 7 về lợi nhuận và các thước đo chi phí. Dùng câu 6–8 để ôn lựa chọn quy mô hoặc công nghệ. Giải thích kết quả trước khi làm bảng chi phí khác.",
    ),
  },
  competition: {
    order: ["competition-output-and-shutdown", "entry-and-exit"],
    map: p(
      "Ch. 8: price taking and output, then the decision to suspend production, then long-run entry and exit. Distinguish all three decisions before using firm and industry diagrams.",
      "Chương 8: chấp nhận giá và chọn sản lượng, rồi quyết định tạm ngừng, sau đó mới xét gia nhập và rời ngành trong dài hạn. Phân biệt ba quyết định trước khi dùng đồ thị doanh nghiệp và ngành.",
    ),
    tryNext: p(
      "Use Ch. 8 review questions to distinguish the output rule, shutdown and break-even. Then explain entry or exit using economic rather than accounting profit.",
      "Dùng câu ôn tập chương 8 để phân biệt quy tắc chọn sản lượng, tạm ngừng và hòa vốn. Sau đó giải thích gia nhập hay rời ngành bằng lợi nhuận kinh tế, không dùng riêng lợi nhuận kế toán.",
    ),
  },
  monopoly: {
    order: ["barriers-and-monopoly-welfare", "price-and-marginal-revenue"],
    map: p(
      "Ch. 9: barriers to entry before output and pricing. Ch. 11 and the course extension cover regulation and discriminatory pricing after the single-price model.",
      "Chương 9: học rào cản gia nhập trước sản lượng và giá. Chương 11 và phần mở rộng của khóa học đề cập điều tiết và phân biệt giá sau mô hình một mức giá.",
    ),
    tryNext: p(
      "Start with Ch. 9 questions on entry barriers, marginal revenue and the output–price distinction. Choose the Ch. 11 natural-monopoly questions only after the regulation material.",
      "Bắt đầu bằng các câu ở chương 9 về rào cản gia nhập, doanh thu cận biên và cách phân biệt quyết định sản lượng với quyết định giá. Chỉ làm câu về độc quyền tự nhiên ở chương 11 sau phần điều tiết.",
    ),
  },
  imperfect: {
    order: ["differentiation-and-entry", "best-responses"],
    map: p(
      "Ch. 10: differentiation and long-run entry before oligopoly and best responses. The quantity and price games later in this unit are separate model extensions.",
      "Chương 10: học khác biệt hóa và gia nhập dài hạn trước độc quyền nhóm và phản ứng tốt nhất. Trò chơi chọn sản lượng và chọn giá ở phần sau là hai mô hình mở rộng riêng.",
    ),
    tryNext: p(
      "Ch. 10 self-checks 1–2 address differentiated demand and entry; questions 3–4 compare outcomes and strategic responses. Say what each firm takes as given before choosing an outcome.",
      "Câu tự kiểm tra 1–2 ở chương 10 ôn cầu của sản phẩm khác biệt và gia nhập; câu 3–4 so sánh kết quả và phản ứng chiến lược. Nêu mỗi hãng coi điều gì là cho trước rồi mới chọn kết quả.",
    ),
  },
  factors: {
    order: ["marginal-revenue-product", "factor-supply-and-rent"],
    map: p(
      "Use Ch. 4 as the labor-market application of supply and demand. Then use §14.1 for the demand for labor and the competitive baseline before extending to land, capital and economic rent.",
      "Dùng chương 4 để xem cách áp dụng cung cầu vào thị trường lao động. Sau đó dùng mục 14.1 để học cầu lao động và mô hình cạnh tranh cơ sở trước khi mở rộng sang đất đai, vốn và tô kinh tế.",
    ),
    tryNext: p(
      "Use Ch. 4 questions on changes in the labor market, rather than loan markets. In Ch. 14, focus on derived demand and conditions for the competitive wage; the later chapters on inequality are not required here.",
      "Ở chương 4, chọn câu về thay đổi trên thị trường lao động, không cần làm phần thị trường vốn vay. Ở chương 14, tập trung vào cầu phái sinh và điều kiện xác định lương cạnh tranh; không cần học các chương sau về bất bình đẳng.",
    ),
  },
  review: {
    order: ["private-and-social-cost", "externality-policy-instruments"],
    map: p(
      "Return to Ch. 3 for the competitive baseline. Ch. 12 adds external costs and policy instruments. Read these foundations before assessing the evidence or writing the policy memo.",
      "Ôn chương 3 để nắm mô hình thị trường cạnh tranh làm mốc so sánh. Chương 12 bổ sung chi phí ngoại tác và công cụ chính sách. Đọc phần nền này trước khi đánh giá bằng chứng hoặc viết bản đề xuất chính sách.",
    ),
    tryNext: p(
      "Use the Ch. 12 questions on private versus social cost and compare a charge with a permit limit. In Ch. 3, return to the questions on efficiency and the meaning of total surplus.",
      "Dùng các câu ở chương 12 để ôn chi phí tư nhân và chi phí xã hội, rồi so khoản thu với hạn mức giấy phép. Ở chương 3, xem lại các câu về hiệu quả và ý nghĩa của tổng thặng dư.",
    ),
  },
};

export const microTextbookDepth = [...microFoundations, ...microModels].map(
  (previous) => {
    const key = previous.moduleId.slice("microeconomics-".length) as Unit;
    const chapter = chapters[key];
    const fresh = topics[key];
    const readings = [
      ...previous.concepts,
      ...fresh.map(({ reading }) => ({ ...reading, after: previous.introKey })),
    ];
    const concepts = chapter.order.map((key) => {
      const reading = readings.find((entry) => entry.key === key);
      if (!reading) throw new Error(`Missing Microeconomics reading: ${key}`);
      return { ...reading, after: previous.introKey };
    });
    if (
      concepts.length !== readings.length ||
      new Set(concepts.map(({ key }) => key)).size !== readings.length
    )
      throw new Error(`Incomplete Microeconomics chapter: ${key}`);
    const next: TextbookSection = {
      ...previous,
      map: chapter.map,
      concepts,
      review: [
        ...previous.review,
        ...fresh.map(({ check }) => check),
        ...(key === "markets" || key === "consumer"
          ? addedChapterChecks[key]
          : []),
      ],
      practiceSource: chapter.tryNext,
      reviewLinks:
        key === "foundations"
          ? [
              openStax(
                "micro",
                "1-review-questions",
                "Ch. 1: Review questions",
              ),
              ...chapterExercises("micro", 2),
            ]
          : previous.reviewLinks,
    };
    return { previous, next };
  },
);
