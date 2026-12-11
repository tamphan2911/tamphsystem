import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { readingSection, type ReadingPractice } from "../reading-structure";

type Workshop = {
  title: Bilingual;
  givens: Bilingual;
  questions: readonly ReadingPractice[];
};

export const openingWorkshops = {
  "overview-diagnose-quarter": {
    title: [
      "Workshop: Same output loss, different price signals",
      "Thực hành: Sản lượng cùng giảm, tín hiệu giá khác nhau",
    ],
    givens: [
      "In two hypothetical economies, real output is measured on a comparable-price index and the price level on a separate index. Both indices start at 100. At the next observation, A has real output 96 and price level 105; B has real output 96 and price level 98. Use an AD–AS graph with real output on the horizontal axis, price level on the vertical axis, and upward-sloping short-run supply (SRAS). For the first comparison, move only one curve.",
      "Trong hai nền kinh tế giả định, sản lượng thực được đo bằng chỉ số theo giá so sánh; mức giá dùng một chỉ số riêng. Ban đầu cả hai chỉ số đều bằng 100. Ở lần quan sát sau, nền A có sản lượng thực 96 và mức giá 105; nền B có sản lượng thực 96 và mức giá 98. Vẽ đồ thị AD–AS với sản lượng thực trên trục ngang, mức giá trên trục dọc và đường tổng cung ngắn hạn (SRAS) dốc lên. Trong phép so sánh đầu tiên, chỉ dịch chuyển một đường.",
    ],
    questions: [
      [
        [
          "Sketch both cases. For each, name the curve that shifts, its direction, and one observation outside the graph that could support your explanation.",
          "Vẽ hai trường hợp. Với mỗi trường hợp, nêu đường nào dịch chuyển, dịch về đâu và một dữ kiện ngoài đồ thị có thể củng cố cách giải thích.",
        ],
        [
          "A fits a leftward SRAS shift at unchanged AD. Evidence of higher input costs before production fell would support it. B fits a leftward AD shift at unchanged SRAS. Falling orders across unrelated industries would support that explanation. Each is consistent with the model, not established by the price and output observations alone.",
          "A phù hợp với trường hợp SRAS dịch trái và AD không đổi. Chi phí đầu vào tăng trước khi sản lượng giảm là một dữ kiện hỗ trợ. B phù hợp với trường hợp AD dịch trái và SRAS không đổi. Đơn hàng giảm ở nhiều ngành khác nhau sẽ củng cố cách giải thích này. Mỗi kết luận phù hợp với mô hình, nhưng hai số liệu về giá và sản lượng chưa đủ để chứng minh nguyên nhân.",
        ],
      ],
      [
        [
          "In a third economy, output stays at 100 and the price level rises to 104. A newspaper claims that a demand expansion alone produced this result. Can one rightward AD shift do that on the assumed supply curve? Describe one possible two-shift explanation.",
          "Ở nền kinh tế thứ ba, sản lượng giữ ở 100 còn mức giá tăng lên 104. Một tờ báo cho rằng chỉ có tổng cầu tăng. Trên đường tổng cung đã giả định, chỉ dịch AD sang phải có cho kết quả đó không? Hãy nêu một cách giải thích có hai dịch chuyển.",
        ],
        [
          "On upward-sloping SRAS, higher AD alone raises both output and the price level. A simultaneous leftward SRAS shift could offset the output gain while reinforcing the price increase. Check orders as well as input costs; the two observed indices do not identify the sizes of the shifts.",
          "Trên đường SRAS dốc lên, chỉ riêng AD tăng sẽ làm cả sản lượng và mức giá tăng. Nếu SRAS đồng thời dịch trái, hai tác động lên sản lượng có thể triệt tiêu nhau, còn hai tác động lên giá cùng chiều. Cần kiểm tra cả đơn hàng và chi phí đầu vào; hai chỉ số quan sát được không cho biết mỗi đường dịch bao xa.",
        ],
      ],
    ],
  },
  "overview-potential-revision": {
    title: [
      "Workshop: Report the uncertainty in an output gap",
      "Thực hành: Trình bày độ bất định của khoảng cách sản lượng",
    ],
    givens: [
      "Two bulletins describe the same quarter in billions of VND at the same constant prices. Both report actual GDP of 980. The first puts potential GDP at 1,000; the revision estimates 975. Use the signed gap (actual − potential) ÷ potential × 100%.",
      "Hai bản tin mô tả cùng một quý, dùng tỷ đồng theo cùng mặt bằng giá cố định. Cả hai ghi GDP thực tế là 980. Bản đầu ước tính GDP tiềm năng 1.000; bản cập nhật ước tính 975. Tính khoảng cách có dấu: (thực tế − tiềm năng) ÷ tiềm năng × 100%.",
    ],
    questions: [
      [
        [
          "Calculate both gaps. Write one sentence for a reader who thinks the sign reversal means that production increased between the bulletins.",
          "Tính hai khoảng cách. Viết một câu giải thích cho người đọc cho rằng khoảng cách đổi dấu vì sản lượng tăng giữa hai lần công bố.",
        ],
        [
          "The first gap is −2%; the revised gap is 5 ÷ 975 ≈ +0.51%. The release changes estimated capacity for the same quarter. Actual production is still 980, so the sign change is not evidence of growth.",
          "Khoảng cách ban đầu là −2%; khoảng cách sau cập nhật là 5 ÷ 975 ≈ +0,51%. Bản tin sửa ước tính năng lực sản xuất của cùng một quý. Sản lượng thực tế vẫn là 980, nên việc đổi dấu không chứng minh có tăng trưởng.",
        ],
      ],
      [
        [
          "Keep actual GDP at 980 and let potential range from 970 to 1,010. Report the two endpoint gaps. Would you say the economy is definitely below potential? Name evidence that could help resolve the uncertainty.",
          "Giữ GDP thực tế ở 980 và cho GDP tiềm năng nằm trong khoảng từ 970 đến 1.010. Tính khoảng cách tại hai đầu. Có thể khẳng định nền kinh tế dưới tiềm năng không? Nêu thêm một loại số liệu có thể giúp đánh giá.",
        ],
        [
          "The endpoints give +1.03% and −2.97%. The sign is not robust. Hours worked, capacity utilization or survey evidence of production bottlenecks can help assess spare capacity; none changes the measured 980 in the bulletin.",
          "Hai đầu khoảng cho kết quả +1,03% và −2,97%. Dấu của khoảng cách chưa chắc chắn. Số giờ làm, tỷ lệ sử dụng công suất hoặc khảo sát về nút thắt sản xuất có thể giúp đánh giá công suất dư; chúng không làm thay đổi số 980 trong bản tin.",
        ],
      ],
    ],
  },
  "measurement-basket-audit": {
    title: [
      "Workshop: Same prices, different household baskets",
      "Thực hành: Cùng giá, khác giỏ hàng tiêu dùng",
    ],
    givens: [
      "| Item | Base price | Current price | Basket A | Basket B |\n| --- | ---: | ---: | ---: | ---: |\n| Rice, per kg | 20 | 22 | 10 kg | 4 kg |\n| Bus, per ride | 10 | 12 | 5 rides | 8 rides |\n\nPrices are thousands of VND per unit. Keep each basket's quantities fixed. Set its base-period index to 100; its current index is current cost ÷ base cost × 100.",
      "| Mặt hàng | Giá kỳ gốc | Giá kỳ này | Giỏ A | Giỏ B |\n| --- | ---: | ---: | ---: | ---: |\n| Gạo, mỗi kg | 20 | 22 | 10 kg | 4 kg |\n| Xe buýt, mỗi lượt | 10 | 12 | 5 lượt | 8 lượt |\n\nGiá tính bằng nghìn đồng trên mỗi đơn vị. Giữ nguyên lượng của từng giỏ. Đặt chỉ số kỳ gốc của mỗi giỏ bằng 100; chỉ số kỳ này bằng chi phí kỳ này chia chi phí kỳ gốc rồi nhân 100.",
    ],
    questions: [
      [
        [
          "Find the base and current cost, price index, and percentage increase for each basket. Why do the two percentages differ even though both households face the same prices?",
          "Tính chi phí kỳ gốc, chi phí kỳ này, chỉ số giá và phần trăm tăng cho từng giỏ. Vì sao hai tỷ lệ khác nhau dù hai hộ mua với cùng mức giá?",
        ],
        [
          "A costs 250 then 280, so its index is 112 and inflation is 12%. B costs 160 then 184, so its index is 115 and inflation is 15%. Bus fares rise 20% while rice rises 10%. Bus travel is one fifth of A's starting cost but half of B's, so it matters more in B.",
          "Giỏ A có chi phí từ 250 lên 280; chỉ số bằng 112 và giá giỏ tăng 12%. Giỏ B từ 160 lên 184; chỉ số bằng 115 và giá giỏ tăng 15%. Vé xe tăng 20% còn giá gạo tăng 10%. Tiền xe chiếm một phần năm chi phí gốc của A, nhưng chiếm một nửa ở B, nên tác động lên giỏ B lớn hơn.",
        ],
      ],
      [
        [
          "A household switches some rides to walking. Can you use its lower cash spending to conclude that its cost of maintaining the same standard of living fell by that amount?",
          "Một hộ thay một số lượt xe bằng đi bộ. Có thể lấy số tiền tiết kiệm được để kết luận chi phí duy trì mức sống cũ giảm đúng bằng số đó không?",
        ],
        [
          "No. Lower observed spending combines price and quantity changes and may involve extra time or less convenience. The fixed-basket calculation measures only what happened to the cost of buying the original quantities. It is not a measure of that household's welfare or the official CPI.",
          "Không. Chi tiêu thực tế giảm phản ánh cả thay đổi giá và lượng, và đi bộ có thể tốn thêm thời gian hoặc kém thuận tiện. Phép tính giỏ cố định chỉ cho biết chi phí mua lại lượng hàng ban đầu thay đổi thế nào. Đây không phải thước đo mức sống riêng của hộ hay CPI chính thức.",
        ],
      ],
    ],
  },
  "measurement-national-ledger": {
    title: [
      "Workshop: Reconcile imports, investment, and GDP",
      "Thực hành: Đối chiếu nhập khẩu, đầu tư và GDP",
    ],
    givens: [
      "All amounts are in billions of VND in the same period. The draft shows household consumption C = 450; investment I = 130, including a 25 inventory addition; government purchases G = 150; transfers = 50; exports X = 90; and imports M = 110. A trainee also proposes adding a share purchase of 100. Expenditure GDP equals C + I + G + X − M. Net exports equal X − M.",
      "Mọi khoản đều tính bằng tỷ đồng trong cùng một kỳ. Bảng nháp có tiêu dùng hộ C = 450; đầu tư I = 130, đã gồm tăng tồn kho 25; chi mua của chính phủ G = 150; chuyển giao = 50; xuất khẩu X = 90; nhập khẩu M = 110. Một người đề xuất cộng thêm khoản mua cổ phiếu 100. GDP theo chi tiêu bằng C + I + G + X − M. Xuất khẩu ròng bằng X − M.",
    ],
    questions: [
      [
        [
          "Mark the lines that enter GDP. Compute GDP and net exports, and explain why transfers, shares, and a separate line for the inventory addition should be left out.",
          "Đánh dấu các dòng dùng để tính GDP. Tính GDP và xuất khẩu ròng; giải thích vì sao không cộng khoản chuyển giao, mua cổ phiếu và một dòng riêng cho phần tăng tồn kho.",
        ],
        [
          "GDP = 450 + 130 + 150 + 90 − 110 = 710; net exports = −20. Transfers shift income, and a share purchase exchanges a financial asset. The inventory addition is part of current production but is already included in I; adding it again would double count it.",
          "GDP = 450 + 130 + 150 + 90 − 110 = 710; xuất khẩu ròng = −20. Chuyển giao làm đổi người nhận thu nhập, còn mua cổ phiếu là trao đổi tài sản tài chính. Hàng sản xuất thêm đưa vào kho thuộc sản lượng kỳ này, nhưng đã nằm trong I nên không cộng lần nữa.",
        ],
      ],
      [
        [
          "A previously unrecorded imported machine costs 40 and a domestic installation service costs 5. Both are bought by a local producer and capitalized together. Adjust I, M, GDP, and net exports. Which part is newly recorded domestic output?",
          "Một máy nhập khẩu trị giá 40 và dịch vụ lắp đặt trong nước trị giá 5 chưa được ghi vào bảng. Doanh nghiệp trong nước mua cả hai và tính cả chi phí lắp đặt vào giá trị tài sản. Điều chỉnh I, M, GDP và xuất khẩu ròng. Phần nào là sản lượng trong nước mới được ghi nhận?",
        ],
        [
          "I rises by 45 to 175, M by 40 to 150. GDP rises to 715 and net exports fall to −60. The imported machine adds to both I and M, canceling out in GDP. The installation service is domestic production and accounts for the 5 increase.",
          "I tăng 45 lên 175, M tăng 40 lên 150. GDP tăng lên 715, còn xuất khẩu ròng giảm xuống −60. Máy nhập khẩu làm I và M cùng tăng nên hai khoản triệt tiêu khi tính GDP. Dịch vụ lắp đặt là sản xuất trong nước, đóng góp toàn bộ phần tăng 5.",
        ],
      ],
    ],
  },
  "overview-quarterly-policy-case-v1": {
    title: [
      "Case: Write a cautious quarterly diagnosis",
      "Tình huống: Chẩn đoán kinh tế quý từ dữ liệu",
    ],
    givens: [
      "| Indicator | Previous quarter | Current quarter |\n| --- | ---: | ---: |\n| Real GDP, trillion VND at constant prices | 500 | 490 |\n| Price index, same reference base | 100 | 104 |\n\nThe first estimate of current potential GDP is 500 trillion. Port records show delays and energy input costs rose. No data on orders or spending have been released. Use the short-run AD–AS model with upward-sloping SRAS and compare observed output and prices with the previous quarter.",
      "| Chỉ tiêu | Quý trước | Quý này |\n| --- | ---: | ---: |\n| GDP thực, nghìn tỷ đồng theo giá cố định | 500 | 490 |\n| Chỉ số giá, cùng kỳ gốc | 100 | 104 |\n\nƯớc tính ban đầu của GDP tiềm năng quý này là 500 nghìn tỷ đồng. Hồ sơ cảng cho thấy giao hàng chậm, còn chi phí năng lượng tăng. Chưa có số liệu đơn hàng và chi tiêu. Dùng mô hình AD–AS ngắn hạn với SRAS dốc lên, rồi so sản lượng và giá quan sát được với quý trước.",
    ],
    questions: [
      [
        [
          "Write a three-sentence note. Report actual GDP growth and the current output gap, explain why their denominators differ, and say what the price and cost evidence supports without treating it as proof.",
          "Viết một ghi chú ba câu. Nêu tăng trưởng GDP thực và khoảng cách sản lượng quý này; giải thích vì sao mẫu số khác nhau; cuối cùng nêu số liệu giá và chi phí ủng hộ cách giải thích nào mà chưa thể chứng minh.",
        ],
        [
          "Growth is −2%, using previous actual output as the denominator. The initial gap is also −2%, but uses current potential output as the denominator; equality here is a coincidence. Falling output and rising prices fit adverse short-run supply, and costs and delays support that interpretation, but spending data are needed to assess demand at the same time.",
          "Tăng trưởng là −2%, lấy sản lượng thực tế quý trước làm mẫu số. Khoảng cách ban đầu cũng bằng −2% nhưng lấy sản lượng tiềm năng quý này làm mẫu số; việc hai con số bằng nhau chỉ là trùng hợp. Sản lượng giảm, giá tăng phù hợp với cú sốc cung bất lợi; chi phí và giao hàng chậm củng cố giả thuyết đó, nhưng vẫn cần số liệu chi tiêu để đánh giá tổng cầu.",
        ],
      ],
      [
        [
          "Potential is revised to 485 for the same quarter. Explain what changes in your note and name a separate indicator to check before recommending a policy tied to spare capacity.",
          "GDP tiềm năng của cùng quý được sửa xuống 485. Nêu điều gì cần đổi trong ghi chú và một chỉ tiêu khác nên kiểm tra trước khi đề xuất chính sách dựa vào công suất dư.",
        ],
        [
          "The gap becomes (490 − 485) ÷ 485 ≈ +1.03%, while measured growth stays −2%. The supply diagnosis is still conditional. Check capacity utilization or hours before treating the positive estimate as evidence of overheating.",
          "Khoảng cách thành (490 − 485) ÷ 485 ≈ +1,03%, còn tăng trưởng đo được vẫn là −2%. Nhận định về cú sốc cung vẫn có điều kiện. Hãy kiểm tra mức sử dụng công suất hoặc số giờ làm trước khi coi khoảng cách dương là bằng chứng nền kinh tế quá nóng.",
        ],
      ],
    ],
  },
  "measurement-quarterly-policy-case-v1": {
    title: [
      "Case: Separate prices, production, and labor-market changes",
      "Tình huống: Tách biến động giá, sản lượng và thị trường lao động",
    ],
    givens: [
      "| Domestic output | Year 0 quantity | Year 0 price | Year 1 quantity | Year 1 price |\n| --- | ---: | ---: | ---: | ---: |\n| Food boxes | 100 | 20 | 110 | 22 |\n| Delivery trips | 50 | 40 | 55 | 44 |\n\nThese are the only final products; prices are thousands of VND per unit. Use Year 0 prices for real GDP. In a separate Year 1 survey of 100 adults, 72 work, eight have no job and are available and actively looking, and 20 are outside the labor force.",
      "| Sản phẩm trong nước | Lượng năm 0 | Giá năm 0 | Lượng năm 1 | Giá năm 1 |\n| --- | ---: | ---: | ---: | ---: |\n| Hộp thực phẩm | 100 | 20 | 110 | 22 |\n| Chuyến giao hàng | 50 | 40 | 55 | 44 |\n\nĐây là hai sản phẩm cuối cùng duy nhất; giá tính bằng nghìn đồng mỗi đơn vị. Dùng giá năm 0 để tính GDP thực. Một khảo sát riêng trong năm 1 có 100 người trưởng thành: 72 có việc, 8 chưa có việc nhưng sẵn sàng và đang tìm việc, 20 ngoài lực lượng lao động.",
    ],
    questions: [
      [
        [
          "Calculate nominal GDP in both years, Year 1 real GDP and the Year 1 deflator. How much did production grow? Why is nominal GDP growth not the answer?",
          "Tính GDP danh nghĩa của hai năm, GDP thực và chỉ số giảm phát GDP của năm 1. Sản lượng tăng bao nhiêu? Vì sao không dùng tốc độ tăng GDP danh nghĩa để trả lời?",
        ],
        [
          "Nominal GDP rises from 4,000 to 4,840 thousand VND. At Year 0 prices Year 1 output is 4,400, giving real growth of 10% and a deflator of 110. Nominal GDP grows 21% because it reflects both higher prices and more output. These components combine multiplicatively: 1.10 × 1.10 = 1.21.",
          "GDP danh nghĩa tăng từ 4.000 lên 4.840 nghìn đồng. Tính theo giá năm 0, GDP năm 1 bằng 4.400, nên tăng trưởng thực là 10% và chỉ số giảm phát GDP bằng 110. GDP danh nghĩa tăng 21% vì cả giá và sản lượng đều tăng. Hai hệ số được nhân với nhau: 1,10 × 1,10 = 1,21.",
        ],
      ],
      [
        [
          "Two of the eight job seekers stop searching and are reclassified outside the labor force. Nobody gains or loses a job. Compute unemployment and participation before and after. Can you infer job creation or explain the change in GDP from this change alone?",
          "Hai trong tám người tìm việc ngừng tìm và được xếp ra ngoài lực lượng lao động. Không có ai được nhận việc hay mất việc. Tính tỷ lệ thất nghiệp và tỷ lệ tham gia trước và sau. Chỉ từ thay đổi này, có thể kết luận có thêm việc làm hay giải thích biến động GDP không?",
        ],
        [
          "Unemployment falls from 8/80 = 10% to 6/78 ≈ 7.69%; participation falls from 80% to 78%. Employment stays at 72. The reclassification explains the survey-rate changes, not the change in GDP. To connect output and labor use, look separately at hours, productivity, and whether the surveys cover the same economy and dates.",
          "Tỷ lệ thất nghiệp giảm từ 8/80 = 10% xuống 6/78 ≈ 7,69%; tỷ lệ tham gia giảm từ 80% xuống 78%. Số người có việc vẫn là 72. Việc đổi nhóm giải thích vì sao các tỷ lệ trong khảo sát thay đổi, chứ không giải thích biến động GDP. Muốn liên hệ sản lượng với lao động, cần xem thêm số giờ làm, năng suất và kiểm tra số liệu có cùng phạm vi và kỳ đo không.",
        ],
      ],
    ],
  },
} satisfies Record<string, Workshop>;

export type OpeningWorkshopKey = keyof typeof openingWorkshops;

export function openingWorkshop(key: OpeningWorkshopKey) {
  const row: Workshop = openingWorkshops[key];
  const render = (lang: 0 | 1) =>
    [
      readingSection(
        ["Illustrative case", "Dữ kiện giả định"],
        row.givens[lang],
        lang,
      ),
      ...row.questions.flatMap(([prompt, answer], index) => [
        `## ${lang ? "Nhiệm vụ" : "Task"} ${index + 1}`,
        prompt[lang],
        "::reading-answer",
        answer[lang],
        "::end-reading-answer",
      ]),
    ].join("\n\n");
  return {
    title: row.title[0],
    titleVi: row.title[1],
    content: render(0),
    contentVi: render(1),
  };
}
