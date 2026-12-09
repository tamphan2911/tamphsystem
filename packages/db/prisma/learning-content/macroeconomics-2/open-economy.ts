import {
  macroTwoLesson as lesson,
  macroTwoPractice,
  t,
  type MacroTwoModule,
} from "./model";

export const macroTwoOpen = {
  key: "open-economy",
  title: t(
    "Exchange-rate regimes and policy",
    "Chế độ tỷ giá và chính sách trong nền kinh tế mở",
  ),
  lessons: [
    lesson({
      key: "exchange-rate-quote",
      title: t(
        "State the quote before interpreting a currency move",
        "Ghi rõ cách yết tỷ giá trước khi diễn giải biến động",
      ),
      minutes: 22,
      concept: t(
        "A quoted rate can rise because the domestic currency becomes weaker, or because it becomes stronger, depending on how the quote is written. Separate the domestic-currency cost of a stated invoice from the relative price of a representative basket. The invoice matters for an importer today; the basket comparison matters for understanding how price competitiveness may change.",
        "Tỷ giá niêm yết tăng có thể đi cùng nội tệ yếu đi hoặc mạnh lên, tùy cách yết. Hãy tách số tiền nội tệ phải trả cho một hóa đơn cụ thể khỏi giá tương đối của một giỏ hàng điển hình. Hóa đơn cho biết chi phí nhà nhập khẩu khi thanh toán; so sánh giỏ hàng giúp hiểu sức cạnh tranh về giá.",
      ),
      method: t(
        "Here E is thousands of VND per US dollar. An increase in E means a nominal depreciation of the dong. To price a fixed USD invoice in VND, multiply by E and keep the factor of one thousand. Using local price indices P and P*, the ratio Q = EP*/P measures the relative price of foreign goods; compare proportional changes or normalize to a common base. A rise in Q is a real depreciation under this quote.",
        "Ở đây E là nghìn đồng cho một đô la Mỹ. E tăng nghĩa là đồng Việt Nam mất giá danh nghĩa. Muốn đổi hóa đơn cố định bằng USD sang VND, nhân với E rồi nhớ đơn vị nghìn đồng. Nếu hai chỉ số giá trong và ngoài nước là P và P*, tỷ số Q = EP*/P đo giá tương đối của hàng nước ngoài; hãy so theo tỷ lệ thay đổi hoặc chuẩn hóa về cùng kỳ gốc. Với cách yết này, Q tăng nghĩa là nội tệ mất giá thực.",
      ),
      worked: t(
        "An unhedged importer owes 4,000 USD on the stated settlement date. At E = 25 the invoice costs 100 million VND; at E = 27 it costs 108 million. The USD amount did not change. E rose by 8%, but this is not a prediction that the overall consumer price index also rises 8%. Imported inputs are only part of costs and sellers may absorb some of the change in margins.",
        "Nhà nhập khẩu không phòng ngừa tỷ giá phải trả 4.000 USD vào ngày thanh toán đã nêu. E = 25 thì hóa đơn bằng 100 triệu đồng; E = 27 thì bằng 108 triệu. Số USD không đổi. E tăng 8%, nhưng không vì thế mà dự báo chỉ số giá tiêu dùng cũng tăng 8%. Đầu vào nhập khẩu chỉ là một phần chi phí và người bán có thể chấp nhận biên lợi nhuận thấp hơn để hấp thụ một phần tăng giá.",
      ),
      variationTitle: t(
        "Domestic prices also rise",
        "Nếu giá trong nước cũng tăng",
      ),
      variation: t(
        "The depreciation moves E from 25 to 27. Foreign prices rise 2%, domestic prices 10%. Then Q(new)/Q(old) = 1.08 × 1.02 / 1.10 ≈ 1.00145. The real depreciation is only about 0.15%. A large nominal move need not imply an equally large change in relative prices.",
        "E tăng từ 25 lên 27. Giá nước ngoài tăng 2%, giá trong nước tăng 10%. Khi đó Q(mới)/Q(cũ) = 1,08 × 1,02 / 1,10 ≈ 1,00145. Nội tệ chỉ mất giá thực khoảng 0,15%. Tỷ giá danh nghĩa biến động mạnh chưa chắc giá tương đối đổi cùng mức.",
      ),
      practice: [
        t(
          "An exporter will receive 6,000 USD in 60 days. Compare E = 25 and E = 24. What changes on settlement, and what do you still need before inferring a profit change?",
          "Doanh nghiệp xuất khẩu sẽ nhận 6.000 USD sau 60 ngày. So E = 25 với E = 24. Khi thanh toán, khoản nào thay đổi? Cần biết thêm gì trước khi kết luận lợi nhuận đổi ra sao?",
        ),
        t(
          "The domestic-currency receipt goes from 150 million to 144 million VND. The dong appreciates under this quote. Profit also depends on imported inputs, costs and whether the firm locked a rate in advance.",
          "Khoản thu quy ra nội tệ giảm từ 150 triệu xuống 144 triệu đồng. Theo cách yết này, VND lên giá. Lợi nhuận còn phụ thuộc vào chi phí, đầu vào nhập khẩu và việc doanh nghiệp đã khóa tỷ giá trước hay chưa.",
        ),
      ],
      check: [
        t(
          "E rises from 25 to 27 under the lesson's quote. How does the home currency move?",
          "E tăng từ 25 lên 27 theo cách yết của bài. Nội tệ biến động thế nào?",
        ),
        0,
        t(
          "It depreciates: a dollar costs more dong.",
          "Nội tệ mất giá: cần nhiều VND hơn để mua một USD.",
        ),
        t(
          "It appreciates: a dollar costs fewer dong.",
          "Nội tệ lên giá: cần ít VND hơn để mua một USD.",
        ),
        t("The nominal rate has not changed.", "Tỷ giá danh nghĩa chưa đổi."),
      ],
      reading: {
        path: "07-macroeconomic-policy-global-economy-02-exchange-rate-regimes-monetary-policy-inflation.html",
        label: "§7.2, nominal and real exchange rates",
        task: t(
          "Find how the textbook quotes E and how domestic prices enter the real rate.",
          "Xem sách yết E theo chiều nào và giá trong nước đi vào tỷ giá thực ra sao.",
        ),
      },
    }),
    lesson({
      key: "comparing-currency-returns",
      title: t(
        "Compare returns on the same date and in the same currency",
        "So lợi tức cùng ngày và cùng đồng tiền",
      ),
      minutes: 27,
      concept: t(
        "A higher foreign interest rate does not tell an investor which asset has the higher expected return after conversion. Unless the FX rate is locked, the terminal amount in domestic currency depends on an uncertain future spot rate. This lesson uses uncovered interest parity as a benchmark, not a guarantee or trading instruction.",
        "Lãi suất nước ngoài cao hơn chưa cho biết tài sản nào có lợi tức kỳ vọng cao hơn khi quy về nội tệ. Nếu chưa khóa tỷ giá, số tiền nội tệ nhận cuối kỳ phụ thuộc vào tỷ giá giao ngay tương lai chưa chắc chắn. Bài này dùng ngang bằng lãi suất không phòng ngừa tỷ giá làm mốc phân tích, không phải cam kết hay chỉ dẫn giao dịch.",
      ),
      method: t(
        "At today's E, one domestic unit buys 1/E foreign units. Over a year these earn 1 + i*. At the expected settlement rate Eᵉ, the expected gross return in domestic currency is (1 + i*) × Eᵉ/E. The comparable domestic gross return is 1 + i. Rates are decimals, assets have the same maturity, and we assume no fees or risk premium when equating expected returns. A forward rate locked today would be a different comparison.",
        "Theo E hôm nay, một đơn vị nội tệ mua được 1/E đơn vị ngoại tệ. Qua một năm khoản này thành (1 + i*)/E. Quy đổi ở tỷ giá kỳ vọng Eᵉ khi thanh toán, hệ số sinh lời gộp bằng nội tệ là (1 + i*) × Eᵉ/E. Hệ số gộp của tài sản nội tệ là 1 + i. Lãi suất viết dạng thập phân, tài sản có cùng kỳ hạn; khi đặt lợi tức kỳ vọng bằng nhau, giả sử không phí và không có phần bù rủi ro. Nếu khóa tỷ giá kỳ hạn hôm nay thì phải dùng phép so khác.",
      ),
      worked: t(
        "Take E = 25, expected Eᵉ = 25.5 in one year, and a foreign annual rate of 4%. Expected depreciation is 2%. The expected gross return in domestic currency is 1.04 × 25.5/25 = 1.0608, so the net expected return is 6.08%. The 6% approximation drops the interaction term. If domestic comparable assets yield 6.08%, the two expected returns match under the assumptions.",
        "Cho E = 25, Eᵉ sau một năm là 25,5 và lãi suất nước ngoài 4%/năm. Nội tệ mất giá kỳ vọng 2%. Hệ số sinh lời gộp kỳ vọng bằng nội tệ là 1,04 × 25,5/25 = 1,0608, tức lợi tức ròng kỳ vọng 6,08%. Tính gần đúng 6% là bỏ tích chéo. Nếu tài sản nội tệ cùng kỳ hạn sinh lời 6,08%, hai lợi tức kỳ vọng bằng nhau theo các giả định trên.",
      ),
      variationTitle: t(
        "Solve for today's spot under a float",
        "Giải tỷ giá hiện tại trong chế độ thả nổi",
      ),
      variation: t(
        "Hold the one-year expected spot at 25.5 and set the domestic rate at 6.08%. If the foreign rate rises from 4% to 6%, equality requires today's E to rise to (1.06 × 25.5)/1.0608 ≈ 25.48. The home currency depreciates today in this benchmark. This result holds the expected future spot and risk premium fixed; it is not a general exchange-rate forecast.",
        "Giữ tỷ giá kỳ vọng sau một năm ở 25,5 và lãi suất trong nước ở 6,08%. Nếu lãi suất nước ngoài tăng từ 4% lên 6%, điều kiện cân bằng đòi E hôm nay tăng lên (1,06 × 25,5)/1,0608 ≈ 25,48. Nội tệ mất giá ngay trong mô hình này. Kết quả giữ tỷ giá kỳ vọng tương lai và phần bù rủi ro không đổi, không phải dự báo tỷ giá trong mọi trường hợp.",
      ),
      practice: [
        t(
          "At E = 25 the foreign asset pays 5% in one year and Eᵉ is 24.5. Compare its expected return with a domestic annual return of 4%, then name one assumption that could reverse the ranking.",
          "Tại E = 25, tài sản nước ngoài trả 5% sau một năm và Eᵉ bằng 24,5. So lợi tức kỳ vọng với tài sản nội tệ trả 4% trong năm, rồi nêu một giả định có thể làm đảo thứ tự.",
        ),
        t(
          "The expected net return in domestic currency is 1.05 × 24.5/25 − 1 = 2.9%, below 4%. A different expected settlement rate or compensating risk premium could change the comparison. If nominal settlement actually occurs at an unexpected rate, the realized return differs.",
          "Lợi tức ròng kỳ vọng theo nội tệ là 1,05 × 24,5/25 − 1 = 2,9%, thấp hơn 4%. Dự báo tỷ giá thanh toán khác hoặc phần bù rủi ro đủ lớn có thể làm đổi phép so. Nếu tỷ giá thực tế khác dự kiến, lợi tức nhận được cũng khác.",
        ),
      ],
      check: [
        t(
          "Which quantity is uncertain under an uncovered foreign investment?",
          "Khoản nào chưa biết chắc khi đầu tư nước ngoài mà không phòng ngừa tỷ giá?",
        ),
        1,
        t("Today's known spot rate", "Tỷ giá giao ngay đã biết hôm nay"),
        t(
          "The exchange rate when converting the proceeds at maturity",
          "Tỷ giá khi quy đổi khoản thu ở ngày đáo hạn",
        ),
        t(
          "The currency units of the stated initial quote",
          "Đơn vị tiền ghi trên tỷ giá ban đầu",
        ),
      ],
      reading: {
        path: "07-macroeconomic-policy-global-economy-08-global-financial-markets.html",
        label: "§7.8, global returns",
        task: t(
          "Identify the expected depreciation term in the textbook approximation and contrast it with the exact multiplication here.",
          "Tìm phần mất giá kỳ vọng trong công thức gần đúng của sách và đối chiếu với phép nhân đầy đủ trong bài.",
        ),
      },
    }),
    lesson({
      key: "float-or-defend",
      title: t(
        "Which variable adjusts when foreign rates rise?",
        "Biến nào phải điều chỉnh khi lãi suất nước ngoài tăng?",
      ),
      minutes: 25,
      concept: t(
        "A float gives a central bank room to prioritize domestic activity or inflation while the exchange rate moves. A commitment to a fixed rate instead constrains how far domestic interest rates can diverge with mobile capital. A central bank may support a peg with reserves for some time; that is not evidence that it can maintain the peg and an arbitrary policy rate indefinitely.",
        "Khi tỷ giá thả nổi, ngân hàng trung ương có dư địa ưu tiên hoạt động kinh tế hoặc lạm phát trong nước, còn tỷ giá điều chỉnh. Khi cam kết giữ tỷ giá cố định và vốn dễ dịch chuyển, lãi suất trong nước khó chênh quá xa so với nước ngoài. Ngân hàng trung ương có thể dùng dự trữ để giữ cam kết một thời gian, nhưng vậy không có nghĩa là có thể vừa neo tỷ giá vừa giữ lãi suất tùy ý mãi.",
      ),
      method: t(
        "Use the one-year no-premium benchmark from the previous lesson. First hold the expected settlement rate fixed and compare returns at the old spot and domestic rate. For a pure float, solve for the spot that equalizes expected returns at the chosen domestic rate. For a credible peg, set Eᵉ = E at the peg and solve for the domestic rate instead. If the peg is defended before rates align, the central bank sells foreign reserves for domestic currency when the market has excess demand for foreign exchange.",
        "Dùng mốc so sánh một năm không có phần bù rủi ro ở bài trước. Trước hết giữ tỷ giá thanh toán kỳ vọng không đổi và so lợi tức tại tỷ giá giao ngay, lãi suất trong nước cũ. Nếu thả nổi hoàn toàn, tìm tỷ giá giao ngay làm lợi tức kỳ vọng bằng nhau tại lãi suất trong nước đã chọn. Nếu neo tỷ giá đáng tin cậy, đặt Eᵉ = E tại mức neo rồi tìm lãi suất trong nước. Nếu giữ neo khi lãi suất chưa điều chỉnh, ngân hàng trung ương bán dự trữ ngoại tệ để mua nội tệ khi thị trường đang có cầu ngoại tệ dư.",
      ),
      worked: t(
        "Start at E = Eᵉ = 25 with both rates at 3%. The foreign rate rises to 4.5%. A float that holds the domestic rate at 3% has benchmark E = 25 × 1.045/1.03 ≈ 25.36. The higher quote means a weaker dong today. A fully credible peg at 25 makes expected depreciation zero, so the same benchmark instead calls for a domestic rate of 4.5%. A temporary reserve sale at 25 changes holdings, not the expected-return gap if both interest rates and expectations are unchanged.",
        "Bắt đầu tại E = Eᵉ = 25, hai lãi suất cùng bằng 3%. Sau đó lãi suất nước ngoài tăng lên 4,5%. Nếu thả nổi mà giữ lãi suất trong nước ở 3%, tỷ giá theo mô hình là E = 25 × 1,045/1,03 ≈ 25,36. Tỷ giá cao hơn nghĩa là VND yếu đi ngay. Nếu mức neo 25 hoàn toàn đáng tin, mất giá kỳ vọng bằng 0 nên mô hình đòi lãi suất trong nước lên 4,5%. Bán dự trữ tạm thời tại 25 làm đổi lượng nắm giữ chứ không xóa chênh lệch lợi tức kỳ vọng nếu lãi suất hai bên và kỳ vọng không đổi.",
      ),
      variationTitle: t(
        "The peg is no longer fully credible",
        "Khi thị trường không còn hoàn toàn tin mức neo",
      ),
      variation: t(
        "If today's peg is 25 but investors expect Eᵉ = 25.5 in one year, a foreign rate of 4.5% implies a domestic expected-return benchmark of 1.045 × 25.5/25 − 1 = 6.59%, even before adding a separate risk premium. Capital controls, funding frictions and changing expectations can break the simple result. A currency union and a unilateral peg are not institutionally identical.",
        "Nếu hôm nay neo ở 25 nhưng nhà đầu tư dự kiến Eᵉ = 25,5 sau một năm, lãi suất nước ngoài 4,5% cho mức lợi tức đối chiếu trong nước là 1,045 × 25,5/25 − 1 = 6,59%, ngay cả trước khi cộng phần bù rủi ro riêng. Kiểm soát vốn, trở ngại tài trợ và kỳ vọng thay đổi đều có thể làm kết quả đơn giản này không còn đúng. Liên minh tiền tệ và một nước tự neo tỷ giá không giống nhau về thể chế.",
      ),
      practice: [
        t(
          "Start again from the credible peg at 25 and the foreign rate of 4.5%. The domestic rate is raised only to 3.75%. Which expected return is larger at the peg? If the central bank counters the pressure at that quote, in which direction do its foreign reserves move?",
          "Trở lại mức neo đáng tin ở 25 và lãi suất nước ngoài 4,5%. Lãi suất trong nước chỉ tăng lên 3,75%. Tại mức neo, lợi tức kỳ vọng nào cao hơn? Nếu ngân hàng trung ương chống lại áp lực tại mức đó, dự trữ ngoại tệ dịch theo chiều nào?",
        ),
        t(
          "With no expected change in E and no premium, the foreign return remains 0.75 percentage point higher. Investors tend to demand foreign currency at the peg in this model. Intervention to supply that foreign currency reduces the central bank's reserve stock, all else equal.",
          "Nếu không kỳ vọng tỷ giá đổi và không có phần bù, lợi tức nước ngoài cao hơn 0,75 điểm phần trăm. Trong mô hình, nhà đầu tư có xu hướng mua ngoại tệ tại mức neo. Nếu ngân hàng trung ương bán ngoại tệ để đáp ứng, dự trữ ngoại tệ giảm khi các yếu tố khác không đổi.",
        ),
      ],
      check: [
        t(
          "With a credible peg, mobile capital and no risk premium, which rate is consistent with a foreign rate of 4.5%?",
          "Nếu neo tỷ giá đáng tin, vốn dễ dịch chuyển và không có phần bù rủi ro, lãi suất trong nước nào phù hợp khi lãi suất nước ngoài là 4,5%?",
        ),
        2,
        t(
          "3%, because a peg makes interest rates independent",
          "3%, vì neo tỷ giá làm hai lãi suất độc lập",
        ),
        t(
          "0%, because expected depreciation is zero",
          "0%, vì mất giá kỳ vọng bằng 0",
        ),
        t(
          "4.5%, the same as the foreign rate in the benchmark",
          "4,5%, bằng lãi suất nước ngoài trong mô hình đối chiếu",
        ),
      ],
      reading: {
        path: "07-macroeconomic-policy-global-economy-09-global-capital-mobility-interest-rates.html",
        label: "§7.9, capital mobility and domestic policy",
        task: t(
          "Compare what the authorities control in the floating and fixed regimes. Identify the assumption behind the zero expected depreciation shortcut.",
          "So biến cơ quan điều hành kiểm soát được trong hai chế độ. Nêu giả định để có thể đặt mất giá kỳ vọng bằng 0.",
        ),
      },
    }),
    lesson({
      key: "reserves-scenario-brief",
      title: t(
        "Policy brief: defend the peg or let the quote adjust?",
        "Bản phân tích chính sách: giữ mức neo hay để tỷ giá điều chỉnh?",
      ),
      minutes: 35,
      workshop: true,
      concept: t(
        "A return comparison tells us the direction of pressure under its assumptions, not how many dollars traders want. This workshop supplies a separate illustrative demand schedule so you can quantify a reserve defense. Do not import the spot numbers from the previous lesson: this is a deliberately different market-clearing model.",
        "Phép so lợi tức cho biết chiều áp lực theo các giả định, không cho biết người giao dịch muốn mua bao nhiêu USD. Bài thực hành đưa thêm một hàm cầu dư giả định để tính dự trữ cần bán khi giữ neo. Không lấy con số tỷ giá từ bài trước: ở đây dùng một mô hình cân bằng thị trường khác.",
      ),
      method: t(
        `[Download the two-period scenarios](${macroTwoPractice}/exchange-regimes.csv). Let net private demand for foreign exchange, in model reserve units, be D = 8 × (foreign rate − domestic rate) − 4 × (E − 25), with rates entered as percentage-point values (4.5, not 0.045). For a float, solve D = 0 and use no reserves. At a peg of 25, positive D has to be supplied by official reserves to maintain that quote. Start every case with reserves of 20, with a planning floor of 5. Calculate the path required for full defense first; if the next sale violates the floor, the stated policy cannot carry out that path.`,
        `[Tải bảng kịch bản hai kỳ](${macroTwoPractice}/exchange-regimes.csv). Cầu ngoại tệ ròng của khu vực tư nhân, theo đơn vị dự trữ của mô hình, là D = 8 × (lãi suất nước ngoài − lãi suất trong nước) − 4 × (E − 25). Nhập lãi suất theo số điểm phần trăm (4,5 thay vì 0,045). Nếu thả nổi, giải D = 0 và không dùng dự trữ. Nếu neo tại 25 và D dương, phải lấy dự trữ chính thức để cung ứng phần cầu đó. Mỗi kịch bản bắt đầu với dự trữ 20 và mức sàn kế hoạch 5. Trước hết tính lộ trình nếu đáp ứng hết cầu; nếu bán tiếp làm thủng sàn thì không thể thực hiện lộ trình theo chính sách đã nêu.`,
      ),
      worked: t(
        "In `float-hold`, the foreign rate is 4.5% and the domestic rate 3%. Setting D = 0 gives E = 25 + 2 × 1.5 = 28, with reserves at 20. In `peg-hold`, E is 25 so excess demand is 12 each period. A full sale in period 1 leaves reserves at 8. Only 3 more can be sold before the floor in period 2, leaving 9 units of excess demand unmet. The arithmetic does not predict whether rates will change, controls will be imposed, or the peg will move.",
        "Trong `float-hold`, lãi suất nước ngoài là 4,5%, trong nước 3%. Đặt D = 0 cho E = 25 + 2 × 1,5 = 28, dự trữ vẫn 20. Trong `peg-hold`, E = 25 nên cầu dư là 12 mỗi kỳ. Bán đủ trong kỳ 1 làm dự trữ còn 8. Kỳ 2 chỉ có thể bán thêm 3 trước khi chạm sàn, còn 9 đơn vị cầu dư chưa được đáp ứng. Phép tính không dự báo nhà điều hành sẽ đổi lãi suất, áp hạn chế hay điều chỉnh mức neo.",
      ),
      variationTitle: t(
        "Match the foreign rate, or adjust only partway",
        "Tăng bằng lãi suất nước ngoài hay chỉ tăng một phần",
      ),
      variation: t(
        "At the peg, `peg-match` has D = 0 and maintains reserves of 20. `peg-partial` sets the domestic rate at 3.75%; D is 6 each period and reserves fall to 14, then 8. A higher domestic rate may reduce private spending at home. The worksheet does not quantify that cost or estimate the schedule's slope from real observations.",
        "Tại mức neo, `peg-match` cho D = 0 và giữ dự trữ 20. `peg-partial` đặt lãi suất trong nước 3,75%; D là 6 mỗi kỳ, dự trữ còn 14 rồi 8. Lãi suất trong nước cao hơn có thể làm chi tiêu tư nhân giảm. Bảng này không lượng hóa tổn thất đó và không ước lượng độ dốc của hàm cầu từ quan sát thực tế.",
      ),
      practice: [
        t(
          "Keep `peg-partial` but extend the same shock for a third period. How many units of excess demand can be supplied without breaching the floor? As a separate case, what is the minimum constant domestic rate that allows two periods of full defense from reserves of 20?",
          "Giữ `peg-partial` nhưng kéo dài cú sốc sang kỳ 3. Có thể đáp ứng bao nhiêu đơn vị cầu dư mà không thủng sàn? Xét riêng trường hợp khác: lãi suất trong nước không đổi thấp nhất là bao nhiêu để vẫn giữ được neo đủ hai kỳ, bắt đầu với dự trữ 20?",
        ),
        t(
          "At the start of period 3 reserves are 8, so only 3 of the 6 units can be supplied. For two periods the drawdown budget is 15, or 7.5 per period. Set 8 × (4.5 − i) ≤ 7.5, giving i ≥ 3.5625%. This is a conditional result at the chosen floor and a fixed demand schedule, not a recommended policy rate.",
          "Đầu kỳ 3 còn dự trữ 8, nên chỉ đáp ứng được 3 trong 6 đơn vị. Trong hai kỳ, tổng dự trữ có thể bán là 15, tức 7,5 mỗi kỳ. Đặt 8 × (4,5 − i) ≤ 7,5, suy ra i ≥ 3,5625%. Kết quả phụ thuộc vào mức sàn và hàm cầu đã cho, không phải khuyến nghị lãi suất điều hành.",
        ),
      ],
      check: [
        t(
          "In the original `peg-hold` case, the full second-period sale would breach the reserve floor. What follows from the worksheet?",
          "Trong `peg-hold` ban đầu, nếu đáp ứng hết cầu ở kỳ 2 thì dự trữ thủng sàn. Bảng cho phép kết luận gì?",
        ),
        1,
        t(
          "The exchange rate next period must be exactly the floating result.",
          "Tỷ giá kỳ sau nhất thiết đúng bằng kết quả thả nổi.",
        ),
        t(
          "The full sale and the reserve floor cannot both be maintained without another change.",
          "Không thể vừa bán đủ vừa giữ sàn dự trữ nếu không có thay đổi khác.",
        ),
        t(
          "There is no domestic spending cost from matching the foreign rate.",
          "Tăng lãi suất bằng nước ngoài không gây tổn thất cho chi tiêu trong nước.",
        ),
      ],
      reading: {
        path: "07-macroeconomic-policy-global-economy-06-fixed-and-flexible-exchange-rate-regimes.html",
        label: "§7.6, exchange-rate arrangements in practice",
        task: t(
          "Explain why the pure float and exact peg used in the exercise do not describe every managed arrangement.",
          "Giải thích vì sao thả nổi hoàn toàn và neo đúng một mức như trong bài không mô tả hết các cách điều hành tỷ giá.",
        ),
      },
    }),
  ],
} satisfies MacroTwoModule;
