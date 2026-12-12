import { readingSection, type ReadingPractice } from "../reading-structure";
import type { LocalText } from "./types";

type Section = readonly [heading: LocalText, body: LocalText];
type Reading = {
  sections: readonly Section[];
  before?: LocalText;
  append?: boolean;
  minutes: number;
};
const p = (en: string, vi: string): LocalText => [en, vi];
const worked = p("## Worked example", "## Ví dụ có lời giải");
const practice = p("## Try it yourself", "## Tự luyện tập");
const textbook = p("## Read in the textbook", "## Đọc trong giáo trình");
const openStax =
  "https://openstax.org/books/principles-microeconomics-3e/pages/";

export const microFoundationsDepth: Readonly<Record<string, Reading>> = {
  "textbook-scope-and-models-v1": {
    before: textbook,
    minutes: 16,
    sections: [
      [
        p(
          "What microeconomics explains",
          "Kinh tế học vi mô giải thích điều gì?",
        ),
        p(
          "**Microeconomics** studies how people, households, businesses, and institutions choose among limited alternatives, and how their choices affect one another. A household may decide how much to buy; a firm decides how much to sell or whom to hire. At market level, we study how those separate decisions come together. A market can be large and still be a microeconomic subject. What matters is which decision or interaction we want to explain, not the number of people involved.",
          "**Kinh tế học vi mô** nghiên cứu cách cá nhân, hộ gia đình, doanh nghiệp và các tổ chức lựa chọn khi nguồn lực có hạn, cũng như cách lựa chọn của bên này ảnh hưởng đến bên khác. Hộ gia đình quyết định mua bao nhiêu; doanh nghiệp quyết định bán bao nhiêu hoặc tuyển ai. Khi xét cả thị trường, ta tìm hiểu những quyết định riêng lẻ đó tác động qua lại như thế nào. Một thị trường quy mô rất lớn vẫn có thể là đối tượng của kinh tế vi mô. Điều quan trọng là ta đang muốn giải thích quyết định hay mối tương tác nào.",
        ),
      ],
      [
        p(
          "Question, assumptions, mechanism, conclusion",
          "Từ câu hỏi đến kết luận qua mô hình",
        ),
        p(
          "An economic **model** is a deliberately simplified representation built to answer a defined question. First name the outcome to explain. Then state the assumptions: who makes decisions, what they know, what they want to achieve, and what limits their choices. The mechanism explains how those pieces produce a result. The conclusion is conditional on that setup. For example, saying ‘hold other things equal’ means isolating a change while treating specified influences as unchanged. It does not mean those influences never change or have no effect. A model that holds income fixed can isolate a change in price; a real comparison between two dates may also need to account for changes in income and in the prices of alternatives.",
          "**Mô hình kinh tế** là cách mô tả có chủ đích, chỉ giữ lại những yếu tố cần thiết để trả lời một câu hỏi cụ thể. Trước hết, xác định kết quả cần giải thích. Sau đó nêu giả định: ai ra quyết định, họ biết gì, muốn đạt điều gì và bị giới hạn bởi những gì. Cơ chế của mô hình giải thích vì sao từ các điều kiện đó lại dẫn đến kết quả. Vì thế, kết luận chỉ có giá trị trong phạm vi giả định. Cụm ‘các yếu tố khác không đổi’ nghĩa là tách riêng một thay đổi để xem tác động của nó; không có nghĩa các yếu tố còn lại luôn bất biến hay không quan trọng. Giữ thu nhập cố định giúp ta xét riêng tác động của giá. Khi so số liệu ở hai thời điểm thực tế, có thể còn phải xét thu nhập và giá các mặt hàng thay thế.",
        ),
      ],
      [
        p(
          "Why specialization makes people rely on exchange",
          "Vì sao chuyên môn hóa khiến các bên cần trao đổi?",
        ),
        p(
          `**Division of labor** splits a production process into tasks. **Specialization** means people or firms concentrate on a narrower set of tasks or products. It can raise output because workers focus on tasks that suit their skills, improve through practice, or use tools and methods that make sense at a larger scale. But specialists no longer make everything they use. They depend on other people and on ways to exchange what they produce. More output does not tell us how the gains are shared, and specialization can make a producer more dependent on a particular buyer or supplier. Read the discussion of the division of labor in [OpenStax §1.1](${openStax}1-1-what-is-economics-and-why-is-it-important).`,
          `**Phân công lao động** là chia quá trình sản xuất thành các công việc khác nhau. **Chuyên môn hóa** là việc một người hoặc doanh nghiệp tập trung vào một số công việc hay sản phẩm nhất định. Sản lượng có thể tăng vì mỗi người làm việc phù hợp với kỹ năng, thành thạo hơn nhờ luyện tập, hoặc dùng được thiết bị và phương pháp chỉ phát huy hiệu quả khi làm ở quy mô lớn. Nhưng khi chuyên môn hóa, ta không còn tự làm mọi thứ mình cần. Ta phải dựa vào người khác và có cách trao đổi sản phẩm. Sản lượng tăng chưa cho biết lợi ích được chia ra sao. Một bên sản xuất cũng có thể phụ thuộc nhiều hơn vào một khách hàng hay nhà cung cấp. Đọc phần phân công lao động trong [OpenStax, mục 1.1](${openStax}1-1-what-is-economics-and-why-is-it-important) (tiếng Anh).`,
        ),
      ],
      [
        p(
          "Read a model without mistaking it for the economy",
          "Đọc mô hình mà không nhầm với thực tế",
        ),
        p(
          "In the textbook's two-sector circular-flow diagram, households supply labor and receive wages; firms sell goods and receive household spending. In each market, a real flow and a payment flow go in opposite directions. The diagram organizes relationships; it does not measure their size or imply that government, finance, and international trade do not exist. Use a model for what it represents, ask which omissions might alter its conclusions, and compare testable predictions with evidence. A useful model need not describe every detail, but evidence that contradicts a prediction is a reason to revisit the assumptions or mechanism.",
          "Trong sơ đồ dòng luân chuyển hai khu vực của giáo trình, hộ gia đình cung ứng lao động và nhận tiền lương; doanh nghiệp bán hàng hóa và nhận tiền chi tiêu của các hộ. Trong mỗi thị trường, dòng hàng hóa hoặc dịch vụ và dòng tiền đi theo hai hướng ngược nhau. Sơ đồ giúp thấy các mối liên hệ, không cho biết chúng lớn đến mức nào và không hàm ý nền kinh tế không có nhà nước, khu vực tài chính hay ngoại thương. Khi dùng mô hình, cần hỏi yếu tố bị lược bỏ nào có thể làm kết luận đổi. Nếu dự đoán không phù hợp với bằng chứng, hãy xem lại giả định hoặc cách mô hình giải thích kết quả.",
        ),
      ],
    ],
  },
  systems: {
    before: practice,
    minutes: 14,
    sections: [
      [
        p(
          "What every economic system has to decide",
          "Ba câu hỏi mà mọi nền kinh tế phải trả lời",
        ),
        p(
          "An **economic system** is the set of institutions, rules, and practices that organizes production and allocation. Any system must decide **what to produce**, **how to produce it**, and **who gets the output**. These questions are distinct. Choosing to produce more medical services does not settle whether public or private providers deliver them, or whether access depends on price, eligibility, or urgency. Allocation is the process that assigns limited resources or outputs among competing uses; production describes how inputs are turned into those outputs.",
          "**Hệ thống kinh tế** gồm các thể chế, quy tắc và tập quán tổ chức việc sản xuất và phân bổ nguồn lực. Nền kinh tế nào cũng phải trả lời ba câu hỏi: **sản xuất cái gì**, **sản xuất bằng cách nào** và **sản phẩm làm ra dành cho ai**. Đây là ba câu hỏi riêng. Quyết định tăng dịch vụ y tế chưa cho biết đơn vị công hay tư sẽ cung cấp, cũng chưa cho biết người bệnh được tiếp cận theo giá, theo điều kiện hưởng hay theo mức độ khẩn cấp. Sản xuất là dùng đầu vào để tạo ra sản phẩm; phân bổ là quyết định nguồn lực hoặc sản phẩm được dùng vào đâu và ai được nhận.",
        ),
      ],
      [
        p(
          "Compare the ways decisions are coordinated",
          "So sánh các cơ chế phối hợp quyết định",
        ),
        p(
          "In a **market mechanism**, buyers and sellers make separate decisions and respond to prices. Prices communicate something about demand and availability, but the ability to pay matters, and some costs to other people may not appear in a price. Under **administrative allocation**, a public authority or an organization sets quantities, priorities, or eligibility. This can direct resources to a goal regardless of ability to pay, but it takes information to set the rules and keep them current. **Custom** coordinates choices through established practices. It can make expectations predictable but may be slow to adjust when needs change. These are ways to coordinate decisions, not labels that fully describe a country. Real economies combine them.",
          "Trong **cơ chế thị trường**, người mua và người bán tự ra quyết định rồi điều chỉnh theo giá. Giá truyền một phần thông tin về nhu cầu và nguồn cung, nhưng kết quả còn phụ thuộc vào khả năng chi trả; thiệt hại gây cho người khác cũng có thể chưa được phản ánh vào giá. Khi **phân bổ theo quyết định hành chính**, cơ quan hoặc tổ chức đặt chỉ tiêu, thứ tự ưu tiên hoặc điều kiện được nhận. Cách này có thể hướng nguồn lực đến một mục tiêu mà không phụ thuộc vào khả năng trả tiền, nhưng muốn đặt và cập nhật quy tắc thì cần thông tin. **Tập quán** giúp các bên biết trước người khác thường làm gì, song đôi khi khó thay đổi khi nhu cầu đổi. Đó là các cơ chế phối hợp, không phải nhãn đủ để mô tả cả một quốc gia. Nền kinh tế thực tế thường kết hợp nhiều cơ chế.",
        ),
      ],
      [
        p(
          "Micro versus macro: choose the question first",
          "Vi mô hay vĩ mô: nhìn vào câu hỏi trước",
        ),
        p(
          "A question about a firm's hiring decision or a city's stall allocation is microeconomic. A question about total employment or inflation across the economy is macroeconomic. The same event can raise both kinds of question. To connect a price change in one market to a national price index, for instance, you also need that item's weight and the changes elsewhere. You cannot infer the aggregate result from one market alone.",
          "Câu hỏi về quyết định tuyển người của một doanh nghiệp hoặc cách một thành phố phân quầy bán hàng là câu hỏi vi mô. Câu hỏi về tổng việc làm hay lạm phát của cả nền kinh tế là câu hỏi vĩ mô. Cùng một sự kiện có thể đặt ra cả hai loại câu hỏi. Chẳng hạn, muốn biết giá một mặt hàng ảnh hưởng thế nào đến chỉ số giá cả nước, còn phải biết tỷ trọng của mặt hàng đó và giá các mặt hàng khác thay đổi ra sao. Không thể suy ra kết quả chung chỉ từ một thị trường.",
        ),
      ],
    ],
  },
  scarcity: {
    before: worked,
    append: true,
    minutes: 13,
    sections: [
      [
        p("What changes opportunity cost?", "Khi nào chi phí cơ hội thay đổi?"),
        p(
          "A trade-off is the fact that using a resource one way limits another use. Opportunity cost puts a value on the best alternative lost because of this particular decision. It depends on who is choosing, when they choose, what options they can actually take, and what they value. If deciding about one hour goes hand in hand with deciding about the rest of the day, compare entire feasible schedules instead of adding the value of incompatible activities. Use net value, measured over comparable periods. A price paid to take an option and the value of foregone time are different channels; count both if both matter, but do not count the same sacrifice twice.",
          "**Sự đánh đổi** là việc dùng nguồn lực cho mục đích này làm hạn chế khả năng dùng nó cho mục đích khác. **Chi phí cơ hội** cho biết phương án tốt nhất bị mất vì quyết định cụ thể đó đáng giá bao nhiêu. Chi phí này tùy vào người ra quyết định, thời điểm, những phương án thực sự còn làm được và điều họ coi trọng. Nếu chọn một giờ kéo theo phải đổi lịch cả ngày, hãy so các lịch khả thi, đừng cộng giá trị của những việc không thể làm cùng nhau. So lợi ích ròng trên cùng khoảng thời gian. Khoản tiền phải trả và giá trị thời gian phải dành ra là hai phần khác nhau; tính cả hai nếu đều liên quan, nhưng không tính trùng cùng một mất mát.",
        ),
      ],
      [
        p(
          "Scarcity, poverty, and zero price are different ideas",
          "Khan hiếm khác với nghèo và khác với giá bằng 0",
        ),
        p(
          `Scarcity concerns limited resources relative to their possible uses. Poverty concerns too few resources or too little income to meet a standard of living. Someone with a high income still faces scarcity if time is limited. A public service can charge no fee at the point of use and still require labor, equipment, and time. Price is one way to allocate access, not proof of whether producing or using the service consumes scarce resources. [OpenStax §1.1](${openStax}1-1-what-is-economics-and-why-is-it-important) introduces scarcity before applying it to particular choices.`,
          `Khan hiếm nói đến nguồn lực có hạn so với những việc có thể dùng nó. Nghèo là thiếu nguồn lực hoặc thu nhập để đạt một mức sống nhất định. Người thu nhập cao vẫn phải lựa chọn vì thời gian có hạn. Một dịch vụ công có thể không thu tiền lúc sử dụng, nhưng vẫn cần nhân lực, thiết bị và thời gian. Giá là một cách phân bổ quyền sử dụng, không phải căn cứ duy nhất để biết dịch vụ có tiêu tốn nguồn lực khan hiếm hay không. Đọc [OpenStax, mục 1.1](${openStax}1-1-what-is-economics-and-why-is-it-important) (tiếng Anh) để hiểu khan hiếm trước khi xét các lựa chọn cụ thể.`,
        ),
      ],
    ],
  },
  "textbook-budget-set-v1": {
    before: textbook,
    minutes: 16,
    sections: [
      [
        p(
          "The budget set and its boundary",
          "Tập hợp giỏ hàng mua được và đường biên ngân sách",
        ),
        p(
          "A **bundle** is a combination of quantities, not a list of prices. Denote by x and y the quantities of two goods, by pₓ and pᵧ their positive prices per unit, and by I the money available for those goods during the period. The **budget set** consists of all nonnegative x and y with pₓx + pᵧy ≤ I. The **budget line** uses equality: all money available for those two goods is spent. A point strictly below the line leaves part of the budget unspent; one above it is unaffordable. These conditions do not rank affordable bundles by preference. Depending on what matters to the consumer, leaving money for later may itself be desirable.",
          "**Giỏ hàng** là một tổ hợp số lượng, không phải bảng giá. Gọi x và y là số lượng của hai hàng hóa, pₓ và pᵧ là đơn giá dương, I là số tiền có thể dành cho hai hàng trong kỳ. **Tập hợp giỏ hàng mua được** gồm mọi x, y không âm thỏa pₓx + pᵧy ≤ I. **Đường ngân sách** là trường hợp dấu bằng: số tiền dành cho hai hàng được dùng hết. Điểm dưới đường còn dư tiền; điểm trên cao hơn đường thì vượt ngân sách. Ràng buộc này không cho biết người mua thích giỏ nào hơn. Tùy mục tiêu, để dành một phần tiền cho kỳ sau cũng có thể là lựa chọn hợp lý.",
        ),
      ],
      [
        p(
          "Intercepts, slope, and the units of the trade-off",
          "Giao điểm, độ dốc và đơn vị đánh đổi",
        ),
        p(
          "Put x on the horizontal axis and y on the vertical axis. If nothing is spent on y, the maximum x is I/pₓ. If nothing is spent on x, the maximum y is I/pᵧ. Each intercept is measured in units of its good, not in money. On the line, the slope is −pₓ/pᵧ. Its minus sign shows that increasing x while spending the same amount requires reducing y. The magnitude tells you how many units of y one more unit of x costs at those prices. Reversing the axes changes the ratio and its units.",
          "Đặt x trên trục ngang và y trên trục đứng. Nếu không mua y, lượng x tối đa là I/pₓ. Nếu không mua x, lượng y tối đa là I/pᵧ. Mỗi giao điểm tính bằng đơn vị hàng hóa tương ứng, không phải bằng tiền. Độ dốc của đường là −pₓ/pᵧ. Dấu âm cho biết muốn mua thêm x mà giữ nguyên tổng chi thì phải mua bớt y. Trị tuyệt đối cho biết thêm một đơn vị x phải đánh đổi bao nhiêu đơn vị y theo hai mức giá đó. Đổi hai trục thì phải đổi cả tỷ số lẫn đơn vị đo.",
        ),
      ],
      [
        p(
          "Changes in income and prices",
          "Thu nhập và giá làm đường ngân sách thay đổi ra sao?",
        ),
        p(
          "With both prices fixed, higher income moves both intercepts outward and leaves the slope unchanged. A fall in just the price of x increases its intercept while leaving the y-intercept fixed; the line pivots rather than shifting in parallel. If income and both prices double, the set is unchanged. This model assumes fixed unit prices and divisible goods. Whole units, discounts, rationing, or a separate time limit can change affordability. Nor does a wider set show whether purchases of either good actually rise; that requires information about preferences.",
          "Nếu cả hai giá giữ nguyên, thu nhập tăng làm cả hai giao điểm xa gốc hơn nhưng không đổi độ dốc. Nếu chỉ giá x giảm, giao điểm trên trục x xa gốc hơn, còn giao điểm trên trục y giữ nguyên; đường xoay chứ không dịch song song. Nếu thu nhập và cả hai giá cùng tăng gấp đôi, tập hợp giỏ hàng không đổi. Mô hình giả định đơn giá cố định và hàng hóa chia nhỏ được. Khi chỉ mua được theo đơn vị nguyên, có chiết khấu, hạn mức hoặc giới hạn về thời gian, tập hợp lựa chọn có thể khác. Mua được nhiều giỏ hơn cũng chưa cho biết lượng mua thực tế của từng mặt hàng có tăng hay không; còn phải biết sở thích của người mua.",
        ),
      ],
    ],
  },
  margin: {
    before: worked,
    minutes: 13,
    sections: [
      [
        p("What marginal means", "Cận biên nghĩa là gì?"),
        p(
          "A **marginal** measure describes a change from the current level, usually from one extra unit. Marginal benefit (MB) is the extra benefit; marginal cost (MC) is the extra cost, including opportunities lost because of that extra unit. Neither is the total or the average. Dividing the total benefit of three hours by three gives the benefit per hour on average. To decide whether to add a fourth hour, find how total benefit and total cost change between three and four.",
          "Đại lượng **cận biên** cho biết kết quả thay đổi bao nhiêu khi tăng từ mức hiện tại, thường là thêm một đơn vị. Lợi ích cận biên (MB) là phần lợi ích tăng thêm. Chi phí cận biên (MC) là phần chi phí tăng thêm, kể cả cơ hội phải từ bỏ vì đơn vị đó. Hai đại lượng này không phải tổng hay bình quân. Lấy tổng lợi ích của ba giờ chia cho ba chỉ cho biết lợi ích bình quân mỗi giờ. Muốn quyết định có học giờ thứ tư không, hãy xem tổng lợi ích và tổng chi phí đổi bao nhiêu khi tăng từ ba lên bốn giờ.",
        ),
      ],
      [
        p(
          "When comparing the next unit works",
          "Khi nào có thể xét từng đơn vị tăng thêm?",
        ),
        p(
          "If MB exceeds MC, that next unit raises net benefit. If they are equal, taking it or stopping gives the same net benefit. If MB is below MC, that unit lowers net benefit. When units must be taken in order and marginal net benefit keeps falling, stop before taking a unit that reduces net benefit. This shortcut is not universal. If later units can bring larger benefits, or options only come in bundles, compare total net benefits across all feasible quantities. Diminishing marginal benefit means each additional unit adds less benefit than the previous one; total benefit can still rise.",
          "Nếu MB lớn hơn MC, đơn vị tiếp theo làm lợi ích ròng tăng. Nếu hai đại lượng bằng nhau, chọn thêm hay dừng lại đều cho cùng lợi ích ròng. Nếu MB nhỏ hơn MC, chọn thêm làm lợi ích ròng giảm. Khi phải lấy các đơn vị theo thứ tự và phần lợi ích ròng tăng thêm giảm dần, hãy dừng trước đơn vị làm lợi ích ròng giảm. Quy tắc này không đúng cho mọi trường hợp. Nếu những đơn vị phía sau có thể đem lại lợi ích lớn hơn, hoặc chỉ được chọn theo gói, hãy so tổng lợi ích ròng của các mức khả thi. Lợi ích cận biên giảm dần nghĩa là mỗi đơn vị mới đóng góp ít hơn đơn vị trước, nhưng tổng lợi ích vẫn có thể tăng.",
        ),
      ],
      [
        p(
          "Sunk costs do not change the next choice",
          "Chi phí chìm không làm đổi lựa chọn tiếp theo",
        ),
        p(
          `A **sunk cost** cannot be recovered whichever option you now choose. It explains past spending, but does not make continuing more attractive than stopping. A refund or resale value you can still obtain is different: choosing to continue may forgo that value. Read the parts of [OpenStax §2.1](${openStax}2-1-how-individuals-make-choices-based-on-their-budget-constraint) on marginal decisions and sunk costs before following the worked example.`,
          `**Chi phí chìm** là khoản không thể thu hồi dù bây giờ chọn phương án nào. Nó cho biết đã tốn bao nhiêu trong quá khứ, nhưng không phải lý do để tiếp tục thay vì dừng. Khoản hoàn tiền hoặc tiền bán lại còn nhận được thì khác: nếu tiếp tục, bạn có thể mất khoản đó. Trước khi đọc ví dụ, xem phần quyết định cận biên và chi phí chìm trong [OpenStax, mục 2.1](${openStax}2-1-how-individuals-make-choices-based-on-their-budget-constraint) (tiếng Anh).`,
        ),
      ],
    ],
  },
  "textbook-production-frontier-efficiency-v1": {
    before: textbook,
    minutes: 16,
    sections: [
      [
        p(
          "What the frontier holds fixed",
          "Đường giới hạn giữ nguyên những gì?",
        ),
        p(
          "A **production possibilities frontier (PPF)** gives the maximum attainable output of one good for each quantity of another in a stated period. The resources, technology, and time period are fixed for one frontier. Both axes show outputs, not money. A household budget line also describes feasible combinations, but its trade-off comes from market prices. A production frontier describes what can be made and its trade-off comes from reallocating productive resources.",
          "**Đường giới hạn khả năng sản xuất (PPF)** cho biết lượng tối đa có thể làm ra của một hàng hóa ứng với từng mức sản lượng của hàng kia trong một kỳ nhất định. Mỗi đường ứng với nguồn lực, công nghệ và khoảng thời gian cho trước. Hai trục biểu diễn sản lượng, không phải tiền. Đường ngân sách cũng mô tả các tổ hợp khả thi nhưng mức đánh đổi dựa vào giá thị trường. Với đường giới hạn sản xuất, mức đánh đổi xuất phát từ việc chuyển nguồn lực giữa hai hoạt động.",
        ),
      ],
      [
        p(
          "Feasibility, productive efficiency, and allocative efficiency",
          "Khả thi, hiệu quả sản xuất và hiệu quả phân bổ",
        ),
        p(
          "In the usual downward-sloping model, an interior point is feasible but **productively inefficient**: more of at least one output is possible without reducing the other. A frontier point is **productively efficient** because increasing one output then requires reducing the other. An outside point is infeasible with the stated resources and technology. **Allocative efficiency** asks another question: which feasible mix best matches the wants or priorities being considered? The shape of the frontier alone cannot answer that, and a point on it need not be the mix society prefers. Efficiency does not tell us whether the output is distributed fairly.",
          "Trong mô hình thông thường có đường dốc xuống, điểm nằm trong đường vẫn khả thi nhưng **chưa đạt hiệu quả sản xuất**: có thể làm thêm ít nhất một sản phẩm mà không cần bớt sản phẩm kia. Điểm nằm trên đường **đạt hiệu quả sản xuất** vì lúc đó muốn làm thêm một sản phẩm phải làm bớt sản phẩm kia. Điểm nằm ngoài chưa khả thi với nguồn lực và công nghệ đã nêu. **Hiệu quả phân bổ** trả lời câu hỏi khác: cơ cấu sản lượng khả thi nào phù hợp nhất với nhu cầu hoặc ưu tiên đang xét? Chỉ nhìn đường giới hạn không trả lời được. Nằm trên đường chưa chắc là phương án được xã hội ưu tiên; đạt hiệu quả cũng chưa cho biết sản phẩm được chia có công bằng không.",
        ),
      ],
      [
        p(
          "Slope, curvature, and shifts",
          "Độ dốc, hình dạng và sự dịch chuyển",
        ),
        p(
          "The slope measures how much vertical output changes for a change in horizontal output. On a downward-sloping segment, the magnitude of that slope is the opportunity cost in vertical units per horizontal unit. Over a finite interval it is an average rate; at a point on a smooth curve the tangent gives the marginal rate. A frontier that gets steeper from left to right illustrates increasing opportunity cost: to expand the horizontal output further, producers draw on resources better suited to the vertical output. A straight frontier represents constant opportunity cost. Moving on the same frontier reallocates resources. Moving from inside toward it can put idle inputs to work. More resources or better technology can change the frontier itself, sometimes expanding one side more than the other.",
          "Độ dốc cho biết sản lượng trên trục đứng thay đổi bao nhiêu khi sản lượng trên trục ngang thay đổi. Trên đoạn dốc xuống, trị tuyệt đối của độ dốc là chi phí cơ hội, tính bằng số đơn vị hàng đứng phải bớt để tăng một đơn vị hàng ngang. Trên một khoảng, đó là mức đánh đổi bình quân; tại một điểm trên đường cong trơn, độ dốc tiếp tuyến cho biết mức đánh đổi cận biên. Nếu đường dốc hơn dần từ trái sang phải, chi phí cơ hội tăng dần: muốn tiếp tục tăng hàng trên trục ngang, phải chuyển sang dùng nguồn lực vốn phù hợp hơn với hàng trên trục đứng. Đường thẳng thể hiện chi phí cơ hội không đổi. Đi dọc cùng một đường là phân bổ lại nguồn lực. Đi từ trong ra gần đường có thể là tận dụng nguồn lực nhàn rỗi. Thêm nguồn lực hoặc cải tiến công nghệ có thể làm đường giới hạn đổi vị trí, đôi khi mở rộng một phía nhiều hơn phía kia.",
        ),
      ],
    ],
  },
  ppf: {
    before: p("![The frontier", "![PPF nối"),
    minutes: 13,
    sections: [
      [
        p("Read the axes before the curve", "Đọc hai trục trước khi đọc đường"),
        p(
          "A coordinate (x, y) reports the quantities of two outputs made in the same period. To test a point, start at its horizontal quantity and find the largest vertical quantity possible at that position. A proposal above this limit is outside the frontier. A smaller vertical quantity is feasible but inside in the standard model. Look at the axes and units before comparing points; the graph below uses bags of rice and baskets of vegetables, while the interactive practice uses different products.",
          "Một điểm (x, y) cho biết lượng của hai sản phẩm làm ra trong cùng kỳ. Muốn kiểm tra một phương án, bắt đầu từ sản lượng trên trục ngang rồi tìm sản lượng tối đa trên trục đứng tại vị trí đó. Phương án vượt giới hạn này nằm ngoài đường. Phương án có sản lượng hàng đứng thấp hơn thì khả thi nhưng nằm trong đường theo mô hình đang dùng. Đọc tên trục và đơn vị trước khi so các điểm. Hình dưới dùng bao gạo và giỏ rau, còn bài tương tác dùng hai sản phẩm khác.",
        ),
      ],
      [
        p(
          "Calculate a trade-off with its direction and units",
          "Tính mức đánh đổi đúng chiều và đúng đơn vị",
        ),
        p(
          "When you move right along a downward-sloping frontier, find how many units of vertical output are lost and divide by how many horizontal units are gained. The result is a positive cost per extra horizontal unit. Going left answers a different question: how much horizontal output must be given up for more vertical output? Do not attach the old units to that new ratio. A straight segment lets you interpolate within it. If the slope changes at a corner, the average over several segments need not equal the trade-off on any one segment.",
          "Khi đi sang phải dọc đường dốc xuống, lấy lượng sản phẩm trên trục đứng bị giảm chia cho lượng sản phẩm trên trục ngang tăng thêm. Kết quả là chi phí dương tính trên mỗi đơn vị hàng ngang tăng thêm. Đi sang trái trả lời câu hỏi ngược lại: phải bớt bao nhiêu hàng ngang để có thêm hàng đứng? Không dùng đơn vị của tỷ số cũ cho tỷ số mới. Nếu nối hai điểm bằng đoạn thẳng, có thể tính các mức ở giữa đoạn. Khi độ dốc đổi tại chỗ gấp khúc, mức đánh đổi bình quân trên nhiều đoạn có thể khác mức đánh đổi của từng đoạn.",
        ),
      ],
    ],
  },
  claims: {
    before: practice,
    minutes: 14,
    sections: [
      [
        p(
          "Two kinds of claims, two kinds of support",
          "Hai loại nhận định, hai cách lập luận",
        ),
        p(
          "A **positive claim** describes what happened, predicts what might happen, or proposes an explanation. Its defining feature is that evidence could in principle support or contradict it. ‘Positive’ does not mean correct, beneficial, or optimistic. A **normative claim** judges what is desirable or what someone should do. It depends on a criterion such as efficiency, equal access, or protecting people with low incomes. Evidence can show the consequences of applying a criterion, but it does not choose that criterion for us.",
          "**Nhận định thực chứng** mô tả điều đã xảy ra, dự báo điều có thể xảy ra hoặc đề xuất một cách giải thích. Đặc điểm chính là về nguyên tắc có thể dùng bằng chứng để ủng hộ hoặc bác bỏ. ‘Thực chứng’ không có nghĩa là chắc chắn đúng, có lợi hay lạc quan. **Nhận định chuẩn tắc** đánh giá điều gì đáng mong muốn hoặc nên làm. Nó dựa trên tiêu chí như hiệu quả, cơ hội tiếp cận bình đẳng hay bảo vệ người có thu nhập thấp. Bằng chứng giúp ta hiểu hệ quả của việc áp dụng một tiêu chí, nhưng không tự chọn tiêu chí thay ta.",
        ),
      ],
      [
        p(
          "Separate observation from causation",
          "Tách điều quan sát được khỏi nguyên nhân",
        ),
        p(
          "An observation reports a measured fact for a particular group and period. A causal claim says an outcome would have differed without a particular change. Observing an outcome before and after something changes is not enough: other influences may also have changed. Ask what comparison would help estimate the outcome without the change. In an argument based on a public report, write the measured fact, the proposed causal explanation, and the value judgment as separate sentences before evaluating them.",
          "Quan sát cho biết một kết quả đã đo được ở một nhóm và trong một giai đoạn cụ thể. Nhận định nhân quả đi xa hơn: nó nói rằng nếu không có một thay đổi nhất định thì kết quả đã khác. Chỉ nhìn số trước và sau chưa đủ, vì những yếu tố khác cũng có thể đã thay đổi. Hãy hỏi phép so sánh nào giúp ước lượng điều có thể xảy ra nếu không có thay đổi đó. Khi đọc một báo cáo, thử viết riêng điều đã đo, nguyên nhân được đề xuất và tiêu chí đánh giá trước khi xem lập luận có thuyết phục không.",
        ),
      ],
      [
        p("Reasoning about a recommendation", "Đọc một kiến nghị chính sách"),
        p(
          "Recommendations often contain both kinds of claim. Two people may agree on a measured effect and disagree about whether the gain is worth the cost. Conversely, people who share a goal may disagree because they predict different effects. State which of those disagreements you face. A model of how people respond to incentives is not a moral claim about how people ought to behave, nor does it require that people care only about money.",
          "Kiến nghị thường chứa cả hai loại nhận định. Hai người có thể đồng ý về tác động đã đo nhưng bất đồng vì một bên thấy lợi ích đáng với chi phí còn bên kia thì không. Ngược lại, hai người cùng mục tiêu vẫn có thể bất đồng vì dự báo tác động khác nhau. Hãy chỉ ra bất đồng nằm ở đâu. Mô hình mô tả cách con người phản ứng trước lợi ích và chi phí không phải lời phán xét họ nên hành xử ra sao, cũng không đòi hỏi họ chỉ quan tâm đến tiền.",
        ),
      ],
    ],
  },
};

export function deepenMicroFoundationsReading(
  body: string,
  plan: Reading,
  lang: 0 | 1,
) {
  const start = plan.before ? body.indexOf(plan.before[lang]) : body.length;
  if (start < 0) return body;
  return [
    plan.append ? body.slice(0, start).trimEnd() : null,
    ...plan.sections.map(([heading, text]) =>
      readingSection(heading, text[lang], lang),
    ),
    body.slice(start),
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const microFoundationsIntroTitle = p(
  "Section map: Economics and the economy",
  "Mở đầu: Kinh tế học và nền kinh tế",
);
export const microFoundationsIntro = p(
  "This section asks why choices are necessary when resources have competing uses, and how economists make those choices easier to analyze. The theory follows OpenStax, *Principles of Microeconomics 3e*, Chapters 1 and 2.\n\n## Economics and its methods\n\nStart with the questions that microeconomics asks. Learn what assumptions do, how households and firms interact, and how markets, institutions, and custom organize economic activity.\n\n## Choice under constraints\n\nDistinguish scarcity from market shortage, then learn how to identify the best forgone alternative, read a budget line, and compare the extra benefit and cost of one more unit. The production frontier extends the idea of constraints to what an economy can make. Before using the frontier in the graph exercise, distinguish feasibility, productive efficiency, and allocative efficiency.\n\n## Evidence and decisions\n\nPractice separating observations, causal claims, and judgments about what to do. Then use the workshops to apply the ideas. At the end, try the original chapter questions and the selected textbook exercises before the graded review.",
  "Phần này giải thích vì sao phải lựa chọn khi cùng một nguồn lực có thể dùng cho nhiều việc, và cách kinh tế học giúp ta phân tích các lựa chọn đó. Mạch lý thuyết dựa trên chương 1 và 2 của *Principles of Microeconomics*, ấn bản thứ ba, OpenStax.\n\n## Kinh tế học nghiên cứu và lập luận ra sao?\n\nBắt đầu từ những câu hỏi của kinh tế vi mô. Tìm hiểu vai trò của giả định, cách hộ gia đình và doanh nghiệp tác động qua lại, và vì sao thị trường, thể chế và tập quán có thể tổ chức hoạt động kinh tế theo những cách khác nhau.\n\n## Lựa chọn khi nguồn lực có hạn\n\nPhân biệt khan hiếm với thiếu hụt trên thị trường. Sau đó học cách xác định phương án tốt nhất phải từ bỏ, đọc đường ngân sách và so lợi ích với chi phí của một đơn vị tăng thêm. Đường giới hạn khả năng sản xuất mở rộng cách nhìn này sang những gì một nền kinh tế có thể làm ra. Trước khi làm bài đọc đồ thị, hãy phân biệt tính khả thi, hiệu quả sản xuất và hiệu quả phân bổ.\n\n## Từ bằng chứng đến quyết định\n\nPhân biệt điều quan sát được, nhận định nhân quả và đánh giá về điều nên làm. Sau đó dùng các bài thực hành để vận dụng. Cuối phần, làm thử câu hỏi luyện tập và các bài được chọn trong giáo trình trước khi làm bài ôn tập tính điểm.",
);

const chapterChecks: readonly ReadingPractice[] = [
  [
    p(
      "How can a household be a seller in one market and a buyer in another? Is a firm's choice about hiring microeconomic or macroeconomic?",
      "Vì sao hộ gia đình có thể là bên bán trong thị trường này nhưng là bên mua trong thị trường khác? Việc một doanh nghiệp quyết định tuyển người là câu hỏi vi mô hay vĩ mô?",
    ),
    p(
      "A household sells labor and buys goods or services. The firm is on the opposite side of each flow: it hires labor and sells output. A single firm's hiring choice is a microeconomic question even if it hires many workers. Total employment across the economy is an aggregate question.",
      "Hộ gia đình cung ứng lao động và mua hàng hóa hoặc dịch vụ. Doanh nghiệp ở phía ngược lại: thuê lao động và bán sản phẩm. Quyết định tuyển người của một doanh nghiệp là vấn đề vi mô, dù doanh nghiệp tuyển nhiều người. Tổng việc làm của cả nền kinh tế là câu hỏi vĩ mô.",
    ),
  ],
  [
    p(
      "An extra unit adds less benefit than the last one, but its benefit is still greater than its cost. Does that unit raise or lower net benefit? Would an unrecoverable payment already made change the answer?",
      "Đơn vị tiếp theo đem lại ít lợi ích hơn đơn vị trước, nhưng lợi ích vẫn lớn hơn chi phí của chính đơn vị đó. Nếu chọn thêm, lợi ích ròng tăng hay giảm? Một khoản đã trả và không thu hồi được có làm đổi câu trả lời không?",
    ),
    p(
      "It raises net benefit. Compare its added benefit with its own added cost, not with the previous unit's benefit. An unrecoverable payment is the same whether you take the extra unit or stop, so it does not change the comparison.",
      "Lợi ích ròng tăng. Hãy so phần lợi ích tăng thêm với chi phí tăng thêm của chính đơn vị đó, không so với mức lợi ích của đơn vị trước. Khoản không thể thu hồi vẫn như nhau dù bạn chọn thêm hay dừng, nên không làm đổi phép so sánh.",
    ),
  ],
  [
    p(
      "Two points lie on the same production frontier. One has more education and the other has more health services. Can the frontier by itself tell you which is allocatively efficient?",
      "Hai điểm cùng nằm trên một đường giới hạn khả năng sản xuất. Điểm này có nhiều dịch vụ giáo dục hơn; điểm kia có nhiều dịch vụ y tế hơn. Chỉ nhìn đường giới hạn có xác định được điểm nào đạt hiệu quả phân bổ không?",
    ),
    p(
      "Both are productively efficient under the model. Choosing which mix better serves society requires information about needs and a way of weighing priorities; it does not follow from the frontier's shape alone.",
      "Cả hai đều đạt hiệu quả sản xuất theo mô hình. Muốn biết cơ cấu nào phù hợp hơn với xã hội, cần thông tin về nhu cầu và cách cân nhắc các ưu tiên. Chỉ nhìn hình dạng đường giới hạn không đủ để kết luận.",
    ),
  ],
  [
    p(
      "A report says that queues got shorter after a price increase, so the new price should stay. Identify the observation, the implicit causal claim, and the value judgment.",
      "Báo cáo viết rằng hàng chờ ngắn lại sau khi giá tăng, vì vậy nên giữ mức giá mới. Chỉ ra đâu là điều quan sát được, đâu là nhận định nhân quả ngầm dùng và đâu là đánh giá về điều nên làm.",
    ),
    p(
      "Shorter queues after the increase are the observation. Saying the higher price caused that change is a causal claim, not established by timing alone. Keeping the new price is a recommendation that needs a criterion, such as how to weigh shorter waits against the loss of access for people unable to pay.",
      "Hàng chờ ngắn lại sau khi tăng giá là điều quan sát được. Nói giá cao hơn gây ra thay đổi đó là nhận định nhân quả; trình tự thời gian chưa đủ chứng minh. Giữ giá mới là kiến nghị, cần nói rõ tiêu chí, chẳng hạn cân nhắc thời gian chờ giảm so với khả năng tiếp cận của người không trả được giá mới.",
    ),
  ],
];

export function deepenMicroFoundationsPractice(body: string, lang: 0 | 1) {
  const heading = lang
    ? "## Bài tập và tài liệu ôn thêm"
    : "## Further practice and review";
  const before = body.indexOf(heading);
  if (before < 0) return body;
  const firstLink = body.indexOf("\n- [", before);
  if (firstLink < 0) return body;
  const focus = lang
    ? "Ở chương 1, làm câu ôn 12–13 và 16–18 về cấp độ phân tích và cách tổ chức nền kinh tế. Ở chương 2, làm câu tự kiểm tra 1–4 để phân biệt sự dịch chuyển đường ngân sách, thay đổi đường giới hạn và hai nghĩa của hiệu quả. Các bài tập giáo trình bằng tiếng Anh."
    : "In Chapter 1, try review questions 12–13 and 16–18 for the level of analysis and organization of economies. In Chapter 2, try self-checks 1–4 to distinguish a budget-line change, a frontier change, and the two meanings of efficiency.";
  return [
    body.slice(0, before).trimEnd(),
    ...chapterChecks.map(
      ([prompt, answer], i) =>
        `### ${i + 6}. ${prompt[lang]}\n\n::reading-answer\n\n${answer[lang]}\n\n::end-reading-answer`,
    ),
    heading + "\n\n" + focus + "\n" + body.slice(firstLink),
  ].join("\n\n");
}
