import { readingBody, type Locale } from "../reading-structure";
import { p } from "../textbook-path/model";

export function securityReturnWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "The period return measures what an investor receives relative to the price paid. The required rate is a benchmark for accepting risk. For this one-year exercise, dividends and sale proceeds arrive at year-end. Ignore fees and personal taxes. Amounts are in thousand VND per share.",
        "Tỷ suất sinh lời của kỳ so số tiền nhận được với giá mua. Tỷ suất yêu cầu là mức nhà đầu tư cần đạt để chấp nhận rủi ro. Bài này giả định nhận cổ tức và tiền bán vào cuối năm, không xét phí và thuế cá nhân. Đơn vị là nghìn đồng mỗi cổ phần.",
      )[lang],
      method: p(
        "Add dividends and the sale price in each scenario. Weight total receipts by the scenario probabilities, divide by today's price and subtract 1 to find expected return. For present value, discount the expected receipt at the required rate instead.",
        "Trong mỗi kịch bản, cộng cổ tức và giá bán. Nhân tổng số tiền nhận với xác suất tương ứng rồi cộng lại. Lấy số kỳ vọng chia giá hôm nay và trừ 1 để ra tỷ suất kỳ vọng. Muốn tính giá trị hiện tại, chiết khấu số tiền kỳ vọng theo tỷ suất yêu cầu.",
      )[lang],
      worked: p(
        `The observed price is **50**. With a risk-free rate of 4%, beta of 1.2 and market risk premium of 5%, CAPM gives 4% + 1.2 × 5% = **10%**.

| Scenario | Probability | Dividend | Year-end sale price | Total receipt |
| --- | ---: | ---: | ---: | ---: |
| Weak demand | 25% | 1 | 35 | 36 |
| Base case | 50% | 2 | 55 | 57 |
| Strong demand | 25% | 3 | 71 | 74 |

Expected receipts = 0.25 × 36 + 0.50 × 57 + 0.25 × 74 = **56**. At a price of 50, expected return is 56 ÷ 50 − 1 = **12%**. At a 10% hurdle, the forecast is worth 56 ÷ 1.10 = **50.91**. The gap of 0.91 is not a guaranteed profit. If the stock instead sells for 46 and pays 1, the realized return is (46 + 1 − 50) ÷ 50 = **−6%**.`,
        `Giá quan sát là **50**. Với lãi suất phi rủi ro 4%, beta 1,2 và phần bù rủi ro thị trường 5%, CAPM cho tỷ suất yêu cầu 4% + 1,2 × 5% = **10%**.

| Kịch bản | Xác suất | Cổ tức | Giá bán cuối năm | Tổng tiền nhận |
| --- | ---: | ---: | ---: | ---: |
| Cầu yếu | 25% | 1 | 35 | 36 |
| Cơ sở | 50% | 2 | 55 | 57 |
| Cầu mạnh | 25% | 3 | 71 | 74 |

Số tiền kỳ vọng = 0,25 × 36 + 0,50 × 57 + 0,25 × 74 = **56**. Với giá 50, tỷ suất kỳ vọng là 56 ÷ 50 − 1 = **12%**. Dùng tỷ suất yêu cầu 10%, giá trị hiện tại của dự báo là 56 ÷ 1,10 = **50,91**. Chênh lệch 0,91 không phải khoản lãi chắc chắn. Nếu thực tế bán được 46 và nhận cổ tức 1, tỷ suất thực hiện là (46 + 1 − 50) ÷ 50 = **−6%**.`,
      )[lang],
      variation: p(
        "Hold receipts and the discount rate fixed but change weak/base/strong probabilities to 40%, 40% and 20%. Expected receipts fall to 52, expected return to 4%, and estimated value to 47.27. This isolates changes in probability; it does not assume the market risk premium is constant in reality.",
        "Giữ nguyên số tiền của từng kịch bản và tỷ suất chiết khấu, nhưng đổi xác suất yếu/cơ sở/mạnh thành 40%, 40% và 20%. Số tiền kỳ vọng còn 52, tỷ suất kỳ vọng còn 4% và giá trị ước tính còn 47,27. Phép thử chỉ tách ảnh hưởng của xác suất, không giả định phần bù rủi ro thực tế luôn cố định.",
      )[lang],
      practice: [
        p(
          "Another stock costs 40. Year-end sale prices are 32, 43 and 57, with dividends of 1, 2 and 3. Probabilities are 30%, 50% and 20%. Use a 3% risk-free rate, beta of 0.9 and market premium of 8%. Find expected receipts, expected return, required return and value. Repeat with weights of 40%, 40% and 20%; does your comparison with the market price change?",
          "Một cổ phiếu khác có giá 40. Ba mức giá bán cuối năm là 32, 43 và 57, cổ tức tương ứng 1, 2 và 3. Xác suất là 30%, 50% và 20%. Dùng lãi suất phi rủi ro 3%, beta 0,9 và phần bù thị trường 8%. Tính số tiền kỳ vọng, tỷ suất kỳ vọng, tỷ suất yêu cầu và giá trị hiện tại. Tính lại với xác suất 40%, 40% và 20%; kết luận khi so với giá có đổi không?",
        ),
        p(
          "Receipts are 33, 45 and 60. Original weights give 44.4 and an 11% expected return. Required return is 10.2%, so value is 44.4 ÷ 1.102 = **40.29**. New weights give 43.2, an 8% expected return, and a value of **39.20**. The estimate goes from above 40 to below it; the small initial edge was sensitive to assumptions.",
          "Ba mức tiền nhận là 33, 45 và 60. Xác suất ban đầu cho kỳ vọng 44,4 và tỷ suất kỳ vọng 11%. Tỷ suất yêu cầu là 10,2%, nên giá trị bằng 44,4 ÷ 1,102 = **40,29**. Xác suất mới cho kỳ vọng 43,2, tỷ suất kỳ vọng 8% và giá trị **39,20**. Ước tính từ cao hơn 40 chuyển xuống thấp hơn, cho thấy chênh lệch nhỏ ban đầu dễ đổi theo giả định.",
        ),
      ],
    },
    lang,
  );
}

export function securityForecastWorkshop(lang: Locale) {
  return readingBody(
    {
      concept: p(
        "A forecast turns sales and cost assumptions into financial inputs. An operating cash forecast covers reinvestment and working capital as well as earnings. A one-year forecast alone does not establish the value of the business.",
        "Dự báo chuyển giả định bán hàng và chi phí thành số liệu tài chính. Dự báo dòng tiền hoạt động phải xét tái đầu tư, vốn lưu động và lợi nhuận. Một năm dự báo chưa đủ để định giá doanh nghiệp.",
      )[lang],
      method: p(
        "Multiply quantity by price in thousand VND and divide by 1,000 to obtain sales in millions. Subtract variable costs and fixed operating costs (including depreciation) to get EBIT. Apply a hypothetical 20% tax to positive EBIT, add back depreciation, then subtract equipment spending and the increase in operating working capital. This gives simplified FCFF before financing.",
        "Nhân sản lượng với đơn giá tính bằng nghìn đồng rồi chia 1.000 để ra doanh thu triệu đồng. Trừ biến phí và định phí hoạt động (đã gồm khấu hao) để có EBIT. Tính thuế giả định 20% trên EBIT dương, cộng lại khấu hao rồi trừ tiền chi mua thiết bị và phần vốn lưu động hoạt động tăng thêm. Kết quả là FCFF giản lược trước tài trợ.",
      )[lang],
      worked: p(
        `Last year a supplier sold 10,000 units at 200 thousand VND each, or 2,000 million VND in sales. Variable cost next year is 120 thousand per unit. Compare two forecasts.

| Input or result | Base | Weaker market |
| --- | ---: | ---: |
| Units | 11,000 | 9,500 |
| Unit price (thousand VND) | 200 | 195 |
| Sales (million VND from here on) | 2,200 | 1,852.5 |
| Variable cost | 1,320 | 1,140 |
| Fixed operating cost | 540 | 540 |
| EBIT | 340 | 172.5 |
| Hypothetical tax | 68 | 34.5 |
| Depreciation to add back | 70 | 70 |
| Equipment spending | 150 | 150 |
| Working-capital increase | 80 | 20 |
| FCFF | **112** | **38** |

Base sales rise by 10%, and FCFF is 340 − 68 + 70 − 150 − 80 = 112. Under weak sales, the assumed 60 reduction in working-capital investment offsets some of the decline. Verify it separately; it is not a result of multiplying units by price.`,
        `Kỳ trước, nhà cung cấp bán 10.000 sản phẩm giá 200 nghìn đồng, thu 2.000 triệu đồng doanh thu. Biến phí dự kiến là 120 nghìn đồng mỗi sản phẩm. So sánh hai dự báo cho kỳ tới.

| Đầu vào hoặc kết quả | Cơ sở | Thị trường yếu |
| --- | ---: | ---: |
| Sản lượng | 11.000 | 9.500 |
| Đơn giá (nghìn đồng) | 200 | 195 |
| Doanh thu (từ đây tính bằng triệu đồng) | 2.200 | 1.852,5 |
| Biến phí | 1.320 | 1.140 |
| Định phí hoạt động | 540 | 540 |
| EBIT | 340 | 172,5 |
| Thuế giả định | 68 | 34,5 |
| Cộng lại khấu hao | 70 | 70 |
| Chi mua thiết bị | 150 | 150 |
| Vốn lưu động tăng thêm | 80 | 20 |
| FCFF | **112** | **38** |

Kịch bản cơ sở cho doanh thu tăng 10%, FCFF bằng 340 − 68 + 70 − 150 − 80 = 112. Khi bán chậm, phần vốn lưu động phải bỏ thêm thấp hơn 60 triệu theo giả định, bù được một phần dòng tiền giảm. Cần kiểm tra giả định này riêng, không suy ra từ sản lượng nhân đơn giá.`,
      )[lang],
      variation: p(
        "Keep the base forecast but increase the working-capital investment from 80 to 125. FCFF falls from 112 to 67 while EBIT stays at 340. Unlike the weaker-market scenario, this changes just one input. If the firm also sells 200 more units on credit at the same price and cost, with working-capital investment still at 125, revenue rises by 40 and contribution after hypothetical tax rises by 12.8. FCFF rises to 79.8, still below the original 112 despite higher sales.",
        "Giữ kịch bản cơ sở nhưng tăng phần vốn lưu động phải bỏ thêm từ 80 lên 125 triệu. FCFF giảm từ 112 còn 67 trong khi EBIT vẫn 340. Khác kịch bản thị trường yếu, phép thử này chỉ thay một đầu vào. Nếu doanh nghiệp còn bán chịu thêm 200 sản phẩm với giá và biến phí như cũ, giữ mức vốn lưu động tăng thêm ở 125 triệu, doanh thu tăng 40 triệu và phần chênh lệch còn lại sau thuế giả định tăng 12,8 triệu. FCFF lên 79,8 triệu, vẫn thấp hơn mức 112 ban đầu dù doanh thu cao hơn.",
      )[lang],
      practice: [
        p(
          "Another supplier expects 12,000 units at 210 thousand VND with variable cost of 130 thousand each. Fixed cost is 600 million including 80 depreciation. Use the same tax assumption, with 180 million cash investment and 65 million more working capital. Report revenue, EBIT and FCFF. Recalculate if working capital instead increases by 110 million. If dividends are not expected in the near term and financing may change, which model would you explore?",
          "Nhà cung cấp khác dự kiến bán 12.000 sản phẩm giá 210 nghìn đồng, biến phí 130 nghìn đồng mỗi sản phẩm. Định phí 600 triệu đã gồm khấu hao 80 triệu. Dùng giả định thuế như trên, tiền chi đầu tư 180 triệu và vốn lưu động tăng 65 triệu. Tính doanh thu, EBIT và FCFF. Tính lại nếu vốn lưu động tăng 110 triệu. Nếu sắp tới chưa có cổ tức và cơ cấu tài trợ có thể đổi, nên xem xét mô hình nào?",
        ),
        p(
          "Sales are 2,520, variable cost is 1,560, EBIT is 360 and hypothetical tax is 72. Cash is 360 − 72 + 80 − 180 − 65 = **123 million VND**. It falls to **78 million** with more working capital; EBIT does not change. Consider discounted FCFF, which uses cash before financing rather than dividends. Extend the forecast and check reinvestment, the required rate on operating cash and the terminal assumption before valuing the business.",
          "Doanh thu 2.520 triệu, biến phí 1.560 triệu, EBIT 360 triệu và thuế giả định 72 triệu. FCFF bằng 360 − 72 + 80 − 180 − 65 = **123 triệu đồng**. Khi vốn lưu động tăng thêm, FCFF còn **78 triệu**; EBIT không đổi. Có thể xét mô hình chiết khấu FCFF vì dùng tiền trước tài trợ thay cho cổ tức. Trước khi định giá, hãy dự báo thêm các kỳ và kiểm tra tái đầu tư, tỷ suất yêu cầu phù hợp với dòng tiền hoạt động và giả định cuối kỳ.",
        ),
      ],
    },
    lang,
  );
}
