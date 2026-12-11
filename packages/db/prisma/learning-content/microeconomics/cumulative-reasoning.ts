import { p } from "../textbook-path/model";

type Claim = readonly [ReturnType<typeof p>, ReturnType<typeof p>];

export const cumulativeClaims: readonly Claim[] = [
  [
    p(
      "A town sets a price ceiling below equilibrium. The model says buyers demand more than sellers offer, but it does not say who receives the limited units.",
      "Một thị trấn đặt giá trần dưới mức cân bằng. Mô hình cho thấy lượng cầu lớn hơn lượng cung nhưng chưa cho biết ai nhận được số hàng có hạn.",
    ),
    p(
      "A shortage is a quantity gap; the welfare comparison also needs an allocation rule and any costs of waiting.",
      "Thiếu hụt là chênh lệch về lượng; muốn so phúc lợi còn cần cách phân bổ hàng và chi phí chờ, nếu có.",
    ),
  ],
  [
    p(
      "A buyer faces a cheaper relative price for one good and can reach a larger set of affordable bundles. The seller calls both changes the substitution effect.",
      "Một hàng hóa rẻ đi tương đối và người mua có thêm giỏ hàng vừa túi tiền. Người bán gọi cả hai thay đổi là hiệu ứng thay thế.",
    ),
    p(
      "Distinguish the change in relative prices at held-constant utility from the change in purchasing power.",
      "Tách tác động của giá tương đối khi giữ mức hữu dụng không đổi khỏi tác động do sức mua thay đổi.",
    ),
  ],
  [
    p(
      "A shop facing a one-time order can avoid the order's ingredient and delivery costs, but already paid a nonrefundable lease for this period.",
      "Một cửa hàng cân nhắc đơn hàng một lần. Nếu từ chối thì tránh được tiền nguyên liệu và giao hàng, nhưng tiền thuê kỳ này đã trả và không hoàn lại.",
    ),
    p(
      "Compare incremental revenue with the costs that change when the order is accepted; do not count the sunk lease again.",
      "So doanh thu tăng thêm với các khoản chỉ phát sinh nếu nhận đơn; không tính lại tiền thuê đã chìm.",
    ),
  ],
  [
    p(
      "A uniform-price monopoly would have to lower the price on units already sold to enable an extra trade that buyers value above marginal cost.",
      "Doanh nghiệp độc quyền bán một giá phải hạ giá cả trên hàng vốn đã bán nếu muốn có thêm một giao dịch mà người mua định giá cao hơn chi phí cận biên.",
    ),
    p(
      "The trade may raise total surplus even if it fails the firm's private test using marginal revenue.",
      "Giao dịch thêm có thể tăng tổng thặng dư dù không có lợi cho doanh nghiệp khi xét doanh thu cận biên.",
    ),
  ],
  [
    p(
      "Both stores earn more at a common high price than when both cut, but each can earn still more by cutting alone while the other holds.",
      "Hai cửa hàng đều lời hơn nếu cùng giữ giá cao so với cùng giảm, nhưng mỗi bên còn lời hơn nếu tự giảm lúc bên kia giữ giá.",
    ),
    p(
      "The joint-profit outcome can fail the unilateral-deviation test for Nash equilibrium.",
      "Kết quả có tổng lợi nhuận cao có thể không phải cân bằng Nash vì một bên có lợi khi tự đổi hành động.",
    ),
  ],
  [
    p(
      "Sales changed after a subsidy, but input costs and customer traffic shifted at the same time.",
      "Lượng bán thay đổi sau khi có trợ cấp, nhưng chi phí đầu vào và lượng khách qua lại cũng thay đổi cùng lúc.",
    ),
    p(
      "The before-and-after difference does not isolate the subsidy. Find a credible estimate of what would have happened without it.",
      "Chênh lệch trước và sau chưa tách được tác động của trợ cấp. Cần ước lượng đáng tin cậy về kết quả nếu không trợ cấp.",
    ),
  ],
  [
    p(
      "An emissions policy collects payments from producers and requires labor and equipment to clean up pollution.",
      "Một chính sách phát thải thu tiền từ nhà sản xuất và cần lao động, thiết bị để xử lý ô nhiễm.",
    ),
    p(
      "Separate transfers paid to the government from resources used for cleanup, and count any avoided damage to third parties.",
      "Tách khoản tiền chuyển cho ngân sách khỏi nguồn lực dùng để xử lý; tính cả thiệt hại của bên thứ ba tránh được.",
    ),
  ],
  [
    p(
      "A regulator needs a ceiling on covered emissions, but firms have different and uncertain abatement costs.",
      "Cơ quan điều tiết cần giới hạn tổng lượng phát thải thuộc diện quản lý, nhưng chi phí giảm phát thải giữa các doanh nghiệp khác nhau và chưa biết chắc.",
    ),
    p(
      "An enforced cap can set the covered quantity directly, while the market price of the permits can vary.",
      "Hạn mức được thực thi có thể khống chế trực tiếp tổng lượng phát thải thuộc diện quản lý, còn giá giấy phép có thể thay đổi.",
    ),
  ],
];
