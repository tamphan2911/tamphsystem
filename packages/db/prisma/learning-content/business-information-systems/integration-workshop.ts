import { p } from "../textbook-path/model";
import { integrationSection } from "./integration";
import { chapterRows, workshop } from "./model";

export const integrationFixture = {
  due: 24,
  production: { kits: 7, filtersPerKit: 2 },
  north: { physical: 18, blocked: 3, reserved: 5 },
  south: { physical: 10, blocked: 0, reserved: 6 },
  transfer: { id: "TR-80", quantity: 4, usable: 24, delayed: 25 },
  purchase: {
    id: "GR-93",
    order: "PO-880/10",
    quantity: 6,
    usable: 25,
    price: 190,
  },
} as const;

const planningWorkshop = workshop({
  key: "trace-stock-transfer-and-validate-retry",
  title: p(
    "Plan a component shortage and verify a receipt across systems",
    "Tính thiếu vật tư và kiểm tra phiếu nhận xuyên hệ thống",
  ),
  setup: p(
    "At the close of June 23, fictional An Hoa Supply plans 7 kits at North on June 24, each needing 2 filters. Those kits have not yet reserved any material. Both warehouses belong to C-01; all quantities are the same filter SKU measured in pieces. North has 18 physical filters: 3 under inspection, 5 reserved for separate prior orders, with no overlap. South has 10, of which 6 are reserved. Transfer TR-80 can move 4 free filters from South to North for use on June 24. Purchase PO-880/10 orders six more filters at 190 thousand VND each. Its confirmed receipt GR-93 arrives and is usable at North on June 25, not before. Assume no other movements, losses or safety stock. The warehouse posts the receipt; payables uses the posted reference for later matching. At this company, receiving the filters debits stock and credits the receipt clearing account; no invoice arrives in this exercise.",
    "Cuối ngày 23/06, doanh nghiệp giả định An Hòa dự kiến lắp 7 bộ thành phẩm tại kho Bắc ngày 24/06; mỗi bộ cần 2 bộ lọc. Chưa giữ vật tư cho 7 bộ này. Hai kho thuộc C-01; các lượng đều cùng mã bộ lọc, tính theo chiếc. Kho Bắc có 18 chiếc thực tế: 3 đang kiểm tra, 5 đã giữ cho các đơn cũ riêng, hai nhóm không trùng. Kho Nam có 10, đã giữ 6. Lệnh TR-80 có thể chuyển 4 chiếc chưa giữ từ kho Nam sang Bắc, dùng được ngày 24/06. Đơn PO-880/10 đặt thêm 6 chiếc giá 190 nghìn đồng/chiếc. Phiếu nhận GR-93 được xác nhận, hàng về và dùng được ở kho Bắc ngày 25/06, không sớm hơn. Không có biến động khác, hao hụt hoặc tồn an toàn. Kho ghi phiếu; công nợ dùng mã đã ghi để đối chiếu sau. Tại doanh nghiệp này, nhận hàng ghi Nợ tồn kho và Có tài khoản trung gian nhận hàng; bài không có hóa đơn đến.",
  ),
  attempt: [
    p(
      "1. Set out the June 24 requirement, free stock at each site before transfer, quantity usable at North by the due date and any shortage. State what changes by site and across the company when the transfer completes, before kit assembly or outside receipt.\n2. Delay TR-80 to June 25. Show the shortage on June 24 without counting incoming stock early. Name one credible action and what must be confirmed before updating the promise.\n3. Write two release checks for GR-93: a normal posting and a retry using the same receipt ID. For each, state the allowed role, the linked purchase line, the one stock change, the open purchase-line quantity, and the total accounting debit and credit. No kit consumption is needed for this receipt verification. Work on paper or in a spreadsheet and submit the two-date plan and both release checks.",
      "1. Ghi nhu cầu ngày 24/06, số chưa giữ ở từng kho trước khi chuyển, lượng dùng được tại kho Bắc đúng hạn và lượng thiếu nếu có. Nêu sau khi chuyển xong, trước khi lắp thành phẩm hoặc nhập mua, tồn từng kho và toàn công ty đổi ra sao.\n2. Dời TR-80 sang 25/06. Tính số thiếu ngày 24/06 mà không cộng hàng về sớm. Đề xuất một cách xử lý có thể làm và nêu điều cần xác minh trước khi đổi lịch hẹn.\n3. Viết hai phép nghiệm thu GR-93: ghi nhận bình thường và gửi lại cùng mã phiếu. Với mỗi phép, nêu vai trò được phép, dòng đơn mua liên kết, mức biến động kho, số còn chờ của dòng đơn và tổng ghi Nợ, Có. Không cần giả định đã xuất vật tư lắp ráp khi kiểm tra phiếu nhận. Làm trên giấy hoặc bảng tính rồi nộp bảng kế hoạch và hai phép thử.",
    ),
    p(
      "Demand is **14 filters**. North has 18 − 3 − 5 = 10 free; South has 10 − 6 = 4 free. A completed transfer on June 24 makes 14 usable for the new plan at North, so the shortage is **0**. Before any consumption or outside receipt, physical balances change from North 18 / South 10 to North 22 / South 6. Companywide physical quantity remains **28**.\n\nIf the transfer moves on June 25 instead, North can use 10 on June 24 and is **4 short**. Neither the delayed transfer nor GR-93 supports June 24. An authorized expedited transfer, a confirmed alternative source, or a revised build date could resolve it; verify the usable date and quantity before promising.\n\nAuthorized receiving posts GR-93 for PO-880/10 once. North physical inventory rises **6** from its immediately pre-posting state, and that purchase line falls from 6 open to 0. Accounting records debit inventory 1,140 and credit receipt clearing 1,140 thousand VND, once. A retry of the same reference changes none of those balances again and must not create a second record for invoice matching. Check quantity by location, the original document and the posted journal, not just a green confirmation.",
      "Nhu cầu là **14 bộ lọc**. Kho Bắc còn 18 − 3 − 5 = 10 chưa giữ; kho Nam còn 10 − 6 = 4. Chuyển xong ngày 24/06 thì kho Bắc có 14 chiếc cho kế hoạch mới, thiếu **0**. Trước khi dùng vật tư hay nhận mua ngoài, tồn thực tế đổi từ Bắc 18 / Nam 10 thành Bắc 22 / Nam 6. Toàn công ty vẫn **28** chiếc.\n\nNếu chuyển sang ngày 25/06, kho Bắc chỉ dùng được 10 chiếc ngày 24/06, **thiếu 4**. Cả lệnh chuyển muộn lẫn GR-93 đều không đáp ứng ngày 24/06. Có thể xin duyệt chuyển gấp, xác nhận nguồn khác hoặc dời lịch lắp; phải kiểm tra ngày dùng được và số lượng trước khi hẹn.\n\nNgười nhận có thẩm quyền ghi GR-93 cho PO-880/10 một lần. Tồn thực tế kho Bắc tăng **6** so với ngay trước khi ghi; dòng đơn từ còn chờ 6 thành 0. Kế toán ghi Nợ tồn kho 1.140 và Có tài khoản trung gian 1.140 nghìn đồng, một lần. Gửi lại cùng mã không được đổi các số dư lần nữa hoặc tạo phiếu thứ hai để đối chiếu hóa đơn. Kiểm tra tồn theo kho, chứng từ gốc và bút toán đã ghi, không chỉ nhìn báo thành công.",
    ),
  ],
});

export function integrationRows() {
  return chapterRows(
    integrationSection,
    p(
      "Stock, planning, and process integration",
      "Tồn kho, kế hoạch và tích hợp quy trình",
    ),
    [
      p(
        "Distinguish physical stock, usable stock and companywide quantity across an internal transfer.",
        "Phân biệt tồn thực tế, tồn dùng được và lượng toàn công ty khi chuyển nội bộ.",
      ),
      p(
        "Compute dated net material requirements using only committed usable supply.",
        "Tính nhu cầu vật tư ròng theo ngày, chỉ tính nguồn đã xác nhận có thể dùng.",
      ),
      p(
        "Test that a receipt updates the correct stock, purchasing and accounting records once.",
        "Kiểm tra phiếu nhận cập nhật đúng kho, đơn mua và sổ kế toán đúng một lần.",
      ),
    ],
    [planningWorkshop],
  );
}
