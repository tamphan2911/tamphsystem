import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { fintechCourseId, t } from "./model";
import {
  ecosystemEasyCases,
  ecosystemHardCases,
  ecosystemMediumCases,
} from "./ecosystem-review-cases";

export const ecosystemReview = analyticsPool(fintechCourseId + "-ecosystem", {
  easy: [
    {
      key: "financial-activity",
      cases: [
        one(
          t(
            "A tool reads a payout export and highlights unmatched rows. It never sends transfer instructions. What does the tool do?",
            "Công cụ đọc bảng kê tiền về và đánh dấu các dòng chưa khớp. Công cụ không gửi lệnh chuyển tiền. Nó thực hiện hoạt động gì?",
          ),
          t("Reconciliation", "Đối soát"),
          t("Settlement", "Quyết toán"),
          t("Loan origination", "Cấp khoản vay"),
          t("Insurance underwriting", "Thẩm định bảo hiểm"),
        ),
        one(
          t(
            "A lender sends a merchant 5 million VND today. A contract requires repayment next month even if the merchant has no sales. What is this feature?",
            "Bên cho vay chuyển 5 triệu đồng cho chủ quầy hôm nay. Hợp đồng yêu cầu trả tháng sau dù quầy không bán được hàng. Đây là tính năng gì?",
          ),
          t("Credit", "Tín dụng"),
          t("Payout reconciliation", "Đối soát tiền về"),
          t("Equity funding", "Gọi vốn cổ phần"),
          t("Transaction search", "Tra cứu giao dịch"),
        ),
        one(
          t(
            "A provider marks a payment approved but a shop has no evidence of a payout. What is established?",
            "Nhà cung cấp ghi giao dịch đã duyệt nhưng cửa hàng chưa có bằng chứng tiền về. Thông tin này xác nhận điều gì?",
          ),
          t(
            "The provider approved the attempt.",
            "Nhà cung cấp đã duyệt yêu cầu thanh toán.",
          ),
          t(
            "The shop has received the full amount.",
            "Cửa hàng đã nhận đủ tiền.",
          ),
          t("The shop has repaid a loan.", "Cửa hàng đã trả nợ."),
          t(
            "The original transaction was reversed.",
            "Giao dịch ban đầu đã bị đảo.",
          ),
        ),
      ],
    },
    ...ecosystemEasyCases,
  ],
  medium: [
    {
      key: "evidence-at-payout",
      cases: [
        both(
          t(
            "Which two facts distinguish incoming cash from an approval when auditing a merchant's daily balance?",
            "Hai thông tin nào giúp phân biệt tiền thực nhận với giao dịch chỉ mới được duyệt khi rà số dư ngày?",
          ),
          t(
            "A dated payout reference from the provider.",
            "Mã chuyển tiền kèm ngày từ nhà cung cấp.",
          ),
          t(
            "A matching credit entry on the merchant's statement.",
            "Một khoản ghi có khớp trên sao kê của chủ quầy.",
          ),
          t(
            "The number of checkout page views.",
            "Số lượt xem trang thanh toán.",
          ),
          t(
            "A record that the buyer pressed Pay.",
            "Nhật ký cho thấy người mua bấm Thanh toán.",
          ),
        ),
        both(
          t(
            "An export shows approved value of 620,000 VND, actual payouts of 480,000 VND and some pending cases. Which two statements are supported?",
            "Tệp cho thấy giá trị đã duyệt 620.000 đồng, thực chuyển 480.000 đồng và còn giao dịch chờ. Hai nhận định nào có căn cứ?",
          ),
          t(
            "The recorded gap is 140,000 VND.",
            "Chênh lệch ghi nhận là 140.000 đồng.",
          ),
          t(
            "Item-level details are needed before calling the gap a fee.",
            "Cần chi tiết từng giao dịch trước khi gọi phần chênh là phí.",
          ),
          t(
            "Every outstanding record was declined.",
            "Tất cả giao dịch còn lại đều đã bị từ chối.",
          ),
          t("The shop received 620,000 VND.", "Cửa hàng đã nhận 620.000 đồng."),
        ),
      ],
    },
    ...ecosystemMediumCases,
  ],
  hard: [
    {
      key: "same-interface-different-obligations",
      cases: [
        both(
          t(
            "A pilot offers routing to quicker payout and an optional partner advance. Which two checks distinguish the financial obligations?",
            "Đợt thử có hai lựa chọn: yêu cầu chuyển tiền sớm và nhận ứng trước từ đối tác. Hai phép kiểm nào giúp phân biệt nghĩa vụ tài chính?",
          ),
          t(
            "Check whether the sooner payout releases an existing receivable.",
            "Kiểm tra việc chuyển tiền sớm có phải trả một khoản đã đến hạn nhận không.",
          ),
          t(
            "Identify who provides the advance and under what repayment terms.",
            "Xác định ai ứng tiền và điều khoản hoàn trả là gì.",
          ),
          t(
            "Assume both are loans because they share an interface.",
            "Mặc định cả hai là khoản vay vì dùng chung màn hình.",
          ),
          t(
            "Classify both using the button color.",
            "Phân loại cả hai dựa vào màu nút.",
          ),
        ),
      ],
    },
    ...ecosystemHardCases,
  ],
  match: [
    [
      t("A provider approves an attempt", "Nhà cung cấp duyệt yêu cầu"),
      t(
        "The attempt met the provider's checks at that stage",
        "Yêu cầu qua được bước kiểm tra của nhà cung cấp tại thời điểm đó",
      ),
    ],
    [
      t(
        "The merchant's account receives a credit",
        "Tài khoản chủ quầy có khoản ghi có",
      ),
      t(
        "A matching cash receipt can be verified",
        "Có thể xác minh tiền đã về nếu chứng từ khớp",
      ),
    ],
    [
      t(
        "A lender disburses under a repayment contract",
        "Bên cho vay giải ngân theo hợp đồng có nghĩa vụ trả",
      ),
      t("A credit exposure is created", "Phát sinh dư nợ tín dụng"),
    ],
    [
      t(
        "A broker confirms trades for part of an order",
        "Môi giới xác nhận giao dịch cho một phần lệnh",
      ),
      t("Execution for those fills only", "Chỉ phần được xác nhận đã khớp"),
    ],
    [
      t(
        "A nonexclusive directory sends people to a demo",
        "Danh mục không độc quyền dẫn người dùng tới buổi thử",
      ),
      t(
        "Evidence about the route to potential users",
        "Bằng chứng về kênh tiếp cận người dùng",
      ),
    ],
    [
      t(
        "A claim pays only if a specified event is verified",
        "Hồ sơ chỉ được bồi thường nếu xác minh sự kiện đã ghi",
      ),
      t(
        "A condition of insurance protection",
        "Điều kiện để được bảo hiểm chi trả",
      ),
    ],
  ],
  diagnose: [
    [
      t(
        "A merchant's two exports do not match",
        "Hai tệp của chủ quầy không khớp",
      ),
      t(
        "Check reference, currency and reporting dates before declaring missing cash",
        "So mã, loại tiền và kỳ báo cáo trước khi kết luận thiếu tiền",
      ),
    ],
    [
      t(
        "A reversed payment has no payout row",
        "Giao dịch đã đảo không có dòng tiền chuyển về",
      ),
      t(
        "Do not invent a cash inflow or a subsequent refund",
        "Không tự ghi tiền đã nhận rồi ghi hoàn tiền",
      ),
    ],
    [
      t(
        "One app presents an optional advance",
        "Ứng dụng hiển thị lựa chọn nhận ứng trước",
      ),
      t(
        "Locate the funding party and the repayment agreement",
        "Xác định bên cấp vốn và thỏa thuận hoàn trả",
      ),
    ],
    [
      t(
        "A quote uses the displayed rate but omits a receiving fee",
        "Báo giá tính tỷ giá hiển thị nhưng bỏ phí bên nhận",
      ),
      t(
        "Compare final amounts under the same sender budget",
        "So thực nhận khi bên gửi có cùng ngân sách",
      ),
    ],
    [
      t(
        "A non-random study compares a wallet with a bank channel",
        "Nghiên cứu không ngẫu nhiên so ví với kênh ngân hàng",
      ),
      t(
        "Keep comparisons descriptive and check who enters each route",
        "Chỉ mô tả kết quả và kiểm ai vào từng kênh",
      ),
    ],
    [
      t(
        "The full order is marked settled after one partial fill",
        "Toàn lệnh bị ghi đã quyết toán sau khi mới khớp một phần",
      ),
      t(
        "Keep confirmed fills separate and trace settlement evidence",
        "Tách lượt đã khớp và tìm chứng từ quyết toán",
      ),
    ],
  ],
});
