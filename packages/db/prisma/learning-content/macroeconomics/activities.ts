import { lab, video } from "../economics-sessions";
import type { MacroChapterKey } from "./calculations";

export const macroLabs = {
  overview: [
    lab(
      "ad-as",
      [
        "Lab: follow a demand expansion",
        "Thực hành: theo dõi tổng cầu mở rộng",
      ],
      [
        "The initial AD and short-run aggregate supply lines intersect at Y = 150 and P = 95. Only the AD intercept changes below.",
        "AD và tổng cung ngắn hạn cắt tại Y = 150 và P = 95 lúc đầu. Bên dưới chỉ tung độ gốc AD thay đổi.",
      ],
      [
        "Set the intercept from 155 to 175. Read the new point before calculating it. Equate 175 − 0.4Y and 35 + 0.4Y to verify. Does the result suggest higher potential output or just more short-run production?",
        "Đổi hệ số chặn từ 155 lên 175. Đọc điểm mới trước khi tính. Đặt 175 − 0,4Y bằng 35 + 0,4Y để kiểm chứng. Kết quả cho thấy tiềm năng cao hơn hay chỉ sản xuất ngắn hạn nhiều hơn?",
      ],
      [
        "What moves when demand expands here?",
        "Khi cầu mở rộng trong mô hình này, điều gì thay đổi?",
      ],
      [
        [
          "Both output and the price level rise",
          "Cả sản lượng và mức giá tăng",
        ],
        ["Only potential output rises", "Chỉ sản lượng tiềm năng tăng"],
        ["Prices rise but output falls", "Giá tăng nhưng sản lượng giảm"],
      ],
    ),
    lab(
      "supply-shock",
      ["Lab: contrast a supply shock", "Thực hành: đối chiếu cú sốc cung"],
      [
        "Start with the same equilibrium as in the demand lab. Now hold AD fixed and shift SRAS upward by raising its cost intercept.",
        "Bắt đầu tại cân bằng giống bài cầu. Giữ AD cố định và dịch SRAS lên bằng cách tăng hệ số chặn chi phí.",
      ],
      [
        "Raise unit cost pressure from 35 to 55. Compare the direction of both outcomes with the demand expansion. Explain why observing prices alone cannot distinguish the two experiments.",
        "Tăng áp lực chi phí từ 35 lên 55. So sánh chiều biến động của hai kết quả với mở rộng cầu. Giải thích vì sao chỉ quan sát giá không thể phân biệt hai thí nghiệm.",
      ],
      [
        "Which combination signals an adverse supply shock in this exercise?",
        "Tổ hợp nào chỉ cú sốc cung bất lợi trong bài này?",
      ],
      [
        ["Higher prices and lower output", "Giá cao hơn và sản lượng thấp hơn"],
        ["Higher prices and higher output", "Giá cao hơn và sản lượng cao hơn"],
        ["Lower prices and higher output", "Giá thấp hơn và sản lượng cao hơn"],
      ],
    ),
  ],
  measurement: [
    lab(
      "deflator",
      [
        "Lab: prices change, quantities do not",
        "Thực hành: giá đổi, lượng giữ nguyên",
      ],
      [
        "This one-good economy makes 60 units at the highlighted quantity. The base price is 2 per unit. The lines show how any quantity would be valued at the base and current prices.",
        "Nền kinh tế một hàng hóa sản xuất 60 đơn vị tại lượng đánh dấu. Giá gốc bằng 2 mỗi đơn vị. Hai đường cho biết giá trị của từng lượng theo giá gốc và hiện hành.",
      ],
      [
        "Raise the current price from 2 to 2.5. Compute nominal output and the deflator before checking their displayed values. Explain why the real-value line and its value at 60 stay put.",
        "Tăng giá hiện hành từ 2 lên 2,5. Tự tính sản lượng danh nghĩa và chỉ số giảm phát trước khi đọc kết quả. Giải thích vì sao đường giá trị thực và giá trị tại 60 không đổi.",
      ],
      [
        "At a current price of 2.5, which GDP deflator is correct?",
        "Khi giá hiện hành bằng 2,5 thì chỉ số giảm phát đúng là bao nhiêu?",
      ],
      [
        ["125", "125"],
        ["150", "150"],
        ["100", "100"],
      ],
    ),
  ],
  expenditure: [
    lab(
      "keynesian-cross",
      [
        "Lab: trace the multiplier on the 45° line",
        "Thực hành: theo dõi số nhân trên đường 45°",
      ],
      [
        "The slope of expenditure is 0.75. The initial autonomous spending of 100 yields output of 400.",
        "Độ dốc chi tiêu là 0,75. Chi tiêu tự định ban đầu 100 cho sản lượng 400.",
      ],
      [
        "Add 20 to autonomous expenditure. Measure the vertical movement of the expenditure line and the horizontal movement of equilibrium. Set autonomous spending to 90 afterward and predict how far the new equilibrium is from the baseline.",
        "Tăng chi tiêu tự định 20. Đo độ dịch dọc của đường chi tiêu và độ dịch ngang của cân bằng. Sau đó đặt chi tiêu tự định bằng 90 và dự đoán cân bằng mới cách mức gốc bao xa.",
      ],
      [
        "If autonomous spending rises by 20, by how much does Y rise?",
        "Chi tiêu tự định tăng 20 thì Y tăng bao nhiêu?",
      ],
      [
        ["80", "80"],
        ["20", "20"],
        ["15", "15"],
      ],
    ),
  ],
  fiscal: [
    lab(
      "fiscal-cross",
      [
        "Lab: target a specific output level",
        "Thực hành: nhắm đến mức sản lượng cụ thể",
      ],
      [
        "The model is E = 50 + G + 0.65Y. Only purchases G change; the rest of the economy's parameters stay fixed. The slope is already net of leakages.",
        "Mô hình là E = 50 + G + 0,65Y. Chỉ chi mua G thay đổi, các tham số khác cố định. Độ dốc đã phản ánh rò rỉ.",
      ],
      [
        "Solve for the G needed to reach Y = 400, then move the slider to check. Compare with the initial G of 50. Explain why the extra purchases and the output change have different magnitudes.",
        "Giải G cần thiết để đạt Y = 400 rồi kéo thanh để kiểm tra. So với G ban đầu là 50. Giải thích vì sao mức tăng chi mua và mức tăng sản lượng khác nhau.",
      ],
      [
        "Which value of G achieves Y = 400?",
        "G bằng bao nhiêu để đạt Y = 400?",
      ],
      [
        ["90", "90"],
        ["140", "140"],
        ["50", "50"],
      ],
    ),
  ],
  money: [
    lab(
      "money-market",
      ["Lab: shift the real money supply", "Thực hành: dịch cung tiền thực"],
      [
        "The vertical line is the real money supply. Money demand slopes down: holding money becomes more costly as interest rises. Output and prices are fixed here.",
        "Đường đứng là cung tiền thực. Cầu tiền dốc xuống: giữ tiền tốn chi phí cơ hội hơn khi lãi suất tăng. Sản lượng và giá được giữ cố định.",
      ],
      [
        "Increase balances from 100 to 140. Which line moves? Compare i before and after; then lower real balances to 80 and use the observed rate to explain why the slope is negative.",
        "Tăng số dư từ 100 lên 140. Đường nào dịch? So sánh i trước và sau; rồi hạ số dư xuống 80 và dùng lãi suất quan sát được để giải thích độ dốc âm.",
      ],
      [
        "At a real supply of 140, what is the equilibrium rate?",
        "Khi cung tiền thực bằng 140, lãi suất cân bằng là bao nhiêu?",
      ],
      [
        ["3%", "3%"],
        ["5%", "5%"],
        ["7%", "7%"],
      ],
    ),
  ],
  islm: [
    lab(
      "is-lm",
      [
        "Lab: track the rate response to fiscal policy",
        "Thực hành: theo dõi lãi suất khi đổi tài khóa",
      ],
      [
        "IS has a negative slope; LM is held fixed and rises with output. The slider changes the IS interest-rate intercept, not the interest rate itself.",
        "IS dốc xuống; LM được giữ cố định và dốc lên theo sản lượng. Thanh chỉnh hệ số chặn của IS trên trục lãi suất, không trực tiếp đặt lãi suất.",
      ],
      [
        "Raise the intercept from 12 to 15. Follow the dot along LM. Then use the graph to explain why the shift doesn't lift output by as much as it would if LM were horizontal at the original rate.",
        "Tăng hệ số chặn từ 12 lên 15. Theo dõi điểm dọc LM. Sau đó dùng hình giải thích vì sao sản lượng không tăng nhiều bằng trường hợp LM nằm ngang tại lãi suất ban đầu.",
      ],
      [
        "What happens to Y and i when the IS intercept rises here?",
        "Khi hệ số chặn IS tăng ở đây, Y và i thay đổi thế nào?",
      ],
      [
        ["Both rise", "Cả hai tăng"],
        ["Y rises but i is unchanged", "Y tăng nhưng i không đổi"],
        ["Both fall", "Cả hai giảm"],
      ],
    ),
  ],
  inflation: [
    lab(
      "phillips",
      ["Lab: raise expected inflation", "Thực hành: tăng lạm phát kỳ vọng"],
      [
        "The long-run curve marks natural unemployment at 5%. The model is π = expected inflation − 0.6(u − 5), with no supply shock.",
        "Đường dài hạn đánh dấu thất nghiệp tự nhiên ở 5%. Mô hình π = lạm phát kỳ vọng − 0,6(u − 5), không có cú sốc cung.",
      ],
      [
        "Move expectations from 4% to 7%. Verify the point at u = 5% moved up three points. Read the short-run line near u = 10%; does its slope change? Explain the difference between a shift and a move along one line.",
        "Tăng kỳ vọng từ 4% lên 7%. Kiểm tra điểm tại u = 5% tăng ba điểm phần trăm. Đọc đường ngắn hạn gần u = 10%; độ dốc có đổi không? Phân biệt dịch đường với di chuyển dọc đường.",
      ],
      [
        "What changes when expected inflation rises 3 points?",
        "Khi kỳ vọng lạm phát tăng 3 điểm, điều nào thay đổi?",
      ],
      [
        [
          "The short-run line shifts up 3 points; the natural rate is unchanged",
          "Đường ngắn hạn dịch lên 3 điểm; tỷ lệ tự nhiên không đổi",
        ],
        ["The natural rate rises 3 points", "Tỷ lệ tự nhiên tăng 3 điểm"],
        ["The line becomes flat", "Đường trở thành nằm ngang"],
      ],
    ),
  ],
  open: [
    lab(
      "forex",
      [
        "Lab: who is buying foreign currency?",
        "Thực hành: ai đang mua ngoại tệ?",
      ],
      [
        "In this graph the price of foreign currency is quoted in domestic currency per unit. Importers and outward investors can demand foreign currency; exporters can supply it to the market.",
        "Giá ngoại tệ trên đồ thị được yết theo nội tệ trên mỗi đơn vị ngoại tệ. Nhà nhập khẩu và nhà đầu tư ra nước ngoài có thể cầu ngoại tệ; nhà xuất khẩu có thể cung ngoại tệ.",
      ],
      [
        "Increase the demand intercept from 85 to 95. Read the new exchange-rate index and quantity, then describe what happened to the domestic currency. For a fixed exchange rate, consider which side a central bank would enter instead.",
        "Tăng hệ số chặn cầu từ 85 lên 95. Đọc chỉ số tỷ giá và lượng mới rồi mô tả nội tệ thay đổi thế nào. Nếu giữ tỷ giá cố định, hãy xét NHTW phải tham gia phía nào.",
      ],
      [
        "What does a higher VND-per-unit quote mean for the VND?",
        "Tỷ giá VND trên một đơn vị ngoại tệ tăng có nghĩa gì với VND?",
      ],
      [
        [
          "It depreciates against foreign currency",
          "VND mất giá so với ngoại tệ",
        ],
        [
          "It appreciates against foreign currency",
          "VND lên giá so với ngoại tệ",
        ],
        [
          "Its value cannot change when currency demand shifts",
          "Giá trị VND không thể đổi khi cầu ngoại tệ dịch",
        ],
      ],
    ),
  ],
} satisfies Record<MacroChapterKey, ReturnType<typeof lab>[]>;

export const macroVideos: Partial<
  Record<MacroChapterKey, ReturnType<typeof video>>
> = {
  measurement: video({
    id: "L42W602ok04",
    credit: "Marginal Revolution University",
    minutes: 9,
    title: [
      "Video: nominal versus real GDP",
      "Video: GDP danh nghĩa và GDP thực",
    ],
    focus: [
      "Choose the year whose prices are held fixed. Ask which year supplies each quantity in the calculation.",
      "Xác định năm giữ giá cố định. Hỏi số lượng trong phép tính thuộc năm nào.",
    ],
    summary: [
      "Changing the price weights changes the money value, not the count of products. Contrast the video's example with a case in which only production grows.",
      "Đổi trọng số giá làm đổi giá trị tiền chứ không đổi số sản phẩm. So sánh ví dụ trong video với trường hợp chỉ sản lượng tăng.",
    ],
  }),
  expenditure: video({
    id: "aSY8XPGChAU",
    credit: "Khan Academy",
    minutes: 14,
    title: [
      "Video: the Keynesian cross and multiplier",
      "Video: giao điểm Keynes và số nhân",
    ],
    focus: [
      "Follow the vertical shift in the expenditure line and the horizontal change in equilibrium production. Identify where the MPC enters.",
      "Theo độ dịch dọc của đường chi tiêu và thay đổi ngang của sản lượng cân bằng. Nhận diện chỗ dùng MPC.",
    ],
    summary: [
      "A change in autonomous expenditure is multiplied only under the stated income-spending assumptions. A tax change first changes disposable income rather than entering purchases directly.",
      "Chi tiêu tự định chỉ được nhân lên dưới giả định thu nhập–chi tiêu đã cho. Đổi thuế trước hết làm đổi thu nhập khả dụng, không vào chi mua trực tiếp.",
    ],
  }),
  money: video({
    id: "F7r7l1VG-Tw",
    credit: "Khan Academy",
    minutes: 13,
    title: [
      "Video: the textbook deposit multiplier",
      "Video: số nhân tiền gửi trong giáo trình",
    ],
    focus: [
      "Record one round of deposits, retained reserves, and new lending. Then list the assumptions that permit the next round.",
      "Ghi một vòng tiền gửi, dự trữ giữ lại và khoản vay mới. Sau đó liệt kê giả định để có vòng sau.",
    ],
    summary: [
      "The illustrative gold-and-bank example produces a geometric sequence. Modern banks face settlement, capital, funding and risk constraints, so do not treat the numerical multiplier as an automatic outcome.",
      "Ví dụ vàng và ngân hàng minh họa cho cấp số nhân. Ngân hàng hiện đại còn ràng buộc thanh toán, vốn, huy động và rủi ro; không xem số nhân bằng số là kết quả tự động.",
    ],
  }),
  islm: video({
    id: "pzQnc_0eZA8",
    credit: "Khan Academy",
    minutes: 12,
    title: [
      "Video: government spending in IS–LM",
      "Video: chi tiêu chính phủ trong IS–LM",
    ],
    focus: [
      "Name the moving curve before reading the change in the interest rate. Compare the new Y to what a fixed-interest-rate model would predict.",
      "Gọi tên đường dịch chuyển trước khi đọc thay đổi lãi suất. So sánh Y mới với dự đoán của mô hình lãi suất cố định.",
    ],
    summary: [
      "In this version of the model, higher G shifts IS at every given rate. Following the new crossing along the original LM explains the rate response.",
      "Trong phiên bản mô hình này, G tăng dịch IS tại mọi lãi suất cho trước. Theo giao điểm mới dọc LM cũ để giải thích lãi suất đổi.",
    ],
  }),
  inflation: video({
    id: "H_LHFs_Htak",
    credit: "The Open University",
    minutes: 4,
    title: [
      "Video: a short history of the Phillips curve",
      "Video: lịch sử ngắn về đường Phillips",
    ],
    focus: [
      "Notice why a relationship observed in one period can weaken or reverse in another. Think about supply shocks and expectations.",
      "Chú ý vì sao quan hệ quan sát ở một giai đoạn có thể yếu đi hoặc đảo chiều ở giai đoạn khác. Nghĩ đến cú sốc cung và kỳ vọng.",
    ],
    summary: [
      "A historical inverse relationship is not a stable policy menu. Use the preceding model to separate movements on a curve from a change in the curve itself.",
      "Quan hệ nghịch từng quan sát không phải danh mục lựa chọn chính sách cố định. Dùng mô hình trước đó để tách di chuyển dọc đường khỏi dịch cả đường.",
    ],
  }),
};
