import {
  independentPractice,
  type ReadingPractice,
} from "../reading-structure";

type Text = readonly [string, string];
const p = (en: string, vi: string): Text => [en, vi];
const openStax =
  "https://openstax.org/books/principles-microeconomics-3e/pages/";
const mru = "https://learn.mru.org/lessons/";

type Support = {
  id: string;
  fingerprint: string;
  source: string;
  reading: readonly [section: string, label: string, purpose: Text];
  concept: Text;
  worked: Text;
  practice: ReadingPractice;
  check: {
    prompt: Text;
    choices: readonly [Text, Text, Text];
    correct: 0 | 1 | 2;
    explanation: Text;
  };
};

export const microMediaPractice = {
  RBGHmCIBr9M: {
    id: "markets-watch-RBGHmCIBr9M",
    fingerprint:
      "dbde3106282711bc3d5a85e7a6e84bc334d672dbeba2d3d07b4ee52db235f1f2",
    source: "price-ceiling-shortages-reduce-quality",
    reading: [
      "3-4-price-ceilings-and-price-floors",
      "OpenStax §3.4: Price Ceilings and Price Floors",
      p(
        "On the price ceiling graph, read supply and demand at the same price.",
        "Trên đồ thị trần giá, đọc lượng cung và lượng cầu tại cùng một mức giá.",
      ),
    ],
    concept: p(
      "A price ceiling is a maximum permitted price. It binds if it is below the price that would clear the market. At that ceiling, read quantity demanded and quantity supplied separately. The gap is a shortage, not the number of units sold. With no inventory or other source of supply, the quantity sold cannot exceed the smaller of the two quantities. Buyers may also face a wait, and providers may change quality if the rules leave that choice open. Neither response can be measured from the shortage alone.",
      "Trần giá là mức giá cao nhất được phép áp dụng. Trần có tác động khi thấp hơn mức giá cân bằng, tức mức tại đó lượng cung bằng lượng cầu. Tại mức giá trần, đọc riêng lượng người mua muốn mua và lượng người bán sẵn sàng bán. Phần chênh là lượng thiếu hụt, không phải lượng bán được. Nếu không có hàng tồn kho hay nguồn cung khác, lượng bán không thể vượt quá số nhỏ hơn trong hai lượng trên. Người mua cũng có thể phải chờ, còn bên bán có thể đổi chất lượng nếu quy định cho phép. Chỉ biết mức thiếu hụt chưa đo được hai phản ứng này.",
    ),
    worked: p(
      "An evening ferry would clear at 50 thousand VND per ride. At a ceiling of 40 thousand VND, passengers want 120 rides in an evening and operators offer 80. The shortage is 120 − 80 = 40 rides. At most 80 rides can be sold. Riders who secure a place pay the lower fare, but the model does not identify which 40 requests go unmet.",
      "Giá cân bằng của chuyến phà buổi tối là 50 nghìn đồng một lượt. Nếu áp trần 40 nghìn đồng, hành khách muốn mua 120 lượt mỗi tối nhưng hãng chỉ cung ứng 80 lượt. Mức thiếu hụt là 120 − 80 = 40 lượt. Tối đa chỉ bán được 80 lượt. Ai mua được vé sẽ trả giá thấp hơn, nhưng mô hình không cho biết 40 lượt nào không được đáp ứng.",
    ),
    practice: [
      p(
        "Keep the 40-thousand-VND ceiling and the 120 requests. A scheduling change allows operators to offer 95 rides at that price. Calculate the new shortage, and name one condition needed before concluding that average waiting time also fell.",
        "Giữ trần 40 nghìn đồng và 120 lượt muốn mua. Sau khi đổi lịch, hãng có thể cung ứng 95 lượt ở mức giá đó. Tính mức thiếu hụt mới và nêu một điều cần kiểm tra trước khi kết luận thời gian chờ trung bình cũng giảm.",
      ),
      p(
        "The shortage is 120 − 95 = 25 rides, down by 15. The waiting time also depends on when rides are offered and how passengers are assigned to them. Check the actual schedule and the distribution of requests by time.",
        "Mức thiếu hụt mới là 120 − 95 = 25 lượt, giảm 15 lượt. Thời gian chờ còn phụ thuộc vào giờ chạy phà và cách phân chỗ. Cần đối chiếu lịch chạy thực tế với nhu cầu vào từng khung giờ.",
      ),
    ],
    check: {
      prompt: p(
        "At a binding ceiling, buyers want 90 units per day and sellers supply 65. No stock can be drawn down. Which statement is supported?",
        "Tại mức trần thấp hơn giá cân bằng, người mua muốn mua 90 đơn vị mỗi ngày và người bán cung ứng 65. Không có hàng tồn kho để bán thêm. Kết luận nào có căn cứ?",
      ),
      choices: [
        p(
          "The shortage and number of sales are both 25.",
          "Thiếu hụt và lượng bán đều là 25 đơn vị.",
        ),
        p(
          "The shortage is 25, and no more than 65 units can be sold.",
          "Thiếu 25 đơn vị và có thể bán tối đa 65 đơn vị.",
        ),
        p(
          "Ninety units will sell because that is what buyers request.",
          "Sẽ bán được 90 đơn vị vì đó là lượng người mua muốn mua.",
        ),
      ],
      correct: 1,
      explanation: p(
        "The shortage is quantity demanded minus quantity supplied: 90 − 65 = 25. With only 65 units offered, the number sold cannot exceed 65.",
        "Lượng thiếu hụt bằng lượng cầu trừ lượng cung: 90 − 65 = 25. Người bán chỉ cung ứng 65 đơn vị nên lượng bán không thể vượt quá 65.",
      ),
    },
  },
  J82_xd5XxXg: {
    id: "markets-study-studios-v1-watch-J82_xd5XxXg",
    fingerprint:
      "d9f1d79b9be6c3f2f4eef345b27e1d51de3a76a41b89da3e2086de44f4e75c32",
    source: "elasticity-demand-definition",
    reading: [
      "5-1-price-elasticity-of-demand-and-price-elasticity-of-supply",
      "OpenStax §5.1: Price Elasticity of Demand and Supply",
      p(
        "Follow the midpoint calculation; check that its denominators are averages.",
        "Theo dõi phép tính trung điểm và kiểm tra vì sao mỗi mẫu số là giá trị bình quân.",
      ),
    ],
    concept: p(
      "The price elasticity of demand measures the percentage change in quantity demanded per percentage change in price, holding other demand conditions fixed. We often report its absolute value: above 1 is elastic; below 1 is inelastic. Close substitutes usually make switching easier; buyers can often find more alternatives over a longer period. Elasticity is not the slope of the graph: it uses percentage changes and can vary along a straight line.",
      "Độ co giãn của cầu theo giá cho biết lượng cầu thay đổi bao nhiêu phần trăm khi giá thay đổi một phần trăm, nếu các yếu tố khác ảnh hưởng đến cầu giữ nguyên. Ta thường đọc độ lớn: trên 1 là co giãn, dưới 1 là kém co giãn. Có hàng thay thế gần thì người mua dễ chuyển sang lựa chọn khác. Họ thường có thêm thời gian tìm phương án thay thế về lâu dài. Độ co giãn không đồng nghĩa với độ dốc: nó dùng tỷ lệ phần trăm và có thể đổi ngay cả trên đường cầu thẳng.",
    ),
    worked: p(
      "Two routes raise their fare from 10 to 12 thousand VND. On Route A, which has an alternative bus service, daily tickets fall from 100 to 80; on Route B, from 100 to 95. Using the midpoint method, the fare changes by 2/11 ≈ 18.18%. The quantities fall by 20/90 ≈ 22.22% and 5/97.5 ≈ 5.13%. The elasticity magnitudes are about 1.22 and 0.28. The numbers are consistent with easier substitution on A, but do not prove the bus was the reason.",
      "Hai tuyến tăng giá vé từ 10 lên 12 nghìn đồng. Tuyến A có xe buýt thay thế, số vé mỗi ngày giảm từ 100 còn 80; tuyến B giảm từ 100 còn 95. Theo phương pháp trung điểm, giá tăng 2/11 ≈ 18,18%. Lượng vé giảm tương ứng 20/90 ≈ 22,22% và 5/97,5 ≈ 5,13%. Độ lớn của hệ số co giãn lần lượt khoảng 1,22 và 0,28. Số liệu phù hợp với giả thuyết hành khách tuyến A dễ đổi phương tiện hơn, nhưng chưa chứng minh nguyên nhân là xe buýt.",
    ),
    practice: [
      p(
        "On Route A, suppose tickets fell only to 90 during the first week at the new fare, but to 80 after three months. Calculate the week-one midpoint elasticity. Offer one explanation for the difference without assuming the fare was the only thing that changed.",
        "Giả sử ở tuần đầu sau khi tăng giá, tuyến A bán 90 vé mỗi ngày, rồi còn 80 vé sau ba tháng. Tính độ co giãn trung điểm ở tuần đầu. Nêu một cách giải thích cho sự khác biệt mà không mặc định chỉ giá vé thay đổi.",
      ),
      p(
        "The week-one magnitude is (10/95)/(2/11) ≈ 0.58, below the three-month value of 1.22. Passengers may need time to discover alternatives or change routines. But seasonal schedules or changes in competing services could also move ticket sales; compare similar days and check those factors.",
        "Độ lớn ở tuần đầu là (10/95)/(2/11) ≈ 0,58, thấp hơn mức 1,22 sau ba tháng. Hành khách có thể cần thời gian để tìm tuyến khác hoặc đổi thói quen. Tuy nhiên, lịch theo mùa hay dịch vụ cạnh tranh cũng có thể làm đổi số vé. Hãy so các ngày tương đương và kiểm tra những yếu tố đó.",
      ),
    ],
    check: {
      prompt: p(
        "Price rises by 10% in two otherwise comparable markets. Quantity demanded falls by 15% in X and 4% in Y. Which inference is supported?",
        "Giá tăng 10% ở hai thị trường có điều kiện so sánh tương đương. Lượng cầu giảm 15% ở X và 4% ở Y. Kết luận nào có căn cứ?",
      ),
      choices: [
        p(
          "Y is more elastic because a smaller quantity change implies easier substitution.",
          "Y co giãn hơn vì lượng thay đổi ít chứng tỏ dễ chuyển sang hàng thay thế.",
        ),
        p(
          "Both have the same elasticity because their price changes are identical.",
          "Hai thị trường co giãn như nhau vì giá tăng cùng tỷ lệ.",
        ),
        p(
          "Demand in X is more elastic over the observed change; the figures alone do not identify why.",
          "Trong khoảng quan sát, cầu ở X co giãn hơn; các số liệu chưa chỉ ra nguyên nhân.",
        ),
      ],
      correct: 2,
      explanation: p(
        "The magnitudes are 15/10 = 1.5 and 4/10 = 0.4. A larger response does not establish which determinant caused it.",
        "Độ lớn lần lượt là 15/10 = 1,5 và 4/10 = 0,4. Phản ứng lớn hơn không cho biết yếu tố nào gây ra khác biệt.",
      ),
    },
  },
  gguIcyQzSog: {
    id: "production-watch-gguIcyQzSog",
    fingerprint:
      "e1def14f0541a4e27a41e5d2ddb54ec0d1b647eb61900bc107ebe8dcde8fb955",
    source: "elasticity-supply-midpoint-formula",
    reading: [
      "5-1-price-elasticity-of-demand-and-price-elasticity-of-supply",
      "OpenStax §5.1: Price Elasticity of Demand and Supply",
      p(
        "Use the supply example to check how midpoint elasticity differs from a change in units.",
        "Dùng ví dụ về cung để phân biệt độ co giãn trung điểm với chênh lệch số đơn vị.",
      ),
    ],
    concept: p(
      "Price elasticity of supply measures the percentage response of quantity supplied to price along a given supply curve. A firm with unused capacity can often increase output quickly. With fixed equipment or scarce inputs, raising output may be costly. Over a longer period, firms may acquire more equipment or enter the market. This is why elasticity depends on the time horizon. A cost shock, by contrast, can shift the supply curve; it is not a move along the original curve.",
      "Độ co giãn của cung theo giá đo lượng cung phản ứng bao nhiêu phần trăm khi giá thay đổi dọc theo một đường cung. Doanh nghiệp còn công suất trống thường có thể tăng sản lượng nhanh. Nếu thiết bị chưa thể bổ sung hoặc đầu vào khan hiếm, tăng sản lượng có thể rất tốn kém. Về lâu dài, doanh nghiệp có thể mua thêm thiết bị hoặc có doanh nghiệp mới tham gia thị trường. Vì vậy, độ co giãn phụ thuộc vào khoảng thời gian đang xét. Còn một cú sốc chi phí có thể làm dịch chuyển cả đường cung, không phải di chuyển dọc đường cung cũ.",
    ),
    worked: p(
      "In a synthetic comparison, price rises from 100 to 120 thousand VND per unit. With spare capacity, daily output rises from 100 to 144; with an almost full line, it rises from 100 to 108. Both price changes are 20/110 ≈ 18.18%. Using midpoint quantities, output changes are 44/122 ≈ 36.07% and 8/104 ≈ 7.69%. Estimated supply elasticities are about 1.98 and 0.42 under unchanged input costs.",
      "Trong ví dụ giả lập, giá tăng từ 100 lên 120 nghìn đồng một đơn vị. Dây chuyền còn chỗ tăng sản lượng ngày từ 100 lên 144; dây chuyền gần hết công suất chỉ tăng từ 100 lên 108. Theo trung điểm, cả hai cùng có mức tăng giá 20/110 ≈ 18,18%. Lượng cung tăng tương ứng 44/122 ≈ 36,07% và 8/104 ≈ 7,69%. Hệ số co giãn khoảng 1,98 và 0,42 nếu chi phí đầu vào không đổi.",
    ),
    practice: [
      p(
        "Over a longer horizon, the constrained line supplies 128 rather than 108 at 120 thousand VND; its quantity at 100 thousand remains 100. Recalculate midpoint elasticity across the two long-run points. Would a fall in input prices make this comparison a clean estimate of a change in elasticity?",
        "Xét dài hạn, dây chuyền bị giới hạn cung ứng 128 thay vì 108 ở mức giá 120 nghìn đồng; tại giá 100 nghìn đồng, lượng cung vẫn là 100. Hãy tính độ co giãn trung điểm giữa hai điểm dài hạn. Nếu giá đầu vào cũng giảm thì phép so này có còn tách riêng được thay đổi về độ co giãn không?",
      ),
      p(
        "The magnitude is (28/114)/(20/110) ≈ 1.35. A fall in input prices could shift supply as well. Compare the quantity response over each horizon holding those costs and other supply conditions fixed, or describe the result only as an observed change.",
        "Hệ số bằng (28/114)/(20/110) ≈ 1,35. Nếu giá đầu vào giảm, đường cung có thể dịch chuyển. Muốn tách độ co giãn, cần so phản ứng lượng cung ở từng khoảng thời gian trong điều kiện chi phí và các yếu tố cung khác không đổi. Nếu không, chỉ nên mô tả thay đổi đã quan sát.",
      ),
    ],
    check: {
      prompt: p(
        "Two plants face the same 10% price increase. X expands output by 3% and Y by 16%. Input costs do not change. What follows?",
        "Hai nhà máy cùng gặp mức tăng giá bán 10%. X tăng sản lượng 3%, Y tăng 16%. Chi phí đầu vào không đổi. Có thể kết luận gì?",
      ),
      choices: [
        p(
          "Y's supply is more elastic for this comparison.",
          "Trong phép so này, cung của Y co giãn hơn.",
        ),
        p(
          "X's supply is more elastic because it increased output less.",
          "Cung của X co giãn hơn vì X tăng sản lượng ít hơn.",
        ),
        p(
          "Both supply curves must have shifted to the right.",
          "Cả hai đường cung chắc chắn đã dịch sang phải.",
        ),
      ],
      correct: 0,
      explanation: p(
        "Supply elasticities are 0.3 and 1.6. A response to price holding supply conditions fixed is a movement along the curve.",
        "Độ co giãn của cung lần lượt là 0,3 và 1,6. Khi các yếu tố cung khác giữ nguyên, phản ứng với giá là di chuyển dọc đường cung.",
      ),
    },
  },
  i605cdQmrhI: {
    id: "monopoly-watch-i605cdQmrhI",
    fingerprint:
      "6a575e3fe29e515df9ca5c79f93bed3162c0ba9d1e18cb859574fb1448f22e31",
    source: "costs-benefits-monopoly-pharmaceutical-companies",
    reading: [
      "13-1-investments-in-innovation",
      "OpenStax §13.1: Investments in Innovation",
      p(
        "Distinguish the private return to research from its benefit to other people.",
        "Phân biệt lợi ích mà doanh nghiệp thu được từ nghiên cứu với lợi ích mà người khác nhận được.",
      ),
    ],
    concept: p(
      "With a uniform price and downward-sloping demand, a monopolist may sell less than the quantity where willingness to pay equals marginal cost. A transfer from buyers to the seller on units still sold is not itself deadweight loss. Deadweight loss comes from beneficial trades that do not occur. Patents or other rewards can change what firms expect to earn from research. To compare policies, keep the static cost of access separate from the longer-run effect on the likelihood of invention.",
      "Khi chỉ áp một mức giá và đường cầu dốc xuống, doanh nghiệp độc quyền có thể bán ít hơn mức sản lượng tại đó mức sẵn lòng trả bằng chi phí biên. Phần lợi ích chuyển từ người mua sang doanh nghiệp trên những đơn vị vẫn bán được không phải là tổn thất vô ích. Tổn thất đến từ các giao dịch có lợi cho hai bên nhưng không diễn ra. Bằng sáng chế hoặc cơ chế thưởng có thể làm đổi lợi nhuận kỳ vọng từ nghiên cứu. Khi so chính sách, hãy tách chi phí do hạn chế tiếp cận hiện tại khỏi tác động dài hạn lên khả năng có phát minh.",
    ),
    worked: p(
      "For an invention that already exists, suppose willingness to pay for three successive units is 60, 45 and 30 thousand VND. Marginal production cost is 20 thousand each. All three trades create gains totaling 75 thousand. At a uniform monopoly price of 45 thousand, two units sell: total surplus is 40 + 25 = 65 thousand. The third trade is lost, at a cost of 10 thousand. Buyers pay 90 thousand for the two units; that payment changes who receives the surplus, not how much surplus those units create.",
      "Xét một sản phẩm đã được phát minh. Mức sẵn lòng trả cho ba đơn vị lần lượt là 60, 45 và 30 nghìn đồng; chi phí biên mỗi đơn vị là 20 nghìn. Bán cả ba tạo tổng thặng dư 75 nghìn đồng. Khi doanh nghiệp áp một mức giá 45 nghìn, chỉ bán được hai đơn vị: tổng thặng dư là 40 + 25 = 65 nghìn. Bỏ lỡ giao dịch thứ ba làm mất 10 nghìn đồng. Người mua trả 90 nghìn đồng cho hai đơn vị, làm đổi cách chia thặng dư chứ không làm đổi tổng thặng dư do hai đơn vị đó tạo ra.",
    ),
    practice: [
      p(
        "If the third buyer values the invention at only 18 thousand VND and marginal cost stays 20 thousand, is excluding that unit still a deadweight loss? Now name one piece of evidence you would need to compare patent protection and a research prize for inventions that do not yet exist.",
        "Nếu người mua thứ ba chỉ sẵn lòng trả 18 nghìn đồng, còn chi phí biên vẫn là 20 nghìn, việc không bán đơn vị đó có còn gây tổn thất vô ích không? Sau đó nêu một thông tin cần có để so bảo hộ bằng sáng chế với giải thưởng nghiên cứu đối với sản phẩm chưa được phát minh.",
      ),
      p(
        "No. That unit costs 2 thousand more to produce than the buyer values it, so excluding it does not destroy a beneficial trade. To compare innovation incentives, estimate how each policy affects the probability of a successful invention or the level of research investment, not just how it prices an existing product.",
        "Không. Chi phí sản xuất cao hơn mức người mua sẵn lòng trả 2 nghìn đồng, nên không bán không làm mất giao dịch có lợi. Để so động lực đổi mới, cần ước lượng mỗi chính sách làm đổi xác suất có phát minh hoặc mức đầu tư nghiên cứu như thế nào, thay vì chỉ xét giá bán sản phẩm đã có.",
      ),
    ],
    check: {
      prompt: p(
        "A restriction prevents a trade worth 50 thousand VND to a buyer when marginal cost is 30 thousand. On units still sold, buyers pay the seller 25 thousand more in total. What is the static deadweight loss from the prevented trade?",
        "Một quy định ngăn một giao dịch mà người mua sẵn lòng trả 50 nghìn đồng, còn chi phí biên là 30 nghìn. Với các đơn vị vẫn bán được, người mua trả cho bên bán thêm tổng cộng 25 nghìn. Tổn thất vô ích tĩnh từ giao dịch bị ngăn là bao nhiêu?",
      ),
      choices: [
        p(
          "20 thousand VND; the extra payment is a transfer.",
          "20 nghìn đồng; phần trả thêm là khoản chuyển giao.",
        ),
        p(
          "25 thousand VND; only the higher payment counts.",
          "25 nghìn đồng; chỉ tính khoản trả thêm.",
        ),
        p(
          "45 thousand VND; add the higher payment to the lost gains.",
          "45 nghìn đồng; cộng khoản trả thêm với lợi ích bị mất.",
        ),
      ],
      correct: 0,
      explanation: p(
        "The prevented trade would create 50 − 30 = 20 thousand VND of surplus. The additional payment changes the division of existing surplus.",
        "Giao dịch bị ngăn có thể tạo 50 − 30 = 20 nghìn đồng thặng dư. Khoản trả thêm chỉ làm đổi cách chia thặng dư của giao dịch vẫn diễn ra.",
      ),
    },
  },
  "SZCV-Gm0Tf4": {
    id: "monopoly-study-studios-v1-watch-SZCV-Gm0Tf4",
    fingerprint:
      "7baad8db06b851c59590e2d4a163d6534d62cb4ae0a3cb5fa066ebd423346843",
    source: "price-discrimination-examples-airlines-arbitrage",
    reading: [
      "9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price",
      "OpenStax §9.2: How a Monopoly Chooses Output and Price",
      p(
        "Use the single-price model as the baseline, then compare it with the segmented prices below.",
        "Dùng mô hình độc quyền một giá làm mốc rồi so với ví dụ giá theo nhóm bên dưới.",
      ),
    ],
    concept: p(
      "Price discrimination means charging different prices for the same product for reasons that are not explained by different costs of serving buyers. To sustain prices by group, a seller needs some pricing power, a way to distinguish the groups, and a practical limit on resale or other switching between them. Compare output, buyer surplus and seller profit separately. The effect on total surplus is not determined just by whether there are two prices.",
      "Phân biệt giá là bán cùng một sản phẩm với các mức giá khác nhau mà sự chênh lệch không bắt nguồn từ khác biệt về chi phí phục vụ. Muốn duy trì giá theo nhóm, người bán cần có khả năng định giá, nhận biết được nhóm khách và hạn chế việc mua hộ hay bán lại. Khi đánh giá, hãy so riêng lượng bán, thặng dư người mua và lợi nhuận của người bán. Chỉ biết có hai mức giá chưa đủ để kết luận tổng thặng dư tăng hay giảm.",
    ),
    worked: p(
      "A workshop has 40 buyers willing to pay 80 thousand VND and 60 students willing to pay 45 thousand. Each seat adds 20 thousand in cost, and there are enough seats. At one price of 80, 40 buy and contribution before fixed costs is 40 × 60 = 2,400 thousand. At one price of 45, 100 buy and contribution is 100 × 25 = 2,500 thousand. If the workshop can enforce personal student tickets, charging 80 and 45 serves the same 100 buyers but yields 2,400 + 1,500 = 3,900 thousand. Compared with the best of those uniform prices, this moves 1,400 thousand of surplus to the seller; it does not create more sales.",
      "Một buổi thực hành có 40 khách sẵn lòng trả 80 nghìn đồng và 60 sinh viên sẵn lòng trả 45 nghìn. Mỗi chỗ làm tăng chi phí 20 nghìn và còn đủ chỗ. Nếu bán đồng giá 80 nghìn, có 40 người mua và phần thu còn lại sau chi phí biến đổi là 40 × 60 = 2.400 nghìn đồng. Nếu bán đồng giá 45 nghìn, có 100 người mua, phần còn lại là 100 × 25 = 2.500 nghìn. Nếu vé sinh viên chỉ dùng được cho chính người mua, giá 80 và 45 nghìn vẫn phục vụ 100 người nhưng mang lại 2.400 + 1.500 = 3.900 nghìn. So với mức đồng giá có lợi nhất trong hai mức trên, 1.400 nghìn đồng thặng dư chuyển sang bên bán, còn số vé không đổi.",
    ),
    practice: [
      p(
        "Now only 30 students are willing to pay 45 thousand. All other numbers and conditions are unchanged. Which uniform price gives higher contribution, and does enforceable student pricing now change output relative to that choice?",
        "Bây giờ chỉ còn 30 sinh viên sẵn lòng trả 45 nghìn đồng. Các số liệu và điều kiện khác giữ nguyên. Mức đồng giá nào cho phần thu sau chi phí biến đổi cao hơn? Nếu giữ được vé sinh viên đúng đối tượng, bán theo nhóm có làm đổi lượng bán so với phương án đồng giá đó không?",
      ),
      p(
        "At 45 thousand, 70 × 25 = 1,750 thousand, below 2,400 thousand at 80. Separate group prices sell 70 seats, up from 40; the extra 30 trades create 30 × (45 − 20) = 750 thousand of surplus. If student tickets can be freely resold, the full-price buyers may switch and the price separation may not hold.",
        "Ở mức 45 nghìn đồng, phần thu là 70 × 25 = 1.750 nghìn, thấp hơn 2.400 nghìn ở mức 80 nghìn. Bán theo nhóm tăng từ 40 lên 70 vé; 30 giao dịch mới tạo thêm 30 × (45 − 20) = 750 nghìn đồng thặng dư. Nếu có thể tự do bán lại vé sinh viên, khách trả giá cao có thể chuyển sang mua vé rẻ và hai mức giá khó duy trì.",
      ),
    ],
    check: {
      prompt: p(
        "A venue sells identical transferable tickets at different prices. Anyone can easily buy a discounted ticket through a reseller. What part of the pricing plan is now at risk?",
        "Địa điểm bán các vé giống hệt nhau ở hai mức giá và cho phép chuyển nhượng. Bất kỳ ai cũng dễ dàng mua lại vé giảm giá. Điều kiện nào của cách định giá này bị ảnh hưởng?",
      ),
      choices: [
        p(
          "The seller must now face higher costs for the same seat.",
          "Chi phí của người bán cho cùng một chỗ ngồi chắc chắn tăng.",
        ),
        p(
          "The seller may no longer be able to keep the two groups separate.",
          "Người bán có thể không còn giữ được hai nhóm khách tách biệt.",
        ),
        p(
          "All consumers must now have the same willingness to pay.",
          "Mọi khách hàng giờ phải có cùng mức sẵn lòng trả.",
        ),
      ],
      correct: 1,
      explanation: p(
        "Resale lets buyers who were charged more obtain the identical ticket at a lower price. It undermines segmentation without making costs or preferences identical.",
        "Bán lại cho phép khách bị tính giá cao mua vé giống hệt với giá thấp hơn. Điều đó làm suy yếu việc tách nhóm chứ không làm cho chi phí hay sở thích trở nên giống nhau.",
      ),
    },
  },
} satisfies Record<string, Support>;

export type MicroVideoKey = keyof typeof microMediaPractice;

export function microVideoBody(key: MicroVideoKey, lang: 0 | 1) {
  const item = microMediaPractice[key];
  const [slug, label, purpose] = item.reading;
  return [
    lang
      ? "**Video bằng tiếng Anh · Marginal Revolution University.** Có thể xem video hoặc đọc ghi chú tiếng Việt và làm câu tự kiểm tra ở mục **Bản chép lời** bên dưới. Hai cách đều được tính hoàn thành."
      : "**English-language video · Marginal Revolution University.** Watch the video, or read these notes and answer the self-check under **Transcript** below. Either path counts toward completion.",
    lang ? "## Khái niệm cần nắm" : "## Concepts to know",
    item.concept[lang],
    lang ? "## Ví dụ có lời giải" : "## Worked example",
    item.worked[lang],
    independentPractice(item.practice, lang),
    lang ? "## Đọc trong giáo trình" : "## Read in the textbook",
    `[${label}](${openStax}${slug})${lang ? " (tiếng Anh)" : ""}. ${purpose[lang]}`,
  ].join("\n\n");
}

export function microVideoAlternative(key: MicroVideoKey) {
  const { source, check } = microMediaPractice[key];
  return {
    transcriptUrl: mru + source,
    completionCheck: {
      prompt: check.prompt[0],
      promptVi: check.prompt[1],
      options: check.choices.map(([en]) => en),
      optionsVi: check.choices.map(([, vi]) => vi),
      correct: check.correct,
      explanation: check.explanation[0],
      explanationVi: check.explanation[1],
    },
  };
}
