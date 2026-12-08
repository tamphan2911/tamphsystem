import type { Bilingual } from "../../../../apps/web/sites/learn/lib/economicsModels";
import { readingLink } from "./reading-guides";
import {
  multiplierComparison,
  multiplierSetup,
} from "./reading-variation-labels";

type ReadingSample = {
  id: string;
  courseId: string;
  minutes: number;
  previous: Bilingual;
  body: Bilingual;
  titleVi?: readonly [previous: string, next: string];
};

const source = (code: string) => ["```python", code, "```"].join("\n");

const feeCases = [
  "balance = 2400",
  "",
  "if balance >= 2000:",
  "    fee = 0",
  "elif balance >= 1000:",
  "    fee = 2",
  "else:",
  "    fee = 5",
  "",
  "print(fee)",
].join("\n");

const fourTiers = [
  "balance = 1500",
  "",
  "if balance >= 2000:",
  "    fee = 0",
  "elif balance >= 1500:",
  "    fee = 1",
  "elif balance >= 1000:",
  "    fee = 2",
  "else:",
  "    fee = 5",
  "",
  "print(fee)",
].join("\n");

export const readingSamples = [
  {
    id: "microeconomics-foundations-ppf",
    courseId: "microeconomics",
    minutes: 12,
    previous: [
      "cd35e7253c0290b25d69ba73e64b94e22f23bbe69b2a4076c0593d925cfa8bb8",
      "b325a6bdc6f2c6ed1a6fb3ccb252bf9b96582f1cac79f38619dcb16fcbc5be98",
    ],
    body: [
      `A farm cooperative wants ten more bags of rice this season, but it has no extra land, workers, or equipment. Can it produce the extra rice without sacrificing vegetables? By the end of this reading, you should be able to read a production frontier, calculate the cost of moving along it, and distinguish a change in production choices from a change in capacity.

## What the frontier measures

A **production possibilities frontier (PPF)** gives the maximum output of one good that can be produced at each stated output of a second good. This example holds the farm's land, labor, equipment, and production methods fixed for one season. At 10 bags of rice, the frontier shows the most vegetables the cooperative can produce while still making those 10 bags.

A point **on** the frontier is productively efficient: there is no way, with the resources and methods given, to increase one output without reducing another. A point **inside** is feasible but not productively efficient. At a point **outside**, the two amounts cannot both be produced this season under the stated assumptions.

Productive efficiency does not tell us which mix the cooperative should choose. Two frontier points can both be efficient, while one meets members' needs better. The frontier describes what is possible, not what is desirable.

::reading-figure micro-ppf-tradeoff

## Read the trade-off

Start at **10 bags of rice and 25 baskets of vegetables**. Moving to **20 bags of rice and 15 baskets of vegetables** means reallocating resources from vegetables to rice.

1. **Rice gained:** 20 − 10 = 10 bags.
2. **Vegetables forgone:** 25 − 15 = 10 baskets. Subtract the amount left from the amount you started with.
3. **Cost per extra bag:** divide baskets forgone by bags gained.

**Result:** On this segment, the opportunity cost is **1 basket of vegetables per additional bag of rice**. The plotted slope is negative because vegetable output falls. The cost uses the positive amount given up; its unit is baskets per bag, not bags per basket.

## Why the cost can change

From 20 to 30 bags, another ten bags mean giving up all 15 remaining baskets. The farm might first move land and workers that are nearly as productive in rice as in vegetables. Later it needs resources particularly well suited to vegetables. This can make the next block of rice more costly. The rate we just calculated is an average over a segment, not a claim about the cost of each individual bag.

Now change the starting point, not the frontier. At **(10, 10)**, producing 15 baskets instead of 10 while keeping rice at 10 is feasible: the farm was below its capacity at that rice output. By contrast, a better rice-growing method could change the combinations the farm can achieve and shift the frontier itself. Moving along the original curve does not create resources.

## Try it

The farm goes from **(0, 30)** to **(10, 25)**. Calculate the vegetable cost per additional bag of rice. Then consider **(20, 25)**: can the farm achieve that mix with the same resources and methods?

::reading-answer
The farm gains 10 bags and gives up 5 baskets. The opportunity cost is **0.5 basket per additional bag**, lower than on the worked segment.

At 20 bags, the original frontier allows at most 15 baskets. **(20, 25) is outside**: reaching it requires a change in productive capacity, not just a different operating point on the same frontier.
::end-reading-answer

**Takeaway:** Read the maximum at the given output before judging feasibility. Calculate the opportunity cost from the two changes you are comparing, not from the total outputs at either endpoint.

Further reading: ${readingLink("micro-choices", 0)}`,
      `Một hợp tác xã muốn sản xuất thêm mười bao gạo trong vụ này nhưng không có thêm đất, lao động hay thiết bị. Họ có thể tăng lượng gạo mà không phải giảm lượng rau không? Sau bài đọc, bạn sẽ đọc được đường giới hạn sản xuất, tính chi phí khi di chuyển dọc đường và phân biệt thay đổi lựa chọn sản xuất với thay đổi năng lực sản xuất.

## Đường giới hạn đo điều gì?

**Đường giới hạn khả năng sản xuất** (*production possibilities frontier*, **PPF**) cho biết lượng tối đa của một sản phẩm có thể sản xuất tại mỗi mức sản lượng cho trước của sản phẩm còn lại. Ví dụ giữ nguyên đất, lao động, thiết bị và phương pháp sản xuất trong một vụ. Tại 10 bao gạo, điểm trên đường cho biết hợp tác xã có thể sản xuất nhiều nhất bao nhiêu rau mà vẫn làm ra đủ 10 bao gạo.

Điểm **trên đường** đạt hiệu quả sản xuất: với nguồn lực và phương pháp đã cho, không thể tăng một sản phẩm mà không giảm sản phẩm kia. Điểm **bên trong** khả thi nhưng chưa đạt hiệu quả sản xuất. Tại điểm **bên ngoài**, hợp tác xã chưa thể đồng thời đạt cả hai mức sản lượng trong vụ này theo các giả định đã nêu.

Hiệu quả sản xuất không cho biết hợp tác xã nên chọn phối hợp nào. Hai điểm đều có thể hiệu quả về sản xuất, nhưng một điểm đáp ứng nhu cầu của các thành viên tốt hơn. Đường giới hạn mô tả điều có thể làm, không quyết định điều nên làm.

::reading-figure micro-ppf-tradeoff

## Đọc sự đánh đổi

Bắt đầu với **10 bao gạo và 25 giỏ rau**. Chuyển sang **20 bao gạo và 15 giỏ rau** nghĩa là chuyển một phần nguồn lực từ sản xuất rau sang sản xuất gạo.

1. **Gạo tăng thêm:** 20 − 10 = 10 bao.
2. **Rau phải từ bỏ:** 25 − 15 = 10 giỏ. Lấy lượng ban đầu trừ lượng còn lại.
3. **Chi phí cho mỗi bao tăng thêm:** chia số giỏ rau từ bỏ cho số bao gạo tăng thêm.

**Kết quả:** Trên đoạn này, chi phí cơ hội là **1 giỏ rau cho mỗi bao gạo tăng thêm**. Độ dốc trên đồ thị mang dấu âm vì lượng rau giảm. Chi phí dùng độ lớn dương của phần bị từ bỏ; đơn vị là giỏ rau trên bao gạo, không phải bao gạo trên giỏ rau.

## Vì sao chi phí có thể thay đổi?

Từ 20 lên 30 bao, mười bao tiếp theo đổi lấy toàn bộ 15 giỏ rau còn lại. Ban đầu, hợp tác xã có thể chuyển những thửa đất và lao động sản xuất gạo gần hiệu quả như khi sản xuất rau. Sau đó họ phải chuyển cả nguồn lực đặc biệt phù hợp với rau. Vì vậy nhóm bao gạo tiếp theo có thể tốn nhiều rau hơn. Tỷ lệ vừa tính là mức bình quân trên một đoạn, không nhất thiết là chi phí của từng bao riêng lẻ.

Bây giờ hãy đổi điểm xuất phát, không đổi đường giới hạn. Tại **(10; 10)**, tăng rau từ 10 lên 15 giỏ và giữ gạo ở 10 bao là khả thi: tại mức gạo đó, hợp tác xã chưa dùng hết năng lực. Ngược lại, kỹ thuật trồng lúa tốt hơn có thể thay đổi các phối hợp khả thi và dịch chuyển cả đường giới hạn. Di chuyển dọc đường ban đầu không tạo thêm nguồn lực.

## Tự áp dụng

Hợp tác xã chuyển từ **(0; 30)** sang **(10; 25)**. Tính chi phí rau cho mỗi bao gạo tăng thêm. Sau đó xét điểm **(20; 25)**: họ có thể đạt phối hợp này với cùng nguồn lực và phương pháp không?

::reading-answer
Hợp tác xã tăng 10 bao và từ bỏ 5 giỏ. Chi phí cơ hội là **0,5 giỏ rau cho mỗi bao gạo tăng thêm**, thấp hơn trên đoạn đã làm mẫu.

Tại 20 bao, đường giới hạn ban đầu chỉ cho phép tối đa 15 giỏ rau. **(20; 25) nằm bên ngoài**: đạt điểm đó cần thay đổi năng lực sản xuất, không chỉ đổi điểm hoạt động trên cùng một đường.
::end-reading-answer

**Điều cần nhớ:** Đọc mức tối đa tại sản lượng cho trước rồi mới kết luận về tính khả thi. Tính chi phí cơ hội từ hai mức thay đổi đang so sánh, không dùng tổng sản lượng tại một đầu mút.

Đọc thêm: ${readingLink("micro-choices", 1)}`,
    ],
  },
  {
    id: "macroeconomics-1-expenditure-multiplier",
    courseId: "macroeconomics-1",
    minutes: 14,
    previous: [
      "e3807a2799ffe60e62e7d4ee80c2fba2c435dbf425ff338a2b7cbf008a8578a6",
      "5caefaf09cf63c46c911a58d4f93f8ac714e120da62cf5b36535b7e5b32f5a81",
    ],
    body: [
      `Firms increase planned investment by 20 million đồng. Why might output increase by more than 20 million? You will calculate the new equilibrium, explain the spending rounds behind it, and distinguish the initial spending change from the final output change.

## ${multiplierSetup[0]}

Let **Y** be real output and income, **E** planned expenditure, and **A** the part of planned expenditure that does not depend on current income. We call A **autonomous expenditure**. All three are measured in millions of đồng per period at fixed prices. The **marginal propensity to consume (MPC)**, written **c**, is the fraction of one additional unit of income that households spend on consumption.

In this example there are no taxes or imports, so an additional unit of output becomes an additional unit of disposable income and c is also the slope of planned expenditure. The spending rule is **E = A + cY**. Assume firms can adjust production, prices are fixed, and the other components of autonomous expenditure stay unchanged.

Equilibrium is where **planned expenditure equals output**: Y = E. If firms produce more than planned purchases, goods pile up unexpectedly and firms have a reason to cut production. If planned purchases exceed production, inventories fall unexpectedly and firms have a reason to expand.

## Worked calculation: investment rises by 20

Autonomous expenditure starts at 100 and rises to 120. The MPC stays at 0.75. Solve the same equilibrium condition before and after the change.

1. **Isolate output.** Substitute the expenditure rule: Y = A + 0.75Y. Move 0.75Y to the left, giving 0.25Y = A.
2. **Find the original level.** With A = 100, output is 100 ÷ 0.25 = 400.
3. **Find the new level.** With A = 120, output is 120 ÷ 0.25 = 480. Check: 120 + 0.75 × 480 = 480, so firms' plans match purchases at this point.

**Result:** Equilibrium output rises by **480 − 400 = 80 million đồng per period**. The spending multiplier is 1 ÷ (1 − c) = 4: one additional million of autonomous expenditure raises equilibrium output by four million in this model.

### Where do the extra 60 million come from?

The initial 20 becomes income for someone. They spend 0.75 × 20 = 15, which becomes someone else's income. The next round adds 0.75 × 15 = 11.25. The rounds shrink because only a fraction is spent again. The direct 20 is already part of the total 80; do not add it again or multiply the 80 a second time.

::reading-figure macro-multiplier-crossings

## ${multiplierComparison[0]}

In a separate economy with c = 0.50, the same 20-million increase has a multiplier of 2 and raises equilibrium output by 40 million. Compare the **changes** in output, not the two economies' starting levels. A smaller share spent in every round leads to smaller subsequent rounds. In a real economy, taxes, imports, price changes, or a monetary policy response can alter the result. The multiplier here is a conditional model, not a forecast.

## Try it

In another fixed-price example, c = 0.60 and equilibrium output is initially 300 million đồng per period. Autonomous expenditure **falls** by 10 million. What is the change in equilibrium output? What is the new level?

::reading-answer
The multiplier is 1 ÷ (1 − 0.60) = 2.5. Apply it to the signed change in expenditure: **−10 × 2.5 = −25 million đồng per period**. The new level is **300 − 25 = 275 million đồng per period**.

A multiplier of 2.5 is not the new level or a 2.5% growth rate. It is the change in equilibrium output per unit of change in autonomous expenditure.
::end-reading-answer

**Takeaway:** Separate the initial shock, the multiplier, and the resulting change. Use Y = E to check any level you calculate.

Further reading: ${readingLink("macro-expenditure", 0)}`,
      `Các doanh nghiệp tăng đầu tư dự kiến thêm 20 triệu đồng. Vì sao sản lượng có thể tăng hơn 20 triệu? Bạn sẽ tính mức cân bằng mới, giải thích các vòng chi tiêu tạo ra kết quả đó và phân biệt thay đổi chi tiêu ban đầu với thay đổi sản lượng cuối cùng.

## ${multiplierSetup[1]}

Gọi **Y** là sản lượng thực và thu nhập, **E** là chi tiêu dự kiến, còn **A** là phần chi tiêu dự kiến không phụ thuộc vào thu nhập hiện tại. Ta gọi A là **chi tiêu tự định**. Cả ba đều đo bằng triệu đồng mỗi kỳ theo mức giá cố định. **Khuynh hướng tiêu dùng cận biên** (*marginal propensity to consume*, **MPC**), ký hiệu **c**, là tỷ phần của một đơn vị thu nhập tăng thêm mà hộ gia đình dùng để tiêu dùng.

Ví dụ không xét thuế hay nhập khẩu, nên một đơn vị sản lượng tăng thêm trở thành một đơn vị thu nhập khả dụng tăng thêm và c cũng là độ dốc của đường chi tiêu dự kiến. Quy tắc chi tiêu là **E = A + cY**. Giả định doanh nghiệp có thể điều chỉnh sản xuất, giá cố định và các thành phần chi tiêu tự định khác không đổi.

Cân bằng đạt được khi **chi tiêu dự kiến bằng sản lượng**: Y = E. Nếu doanh nghiệp sản xuất nhiều hơn mức mua dự kiến, hàng tồn kho tăng ngoài dự kiến, tạo lý do giảm sản xuất. Nếu mức mua dự kiến cao hơn sản lượng, tồn kho giảm ngoài dự kiến, tạo lý do tăng sản xuất.

## Tính từng bước: đầu tư tăng 20

Chi tiêu tự định tăng từ 100 lên 120. MPC giữ ở mức 0,75. Giải cùng một điều kiện cân bằng trước và sau thay đổi.

1. **Đưa Y về một vế.** Thay quy tắc chi tiêu vào điều kiện cân bằng: Y = A + 0,75Y. Chuyển 0,75Y sang vế trái, được 0,25Y = A.
2. **Tính mức ban đầu.** Với A = 100, sản lượng bằng 100 ÷ 0,25 = 400.
3. **Tính mức mới.** Với A = 120, sản lượng bằng 120 ÷ 0,25 = 480. Kiểm tra: 120 + 0,75 × 480 = 480, nên sản lượng dự kiến bằng mức mua dự kiến tại điểm này.

**Kết quả:** Sản lượng cân bằng tăng **480 − 400 = 80 triệu đồng mỗi kỳ**. Số nhân chi tiêu là 1 ÷ (1 − c) = 4: trong mô hình này, mỗi triệu đồng chi tiêu tự định tăng thêm làm sản lượng cân bằng tăng bốn triệu đồng.

### 60 triệu tăng thêm ngoài khoản đầu đến từ đâu?

Khoản chi 20 ban đầu trở thành thu nhập của người khác. Họ chi 0,75 × 20 = 15; khoản này lại trở thành thu nhập của người tiếp theo. Vòng kế tiếp đóng góp 0,75 × 15 = 11,25. Các vòng nhỏ dần vì chỉ một phần thu nhập được chi tiếp. Khoản 20 ban đầu đã nằm trong tổng 80; không cộng thêm khoản đó hoặc nhân số 80 lần nữa.

::reading-figure macro-multiplier-crossings

## ${multiplierComparison[1]}

Trong một nền kinh tế khác có c = 0,50, cùng mức tăng 20 triệu cho số nhân bằng 2 và sản lượng cân bằng tăng 40 triệu. Hãy so **mức thay đổi** sản lượng, không so hai mức ban đầu. Tỷ phần chi thấp hơn ở mỗi vòng làm các vòng sau nhỏ hơn. Trong thực tế, thuế, nhập khẩu, biến động giá hoặc phản ứng chính sách tiền tệ có thể làm đổi kết quả. Số nhân ở đây là kết quả có điều kiện của mô hình, không phải dự báo.

## Tự áp dụng

Trong một ví dụ khác với giá cố định, c = 0,60 và sản lượng cân bằng ban đầu là 300 triệu đồng mỗi kỳ. Chi tiêu tự định **giảm** 10 triệu. Sản lượng cân bằng thay đổi bao nhiêu? Mức mới là bao nhiêu?

::reading-answer
Số nhân là 1 ÷ (1 − 0,60) = 2,5. Nhân với thay đổi chi tiêu có dấu: **−10 × 2,5 = −25 triệu đồng mỗi kỳ**. Mức mới là **300 − 25 = 275 triệu đồng mỗi kỳ**.

Số nhân 2,5 không phải mức sản lượng mới hay tỷ lệ tăng trưởng 2,5%. Đó là mức thay đổi sản lượng cân bằng trên mỗi đơn vị thay đổi chi tiêu tự định.
::end-reading-answer

**Điều cần nhớ:** Tách riêng cú sốc ban đầu, số nhân và mức thay đổi kết quả. Dùng Y = E để kiểm tra mức sản lượng đã tính.

Đọc thêm: ${readingLink("macro-expenditure", 1)}`,
    ],
  },
  {
    id: "python-finance-control-tiered-rules",
    courseId: "introduction-to-python-in-finance",
    minutes: 13,
    previous: [
      "99a2061bcd7e9ad2d01cd86f63279e07b546445f0b7fb2d4532c30e86a08b9eb",
      "116a9991d095132a943749c14347b45c58882ea5e47fe386bfd375ae33cce953",
    ],
    titleVi: [
      "Đặt hàng nhiều nhánh với if, elif và else",
      "Sắp xếp các nhánh với if, elif và else",
    ],
    body: [
      `A club charges one fee based on an account's balance. A balance of 2,400 meets the tests “at least 2,000” and “at least 1,000.” Which fee should the program select? By the end, you will be able to order overlapping conditions and test the exact values where a rule changes.

## Turn the fee policy into tests

Assume the input is a valid, nonnegative whole number in the same units as the thresholds. The club charges **0** at 2,000 or above, **2** from 1,000 up to but not including 2,000, and **5** below 1,000. This is a made-up policy for learning conditions, not a banking rule.

A **condition** is a test whose result is true or false. In Python, \`>=\` means “greater than or equal to.” An \`if\` starts a chain. Each \`elif\` (short for “else if”) is considered only if all earlier tests were false. The optional \`else\` has no test and runs only when no earlier branch matches. Python executes the indented body of the **first true branch**, then continues after the whole chain.

## Work through one balance

${source(feeCases)}

For 2,400, the test \`balance >= 2000\` is true. Python sets the fee to 0 and skips the rest of the chain. The second test would also be true if evaluated on its own, but it is **not evaluated** for this input. The program prints \`0\`.

For 1,400, the first test fails. The second test is true, so the program prints \`2\`. The second branch does not need a separate “less than 2,000” test: reaching it already means the first test failed.

::reading-figure python-fee-boundaries

## Trace the boundaries

A **boundary case** is at or next to a value where the decision can change. Test each side as well as the threshold itself.

- **999:** neither comparison is true, so the fee is 5. **1,000:** the first comparison fails and the second succeeds, so the fee is 2.
- **1,999:** still in the middle tier, so the fee is 2. **2,000:** the first comparison succeeds, so the fee is 0.

Changing \`>= 2000\` to \`> 2000\` would wrongly charge 2 at exactly 2,000. Reversing the tests would also be wrong: the broader “at least 1,000” test would catch 2,400 before the zero-fee branch could run. Two independent \`if\` statements are not a fix; both can run, and the second assignment can overwrite the first.

## Try it

Add a fee of 1 for balances from 1,500 up to but not including 2,000. Keep all other rules unchanged. Decide where the new test belongs, and predict the outputs for **1,499**, **1,500**, **1,999**, and **2,000**. Then run the example with each input.

::reading-answer
Place the 1,500 test **after** the 2,000 test and **before** the 1,000 test. The outputs in the requested order are **2, 1, 1, 0**. Putting 1,500 below 1,000 would make the new branch unreachable.

${source(fourTiers)}
::end-reading-answer

**Takeaway:** When tests overlap, order them so that the intended branch is the first match. Test just below, exactly at, and just above each threshold, not only a value in the middle of a tier.

Further reading: [Python Language Reference: the if statement (English)](https://docs.python.org/3/reference/compound_stmts.html#the-if-statement).`,
      `Một câu lạc bộ thu đúng một mức phí tùy theo số dư tài khoản. Số dư 2.400 thỏa cả hai phép thử “ít nhất 2.000” và “ít nhất 1.000”. Chương trình nên chọn mức phí nào? Sau bài đọc, bạn sẽ biết sắp xếp các điều kiện có phần giao nhau và kiểm thử đúng các giá trị tại đó quy tắc thay đổi.

## Chuyển quy định phí thành điều kiện

Giả định đầu vào là số nguyên không âm hợp lệ, có cùng đơn vị với các ngưỡng. Câu lạc bộ thu phí **0** khi số dư từ 2.000 trở lên, **2** từ 1.000 đến dưới 2.000 và **5** khi dưới 1.000. Đây là quy định giả định để học điều kiện, không phải quy định ngân hàng.

**Điều kiện** là phép thử có kết quả đúng hoặc sai. Trong Python, \`>=\` nghĩa là “lớn hơn hoặc bằng”. Một chuỗi bắt đầu bằng \`if\`. Mỗi \`elif\` (viết tắt của “else if”, nghĩa là “nếu không thì xét tiếp”) chỉ được xét khi mọi điều kiện trước đó đều sai. Nhánh \`else\` không có phép thử, không bắt buộc và chỉ chạy nếu không nhánh nào trước đó khớp. Python chạy phần thụt lề của **nhánh đúng đầu tiên**, rồi tiếp tục sau toàn bộ chuỗi.

## Theo dõi một số dư

${source(feeCases)}

Với 2.400, phép thử \`balance >= 2000\` đúng. Python gán phí bằng 0 và bỏ qua phần còn lại của chuỗi. Nếu xét riêng, phép thử thứ hai cũng đúng, nhưng **không được xét** với đầu vào này. Chương trình in \`0\`.

Với 1.400, phép thử đầu sai. Phép thử thứ hai đúng, nên chương trình in \`2\`. Nhánh thứ hai không cần kiểm tra riêng “nhỏ hơn 2.000”: việc chương trình đến được đây đã cho biết phép thử đầu sai.

::reading-figure python-fee-boundaries

## Theo dõi ranh giới

**Trường hợp biên** là giá trị đúng tại hoặc sát nơi quyết định có thể thay đổi. Hãy thử hai phía và cả giá trị đúng bằng ngưỡng.

- **999:** cả hai phép so sánh đều sai, nên phí là 5. **1.000:** phép đầu sai, phép thứ hai đúng, nên phí là 2.
- **1.999:** vẫn thuộc mức giữa, nên phí là 2. **2.000:** phép đầu đúng, nên phí là 0.

Đổi \`>= 2000\` thành \`> 2000\` sẽ thu nhầm phí 2 tại đúng 2.000. Đảo thứ tự cũng sai: điều kiện rộng hơn “ít nhất 1.000” sẽ nhận số dư 2.400 trước khi nhánh miễn phí có cơ hội chạy. Dùng hai câu lệnh \`if\` độc lập không sửa được lỗi này: cả hai có thể chạy và lần gán sau có thể ghi đè kết quả trước.

## Tự áp dụng

Thêm mức phí 1 cho số dư từ 1.500 đến dưới 2.000. Giữ nguyên các quy tắc khác. Quyết định vị trí của phép thử mới rồi dự đoán kết quả với **1.499**, **1.500**, **1.999** và **2.000**. Sau đó chạy ví dụ với từng đầu vào.

::reading-answer
Đặt phép thử 1.500 **sau** phép thử 2.000 và **trước** phép thử 1.000. Kết quả theo thứ tự là **2, 1, 1, 0**. Nếu đặt phép thử 1.500 sau phép thử 1.000, chương trình không thể đi đến nhánh mới.

${source(fourTiers)}
::end-reading-answer

**Điều cần nhớ:** Khi các phép thử có phần giao nhau, sắp xếp để nhánh mong muốn là nhánh khớp đầu tiên. Kiểm thử ngay dưới, đúng bằng và ngay trên mỗi ngưỡng, không chỉ thử một giá trị ở giữa khoảng.

Đọc thêm: [Tài liệu tham chiếu Python: câu lệnh if (tiếng Anh)](https://docs.python.org/3/reference/compound_stmts.html#the-if-statement).`,
    ],
  },
] satisfies readonly ReadingSample[];
