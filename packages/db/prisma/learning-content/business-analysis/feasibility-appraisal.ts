import { baLesson, reading, t } from "./model";

export const feasibilityAppraisal = [
  baLesson({
    key: "discount-incremental-cash-flows",
    title: t(
      "Compare dated cash flows with net present value",
      "Quy dòng tiền về hiện tại để so phương án",
    ),
    minutes: 32,
    concept: t(
      "Net present value (NPV) adds the present values of incremental cash flows over a common horizon. A flow at the end of year t is divided by (1 + r)^t, where r is the annual discount rate. A cost today stays at face value. Positive NPV is evidence about value under stated assumptions, not proof that cash is available at the start.",
      "Giá trị hiện tại ròng (NPV) cộng giá trị quy về hôm nay của các dòng tiền chênh lệch trong cùng kỳ xét. Khoản cuối năm t chia cho (1 + r)^t, với r là tỷ lệ chiết khấu năm. Khoản chi ngay hôm nay giữ nguyên. NPV dương cho thấy giá trị theo các giả định đã nêu, không chứng minh đã có tiền để trả ban đầu.",
    ),
    method: t(
      "Use incremental net cash flows relative to the same baseline. Label year 0, year-end inflows and outflows, the rate and units. In a spreadsheet, divide each year-end cash flow by its factor and sum; in Excel's NPV function, enter the future flows and add year 0 separately. Round only after summing.",
      "Lấy dòng tiền ròng tăng thêm so với cùng cách làm mốc. Ghi rõ năm 0, thu chi cuối mỗi năm, tỷ lệ và đơn vị. Trong bảng tính, chia từng khoản cuối năm cho hệ số rồi cộng. Nếu dùng hàm NPV của Excel, nhập các khoản tương lai vào hàm và cộng năm 0 bên ngoài. Chỉ làm tròn sau khi cộng.",
    ),
    reading: reading(
      "OpenStax Principles of Finance, §16.2: Net Present Value Method",
      "https://openstax.org/books/principles-finance/pages/16-2-net-present-value-npv-method",
      t(
        "Read the treatment of the initial outlay before replicating the calculation below. Paul et al., ch. 9, Investment appraisal introduces the decision context.",
        "Đọc cách xử lý chi ban đầu rồi làm lại phép tính dưới đây. Mục Investment appraisal, chương 9 của Paul và cộng sự, giải thích vai trò của phép tính trong quyết định.",
      ),
    ),
    worked: t(
      "All amounts are million VND. Setup now costs 45; net incremental cash benefit is 30 at each of the next two year ends. At 10%, the contributions are −45, 30/1.10 = 27.27, and 30/1.10² = 24.79. NPV is approximately 7.07 million, versus the undiscounted net total 15. If upfront funding is capped at 40, the option cannot proceed as proposed.",
      "Đơn vị: triệu đồng. Thiết lập ngay tốn 45; hai năm tới mỗi cuối năm thu ròng thêm 30. Ở mức chiết khấu 10%, các phần lần lượt là −45, 30/1,10 = 27,27 và 30/1,10² = 24,79. NPV xấp xỉ 7,07 triệu, còn tổng chưa chiết khấu là 15. Nếu chỉ được chi ban đầu tối đa 40, phương án này chưa thể làm theo đề xuất.",
    ),
    variation: t(
      "If the second 30 arrives at the end of year three, it is divided by 1.10³. If the evaluation still ends in year two, instead report that the amount falls outside the stated horizon. Apply the same horizon to each option.",
      "Nếu khoản 30 thứ hai về cuối năm ba, chia cho 1,10³. Nếu kỳ đánh giá vẫn kết thúc ở năm hai thì ghi rõ khoản đó nằm ngoài kỳ. Áp cùng kỳ cho mọi phương án.",
    ),
    practice: [
      t(
        "Setup costs 36 million now. Cash benefits are 22 million at each of the next two year ends. At 10%, compute NPV and say whether this proves the purchase is authorised.",
        "Thiết lập tốn 36 triệu ngay. Hai năm tới mỗi cuối năm thu thêm 22 triệu. Chiết khấu 10%, tính NPV rồi cho biết có đủ để kết luận khoản mua đã được duyệt không.",
      ),
      t(
        "−36 + 22/1.10 + 22/1.10² ≈ 2.18 million VND. This is positive under the assumptions, but spending authority, liquidity and mandatory requirements still need checking.",
        "−36 + 22/1,10 + 22/1,10² ≈ 2,18 triệu đồng. Kết quả dương theo giả định; vẫn phải kiểm quyền duyệt chi, tiền có sẵn và các điều kiện bắt buộc.",
      ),
    ],
    check: [
      t(
        "How should a purchase paid today enter NPV?",
        "Khoản trả ngay hôm nay đưa vào NPV thế nào?",
      ),
      t(
        "As an undiscounted negative amount at year 0.",
        "Số âm tại năm 0, không chiết khấu.",
      ),
      t("As a positive flow at the end of year 1.", "Số dương vào cuối năm 1."),
      t(
        "Discount it twice because the project lasts two years.",
        "Chiết khấu hai lần vì dự án kéo dài hai năm.",
      ),
    ],
  }),
  baLesson({
    key: "find-the-volume-that-changes-the-recommendation",
    title: t(
      "Find a break-even workload and test the downside",
      "Tìm lượng hồ sơ hòa vốn và thử kịch bản xấu",
    ),
    minutes: 27,
    concept: t(
      "Sensitivity analysis asks how an outcome changes when an input changes. A break-even threshold is the input value at which incremental benefits equal incremental costs. It is not a probability or a demand forecast. A scenario changes a coherent group of inputs together, such as higher demand and more mistakes during peak weeks.",
      "Phân tích độ nhạy xem kết quả đổi thế nào khi một đầu vào đổi. Ngưỡng hòa vốn là giá trị tại đó lợi ích tăng thêm bằng chi phí tăng thêm. Đây không phải xác suất hay dự báo lượng hồ sơ. Kịch bản đổi một nhóm đầu vào đi cùng nhau, chẳng hạn cao điểm vừa đông hơn vừa dễ sai hơn.",
    ),
    method: t(
      "For a short period with a constant avoided cash cost per case, divide net fixed cost by contribution per case. Round up if case counts must be whole. Check whether eligible volume can reach that count, the per-case saving really becomes cash, and performance remains acceptable at peak volume.",
      "Trong kỳ ngắn, nếu mỗi hồ sơ giúp tránh cùng mức chi tiền, lấy chi phí cố định ròng chia số tiết kiệm trên một hồ sơ. Làm tròn lên nếu số hồ sơ phải nguyên. Kiểm xem lượng hồ sơ đủ điều kiện có đạt ngưỡng không, tiết kiệm mỗi hồ sơ có thực thành tiền không và cao điểm còn đáp ứng chất lượng không.",
    ),
    worked: t(
      "The revised service costs 9 million VND per quarter and reduces paid external handling by 24,000 VND per eligible claim. Break-even is 9,000,000/24,000 = 375 eligible claims. At 420 claims it produces 1.08 million net cash benefit; at 300 it loses 1.80 million relative to the baseline. If the estimated 420 includes 60 claims that never use external handling, eligible volume is only 360: the net result is −360,000 VND.",
      "Cách làm mới tốn 9 triệu đồng/quý và giảm khoản trả xử lý bên ngoài 24.000 đồng mỗi hồ sơ đủ điều kiện. Hòa vốn: 9.000.000/24.000 = 375 hồ sơ. Với 420 hồ sơ, lợi ích tiền ròng 1,08 triệu; với 300, chi hơn cách cũ 1,80 triệu. Nếu con số 420 gồm 60 hồ sơ vốn không thuê ngoài, chỉ có 360 hồ sơ đủ điều kiện; chênh lệch ròng là −360.000 đồng.",
    ),
    variation: t(
      "If the provider raises its per-case price only after 400 claims, savings per eligible case are no longer constant. Calculate total costs by band and search for the crossing; do not reuse a single threshold formula for every volume.",
      "Nếu nhà cung cấp chỉ tăng đơn giá từ sau 400 hồ sơ, số tiết kiệm mỗi hồ sơ không còn cố định. Tính tổng chi theo từng bậc rồi tìm điểm đổi, không áp một phép chia cho mọi mức.",
    ),
    practice: [
      t(
        "A pilot costs 4.3 million VND and avoids 18,000 VND per eligible case. What is the smallest whole number needed? If 260 are forecast but 30 are ineligible, what is net cash?",
        "Đợt thử tốn 4,3 triệu đồng, tránh trả 18.000 đồng trên một hồ sơ đủ điều kiện. Cần ít nhất bao nhiêu hồ sơ nguyên? Nếu dự báo 260 nhưng có 30 không đủ điều kiện, chênh tiền ròng là bao nhiêu?",
      ),
      t(
        "4,300,000/18,000 ≈ 238.89, so at least 239 cases. Only 230 qualify; 230×18,000 − 4,300,000 = −160,000 VND.",
        "4.300.000/18.000 ≈ 238,89 nên cần ít nhất 239 hồ sơ. Chỉ có 230 đủ điều kiện; 230×18.000 − 4.300.000 = −160.000 đồng.",
      ),
    ],
    check: [
      t(
        "Demand is forecast just above break-even. What has been established?",
        "Dự báo chỉ cao hơn ngưỡng hòa vốn một chút. Ta biết được gì?",
      ),
      t(
        "There is a small margin under the assumptions; a downside test still matters.",
        "Theo giả định chỉ còn ít dư địa, vẫn cần thử kịch bản xấu.",
      ),
      t(
        "The proposal has no chance of a loss.",
        "Phương án chắc chắn không lỗ.",
      ),
      t(
        "All noncash benefits become guaranteed savings.",
        "Mọi lợi ích phi tiền tệ chắc chắn trở thành tiền tiết kiệm.",
      ),
    ],
  }),
];
