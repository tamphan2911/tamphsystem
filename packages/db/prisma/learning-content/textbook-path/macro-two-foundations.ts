import { core, macroTwoId } from "../macroeconomics-2/model";
import { p, type Concept, type TextbookSection } from "./model";

export const chapter = (label: string, page: string) =>
  [`CORE Econ, ${label}`, core + page] as const;
export function macroTwoSection(
  key: string,
  data: Omit<TextbookSection, "moduleId" | "introKey" | "practiceSource">,
): TextbookSection {
  return {
    ...data,
    moduleId: `${macroTwoId}-${key}`,
    introKey: "introduction",
    practiceSource: p(
      "CORE Econ embeds questions and exercises in the chapter. Use these English-language links after answering the questions above.",
      "CORE Econ đặt câu hỏi và bài tập ngay trong từng mục. Sau khi tự trả lời các câu trên, em có thể luyện thêm theo các liên kết tiếng Anh dưới đây.",
    ),
  };
}

export const afterIntro = "introduction";
export const concepts = (...items: Concept[]) => items;

export const macroTwoFoundations = [
  macroTwoSection("labor", {
    coreKeys: ["wage-setting", "price-setting"],
    bookRange: p(
      "CORE Econ Units 1–2: §§1.3–1.8, then §2.4.",
      "CORE Econ, chương 1–2: mục 1.3–1.8, sau đó đến mục 2.4.",
    ),
    map: p(
      "Start with how employment and participation are measured. Then build the wage-setting and price-setting curves separately. Study policies that shift the curves before applying their intersection in the lab. Recall real versus nominal wages from Macroeconomics I.",
      "Trước hết, phân biệt cách đo việc làm, thất nghiệp và mức tham gia lực lượng lao động. Tiếp theo, học riêng đường xác lập tiền lương và đường xác lập giá. Xét chính sách làm dịch chuyển từng đường trước khi vận dụng giao điểm trong bài thực hành. Ôn lại lương thực tế và lương danh nghĩa ở Kinh tế vĩ mô I.",
    ),
    concepts: concepts(
      {
        key: "labor-force-denominators",
        after: afterIntro,
        title: p(
          "Employment, unemployment and participation",
          "Việc làm, thất nghiệp và tham gia lực lượng lao động",
        ),
        passage: chapter(
          "§1.3",
          "01-supply-side-macroeconomy-03-output-employment-inactivity.html",
        ),
        focus: p(
          "Identify the denominator of each of the three rates.",
          "Xác định mẫu số của từng tỷ lệ.",
        ),
        theory: [
          [
            p(
              "Three labor-market states",
              "Ba trạng thái trên thị trường lao động",
            ),
            p(
              "The working-age population consists of the employed, the unemployed, and people outside the labor force. In the basic survey definition, the unemployed have no job, are available to work, and are actively seeking work. The labor force is the first two groups together. Lack of a job alone is not enough to classify someone as unemployed.",
              "Dân số trong độ tuổi lao động gồm người có việc làm, người thất nghiệp và người ngoài lực lượng lao động. Theo định nghĩa điều tra cơ bản, người thất nghiệp không có việc làm, đang tìm việc và sẵn sàng làm việc. Lực lượng lao động gồm hai nhóm đầu. Không có việc làm chưa đủ để được xếp vào nhóm thất nghiệp.",
            ),
          ],
          [
            p("Three denominators", "Mẫu số của các tỷ lệ"),
            p(
              "The unemployment rate divides the unemployed by the labor force. The employment rate and participation rate instead divide the employed and the labor force, respectively, by the working-age population. When comparing places or survey dates, check the age range and reference period before attributing a change to the economy.",
              "Tỷ lệ thất nghiệp lấy số người thất nghiệp chia cho lực lượng lao động. Tỷ lệ có việc làm lấy số người có việc làm chia cho dân số trong độ tuổi lao động; tỷ lệ tham gia dùng cùng mẫu số nhưng lấy lực lượng lao động làm tử số. Khi so sánh giữa các địa phương hoặc các kỳ điều tra, hãy đối chiếu độ tuổi và thời kỳ tính trước khi giải thích biến động.",
            ),
          ],
          [
            p(
              "What a lower rate can hide",
              "Tỷ lệ thất nghiệp giảm chưa chắc là có thêm việc làm",
            ),
            p(
              "When an unemployed person stops looking and moves outside the labor force, both the unemployment count and its denominator fall. If others' status stays the same and there are employed people, the unemployment rate falls while the employment rate is unchanged. The participation rate reveals the exit that unemployment alone does not show.",
              "Khi một người thất nghiệp ngừng tìm việc và ra khỏi lực lượng lao động, cả tử số lẫn mẫu số của tỷ lệ thất nghiệp đều giảm. Nếu các nhóm khác không đổi và nền kinh tế vẫn có người đang làm việc, tỷ lệ thất nghiệp giảm nhưng tỷ lệ có việc làm không đổi. Tỷ lệ tham gia giảm mới cho thấy người đó đã rời lực lượng lao động.",
            ),
          ],
        ],
      },
      {
        key: "wage-price-equilibrium",
        after: "price-setting",
        title: p(
          "Supply-side equilibrium and involuntary unemployment",
          "Cân bằng phía cung và thất nghiệp không tự nguyện",
        ),
        passage: chapter(
          "§1.8",
          "01-supply-side-macroeconomy-08-ws-ps-equilibrium.html",
        ),
        focus: p(
          "Read the axes in Figure 1.23 and explain each condition checked by the intersection.",
          "Đọc hai trục ở Hình 1.23 và giải thích giao điểm thỏa mãn những điều kiện nào.",
        ),
        theory: [
          [
            p(
              "Two conditions at once",
              "Hai điều kiện phải cùng được thỏa mãn",
            ),
            p(
              "The wage-setting curve gives the real wage at which firms can elicit effort for each employment level. The price-setting curve gives the real wage that firms' productivity and markup allow. At their intersection, the same pair of employment and real wage satisfies both conditions.",
              "Đường xác lập lương cho biết ở mỗi mức việc làm, doanh nghiệp cần trả lương thực tế bao nhiêu để người lao động có động lực làm việc. Đường xác lập giá cho biết năng suất và mức cộng giá cho phép trả mức lương thực tế nào. Tại giao điểm, cùng một mức việc làm và lương thực tế thỏa mãn cả hai điều kiện.",
            ),
          ],
          [
            p(
              "Why lower wages do not automatically clear the market",
              "Vì sao hạ lương không tự động làm cung cầu bằng nhau?",
            ),
            p(
              "People who would accept a job at the prevailing wage may still be unable to find one. Paying less can make the threat of dismissal less effective for existing staff, so firms need not profit from undercutting the prevailing wage. This is how involuntary unemployment can persist at the intersection.",
              "Một số người sẵn sàng làm việc ở mức lương hiện hành nhưng vẫn không tìm được việc. Trả lương thấp hơn có thể khiến nhân viên đang làm ít lo mất việc hơn và giảm nỗ lực; doanh nghiệp vì thế chưa chắc có lợi khi hạ lương. Đó là lý do thất nghiệp không tự nguyện có thể tồn tại ngay tại giao điểm.",
            ),
          ],
          [
            p(
              "What the intersection does not fix",
              "Điều giao điểm không quyết định",
            ),
            p(
              "This is a supply-side benchmark. Weak spending can keep actual employment below it in the short run. A difference between actual employment and the benchmark does not, by itself, identify which wage-setting or price-setting determinant has changed.",
              "Đây là mức tham chiếu của phía cung. Trong ngắn hạn, chi tiêu yếu có thể khiến việc làm thực tế thấp hơn mức này. Nếu hai mức khác nhau, chỉ riêng chênh lệch đó chưa cho biết yếu tố nào của quá trình xác lập lương hoặc giá đã thay đổi.",
            ),
          ],
        ],
      },
      {
        key: "labor-policy-curves",
        after: "price-setting",
        title: p(
          "Labor-market policy and shifts in wage and price setting",
          "Chính sách lao động làm dịch chuyển đường xác lập lương và giá",
        ),
        passage: chapter(
          "§2.4",
          "02-unemployment-wages-inequality-04-labour-market-policies.html",
        ),
        focus: p(
          "Separate policies that affect productivity from those that change the worker’s fallback option.",
          "Phân biệt chính sách làm thay đổi năng suất với chính sách làm thay đổi thu nhập hoặc điều kiện sống khi mất việc.",
        ),
        theory: [
          [
            p(
              "Keep the two mechanisms separate",
              "Hai đường biểu thị hai cơ chế khác nhau",
            ),
            p(
              "The wage-setting curve gives the real wage firms need to offer to elicit effort at each employment level. The price-setting curve gives the real wage consistent with firms' pricing at a given productivity and markup. Their intersection is a model equilibrium, not a promise of jobs for all willing workers.",
              "Đường xác lập lương cho biết ở mỗi mức việc làm, doanh nghiệp cần trả mức lương thực tế nào để người lao động có động lực làm việc. Đường xác lập giá cho biết mức lương thực tế tương ứng với năng suất và mức cộng giá của doanh nghiệp. Giao điểm là trạng thái cân bằng của mô hình, không có nghĩa là ai muốn làm việc cũng có việc.",
            ),
          ],
          [
            p(
              "Productivity versus fallback income",
              "Năng suất và thu nhập khi mất việc",
            ),
            p(
              "Higher output per worker raises the real wage compatible with the same markup. More generous benefits can instead reduce the income loss from dismissal, raising the wage needed to sustain effort at the same employment. Each conclusion assumes the other determinants of the relevant curves stay fixed.",
              "Khi sản lượng trên mỗi lao động tăng, doanh nghiệp có thể trả lương thực tế cao hơn mà vẫn giữ nguyên mức cộng giá. Trợ cấp thất nghiệp cao hơn lại làm người lao động mất ít thu nhập hơn nếu bị cho thôi việc. Khi đó, doanh nghiệp có thể phải trả lương cao hơn để duy trì động lực ở cùng mức việc làm. Cả hai lập luận đều giả định các yếu tố khác không đổi.",
            ),
          ],
          [
            p(
              "One change can affect both curves",
              "Một chính sách có thể tác động lên cả hai đường",
            ),
            p(
              "A policy can improve matching or productivity and also change the cost of job loss. Trace the two channels separately before predicting the intersection. The isolated wage-setting result does not estimate the total effect of real unemployment insurance or training.",
              "Một chính sách có thể vừa giúp người lao động tìm được công việc phù hợp hoặc làm việc năng suất hơn, vừa thay đổi thiệt hại khi mất việc. Hãy xét từng tác động rồi mới dự đoán giao điểm. Chỉ nhìn vào đường xác lập lương không đủ để kết luận tác động chung của trợ cấp thất nghiệp hay đào tạo.",
            ),
          ],
        ],
      },
    ),
    review: [
      [
        p(
          "Can employment stay unchanged while unemployment and participation both fall? Describe the transition.",
          "Tỷ lệ có việc làm có thể không đổi trong khi tỷ lệ thất nghiệp và tỷ lệ tham gia cùng giảm không? Vì sao?",
        ),
        p(
          "Yes. Some unemployed people leave the labor force. Employment and the working-age denominator do not change. The unemployment share falls because the people who leave are all in its numerator.",
          "Có. Một số người thất nghiệp ngừng tìm việc và rời lực lượng lao động. Số người có việc làm và dân số trong độ tuổi lao động không đổi. Tỷ lệ thất nghiệp giảm vì những người rời lực lượng lao động đều thuộc nhóm thất nghiệp.",
        ),
      ],
      [
        p(
          "Productivity rises at the same markup. Which curve moves first, and why is this not a movement along the wage-setting curve?",
          "Năng suất tăng, mức cộng giá không đổi. Đường nào dịch chuyển trước? Vì sao đây không phải là di chuyển dọc đường xác lập lương?",
        ),
        p(
          "Price setting moves up: more output per worker raises the real wage consistent with the same markup. A different equilibrium can then lie elsewhere on the unchanged wage-setting curve.",
          "Đường xác lập giá dịch lên vì sản lượng trên mỗi lao động tăng, cho phép trả lương thực tế cao hơn với cùng mức cộng giá. Sau đó, cân bằng mới có thể nằm ở một điểm khác trên đường xác lập lương chưa dịch chuyển.",
        ),
      ],
      [
        p(
          "Why can workers remain unemployed at the wage-setting and price-setting intersection?",
          "Vì sao vẫn có người thất nghiệp tại giao điểm của hai đường?",
        ),
        p(
          "Firms are not setting a wage simply to clear the market. The wage also sustains effort, so cutting it to hire all willing workers need not be profitable.",
          "Doanh nghiệp không chỉ đặt lương để cung và cầu lao động bằng nhau. Lương còn tạo động lực làm việc, nên hạ lương để tuyển tất cả người muốn làm chưa chắc có lợi cho doanh nghiệp.",
        ),
      ],
    ],
    reviewLinks: [
      chapter(
        "Exercise 1.1: Employment and participation",
        "01-supply-side-macroeconomy-03-output-employment-inactivity.html#exercise-11-employment-unemployment-and-participation",
      ),
      chapter(
        "Question 1.7: Model equilibrium",
        "01-supply-side-macroeconomy-08-ws-ps-equilibrium.html#question-17-choose-the-correct-answers",
      ),
      chapter(
        "Exercise 2.3: Labor policy",
        "02-unemployment-wages-inequality-04-labour-market-policies.html#exercise-23-unemployment-rates-and-labour-market-policies",
      ),
    ],
  }),
  macroTwoSection("demand", {
    coreKeys: ["income-news"],
    bookRange: p(
      "CORE Econ Unit 3: §§3.6 and 3.9–3.12.",
      "CORE Econ, chương 3: mục 3.6 và 3.9–3.12.",
    ),
    map: p(
      "Learn how spending feeds back into income, then how households plan consumption and what changes when borrowing is limited. Afterwards, apply that distinction and compare it with the firm's investment decision. Recall planned expenditure and unexpected inventory changes from Macroeconomics I.",
      "Học cách chi tiêu làm thay đổi thu nhập, rồi tìm hiểu cách hộ gia đình phân bổ tiêu dùng qua thời gian và điều gì xảy ra khi không vay được thêm. Sau đó, vận dụng hai trường hợp này và so sánh với quyết định đầu tư của doanh nghiệp. Ôn lại chi tiêu dự kiến và biến động tồn kho ngoài dự kiến ở Kinh tế vĩ mô I.",
    ),
    concepts: concepts(
      {
        key: "aggregate-expenditure-feedback",
        after: afterIntro,
        title: p(
          "Induced spending and the multiplier mechanism",
          "Chi tiêu phát sinh khi thu nhập tăng và cơ chế số nhân",
        ),
        passage: chapter(
          "§3.6",
          "03-aggregate-demand-06-introducing-multiplier-model.html",
        ),
        focus: p(
          "Trace where the second round of spending comes from.",
          "Lần theo nguồn gốc của lượt chi tiêu thứ hai.",
        ),
        theory: [
          [
            p(
              "Autonomous versus induced spending",
              "Chi tiêu tự định và chi tiêu phụ thuộc vào thu nhập",
            ),
            p(
              "Autonomous spending is the part that does not vary with current output in the model. Induced consumption changes when disposable income changes. The marginal propensity to consume describes the added consumption per additional unit of disposable income, not the share of total income already spent.",
              "Chi tiêu tự định là phần không thay đổi theo sản lượng hiện tại trong mô hình. Chi tiêu tiêu dùng phụ thuộc vào thu nhập sẽ thay đổi khi thu nhập khả dụng thay đổi. Khuynh hướng tiêu dùng cận biên cho biết hộ chi thêm bao nhiêu khi thu nhập khả dụng tăng một đơn vị; đó không phải tỷ trọng tiêu dùng trong toàn bộ thu nhập.",
            ),
          ],
          [
            p(
              "Adjustment in rounds",
              "Thu nhập và chi tiêu tăng qua nhiều lượt",
            ),
            p(
              "With spare capacity and fixed prices, higher initial demand can raise output and income. Households spend part of that extra income, which adds another round of output. Each round is smaller if part of the extra income is saved, taxed or spent on imports. Equilibrium is where planned spending equals output, not where every household spends all its income.",
              "Khi còn năng lực sản xuất chưa sử dụng và giá chưa đổi, cầu tăng ban đầu có thể làm sản lượng và thu nhập tăng. Hộ gia đình chi một phần thu nhập tăng thêm, khiến sản lượng tiếp tục tăng. Mức tăng ở mỗi lượt nhỏ dần nếu một phần thu nhập được tiết kiệm, nộp thuế hoặc dùng để mua hàng nhập khẩu. Cân bằng xảy ra khi chi tiêu dự kiến bằng sản lượng, chứ không phải khi mọi hộ tiêu hết thu nhập.",
            ),
          ],
          [
            p("Conditions matter", "Điều kiện áp dụng"),
            p(
              "The model holds prices and other spending determinants fixed. If capacity is tight, some extra spending may raise prices instead of output. A central bank response can also alter investment. The fixed-price result does not by itself measure the multiplier in a real economy.",
              "Mô hình giữ giá và các yếu tố khác chi phối chi tiêu không đổi. Nếu sản xuất đã gần hết công suất, cầu tăng có thể đẩy giá lên thay vì làm sản lượng tăng tương ứng. Phản ứng của ngân hàng trung ương cũng có thể làm đầu tư thay đổi. Không thể lấy kết quả của mô hình giá cố định làm số nhân thực tế của một nền kinh tế.",
            ),
          ],
        ],
      },
      {
        key: "binding-credit-constraint",
        after: "income-news",
        title: p(
          "Consumption smoothing under a borrowing limit",
          "Dàn đều tiêu dùng khi có giới hạn vay",
        ),
        passage: chapter(
          "§3.10",
          "03-aggregate-demand-10-shocks-and-limits-to-consumption.html",
        ),
        focus: p(
          "Compare a household able to borrow against future income with one unable to do so.",
          "So sánh hộ có thể vay dựa trên thu nhập tương lai với hộ không thể vay như vậy.",
        ),
        theory: [
          [
            p(
              "Feasible is different from preferred",
              "Phương án mong muốn chưa chắc khả thi",
            ),
            p(
              "Consumption smoothing means distributing spending across time rather than matching every income fluctuation. The intertemporal budget links today's spending, interest and tomorrow's resources. A borrowing limit further rules out some spending plans that would otherwise satisfy the lifetime budget.",
              "Dàn đều tiêu dùng là phân bổ chi tiêu qua các kỳ thay vì điều chỉnh theo từng biến động thu nhập. Ràng buộc ngân sách liên thời kỳ liên hệ chi tiêu hôm nay, tiền lãi và nguồn lực ngày mai. Giới hạn vay loại bỏ thêm một số phương án chi tiêu, kể cả phương án vẫn cân đối được trong cả hai kỳ.",
            ),
          ],
          [
            p("When the limit binds", "Khi giới hạn vay thực sự ràng buộc"),
            p(
              "The limit binds when the household would choose to borrow more at the given interest rate if permitted. If it would borrow less than the limit anyway, relaxing the limit does not change today's choice. A future pay rise increases lifetime resources but does not necessarily put more cash in today's budget.",
              "Giới hạn có tính ràng buộc khi hộ muốn vay thêm ở lãi suất hiện tại nhưng không được phép. Nếu hộ vốn chỉ muốn vay ít hơn hạn mức, nới hạn mức không làm họ đổi quyết định hôm nay. Lương kỳ sau tăng làm nguồn lực cả hai kỳ tăng, nhưng tiền có thể chi ngay hôm nay chưa chắc tăng.",
            ),
          ],
          [
            p(
              "Avoid a universal MPC",
              "Không áp một khuynh hướng tiêu dùng cận biên cho mọi hộ",
            ),
            p(
              "A cash-constrained household may spend more of a current transfer than a household able to shift resources across dates. That contrast motivates different marginal propensities to consume in the aggregate model. It does not imply that every constrained household spends an entire transfer.",
              "Một hộ đang thiếu tiền mặt có thể chi phần lớn hơn từ khoản trợ cấp nhận ngay so với hộ có thể chuyển nguồn lực giữa các kỳ. Đây là một lý do khiến khuynh hướng tiêu dùng cận biên khác nhau giữa các nhóm hộ. Điều đó không có nghĩa là hộ nào bị hạn chế vay cũng tiêu hết khoản trợ cấp.",
            ),
          ],
        ],
      },
    ),
    review: [
      [
        p(
          "Is an extra purchase prompted by higher current household income autonomous or induced?",
          "Một hộ mua thêm vì thu nhập hiện tại tăng. Khoản chi tăng thêm đó là chi tiêu tự định hay chi tiêu phụ thuộc thu nhập?",
        ),
        p(
          "It is induced spending. An initial purchase that does not depend on current income can start the process; spending out of the resulting income extends it.",
          "Đó là chi tiêu phụ thuộc vào thu nhập. Một khoản mua ban đầu không phụ thuộc vào thu nhập hiện tại có thể khởi đầu quá trình; chi từ phần thu nhập phát sinh tạo ra lượt chi tiếp theo.",
        ),
      ],
      [
        p(
          "Why can a payment next year change spending today for one household but not another?",
          "Vì sao biết sẽ nhận một khoản tiền vào năm sau có thể làm hộ này chi thêm hôm nay nhưng hộ khác thì không?",
        ),
        p(
          "A household that can borrow against the payment can bring spending forward. For one already at a binding credit cap with no available savings, the payment need not change its current resources.",
          "Hộ có thể vay dựa trên khoản tiền đó sẽ có khả năng chi trước. Hộ đã vay hết hạn mức và không còn tiền tiết kiệm chưa chắc có thêm nguồn lực để chi hôm nay.",
        ),
      ],
      [
        p(
          "With the same initial demand rise, why can more import spending weaken the domestic multiplier?",
          "Cầu ban đầu tăng như nhau. Vì sao mua nhiều hàng nhập khẩu hơn có thể làm số nhân trong nước nhỏ đi?",
        ),
        p(
          "More of each round goes to foreign output. The increase in income for domestic producers is smaller, leaving less domestic income to finance the next round.",
          "Ở mỗi lượt chi, phần dành cho sản phẩm nước ngoài lớn hơn. Thu nhập tăng thêm của các nhà sản xuất trong nước vì thế nhỏ hơn và tạo ra ít chi tiêu hơn ở lượt tiếp theo.",
        ),
      ],
    ],
    reviewLinks: [
      chapter(
        "Question 3.7: Multiplier model",
        "03-aggregate-demand-06-introducing-multiplier-model.html#question-37-choose-the-correct-answers",
      ),
      chapter(
        "Exercise 3.6: Consumption plans",
        "03-aggregate-demand-09-smooth-consumption.html#exercise-36-lifetime-consumption-plans",
      ),
      chapter(
        "Exercise 3.8: Income and consumption",
        "03-aggregate-demand-10-shocks-and-limits-to-consumption.html#exercise-38-changes-in-income-changes-in-consumption",
      ),
    ],
  }),
];
