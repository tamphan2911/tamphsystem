import { p } from "../textbook-path/model";

type Claim = readonly [ReturnType<typeof p>, ReturnType<typeof p>];

export const competitionClaims: readonly Claim[] = [
  [
    p(
      "At the current market price, one small seller changes output without moving that price.",
      "Tại giá thị trường hiện hành, một người bán nhỏ thay đổi sản lượng mà không làm giá đổi.",
    ),
    p(
      "The seller's marginal revenue equals the market price, even if market demand slopes down.",
      "Doanh thu cận biên của người bán bằng giá thị trường dù đường cầu thị trường dốc xuống.",
    ),
  ],
  [
    p(
      "At the best positive output, a price taker covers variable cost but not total cost; fixed cost is unavoidable this period.",
      "Ở mức sản lượng dương tốt nhất, doanh nghiệp chấp nhận giá bù được chi phí biến đổi nhưng chưa bù tổng chi phí. Chi phí cố định kỳ này không tránh được.",
    ),
    p(
      "Operating can lose less than shutting down, even though economic profit is negative.",
      "Tiếp tục sản xuất có thể lỗ ít hơn tạm ngừng dù lợi nhuận kinh tế âm.",
    ),
  ],
  [
    p(
      "No positive output gives revenue as high as its variable cost.",
      "Không có mức sản lượng dương nào mà doanh thu đủ bù chi phí biến đổi tương ứng.",
    ),
    p(
      "Shutdown is best for the current period if fixed cost is owed either way.",
      "Tạm ngừng là tốt nhất trong kỳ này nếu dù sản xuất hay không vẫn phải trả chi phí cố định.",
    ),
  ],
  [
    p(
      "In the short run one more identical supplier begins selling; incumbents have the same costs as before.",
      "Trong ngắn hạn có thêm một nhà cung cấp giống các doanh nghiệp đang bán, còn chi phí của các doanh nghiệp cũ không đổi.",
    ),
    p(
      "At each price where the entrant sells, industry supply rises without changing an incumbent's supply curve.",
      "Ở các mức giá mà doanh nghiệp mới có bán, lượng cung ngành tăng dù đường cung của từng doanh nghiệp cũ không đổi.",
    ),
  ],
  [
    p(
      "Industry demand rises under free entry and unchanged input prices, with identical firms at their efficient scale in long-run equilibrium.",
      "Cầu ngành tăng trong điều kiện tự do gia nhập, giá đầu vào không đổi và các doanh nghiệp giống nhau đều sản xuất ở quy mô hiệu quả trong cân bằng dài hạn.",
    ),
    p(
      "More firms can serve the market at the original minimum-average-cost price.",
      "Nhiều doanh nghiệp hơn có thể phục vụ thị trường tại mức giá cũ bằng chi phí bình quân thấp nhất.",
    ),
  ],
  [
    p(
      "As more suppliers enter, the industry bids up the price of its scarce sites.",
      "Khi có thêm doanh nghiệp gia nhập, giá thuê các địa điểm khan hiếm của ngành tăng.",
    ),
    p(
      "A return to the old long-run price does not follow from entry alone; the constant-cost assumption fails.",
      "Chỉ riêng việc gia nhập không bảo đảm giá dài hạn trở lại mức cũ, vì giả định chi phí không đổi không còn đúng.",
    ),
  ],
  [
    p(
      "At a positive output, price equals marginal cost but is higher than average total cost.",
      "Tại một mức sản lượng dương, giá bằng chi phí cận biên nhưng cao hơn tổng chi phí bình quân.",
    ),
    p(
      "Economic profit is positive there; the marginal equality is not the break-even condition.",
      "Lợi nhuận kinh tế ở mức đó dương. Điều kiện bằng nhau ở cận biên không phải điều kiện hòa vốn.",
    ),
  ],
  [
    p(
      "Revenue just covers all costs, including the value of the owner's time and capital in their next-best uses.",
      "Doanh thu vừa đủ bù mọi chi phí, kể cả giá trị thời gian và vốn của chủ doanh nghiệp ở phương án thay thế tốt nhất.",
    ),
    p(
      "Economic profit is zero even though the owner earns the normal return on those resources.",
      "Lợi nhuận kinh tế bằng 0 dù chủ doanh nghiệp vẫn nhận được mức lợi tức thông thường từ các nguồn lực đó.",
    ),
  ],
];

export const monopolyClaims: readonly Claim[] = [
  [
    p(
      "A town has one shop, but customers can readily order equivalent items at comparable delivered prices.",
      "Thị trấn chỉ có một cửa hàng, nhưng khách dễ đặt hàng tương đương với giá đã gồm giao hàng gần bằng giá tại chỗ.",
    ),
    p(
      "Counting town storefronts cannot establish the relevant market or prove monopoly power.",
      "Đếm cửa hàng trong thị trấn chưa đủ xác định thị trường liên quan hay chứng minh có quyền lực độc quyền.",
    ),
  ],
  [
    p(
      "For the demand range studied, two identical networks supplying the same total output would both incur a large setup cost.",
      "Trong khoảng nhu cầu đang xét, hai mạng giống nhau cung cấp cùng tổng sản lượng sẽ phải trả hai lần một khoản đầu tư ban đầu lớn.",
    ),
    p(
      "If one network can provide that total at lower resource cost, the cost structure supports a natural monopoly.",
      "Nếu một mạng cung cấp cùng lượng với chi phí nguồn lực thấp hơn, cấu trúc chi phí đó phù hợp với độc quyền tự nhiên.",
    ),
  ],
  [
    p(
      "A uniform-price seller must lower the price on earlier units to attract one more purchase.",
      "Muốn bán thêm, doanh nghiệp áp một mức giá phải hạ giá cả cho những đơn vị vốn đã bán được.",
    ),
    p(
      "Incremental revenue is lower than the price of the extra unit.",
      "Doanh thu tăng thêm thấp hơn giá của đơn vị bán thêm.",
    ),
  ],
  [
    p(
      "An extra sale that does not occur would have willingness to pay above marginal cost, with no external effects.",
      "Một giao dịch không xảy ra dù mức người mua sẵn lòng trả cao hơn chi phí cận biên, và không có ngoại tác.",
    ),
    p(
      "The missed trade represents lost total surplus, not just a transfer on units already sold.",
      "Giao dịch bị bỏ lỡ làm mất tổng thặng dư, không chỉ chuyển phần lợi ích trên hàng đã bán.",
    ),
  ],
  [
    p(
      "Two groups are separately identifiable, but the lower-price group can readily resell to the other.",
      "Người bán nhận diện được hai nhóm, nhưng nhóm mua giá thấp dễ dàng bán lại cho nhóm kia.",
    ),
    p(
      "Observability alone is not enough to sustain separate group prices.",
      "Chỉ nhận diện được nhóm chưa đủ để duy trì giá riêng cho từng nhóm.",
    ),
  ],
  [
    p(
      "Customers choose from the same posted menu of quantity packages; no group credentials are required.",
      "Tất cả khách tự chọn trong cùng bảng gói theo số lượng, không phải trình giấy tờ chứng minh thuộc nhóm nào.",
    ),
    p(
      "If the price differences reflect willingness to pay rather than cost, this is self-selection under second-degree discrimination.",
      "Nếu chênh lệch giá phản ánh mức sẵn lòng trả chứ không do chi phí, đây là phân biệt giá cấp hai dựa vào việc khách tự chọn.",
    ),
  ],
  [
    p(
      "A company pays an extra tax only per unit sold.",
      "Doanh nghiệp chỉ phải nộp thêm thuế trên từng đơn vị bán ra.",
    ),
    p(
      "The tax directly changes marginal cost, unlike a flat fee for staying in business.",
      "Thuế làm đổi trực tiếp chi phí cận biên, khác với khoản phí cố định để tiếp tục hoạt động.",
    ),
  ],
  [
    p(
      "At the output where regulated price equals marginal cost, that price is below average total cost.",
      "Tại sản lượng mà giá điều tiết bằng chi phí cận biên, giá đó thấp hơn tổng chi phí bình quân.",
    ),
    p(
      "That usage price alone will not cover total cost, so long-run funding has to be considered separately.",
      "Chỉ thu giá đó không đủ bù tổng chi phí, nên phải xem xét riêng nguồn tài trợ dài hạn.",
    ),
  ],
];
