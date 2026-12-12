import {
  comparison,
  n,
  p,
  row,
  type ReadingDepth,
} from "./textbook-reading-depth-model";

export const macroMeasurementReadings: Readonly<Record<string, ReadingDepth>> =
  {
    "measurement-textbook-measuring-output-with-common-prices-v1": {
      sections: [
        [
          p(
            "One set of quantities, two price bases",
            "Cùng lượng sản xuất, hai hệ giá",
          ),
          p(
            "Nominal GDP multiplies each period's quantities by that period's prices. In a fixed-base example, real GDP multiplies each period's quantities by the same reference prices. This isolates changes in the weighted quantity of production. The choice of base weights matters when relative prices move. Official chained volume measures update weights over time, so individual real components need not add exactly to a published chained total. The fixed-base example teaches the logic without reproducing a national statistical method.",
            "GDP danh nghĩa nhân lượng của từng kỳ với giá của chính kỳ đó. Trong ví dụ kỳ gốc cố định, GDP thực nhân lượng của mọi kỳ với cùng bộ giá tham chiếu. Nhờ vậy ta tách được thay đổi về lượng có trọng số. Cách chọn trọng số gốc có ảnh hưởng khi giá tương đối đổi. Chỉ tiêu khối lượng liên hoàn chính thức cập nhật trọng số theo thời gian nên không phải lúc nào cộng các thành phần thực cũng ra đúng tổng đã công bố. Ví dụ kỳ gốc cố định minh họa nguyên lý, không mô phỏng toàn bộ cách tính thống kê quốc gia.",
          ),
        ],
        [
          p(
            "Read the deflator only on a consistent basis",
            "Chỉ tính chỉ số giảm phát trên cùng cơ sở",
          ),
          p(
            "With nominal and real GDP defined on a consistent base, the implicit deflator is 100 times nominal divided by real GDP. Its percentage change measures the change in the implicit price index for domestic output. It does not describe what a typical household bought. The two valuations coincide in the base year in this example, so its deflator equals 100. A deflator above 100 is an index level, not the percentage change from the previous year unless that previous index equals 100.",
            "Khi GDP danh nghĩa và GDP thực dùng cùng cơ sở, chỉ số giảm phát ngầm định bằng 100 nhân GDP danh nghĩa chia GDP thực. Phần trăm thay đổi của chỉ số phản ánh biến động giá ngầm định của sản lượng trong nước. Nó không mô tả giỏ hàng của một hộ điển hình. Trong ví dụ này, hai cách tính trùng nhau ở năm gốc nên chỉ số bằng 100. Chỉ số lớn hơn 100 là mức chỉ số, không phải phần trăm tăng so với năm trước trừ khi chỉ số năm trước đúng bằng 100.",
          ),
        ],
        [
          p(
            "Separate evidence about prices from evidence about output",
            "Tách bằng chứng về giá khỏi bằng chứng về sản lượng",
          ),
          p(
            "To diagnose a change, first compute nominal growth, then compare output at the same prices, and finally interpret the deflator. Nominal GDP may increase even if real GDP falls. The exact growth factors multiply: nominal growth factor equals real growth factor times the deflator growth factor under matched definitions. Adding growth rates is only an approximation, and nominal growth does not by itself establish an improvement in economic capacity.",
            "Muốn phân tích biến động, trước hết tính tăng trưởng danh nghĩa, rồi so sản lượng theo cùng bộ giá và cuối cùng đọc chỉ số giảm phát. GDP danh nghĩa có thể tăng trong khi GDP thực giảm. Khi dùng cùng định nghĩa, hệ số tăng danh nghĩa bằng hệ số tăng thực nhân hệ số tăng của chỉ số giảm phát. Cộng các tỷ lệ tăng chỉ là cách xấp xỉ; riêng tăng danh nghĩa chưa chứng minh năng lực sản xuất được cải thiện.",
          ),
        ],
      ],
      illustration: comparison(
        p(
          "Two price bases applied to one production basket",
          "Dùng hai hệ giá cho cùng một giỏ sản lượng",
        ),
        p("Item or total", "Mặt hàng hoặc tổng"),
        [
          p("Year 1 quantity", "Lượng năm 1"),
          p("Year 1 price", "Giá năm 1"),
          p("Year 2 quantity", "Lượng năm 2"),
          p("Year 2 price", "Giá năm 2"),
        ],
        [
          row(p("Bread", "Bánh"), n("10"), n("2"), n("12"), n("3")),
          row(p("Bus trips", "Lượt xe buýt"), n("5"), n("4"), n("5"), n("5")),
        ],
        p(
          "Year 1 GDP is 40. Year 2 nominal GDP is 61, and year 2 real GDP at year 1 prices is 44.",
          "GDP năm 1 là 40. GDP danh nghĩa năm 2 là 61, còn GDP thực năm 2 theo giá năm 1 là 44.",
        ),
      ),
      worked: p(
        "The only quantity change is from 10 to 12 loaves. Revalue year 2 at year 1 prices to get 12 × 2 + 5 × 4 = 44. Growth in real GDP is 10%, while the year 2 implicit deflator is 100 × 61/44 ≈ 138.6. Neither the 52.5% nominal growth nor the deflator by itself is the volume growth rate.",
        "Chỉ có lượng bánh tăng từ 10 lên 12. Tính lại năm 2 theo giá năm 1 được 12 × 2 + 5 × 4 = 44. GDP thực tăng 10%; chỉ số giảm phát ngầm định năm 2 là 100 × 61/44 ≈ 138,6. Mức tăng danh nghĩa 52,5% và chỉ số giảm phát đều không phải tốc độ tăng sản lượng thực.",
      ),
      practice: [
        p(
          "Suppose quantities now remain at year 1 levels but all prices double. What happens to nominal GDP, real GDP and the deflator?",
          "Giả sử lượng giữ nguyên như năm 1 nhưng mọi giá tăng gấp đôi. GDP danh nghĩa, GDP thực và chỉ số giảm phát thay đổi ra sao?",
        ),
        p(
          "Nominal GDP doubles to 80, real GDP remains 40 and the deflator doubles from 100 to 200. No additional output was produced.",
          "GDP danh nghĩa tăng gấp đôi lên 80, GDP thực vẫn là 40 và chỉ số giảm phát tăng từ 100 lên 200. Không có sản lượng tăng thêm.",
        ),
      ],
      excerpt: "macro-output",
    },
    "measurement-textbook-gdp-per-person-v1": {
      sections: [
        [
          p(
            "Separate the scale of the economy from the amount per person",
            "Tách quy mô kinh tế khỏi sản lượng tính trên mỗi người",
          ),
          p(
            "GDP per person divides total domestic production by the resident population for a matching period. It is a mean, not the income received by a typical person. For change over time, use real GDP with comparable prices; nominal GDP per person can rise merely because prices rise. Real GDP can rise while real GDP per person falls if population grows faster. Population is the denominator, not the number employed or the number of households.",
            "GDP bình quân đầu người lấy tổng sản lượng trong nước chia cho dân số cư trú của kỳ tương ứng. Đây là số bình quân, không phải thu nhập của một người điển hình. Khi so theo thời gian, dùng GDP thực theo giá có thể so sánh; GDP danh nghĩa bình quân có thể tăng chỉ do giá. GDP thực có thể tăng nhưng GDP thực bình quân giảm nếu dân số tăng nhanh hơn. Mẫu số là dân số, không phải số có việc hay số hộ.",
          ),
        ],
        [
          p(
            "Different cross-country conversions answer different questions",
            "Các cách quy đổi giữa quốc gia trả lời câu hỏi khác nhau",
          ),
          p(
            "Market exchange rates convert money at traded currency prices. Purchasing power parity (PPP) instead uses relative price levels to compare the quantities a unit of income can buy. Local nontraded services may cost very different amounts even after currency conversion. For comparing average material consumption possibilities, PPP often gives a more relevant benchmark; for paying foreign-currency invoices, a market rate matters. Neither conversion removes all measurement uncertainty.",
            "Tỷ giá thị trường quy đổi tiền theo giá giao dịch ngoại tệ. Ngang giá sức mua (PPP) dùng mức giá tương đối để so lượng hàng có thể mua bằng cùng thu nhập. Dịch vụ địa phương không giao dịch quốc tế có thể có giá rất khác nhau sau khi đổi tiền theo thị trường. Khi so khả năng tiêu dùng vật chất bình quân, PPP thường là mốc phù hợp hơn; khi trả hóa đơn ngoại tệ, tỷ giá thị trường mới có ý nghĩa trực tiếp. Không cách nào loại hết sai số đo lường.",
          ),
        ],
        [
          p(
            "Name what the average leaves out",
            "Nêu những gì số bình quân không cho thấy",
          ),
          p(
            "Per-person GDP has no information about distribution. It does not measure unpaid work consistently, environmental loss, safety, leisure or health outcomes. It counts repairs and medical services as production, but the circumstances prompting them may lower well-being. Use the output measure for output comparisons and add other indicators for living standards or equity. Do not discard the measure simply because it cannot answer those separate questions.",
            "GDP bình quân không cho biết phân phối. Nó không đo nhất quán lao động không lương, tổn thất môi trường, an toàn, thời gian nghỉ hay sức khỏe. Chi sửa chữa và dịch vụ y tế được tính là sản xuất, nhưng hoàn cảnh làm phát sinh các khoản đó có thể làm phúc lợi giảm. Dùng chỉ tiêu sản lượng để so sản lượng và bổ sung thước đo khác khi xét mức sống hoặc công bằng. Không cần bỏ chỉ tiêu chỉ vì nó không trả lời được các câu hỏi riêng đó.",
          ),
        ],
      ],
      illustration: comparison(
        p("Choose a measure for the question", "Chọn thước đo theo câu hỏi"),
        p("Question", "Câu hỏi"),
        [p("Useful measure", "Thước đo phù hợp"), p("Why", "Vì sao")],
        [
          row(
            p(
              "How much does the economy produce?",
              "Nền kinh tế sản xuất bao nhiêu?",
            ),
            p("Total real GDP", "GDP thực tổng"),
            p("Compares the scale of production.", "So quy mô sản xuất."),
          ),
          row(
            p(
              "How much production per resident?",
              "Sản lượng trên mỗi cư dân?",
            ),
            p("Real GDP per person", "GDP thực bình quân đầu người"),
            p("Adjusts for total population.", "Tính đến tổng dân số."),
          ),
          row(
            p("Who gained?", "Ai được hưởng lợi?"),
            p("Household distribution data", "Dữ liệu phân phối theo hộ"),
            p(
              "An economy-wide mean does not show spread.",
              "Bình quân toàn nền kinh tế không cho biết phân bố.",
            ),
          ),
        ],
        p(
          "Use a comparable deflator over time and state the conversion basis across countries.",
          "Dùng chỉ số giá có thể so sánh theo thời gian và nêu cách quy đổi khi so giữa các nước.",
        ),
      ),
      worked: p(
        "Real GDP rises from 1,000 to 1,040 while population rises from 100 to 105. GDP per person falls from 10 to about 9.90 even though total real output grows by 4%. The data alone do not say which households lost income.",
        "GDP thực tăng từ 1.000 lên 1.040 còn dân số tăng từ 100 lên 105. GDP thực bình quân giảm từ 10 xuống khoảng 9,90 dù tổng sản lượng thực tăng 4%. Chỉ các số này không cho biết hộ nào mất thu nhập.",
      ),
      practice: [
        p(
          "Two economies have equal real GDP per person at PPP. Must their median household incomes be equal?",
          "Hai nền kinh tế có cùng GDP thực bình quân theo PPP. Thu nhập trung vị của hộ có bắt buộc bằng nhau không?",
        ),
        p(
          "No. They can distribute income differently and GDP is production rather than a household income measure.",
          "Không. Phân phối có thể khác và GDP đo sản xuất chứ không đo trực tiếp thu nhập hộ.",
        ),
      ],
    },
    "measurement-textbook-labor-denominators-v1": {
      sections: [
        [
          p(
            "Use one survey population and period",
            "Dùng cùng dân số khảo sát và kỳ tham chiếu",
          ),
          p(
            "Let P be the eligible population, E employment and U unemployment under the survey's rules. Then the labor force L equals E + U and the population outside it equals P − L. Employment does not imply working full time; part-time workers are generally counted as employed. Those wanting a job without meeting the search and availability criteria may not count as unemployed. Use the same population boundary and survey period for all four counts.",
            "Gọi P là dân số đủ điều kiện, E là số có việc và U là số thất nghiệp theo quy định khảo sát. Khi đó lực lượng lao động L bằng E + U, còn nhóm ngoài lực lượng bằng P − L. Có việc không đồng nghĩa làm toàn thời gian; người làm bán thời gian thường vẫn thuộc nhóm có việc. Người muốn làm nhưng chưa thỏa điều kiện tìm việc và sẵn sàng làm có thể không được tính thất nghiệp. Bốn số phải dùng cùng phạm vi dân số và kỳ khảo sát.",
          ),
        ],
        [
          p(
            "Three ratios describe different margins",
            "Ba tỷ lệ phản ánh ba mặt khác nhau",
          ),
          p(
            "Unemployment is U/L, participation is L/P, and the employment-to-population ratio is E/P. Therefore E/P = (L/P) × (1 − U/L), when all counts match. Employment can rise while the unemployment rate rises if the labor force grows sufficiently. Percentage-point changes in a rate are not percentage changes: a drop from 10% to 9% is one percentage point and a 10% relative decline.",
            "Tỷ lệ thất nghiệp là U/L, tỷ lệ tham gia là L/P, và tỷ lệ có việc trên dân số là E/P. Vì vậy E/P = (L/P) × (1 − U/L) khi các số cùng phạm vi. Số có việc có thể tăng đồng thời tỷ lệ thất nghiệp tăng nếu lực lượng lao động tăng đủ mạnh. Chênh lệch theo điểm phần trăm khác với thay đổi tương đối: từ 10% xuống 9% là giảm một điểm phần trăm và giảm tương đối 10%.",
          ),
        ],
        [
          p("Check the implied counts", "Đối chiếu lại số người hàm ý"),
          p(
            "Begin by reconstructing the counts or listing transitions. A change in the eligible population can alter the participation rate even if the labor force is unchanged. For two regions, combine numerators and appropriate denominators before calculating a pooled rate; an unweighted mean of two rates is wrong unless their denominators coincide. The headline rates do not identify search duration, labor demand or hours without additional evidence.",
            "Trước hết dựng lại số người hoặc liệt kê chuyển nhóm. Dân số đủ điều kiện đổi có thể làm tỷ lệ tham gia đổi dù lực lượng lao động giữ nguyên. Khi gộp hai vùng, cộng tử số và mẫu số phù hợp trước khi tính; trung bình không trọng số của hai tỷ lệ chỉ đúng nếu mẫu số bằng nhau. Các tỷ lệ tổng hợp không xác định thời gian tìm việc, cầu lao động hay giờ làm nếu thiếu dữ liệu bổ sung.",
          ),
        ],
      ],
      illustration: comparison(
        p(
          "Employment rises while unemployment also rises",
          "Số có việc và tỷ lệ thất nghiệp có thể cùng tăng",
        ),
        p("Count or rate", "Số người hoặc tỷ lệ"),
        [p("Earlier", "Kỳ trước"), p("Later", "Kỳ sau")],
        [
          row(
            p("Eligible population", "Dân số đủ điều kiện"),
            n("200"),
            n("200"),
          ),
          row(p("Employed", "Có việc"), n("120"), n("122")),
          row(p("Unemployed", "Thất nghiệp"), n("10"), n("18")),
          row(p("Participation", "Tỷ lệ tham gia"), n("65%"), n("70%")),
          row(
            p("Unemployment rate", "Tỷ lệ thất nghiệp"),
            n("7.69%"),
            n("12.86%"),
          ),
        ],
        p(
          "Employment rises by two, but the labor force rises by ten, leaving more people searching.",
          "Số có việc tăng hai nhưng lực lượng lao động tăng mười, nên còn nhiều người đang tìm việc hơn.",
        ),
      ),
      worked: p(
        "The labor force rises from 130 to 140. The employment-to-population ratio rises from 60% to 61%, while unemployment rises from 10/130 to 18/140. None of these statements contradicts the others.",
        "Lực lượng lao động tăng từ 130 lên 140. Tỷ lệ có việc trên dân số tăng từ 60% lên 61%, còn tỷ lệ thất nghiệp tăng từ 10/130 lên 18/140. Các nhận xét này không mâu thuẫn.",
      ),
      practice: [
        p(
          "Region A has 10 unemployed out of a labor force of 100; B has 10 out of 50. What is the combined rate?",
          "Vùng A có 10 người thất nghiệp trên lực lượng 100; vùng B có 10 trên 50. Tỷ lệ gộp là bao nhiêu?",
        ),
        p(
          "20/150 ≈ 13.3%, not the unweighted average of 10% and 20%. Use the labor-force totals as weights.",
          "20/150 ≈ 13,3%, không phải trung bình đơn giản của 10% và 20%. Dùng quy mô lực lượng lao động làm trọng số.",
        ),
      ],
      excerpt: "macro-jobs",
    },
    "measurement-textbook-consumer-basket-and-price-coverage-v1": {
      sections: [
        [
          p(
            "How a fixed consumer basket isolates prices",
            "Giỏ tiêu dùng cố định tách biến động giá thế nào?",
          ),
          p(
            "In a simple CPI calculation, fix the quantities in a reference basket and compare its cost at different prices. Items with larger expenditure shares influence the index more for a given percentage price change. Official indexes update their weights and use more detailed procedures. The classroom calculation shows why the percentage change in the basket cost is not the simple average of individual percentage changes.",
            "Trong phép tính CPI giản lược, giữ nguyên số lượng từng mặt hàng của giỏ tham chiếu rồi so chi phí theo các mức giá khác nhau. Với cùng tỷ lệ tăng giá, nhóm chiếm tỷ trọng chi tiêu lớn tác động lên chỉ số nhiều hơn. Chỉ số chính thức cập nhật trọng số và dùng quy trình chi tiết hơn. Phép tính minh họa cho thấy phần trăm tăng chi phí giỏ không phải trung bình đơn giản của các tỷ lệ tăng giá từng mặt hàng.",
          ),
        ],
        [
          p(
            "CPI and the GDP deflator cover different things",
            "CPI và chỉ số giảm phát GDP bao quát các nhóm khác nhau",
          ),
          p(
            "CPI is concerned with consumption purchased by households, so an imported consumer item can enter it. The GDP deflator tracks prices of domestically produced final output, which includes investment and export goods but excludes imported output. An import price shock can still indirectly affect the deflator if domestic producers change their own prices. Different coverage and weights are reasons for different measured inflation, not necessarily statistical mistakes.",
            "CPI quan tâm tới hàng tiêu dùng hộ mua nên hàng tiêu dùng nhập khẩu có thể vào giỏ. Chỉ số giảm phát GDP theo dõi giá sản phẩm cuối cùng sản xuất trong nước, gồm hàng đầu tư và xuất khẩu nhưng không gồm sản lượng nhập khẩu. Cú sốc giá nhập vẫn có thể ảnh hưởng gián tiếp đến chỉ số giảm phát nếu cơ sở trong nước đổi giá bán. Khác phạm vi và trọng số có thể làm tỷ lệ khác nhau, không nhất thiết do lỗi thống kê.",
          ),
        ],
        [
          p(
            "A published index does not describe every household",
            "Chỉ số công bố không mô tả riêng từng hộ",
          ),
          p(
            "Households buy different combinations of rent, food and transport. Two households facing identical prices may experience different cost increases with different budgets. A fixed basket also does not reflect all substitutions or shifts in quality. Choose an index according to the question, state whose prices and weights are represented, and avoid reading the national average as the experience of an individual household.",
            "Các hộ dành phần chi khác nhau cho thuê nhà, thực phẩm và đi lại. Hai hộ gặp cùng mức giá vẫn có thể chịu mức tăng chi phí khác nhau vì giỏ hàng khác. Giỏ cố định cũng không phản ánh đầy đủ thay thế giữa hàng hóa hay thay đổi chất lượng. Hãy chọn chỉ số theo câu hỏi, nêu giá và trọng số đại diện cho ai, và không biến bình quân quốc gia thành trải nghiệm của từng hộ.",
          ),
        ],
      ],
      illustration: comparison(
        p(
          "Reprice the same consumer basket",
          "Định giá lại cùng một giỏ tiêu dùng",
        ),
        p("Item", "Mặt hàng"),
        [
          p("Basket quantity", "Lượng trong giỏ"),
          p("Base-year price", "Giá kỳ gốc"),
          p("Current price", "Giá kỳ này"),
          p("Added cost", "Chi phí tăng thêm"),
        ],
        [
          row(p("Bus trips", "Lượt xe buýt"), n("8"), n("5"), n("6"), n("8")),
          row(p("Meals", "Suất ăn"), n("4"), n("10"), n("11"), n("4")),
        ],
        p(
          "Basket cost rises from 80 to 92. Each unit price rises by one, but the quantities differ.",
          "Chi phí giỏ tăng từ 80 lên 92. Giá một đơn vị đều tăng một, nhưng lượng mỗi mặt hàng khác nhau.",
        ),
      ),
      worked: p(
        "The original basket costs 8 × 5 + 4 × 10 = 80; repriced, it costs 8 × 6 + 4 × 11 = 92. With base 100, its index is 115. For a household buying only meals, the same prices would imply a 10% rise rather than 15%.",
        "Giỏ ban đầu tốn 8 × 5 + 4 × 10 = 80; theo giá mới tốn 8 × 6 + 4 × 11 = 92. Với mốc 100, chỉ số là 115. Hộ chỉ mua suất ăn sẽ chịu tăng 10% chứ không phải 15% dù gặp cùng giá.",
      ),
      practice: [
        p(
          "The price of imported coffee bought directly by households rises, and all domestic final-output prices stay unchanged. Which index can rise directly?",
          "Cà phê nhập khẩu hộ mua trực tiếp tăng giá, còn giá sản phẩm cuối cùng trong nước đều giữ nguyên. Chỉ số nào có thể tăng trực tiếp?",
        ),
        p(
          "CPI, if the good is in its basket. It is not domestic output, so its import price alone does not directly raise the GDP deflator.",
          "CPI, nếu cà phê thuộc giỏ. Đó không phải sản lượng trong nước nên giá nhập riêng mặt hàng này không trực tiếp làm chỉ số giảm phát GDP tăng.",
        ),
      ],
      excerpt: "macro-prices",
    },
  };
