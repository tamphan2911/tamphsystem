import { crowdLesson, crowdPractice, t } from "./model";

const file = crowdPractice + "/workshop-campaigns.csv";

export const readingLaunchWorkshop = crowdLesson({
  key: "build-a-campaign-budget-and-recommend-a-launch",
  title: t(
    "Build a launch decision in a worksheet",
    "Lập bảng tính để quyết định có mở chiến dịch",
  ),
  concept: t(
    "A workshop has proposed four batch plans. The largest total pledged is not necessarily the most viable plan. Compare the funding rule, collection after failures, fees, and production commitments in separate columns. A budget surplus is a starting condition for launch, not evidence of adequate demand or timely delivery.",
    "Xưởng đang cân nhắc bốn phương án sản xuất. Tổng cam kết cao nhất chưa chắc là phương án khả thi nhất. Lập các cột riêng cho điều kiện huy động, tiền thực thu, phí và chi phí phải trả để giao hàng. Có dư ngân sách mới là một điều kiện để mở chiến dịch, chưa chứng minh đủ khách hay giao kịp.",
  ),
  method: t(
    "Open the [campaign scenario CSV](" +
      file +
      ") in a spreadsheet. All amounts are in million VND, except batch size (units) and the fee (percentage points such as 5, not 0.05). Each row is an independent what-if case with fixed reward commitments if it goes ahead. When importing, treat a dot as the decimal marker. Apply all-or-nothing first: if the pledge total is below the goal, the workshop does not collect or start production. Assume no unrecoverable prelaunch cost.",
    "Mở [CSV các phương án gọi vốn](" +
      file +
      ") trong bảng tính. Đơn vị tiền là triệu đồng; cỡ lô tính bằng bộ, phí nhập theo số phần trăm (5 nghĩa là 5%, không phải 0,05). Mỗi dòng là một phương án riêng, với số bộ phải giao đã chốt nếu tiến hành. Khi nhập tệp, dấu chấm là dấu thập phân. Trước hết xét điều kiện chỉ thu khi đạt mục tiêu: nếu tổng cam kết thấp hơn ngưỡng, xưởng không thu và không sản xuất. Giả sử chưa có chi phí chuẩn bị không thu hồi được.",
  ),
  worked: t(
    "The columns A–H are case, batch size, goal, pledges, failed payments, fee percentage, unit cost, and fixed cost. Create I (collect?) with \`=D2>=C2\`. Use \`=IF(I2,D2-E2,0)\` in J (collected), \`=J2*F2/100\` in K (fee), and \`=IF(I2,B2*G2+H2,0)\` in L (fulfillment). In M compute \`=J2-K2-L2\`. Fill down. Use your spreadsheet's function separator where it differs. The baseline row passes the pledge rule but gives −4.70 million after costs. The below-target row has no launch, so its zero balance must not be called break-even.",
    "Các cột A–H lần lượt là tên phương án, số bộ, mục tiêu, tổng cam kết, khoản không thu được, phần trăm phí, chi phí mỗi bộ và chi phí cố định. Tạo cột I (có thu không) với \`=D2>=C2\`. Ở J (thực thu) dùng \`=IF(I2,D2-E2,0)\`; ở K (phí) dùng \`=J2*F2/100\`; ở L (chi phí giao hàng) dùng \`=IF(I2,B2*G2+H2,0)\`. Ở M tính \`=J2-K2-L2\`, rồi kéo công thức xuống. Dùng dấu phân cách đối số theo ứng dụng. Phương án gốc đạt mục tiêu nhưng thiếu 4,70 triệu sau chi phí. Dòng dưới ngưỡng không sản xuất, nên kết quả 0 không có nghĩa là hòa vốn.",
  ),
  variationTitle: t(
    "Stress the unit cost without changing demand",
    "Thử tăng chi phí mỗi bộ, giữ nguyên lượng đặt",
  ),
  variation: t(
    "The smaller batch and higher-interest cases both show small initial buffers: 0.55 and 0.95 million VND. Increase their unit cost by 0.01 million per kit on a copy of the sheet, keeping all other columns fixed. Both turn negative. Label that as a sensitivity scenario, not a forecast that the workshop will actually pay the higher price.",
    "Hai phương án lô nhỏ và được quan tâm hơn đều có đệm thấp: 0,55 và 0,95 triệu đồng. Trên bản sao, tăng chi phí mỗi bộ thêm 0,01 triệu, giữ nguyên các cột khác. Cả hai chuyển sang thiếu tiền. Đây là kiểm tra độ nhạy, không phải dự báo xưởng chắc chắn phải trả giá cao hơn.",
  ),
  practice: [
    t(
      "Choose one row to study further and write two lines: what the workbook supports and what evidence you would need before launch. Save the sheet with formulas so someone can change a cost and verify your conclusion.",
      "Chọn một dòng để xem tiếp và viết hai câu: bảng tính cho phép nói gì, và trước khi mở chiến dịch còn cần bằng chứng gì. Lưu bảng có công thức để người khác đổi thử một chi phí rồi kiểm tra kết luận.",
    ),
    t(
      "For the smaller batch, collections are 105, fees 5.25, and costs 99.20 million; cash remaining is 0.55. That supports only a small positive base-case balance. Obtain a supplier quote, a payment schedule and a check on actual demand before committing.",
      "Với lô nhỏ, thực thu 105, phí 5,25, chi phí 99,20 triệu; còn 0,55 triệu. Chỉ có thể nói phương án gốc dư ít. Cần báo giá nhà cung cấp, lịch trả tiền và bằng chứng nhu cầu trước khi cam kết.",
    ),
  ],
  check: [
    t(
      "Why keep the funding flag alongside the final cash column?",
      "Vì sao cần giữ cột có thu hay không bên cạnh cột tiền còn lại?",
    ),
    t(
      "A zero for a campaign that never launches is different from breaking even after production.",
      "Số 0 do không mở chiến dịch khác với hòa vốn sau khi sản xuất.",
    ),
    t(
      "To replace the actual collections with the advertised pledge total.",
      "Để thay tiền thực thu bằng tổng cam kết hiển thị.",
    ),
    t(
      "To count failed payments as revenue if the goal was reached.",
      "Để tính khoản thu thất bại vào doanh thu nếu đạt mục tiêu.",
    ),
  ],
  minutes: 42,
  workshop: true,
});
