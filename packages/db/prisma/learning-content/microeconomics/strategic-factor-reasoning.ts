import { p } from "../textbook-path/model";

type Claim = readonly [ReturnType<typeof p>, ReturnType<typeof p>];

export const strategicClaims: readonly Claim[] = [
  [
    p(
      "Many sellers offer differentiated products, and profitable incumbents face entry by close substitutes.",
      "Nhiều doanh nghiệp bán sản phẩm khác biệt và đối thủ có thể gia nhập khi doanh nghiệp hiện tại có lãi.",
    ),
    p(
      "An incumbent can retain a downward-sloping demand curve without having durable monopoly protection.",
      "Đường cầu riêng của doanh nghiệp có thể dốc xuống dù vị thế không được bảo vệ như độc quyền lâu dài.",
    ),
  ],
  [
    p(
      "At positive output a seller's price equals average total cost and exceeds marginal cost.",
      "Ở sản lượng dương, giá bằng tổng chi phí bình quân và cao hơn chi phí cận biên.",
    ),
    p(
      "Economic profit is zero although a markup over marginal cost remains.",
      "Lợi nhuận kinh tế bằng 0 dù giá vẫn cao hơn chi phí cận biên.",
    ),
  ],
  [
    p(
      "At one action pair neither firm would gain from changing alone.",
      "Ở một cặp hành động, không bên nào có lợi nếu tự đổi hành động.",
    ),
    p(
      "The pair is a Nash equilibrium even if a different pair earns more for both.",
      "Cặp đó là cân bằng Nash dù có cặp khác đem lại lợi ích cao hơn cho cả hai bên.",
    ),
  ],
  [
    p(
      "A firm's best response is to cut when its rival holds and to hold when its rival cuts.",
      "Phản ứng tốt nhất của một doanh nghiệp là giảm nếu đối thủ giữ giá và giữ nếu đối thủ giảm.",
    ),
    p(
      "Neither action is dominant for that firm.",
      "Không hành động nào là trội đối với doanh nghiệp đó.",
    ),
  ],
  [
    p(
      "Each firm chooses output taking the other's quantity as given.",
      "Mỗi doanh nghiệp chọn lượng bán khi coi sản lượng đối thủ là cho trước.",
    ),
    p(
      "The strategic choice is a Cournot quantity, not a posted Bertrand price.",
      "Biến chiến lược là sản lượng Cournot, không phải giá niêm yết Bertrand.",
    ),
  ],
  [
    p(
      "Two cartel members maximize joint profit, but one can earn more by adding output while the other keeps its quota.",
      "Hai thành viên cartel tối đa tổng lợi nhuận, nhưng một bên có thể tăng lợi nhuận riêng bằng cách tăng sản lượng trong khi bên kia giữ hạn ngạch.",
    ),
    p(
      "The cooperative split fails the one-shot unilateral-deviation test.",
      "Cách chia theo thỏa thuận không qua được phép thử tự đổi hành động trong trò chơi một lần.",
    ),
  ],
  [
    p(
      "Two sellers with identical goods and equal constant marginal cost can both individually serve the market.",
      "Hai doanh nghiệp bán hàng đồng nhất và cùng có chi phí cận biên không đổi; mỗi bên đủ công suất phục vụ cả thị trường.",
    ),
    p(
      "A common price above cost is vulnerable to a small profitable undercut in the simple price game.",
      "Trong trò chơi cạnh tranh giá đơn giản, khi cùng đặt giá trên chi phí thì một bên có thể hạ giá nhẹ và tăng lợi nhuận.",
    ),
  ],
  [
    p(
      "At the proposed common price, the two firms together cannot supply everyone who wants to buy.",
      "Ở mức giá chung đang xét, tổng công suất của hai doanh nghiệp không đủ phục vụ mọi khách muốn mua.",
    ),
    p(
      "A price-game prediction must account for rationing or residual demand; the unconstrained result does not follow.",
      "Dự đoán của trò chơi giá phải xét cách phân bổ hàng hoặc cầu còn lại; không thể dùng ngay kết quả khi không có giới hạn công suất.",
    ),
  ],
];

export const factorClaims: readonly Claim[] = [
  [
    p(
      "An extra worker raises output, but the firm has to lower its selling price to sell that extra output.",
      "Người lao động tăng thêm làm sản lượng tăng, nhưng doanh nghiệp phải giảm giá bán để bán được phần tăng thêm.",
    ),
    p(
      "Value the extra output at marginal revenue when finding the worker's contribution to revenue.",
      "Dùng doanh thu cận biên để tính phần doanh thu tăng nhờ người lao động đó.",
    ),
  ],
  [
    p(
      "The price of the firm's product rises; the wage and labor productivity are unchanged in a competitive output market.",
      "Giá đầu ra tăng trong thị trường sản phẩm cạnh tranh, còn tiền công và năng suất lao động không đổi.",
    ),
    p(
      "The value of marginal product rises, shifting labor demand rather than moving along it.",
      "Giá trị sản phẩm cận biên tăng, làm dịch chuyển đường cầu lao động thay vì di chuyển dọc theo đường cũ.",
    ),
  ],
  [
    p(
      "More workers qualify for an occupation while firms' hiring schedule stays fixed.",
      "Có thêm người đủ điều kiện làm một nghề, còn biểu cầu lao động của doanh nghiệp giữ nguyên.",
    ),
    p(
      "With ordinary slopes, a rightward labor-supply shift lowers wages and raises employment.",
      "Với độ dốc thông thường, cung lao động dịch sang phải làm tiền công giảm và lượng việc làm tăng.",
    ),
  ],
  [
    p(
      "A wage floor is below the wage at which competitive labor demand and supply meet.",
      "Mức lương tối thiểu thấp hơn mức tiền công tại giao điểm cung và cầu lao động cạnh tranh.",
    ),
    p(
      "The floor does not bind because the original equilibrium wage is still allowed.",
      "Mức sàn không làm đổi kết quả vì mức lương cân bằng cũ vẫn được phép trả.",
    ),
  ],
  [
    p(
      "The measured gap at a wage floor is expressed in hours per week.",
      "Chênh lệch cung cầu tại mức lương tối thiểu được đo bằng giờ mỗi tuần.",
    ),
    p(
      "The gap does not identify how many people are unemployed or lose hours.",
      "Chênh lệch đó không cho biết có bao nhiêu người thất nghiệp hay bị giảm giờ làm.",
    ),
  ],
  [
    p(
      "A firm can rent a machine for one week or buy the asset outright.",
      "Doanh nghiệp có thể thuê máy trong một tuần hoặc mua đứt máy.",
    ),
    p(
      "The rental rate prices a flow of services; the purchase price reflects ownership and future benefits.",
      "Giá thuê trả cho dòng dịch vụ; giá mua phản ánh quyền sở hữu và lợi ích tương lai.",
    ),
  ],
  [
    p(
      "A parcel used for a shop could instead earn a positive net income as a warehouse.",
      "Một thửa đất đang dùng làm cửa hàng có thể đem về thu nhập ròng dương nếu dùng làm kho.",
    ),
    p(
      "That forgone income is an opportunity cost to subtract when finding the parcel's economic rent.",
      "Khoản thu ròng từ việc làm kho là chi phí cơ hội cần trừ khi tính tô kinh tế của thửa đất.",
    ),
  ],
  [
    p(
      "A single employer must offer the higher wage to all existing workers to attract one more.",
      "Một bên thuê lao động phải trả mức lương cao hơn cho tất cả người đang làm nếu muốn thu hút thêm một người.",
    ),
    p(
      "The additional hiring cost can exceed the quoted wage; price-taking labor-market rules do not apply mechanically.",
      "Chi phí thuê thêm có thể cao hơn tiền công niêm yết; không thể áp dụng máy móc quy tắc của thị trường lao động cạnh tranh.",
    ),
  ],
];
