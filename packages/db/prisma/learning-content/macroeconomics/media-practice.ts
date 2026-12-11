import type { LocalText } from "../microeconomics/types";
import {
  independentPractice,
  type ReadingPractice,
} from "../reading-structure";
import { macroMediaNotes } from "./media-notes";

const p = (en: string, vi: string): LocalText => [en, vi];

type VideoReview = {
  worked: LocalText;
  practice: ReadingPractice;
  alternative: {
    url?: string;
    prompt: LocalText;
    choices: readonly [LocalText, LocalText, LocalText];
    correct: 0 | 1 | 2;
  };
};

export const macroMediaPractice = {
  L42W602ok04: {
    alternative: {
      url: "https://learn.mru.org/lessons/real-versus-nominal-gdp",
      prompt: p(
        "An economy produces exactly the same quantities as last year. All current prices are 10% higher and the base-year prices are fixed. What changes?",
        "Nền kinh tế sản xuất đúng bằng lượng của năm trước. Mọi mức giá hiện hành đều cao hơn 10%, còn bộ giá năm gốc giữ nguyên. Chỉ tiêu nào thay đổi?",
      ),
      choices: [
        p(
          "Both nominal and real GDP rise by 10%.",
          "GDP danh nghĩa và GDP thực cùng tăng 10%.",
        ),
        p(
          "Nominal GDP rises by 10%; real GDP stays the same.",
          "GDP danh nghĩa tăng 10%; GDP thực không đổi.",
        ),
        p(
          "Real GDP rises by 10%; nominal GDP stays the same.",
          "GDP thực tăng 10%; GDP danh nghĩa không đổi.",
        ),
      ],
      correct: 1,
    },
    worked: p(
      "Suppose an economy makes only rice and bicycles. Last year it made 100 bags and 10 bicycles at prices of 2 and 50. This year it makes 110 bags and 9 bicycles at prices of 3 and 60. GDP at current prices rises from 700 to 870. To compare production at last year's prices, value this year's quantities at 110 × 2 + 9 × 50 = 670. At those prices, production fell about 4.29% even though nominal GDP rose.",
      "Giả sử nền kinh tế chỉ sản xuất gạo và xe đạp. Năm trước làm 100 bao gạo và 10 xe, giá lần lượt là 2 và 50. Năm nay làm 110 bao và 9 xe, giá là 3 và 60. GDP theo giá hiện hành tăng từ 700 lên 870. Để so sản lượng theo giá năm trước, lấy lượng năm nay nhân giá cũ: 110 × 2 + 9 × 50 = 670. Theo giá cũ, sản lượng giảm khoảng 4,29% dù GDP danh nghĩa tăng.",
    ),
    practice: [
      p(
        "Keep this year's quantities at 110 and 9, but suppose the current prices are still 2 and 50. Which of the two current-year GDP values changes?",
        "Giữ lượng năm nay ở 110 bao và 9 xe, nhưng giả sử giá hiện hành vẫn là 2 và 50. Trong hai chỉ tiêu GDP năm nay, chỉ tiêu nào thay đổi?",
      ),
      p(
        "Nominal GDP changes from 870 to 670. GDP at last year's prices stays 670 because those prices and the current-year quantities are unchanged.",
        "GDP danh nghĩa đổi từ 870 xuống 670. GDP tính theo giá năm trước vẫn là 670 vì giá dùng để quy đổi và lượng năm nay đều không đổi.",
      ),
    ],
  },
  aSY8XPGChAU: {
    worked: p(
      "In a fixed-price economy with no taxes or imports, E = 80 + 0.60Y. The equilibrium is 80/0.40 = 200. An additional 12 of government purchases shifts the spending line up by 12 at every output level; its new crossing with the 45-degree line is 92/0.40 = 230. The vertical shift is 12, while the horizontal change in equilibrium output is 30.",
      "Trong nền kinh tế có giá cố định, không thuế và không nhập khẩu, chi tiêu dự kiến là E = 80 + 0,60Y. Cân bằng ban đầu ở 80/0,40 = 200. Chính phủ tăng chi mua 12, làm đường chi tiêu dịch lên 12 tại mọi mức sản lượng. Giao điểm mới với đường 45 độ ở 92/0,40 = 230. Đường dịch lên 12 theo trục dọc, còn sản lượng cân bằng tăng 30 theo trục ngang.",
    ),
    practice: [
      p(
        "If purchases rise by 12 but another component of autonomous spending falls by 4, how much do planned spending and equilibrium output change?",
        "Nếu chi mua tăng 12 nhưng một khoản chi không phụ thuộc vào thu nhập khác giảm 4, chi tiêu dự kiến và sản lượng cân bằng đổi bao nhiêu?",
      ),
      p(
        "The net vertical shift is 8 and the slope is still 0.60, so output rises by 8/(1 − 0.60) = 20. The multiplier applies to the net shift, not just the government purchase.",
        "Đường chi tiêu dịch lên ròng 8 và độ dốc vẫn là 0,60, nên sản lượng tăng 8/(1 − 0,60) = 20. Áp dụng số nhân cho mức dịch chuyển ròng, không chỉ phần chính phủ tăng mua.",
      ),
    ],
    alternative: {
      url: "https://www.khanacademy.org/economics-finance-domain/macroeconomics/income-and-expenditure-topic/macroeconomics-the-keynesian-cross/v/keynesian-cross-and-the-multiplier",
      prompt: p(
        "In a fixed-price cross, the planned-spending slope is 0.60 and the entire spending line shifts up by 8. What is the output increase?",
        "Trong mô hình giao điểm Keynes với giá cố định, đường chi tiêu có độ dốc 0,60 và dịch lên 8. Sản lượng cân bằng tăng bao nhiêu?",
      ),
      choices: [p("8", "8"), p("20", "20"), p("4.8", "4,8")],
      correct: 1,
    },
  },
  "F7r7l1VG-Tw": {
    worked: p(
      "In a textbook chain, the public deposits 200 of new outside money. Each bank retains 10% of its new deposit and the entire loan is redeposited, with no leakage into cash. With those stipulated assumptions, successive deposit amounts are 200, 180, 162, and so on. After only those three deposits, the combined amount is 542. The limiting total is 200/0.10 = 2,000, including the original 200, not 2,000 of new loans. Do not use this toy chain as a rule for modern bank lending.",
      "Trong mô hình giáo trình, công chúng gửi 200 tiền mới từ bên ngoài hệ thống. Mỗi ngân hàng giữ lại 10% tiền gửi tăng thêm; toàn bộ phần cho vay được gửi lại, không ai giữ lại tiền mặt. Với các giả định đó, các khoản gửi lần lượt là 200, 180, 162 và tiếp tục. Sau ba khoản gửi, tổng là 542. Tổng về lâu dài bằng 200/0,10 = 2.000, đã gồm 200 ban đầu, không phải 2.000 tiền cho vay mới. Không dùng chuỗi minh họa này làm quy tắc cho vay của ngân hàng hiện đại.",
    ),
    practice: [
      p(
        "Raise the retained share from 10% to 20%, keeping all the other textbook assumptions. Find the next deposit and total deposit limit. Would that total hold if borrowers keep some of the proceeds as cash?",
        "Tăng tỷ lệ giữ lại từ 10% lên 20%, giữ các giả định khác của mô hình. Tính khoản gửi ở vòng sau và tổng tiền gửi tối đa. Nếu người nhận tiền giữ lại một phần dưới dạng tiền mặt thì tổng đó còn đúng không?",
      ),
      p(
        "The next deposit is 160 and the total is 200/0.20 = 1,000. Cash kept outside banks reduces redeposits. The comparison assumes every other part of the chain is unchanged, and does not predict an actual bank's lending decision.",
        "Khoản gửi ở vòng sau là 160, tổng bằng 200/0,20 = 1.000. Giữ tiền mặt bên ngoài hệ thống làm khoản gửi lại giảm. Phép so giữ các điều kiện khác trong chuỗi không đổi, không dự báo một ngân hàng thực tế sẽ quyết định cho vay thế nào.",
      ),
    ],
    alternative: {
      url: "https://www.khanacademy.org/economics-finance-domain/core-finance/money-and-banking/banking-and-money/v/banking-4-multiplier-effect-and-the-money-supply",
      prompt: p(
        "What assumption makes the full modeled redeposit chain possible?",
        "Giả định nào cho phép chuỗi gửi lại tiền trong mô hình diễn ra đầy đủ?",
      ),
      choices: [
        p(
          "The government repays every loan after the first round.",
          "Chính phủ trả thay toàn bộ khoản vay sau vòng đầu.",
        ),
        p(
          "An increase in reserves automatically makes creditworthy borrowers appear.",
          "Dự trữ tăng tự động tạo thêm người vay đủ điều kiện.",
        ),
        p(
          "Loan proceeds are redeposited in the banking system rather than retained as cash.",
          "Tiền từ các khoản vay được gửi lại vào hệ thống ngân hàng, thay vì giữ dưới dạng tiền mặt.",
        ),
      ],
      correct: 2,
    },
  },
  pzQnc_0eZA8: {
    worked: p(
      "Use IS: Y = 300 − 20i and LM: i = 0.05Y − 7, with prices fixed and i entered in percentage points. Initially 2Y = 440, so Y = 220 and i = 4%. Higher public purchases shift IS to Y = 340 − 20i. With LM fixed, 2Y = 480, so Y = 240 and i = 5%. At the original rate of 4%, the shifted IS instead gives 260. Identify the 40-unit horizontal IS shift separately from the 20-unit equilibrium gain on LM.",
      "Dùng IS: Y = 300 − 20i và LM: i = 0,05Y − 7, giữ giá cố định và nhập i theo điểm phần trăm. Ban đầu 2Y = 440, nên Y = 220 và i = 4%. Chi mua chính phủ tăng làm IS dịch thành Y = 340 − 20i. Nếu LM không đổi, 2Y = 480, nên Y = 240 và i = 5%. Nếu giữ lãi suất cũ 4%, IS mới cho 260. Phân biệt độ dịch ngang 40 của IS với mức tăng sản lượng cân bằng 20 dọc LM.",
    ),
    practice: [
      p(
        "Suppose the central bank accommodates part of the fiscal expansion and the new equilibrium rate is 4.5%. Use the new IS to calculate output and compare it with the two cases above.",
        "Giả sử ngân hàng trung ương hỗ trợ một phần và lãi suất cân bằng mới là 4,5%. Dùng IS mới để tính sản lượng rồi so với hai trường hợp trên.",
      ),
      p(
        "On the shifted IS, Y = 340 − 20 × 4.5 = 250, between 240 at unchanged LM and 260 at the unchanged rate. The monetary response affects how much of the fiscal shift becomes additional output.",
        "Trên IS mới, Y = 340 − 20 × 4,5 = 250, nằm giữa 240 khi giữ LM và 260 khi giữ lãi suất. Phản ứng tiền tệ ảnh hưởng đến phần chi tiêu tăng chuyển thành sản lượng tăng.",
      ),
    ],
    alternative: {
      url: "https://www.khanacademy.org/science/macroeconomics/v/government-spending-and-the-is-lm-model",
      prompt: p(
        "Under the upward-sloping fixed-real-balances LM, why is the fiscal-only output gain smaller than under the original fixed rate?",
        "Với LM dốc lên và cung tiền thực không đổi, vì sao sản lượng tăng ít hơn so với trường hợp giữ lãi suất ban đầu?",
      ),
      choices: [
        p(
          "The rise in the equilibrium rate dampens interest-sensitive spending.",
          "Lãi suất cân bằng tăng làm giảm các khoản chi nhạy với lãi suất.",
        ),
        p(
          "Government purchases shift LM directly instead of IS.",
          "Chi mua của chính phủ làm LM dịch trực tiếp thay vì IS.",
        ),
        p(
          "The fixed-price model requires prices to rise first.",
          "Mô hình giá cố định bắt buộc mức giá tăng trước.",
        ),
      ],
      correct: 0,
    },
  },
  H_LHFs_Htak: {
    worked: p(
      "The video's historical examples motivate a distinction. In an illustrative short-run curve with a gap of unemployment above normal measured in percentage points, inflation = expectations − 0.5 × gap + cost shock. With expectations 3%, gap 2 and shock 0, inflation is 2%. At the same gap, a two-point cost shock raises inflation to 4%. Observing a shift does not show that the unemployment gap changed.",
      "Các ví dụ lịch sử trong video gợi ý một cách phân biệt. Trên đường Phillips ngắn hạn minh họa, lấy khoảng cách thất nghiệp so với mức bình thường theo điểm phần trăm: lạm phát = kỳ vọng − 0,5 × khoảng cách + cú sốc chi phí. Nếu kỳ vọng là 3%, khoảng cách là 2 và cú sốc bằng 0, lạm phát là 2%. Cùng khoảng cách đó, cú sốc thêm hai điểm đẩy lạm phát lên 4%. Đường dịch chuyển không có nghĩa khoảng cách thất nghiệp đã đổi.",
    ),
    practice: [
      p(
        "The cost shock disappears. With expectations still at 3%, the gap falls from 2 to 1. Find inflation. Which comparison represents movement along a curve rather than a shift?",
        "Cú sốc chi phí chấm dứt. Kỳ vọng vẫn ở 3%, còn khoảng cách thất nghiệp giảm từ 2 xuống 1. Tính lạm phát. Phép so nào biểu diễn di chuyển dọc đường thay vì dịch chuyển cả đường?",
      ),
      p(
        "At gap 1 with no shock, inflation is 3 − 0.5 = 2.5%. Comparing no-shock inflation of 2% at gap 2 to 2.5% at gap 1 is movement along the same curve. Removing the earlier shock shifts it down.",
        "Khi khoảng cách là 1 và không có cú sốc, lạm phát bằng 3 − 0,5 = 2,5%. So 2% ở khoảng cách 2 với 2,5% ở khoảng cách 1 trong hai trường hợp cùng không có cú sốc là di chuyển dọc đường. Loại bỏ cú sốc trước đó làm cả đường dịch xuống.",
      ),
    ],
    alternative: {
      url: "https://www.open.edu/openlearn/course/view.php?id=10855",
      prompt: p(
        "At unchanged unemployment, an adverse cost shock raises inflation. How does the short-run Phillips diagram show this comparison?",
        "Thất nghiệp không đổi, nhưng cú sốc chi phí bất lợi làm lạm phát tăng. Trên đường Phillips ngắn hạn, biểu diễn phép so này thế nào?",
      ),
      choices: [
        p(
          "Movement along the old curve toward higher unemployment.",
          "Di chuyển dọc đường cũ về phía thất nghiệp cao hơn.",
        ),
        p(
          "An upward shift of the short-run curve at unchanged unemployment.",
          "Đường ngắn hạn dịch lên tại cùng mức thất nghiệp.",
        ),
        p(
          "No shift and no movement because the unemployment rate is unchanged.",
          "Không có dịch chuyển hay di chuyển vì tỷ lệ thất nghiệp không đổi.",
        ),
      ],
      correct: 1,
    },
  },
  q59tZKP0HME: {
    alternative: {
      url: "https://learn.mru.org/lessons/inflation-quantity-theory-of-money",
      prompt: p(
        "In MV = PY, the money stock doubles, velocity is cut in half, and real output is unchanged. What follows for the price level?",
        "Trong MV = PY, lượng tiền tăng gấp đôi, tốc độ lưu thông giảm còn một nửa và sản lượng thực không đổi. Mức giá thay đổi thế nào?",
      ),
      choices: [
        p("The price level stays the same.", "Mức giá không đổi."),
        p("The price level doubles.", "Mức giá tăng gấp đôi."),
        p("The price level falls by half.", "Mức giá giảm còn một nửa."),
      ],
      correct: 0,
    },
    worked: p(
      "Keep nominal money, velocity and real output separate in MV = PY. Start at M = 200, V = 4, and Y = 400: nominal spending is 800 and the implied price level is 2. Now raise money to 220 but let velocity fall to 3.6 and keep output fixed. Nominal spending is 792 and the price level falls to 1.98. An increase in M is not enough to infer higher P when V also changes.",
      "Trong MV = PY, phân biệt lượng tiền danh nghĩa M, tốc độ lưu thông V và sản lượng thực Y. Ban đầu M = 200, V = 4, Y = 400: chi tiêu danh nghĩa là 800, suy ra mức giá 2. Sau đó lượng tiền tăng lên 220 nhưng tốc độ lưu thông giảm xuống 3,6, còn sản lượng không đổi. Chi tiêu danh nghĩa còn 792 và mức giá giảm xuống 1,98. Chỉ biết M tăng chưa đủ để kết luận P tăng khi V cũng đổi.",
    ),
    practice: [
      p(
        "Using M = 220 and V = 3.6, suppose output now falls to 380. Compare the implied price level with the original 2. Are you using an identity or assuming that one variable caused another?",
        "Dùng M = 220 và V = 3,6, nhưng giả sử sản lượng giảm xuống 380. So mức giá suy ra với mốc 2 ban đầu. Bạn đang dùng đồng nhất thức hay giả định biến này gây ra thay đổi của biến kia?",
      ),
      p(
        "P = 792/380 ≈ 2.084, about 4.21% above the original. Given M, V and Y, the identity gives the implied P. It does not explain why velocity or output changed or what would happen if a policy moved M alone.",
        "P = 792/380 ≈ 2,084, cao hơn mốc ban đầu khoảng 4,21%. Khi đã biết M, V và Y, đồng nhất thức cho mức P tương ứng. Nó không giải thích vì sao tốc độ lưu thông hay sản lượng đổi, cũng không cho biết điều gì sẽ xảy ra nếu chính sách chỉ làm M thay đổi.",
      ),
    ],
  },
  GJjfCPGt7lg: {
    alternative: {
      prompt: p(
        "The domestic-currency cost of one unit of foreign currency and the foreign basket price both stay fixed. The domestic basket becomes cheaper. What happens to q = e × foreign price / domestic price?",
        "Số đơn vị nội tệ đổi lấy một đơn vị ngoại tệ và giá giỏ hàng nước ngoài đều không đổi. Giỏ hàng trong nước rẻ đi. Tỷ số q = e × giá giỏ nước ngoài / giá giỏ trong nước thay đổi thế nào?",
      ),
      choices: [
        p(
          "q stays the same because the nominal exchange rate is fixed.",
          "q không đổi vì tỷ giá danh nghĩa không đổi.",
        ),
        p(
          "q falls because the domestic basket becomes cheaper.",
          "q giảm vì giỏ hàng trong nước rẻ đi.",
        ),
        p(
          "q rises because the foreign basket is relatively more expensive.",
          "q tăng vì giỏ hàng nước ngoài đắt lên tương đối.",
        ),
      ],
      correct: 2,
    },
    worked: p(
      "Quote e in domestic units per foreign unit and define q = e × P_foreign / P_domestic. A foreign basket costs 10 abroad, the domestic basket costs 200 at home, and e is 20. Initially q = 1. If e rises to 22 while the domestic basket price rises to 220 and the foreign price stays 10, the nominal currency depreciates but q remains 1. At those prices, both baskets still cost the same in domestic currency.",
      "Gọi e là số đơn vị nội tệ cho một đơn vị ngoại tệ, và đặt q = e × giá giỏ hàng nước ngoài / giá giỏ hàng trong nước. Giỏ nước ngoài giá 10, giỏ trong nước giá 200, còn e là 20. Ban đầu q = 1. Nếu e lên 22, giá giỏ trong nước lên 220, còn giá giỏ nước ngoài vẫn là 10, nội tệ mất giá danh nghĩa nhưng q vẫn bằng 1. Quy về nội tệ, hai giỏ vẫn có giá như nhau.",
    ),
    practice: [
      p(
        "Hold e at its new value of 22 and the foreign basket at 10, but let the domestic basket cost only 210. Recompute q. Which basket is relatively more expensive now? Does that identify how much net exports will change?",
        "Giữ e ở 22 và giỏ nước ngoài giá 10, nhưng cho giỏ trong nước chỉ có giá 210. Tính lại q. Giỏ nào đắt hơn tương đối? Kết quả có cho biết xuất khẩu ròng sẽ đổi bao nhiêu không?",
      ),
      p(
        "The foreign basket costs 220 domestically, so q = 220/210 ≈ 1.048. It became relatively more expensive, a real depreciation under this quote convention. The change in net exports also depends on quantities, invoice terms and adjustment time; the index alone does not give the change.",
        "Giỏ nước ngoài quy ra 220 đơn vị nội tệ, nên q = 220/210 ≈ 1,048. Giỏ này đắt lên tương đối, tức nội tệ mất giá thực theo quy ước trên. Xuất khẩu ròng còn phụ thuộc vào lượng giao dịch, điều khoản hóa đơn và thời gian điều chỉnh. Chỉ số này không cho biết xuất khẩu ròng đổi bao nhiêu.",
      ),
    ],
  },
} satisfies Record<string, VideoReview>;

export type MacroMediaKey = keyof typeof macroMediaPractice;

export function macroVideoBody(
  key: MacroMediaKey,
  original: string,
  lang: 0 | 1,
) {
  const { worked, practice } = macroMediaPractice[key];
  return addMacroVideoNotes(
    key,
    [
      original,
      `## ${lang ? "Ví dụ có số liệu" : "Worked example"}`,
      worked[lang],
      independentPractice(practice, lang),
    ].join("\n\n"),
    lang,
  );
}

export function addMacroVideoNotes(
  key: MacroMediaKey,
  body: string,
  lang: 0 | 1,
) {
  const {
    theory,
    reading: [title, url, focus],
  } = macroMediaNotes[key];
  const heading = lang ? "Ví dụ có số liệu" : "Worked example";
  return (
    body.replace(
      `\n\n## ${heading}\n\n`,
      `\n\n## ${lang ? "Lý thuyết cần nắm" : "Key concepts"}\n\n${theory[lang]}\n\n## ${heading}\n\n`,
    ) +
    `\n\n## ${lang ? "Đọc thêm (tiếng Anh)" : "Further reading"}\n\n[${title}](${url}). ${focus[lang]}`
  );
}

export function macroVideoAlternative(key: MacroMediaKey) {
  const { alternative }: VideoReview = macroMediaPractice[key];
  const { explanation } = macroMediaNotes[key];
  return {
    transcriptUrl: alternative.url ?? null,
    completionCheck: {
      prompt: alternative.prompt[0],
      promptVi: alternative.prompt[1],
      options: alternative.choices.map((p) => p[0]),
      optionsVi: alternative.choices.map((p) => p[1]),
      correct: alternative.correct,
      source: "lesson-notes" as const,
      explanation: explanation[0],
      explanationVi: explanation[1],
    },
  };
}
