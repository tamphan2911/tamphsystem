import { p } from "../textbook-path/model";
import { book, conceptCheck as lesson } from "./inherited-lessons";

const figure = "/api/learn/microeconomics/figures";
const lab =
  "/courses/microeconomics/sessions/microeconomics-factors-lab-factor-market";

export const factorReadingRevisions = {
  "factors-derived-labor": lesson(
    p(
      "Derive labor demand from extra sales, not team averages",
      "Suy ra cầu lao động từ doanh thu tăng thêm, không dùng mức bình quân của cả nhóm",
    ),
    [
      [
        p(
          "The extra worker's contribution is the relevant quantity",
          "Xét phần đóng góp của lao động tăng thêm",
        ),
        p(
          "Labor demand is derived: firms hire to make output that can be sold. The marginal product of labor (MPL) is additional output per unit of labor. The marginal revenue product (MRP) is additional revenue from the extra input. In the smooth model MRP = MR × MPL. For a competitive seller MR = P, so the value of marginal product is P × MPL. Compare the contribution with the extra cost of hiring, equal to the wage only if the firm can hire at that wage without changing other pay or other hiring costs.",
          "Cầu lao động là cầu phái sinh: doanh nghiệp thuê người để làm ra sản phẩm bán được. Sản phẩm cận biên của lao động (MPL) là sản lượng tăng thêm trên mỗi đơn vị lao động tăng thêm. Doanh thu sản phẩm cận biên (MRP) là phần doanh thu tăng nhờ đầu vào đó. Trong mô hình trơn, MRP = MR × MPL. Nếu doanh nghiệp chấp nhận giá đầu ra thì MR = P và giá trị sản phẩm cận biên bằng P × MPL. So phần đóng góp với chi phí phát sinh khi thuê thêm; chi phí này chỉ bằng tiền công nếu thuê ở mức đó không làm đổi tiền trả cho người khác hay phát sinh khoản thuê thêm khác.",
        ),
      ],
      [
        p(
          "Hold the wage fixed to see derived demand change",
          "Giữ tiền công cố định để thấy cầu phái sinh thay đổi",
        ),
        p(
          "At P = 4 and fixed equipment, the next three workers add 10, 7 and 4 units of output over a shift. Their contributions are 40, 28 and 16. At a wage of 24 per shift, hire two, assuming these are the only incremental costs and the additions are made in this order. A drop in output price to 3 reduces the contributions to 30, 21 and 12; now one is hired at the same wage.",
          "Với P = 4 và thiết bị cố định, ba lao động tuyển lần lượt làm sản lượng mỗi ca tăng 10, 7 và 4 đơn vị. Doanh thu tăng tương ứng là 40, 28 và 16. Nếu tiền công là 24 mỗi ca, thuê hai người, giả sử đây là chi phí tăng thêm duy nhất và chỉ tuyển theo thứ tự đó. Khi giá đầu ra giảm xuống 3, phần đóng góp còn 30, 21 và 12; tại cùng tiền công chỉ thuê một người.",
        ),
      ],
    ],
    p(
      "Hiring one additional worker produces five more units. Wage cost is 28. A price taker earns 6 per unit; a price-setting firm has marginal revenue 5 over that increment. Do both want to hire?",
      "Thuê thêm một người làm sản lượng tăng 5 đơn vị. Chi phí tiền công là 28. Doanh nghiệp chấp nhận giá thu 6 mỗi đơn vị; doanh nghiệp tự định giá có doanh thu cận biên 5 trên phần bán thêm đó. Cả hai có muốn thuê không?",
    ),
    p(
      "No. The competitive seller gains 5 × 6 = 30 in revenue and 2 in profit. The price-setting firm gains 5 × 5 = 25 in revenue, less than the wage. It does not hire under these assumptions.",
      "Không. Doanh nghiệp chấp nhận giá thu thêm 5 × 6 = 30 nên lợi nhuận tăng 2. Doanh nghiệp tự định giá chỉ thu thêm 5 × 5 = 25, thấp hơn tiền công. Với các giả định đã cho, doanh nghiệp này không thuê.",
    ),
    p(
      "Use the assigned §14.1 excerpt to track why output demand or worker productivity can change labor demand.",
      "Dùng trích đoạn mục 14.1 đi kèm để xem vì sao cầu đầu ra hoặc năng suất lao động thay đổi sẽ làm đổi cầu lao động.",
    ),
  ),
  "factors-labor-equilibrium": lesson(
    p(
      "Separate wage movements from labor-market shifts",
      "Tách thay đổi tiền công khỏi dịch chuyển cung cầu lao động",
    ),
    [
      [
        p(
          "What workers and employers compare",
          "Người lao động và doanh nghiệp so sánh điều gì",
        ),
        p(
          "Labor supply describes hours or jobs workers offer at each wage in a defined market and period. A higher wage makes time away from work more expensive, although a person with more income may choose more leisure. Market supply can still slope up when higher wages attract workers from other places or occupations. Labor demand comes from employers' returns to hiring. A wage change moves along a fixed schedule; productivity, demand for output, or the number of available workers can shift a schedule.",
          "Cung lao động cho biết người lao động sẵn sàng làm bao nhiêu giờ hoặc nhận bao nhiêu việc tại mỗi mức tiền công trong một thị trường và một kỳ xác định. Lương cao hơn làm thời gian nghỉ có chi phí cơ hội lớn hơn, dù khi thu nhập tăng, một người có thể muốn nghỉ nhiều hơn. Cung thị trường vẫn có thể dốc lên nếu lương cao thu hút thêm người từ nơi hay ngành khác. Cầu lao động phụ thuộc vào phần doanh nghiệp thu được khi thuê người. Đổi tiền công làm dịch chuyển dọc theo đường đã có; đổi năng suất, cầu đầu ra hoặc số người có thể làm việc có thể làm cả đường dịch chuyển.",
        ),
      ],
      [
        p(
          "Compare the equilibria at one set of units",
          "So các điểm cân bằng với cùng đơn vị",
        ),
        p(
          `Take inverse demand W = 36 − 2L and supply W = 6 + L, where L is labor units per period and W is pay per unit. Set them equal to obtain L = 10 and W = 16. If demand shifts to W = 42 − 2L, the new equilibrium is L = 12 and W = 18. Demand shifts; the wage increase moves workers along the existing supply curve.\n\n![The increase in labor demand raises both pay and employment](${figure}/labor?lang=en)\n\n[Open full-size figure](${figure}/labor?lang=en)\n\n[Adjust demand and supply in the interactive lab](${lab}).`,
          `Cho cầu ngược W = 36 − 2L và cung ngược W = 6 + L, trong đó L là số đơn vị lao động mỗi kỳ và W là tiền công trên một đơn vị. Cho hai biểu thức bằng nhau được L = 10 và W = 16. Nếu cầu dịch sang W = 42 − 2L, cân bằng mới là L = 12 và W = 18. Cầu dịch chuyển; mức lương tăng khiến người lao động di chuyển dọc đường cung cũ.\n\n![Cầu lao động tăng làm cả tiền công và lượng việc làm tăng](${figure}/labor?lang=vi)\n\n[Mở hình cỡ lớn](${figure}/labor?lang=vi)\n\n[Thay đổi cung và cầu trong bài thực hành tương tác](${lab}).`,
        ),
      ],
    ],
    p(
      "Keep demand fixed at its original position. More eligible workers enter the occupation. What happens to wage and employment with upward-sloping supply and downward-sloping demand? Which curve shifts?",
      "Giữ nguyên đường cầu ban đầu. Có thêm người đủ điều kiện tham gia nghề này. Với cung dốc lên và cầu dốc xuống, tiền công và lượng việc làm thay đổi thế nào? Đường nào dịch chuyển?",
    ),
    p(
      "Labor supply shifts right. The wage falls and firms move down their unchanged labor demand curve to higher employment. These directions are conditional on demand remaining fixed.",
      "Cung lao động dịch sang phải. Tiền công giảm và doanh nghiệp di chuyển dọc đường cầu lao động cũ đến mức việc làm cao hơn. Kết luận này dựa vào giả định cầu không đổi.",
    ),
    book(
      "§4.1",
      "4-1-demand-and-supply-at-work-in-labor-markets",
      p(
        "Compare shifts in labor demand and supply before considering a wage floor.",
        "So sánh các dịch chuyển của cung và cầu lao động trước khi xét mức lương tối thiểu.",
      ),
    ),
  ),
  "factors-capital": lesson(
    p(
      "Separate rental services, the asset price, and present value",
      "Tách tiền thuê dịch vụ vốn, giá tài sản và giá trị hiện tại",
    ),
    [
      [
        p(
          "A stock is not a flow",
          "Tài sản tại một thời điểm khác với dịch vụ sử dụng theo thời gian",
        ),
        p(
          "A machine is a stock of capital; the hours it supplies each week are a flow of capital services. The rental rate pays for use over a period. The asset price buys ownership, including whatever future services, net receipts, and resale value come with it. The interest or discount rate instead converts payments between dates. A shift in demand for machine hours need not change their rental rate and the asset price by the same amount.",
          "Máy móc là tài sản vốn tại một thời điểm; số giờ máy cung cấp mỗi tuần là dòng dịch vụ vốn. Giá thuê trả cho quyền sử dụng trong một khoảng thời gian. Giá tài sản mua quyền sở hữu, bao gồm dịch vụ, khoản thu ròng và giá bán lại trong tương lai nếu có. Còn lãi suất hay tỷ lệ chiết khấu dùng để quy đổi các khoản tiền ở những thời điểm khác nhau. Cầu giờ máy tăng không hàm ý giá thuê và giá tài sản tăng cùng số tiền.",
        ),
      ],
      [
        p(
          "Keep the rental market and valuation separate",
          "Xét riêng thị trường thuê máy và định giá tài sản",
        ),
        p(
          `After a demand increase, rental supply can be steep in the short run when equipment is fixed, and flatter in the long run if firms can add machines. The diagram compares these supply responses. To value ownership, discount its stated net receipts. One certain receipt of 110 after one year at 10% is worth 100 today. At a price of 95 and no other receipts or expenses, net present value is 5.\n\n![More adjustable capital services supply lets quantity respond more to rental demand](${figure}/capital?lang=en)\n\n[Open full-size figure](${figure}/capital?lang=en)`,
          `Khi cầu tăng, cung dịch vụ thuê máy có thể dốc trong ngắn hạn do số máy chưa đổi, và thoải hơn trong dài hạn nếu doanh nghiệp bổ sung được máy. Hình so sánh hai mức độ điều chỉnh cung đó. Để định giá quyền sở hữu, chiết khấu các khoản thu ròng đã nêu. Một khoản chắc chắn 110 nhận sau một năm với tỷ lệ 10% có giá trị hiện tại 100. Nếu giá mua là 95 và không có khoản thu hay chi khác, giá trị hiện tại ròng bằng 5.\n\n![Khi cung dịch vụ vốn dễ điều chỉnh, lượng phản ứng nhiều hơn trước thay đổi cầu thuê](${figure}/capital?lang=vi)\n\n[Mở hình cỡ lớn](${figure}/capital?lang=vi)`,
        ),
      ],
    ],
    p(
      "Instead, the only receipt is 121 at the end of year two and the discount rate is still 10% per year. Find the present value. Does it tell you the current price for renting one hour of this machine?",
      "Giả sử khoản thu duy nhất là 121 vào cuối năm thứ hai và tỷ lệ chiết khấu vẫn là 10% mỗi năm. Tính giá trị hiện tại. Kết quả này có cho biết giá thuê một giờ máy hiện nay không?",
    ),
    p(
      "Present value is 121/(1.10)² = 100. This values the stated ownership cash flow, not the rental market price per hour.",
      "Giá trị hiện tại là 121/(1,10)² = 100. Kết quả định giá dòng tiền sở hữu đã nêu, không phải giá thuê theo giờ trên thị trường.",
    ),
    p(
      "[Curtis and Irvine: Labour and capital](https://socialsci.libretexts.org/Bookshelves/Economics/Microeconomics/Principles_of_Microeconomics_(Curtis_and_Irvine)/05:_The_Factors_of_Production/12:_Labour_and_capital). Use the capital section for rental versus asset prices and the role of discounting.",
      "[Curtis và Irvine: Lao động và vốn](https://socialsci.libretexts.org/Bookshelves/Economics/Microeconomics/Principles_of_Microeconomics_(Curtis_and_Irvine)/05:_The_Factors_of_Production/12:_Labour_and_capital) (tiếng Anh). Đọc phần vốn về giá thuê, giá tài sản và vai trò của chiết khấu.",
    ),
  ),
  "factors-land": lesson(
    p(
      "Distinguish economic rent from the payment for land",
      "Phân biệt tô kinh tế với toàn bộ tiền thuê đất",
    ),
    [
      [
        p(
          "Define the market and the next-best use",
          "Xác định thị trường và cách dùng thay thế tốt nhất",
        ),
        p(
          "Economic rent is payment above what is necessary to keep a resource in its current use. The alternative net return is an opportunity cost, not part of economic rent. Total physical land in an area can be fixed, while land available for housing or commerce changes through conversion between uses. A vertical curve for total land is not automatically a vertical curve for a particular use.",
          "Tô kinh tế là phần người sở hữu nhận cao hơn mức tối thiểu cần để nguồn lực tiếp tục được dùng vào việc hiện tại. Khoản thu ròng ở phương án thay thế tốt nhất là chi phí cơ hội, không thuộc tô kinh tế. Tổng diện tích đất trong khu vực có thể cố định, nhưng đất dùng cho nhà ở hay thương mại vẫn có thể đổi do chuyển mục đích. Đường cung thẳng đứng của toàn bộ đất không đồng nghĩa đất cho từng mục đích cũng có cung thẳng đứng.",
        ),
      ],
      [
        p(
          "Separate the market rent from the parcel's opportunity cost",
          "Tách giá thuê thị trường khỏi chi phí cơ hội của một thửa đất",
        ),
        p(
          `Fix total land at L = 20. If inverse demand moves from R = 50 − L to R = 60 − L, the market rent rises from 30 to 40 while total land stays 20. Separately, if a particular parcel earns 30 in one use and would earn 12 in its next-best use with the same time unit, the economic rent in the current use is 18.\n\n![With total land fixed, greater demand raises rent rather than quantity](${figure}/land?lang=en)\n\n[Open full-size figure](${figure}/land?lang=en)`,
          `Giữ tổng đất ở L = 20. Nếu cầu ngược từ R = 50 − L chuyển sang R = 60 − L, giá thuê tăng từ 30 lên 40 trong khi tổng đất vẫn là 20. Xét riêng một thửa đất: nếu thu 30 ở cách dùng hiện tại và có thể thu 12 ở cách dùng thay thế tốt nhất, cùng tính theo một kỳ, thì tô kinh tế của cách dùng hiện tại là 18.\n\n![Khi tổng đất cố định, cầu tăng làm giá thuê tăng chứ không làm lượng tăng](${figure}/land?lang=vi)\n\n[Mở hình cỡ lớn](${figure}/land?lang=vi)`,
        ),
      ],
    ],
    p(
      "A parcel earns 70 per year as a shop or 50 as a warehouse, net of other costs. What is the site's opportunity cost as a shop, and what part is economic rent?",
      "Một thửa đất thu ròng mỗi năm 70 nếu làm cửa hàng hoặc 50 nếu làm kho. Chi phí cơ hội của việc dùng làm cửa hàng là bao nhiêu, và phần nào là tô kinh tế?",
    ),
    p(
      "The opportunity cost is 50 per year; economic rent relative to that alternative is 70 − 50 = 20 per year.",
      "Chi phí cơ hội là 50 mỗi năm; tô kinh tế so với cách dùng thay thế đó là 70 − 50 = 20 mỗi năm.",
    ),
    p(
      "[University of Toronto: Opportunity Costs and Rents](https://www.economics.utoronto.ca/jfloyd/modules/psrp.html). Compare the actual return with the value in the best alternative use.",
      "[Đại học Toronto: Chi phí cơ hội và tô kinh tế](https://www.economics.utoronto.ca/jfloyd/modules/psrp.html) (tiếng Anh). So khoản thu thực tế với giá trị ở cách dùng thay thế tốt nhất.",
    ),
  ),
  "factors-factor-policy": lesson(
    p(
      "Separate a wage floor from a labor-demand shift",
      "Phân biệt lương tối thiểu với dịch chuyển cầu lao động",
    ),
    [
      [
        p(
          "A legal minimum changes which wage is allowed",
          "Mức tối thiểu theo luật thay đổi mức lương được phép trả",
        ),
        p(
          "In a competitive labor market, a wage floor is a legal minimum, not a shift in demand or supply. If the floor lies above the competitive wage and is enforced, the quantity of labor offered at that wage exceeds the quantity demanded in the basic model. The gap is measured in the labor units used by the model, not automatically in people. A monopsonist instead faces an upward-sloping labor supply and may have to raise pay for existing workers to hire another. A moderate floor can affect employment differently there.",
          "Trong thị trường lao động cạnh tranh, lương tối thiểu là mức thấp nhất được phép trả, không phải dịch chuyển cung hay cầu. Nếu mức tối thiểu cao hơn lương cân bằng và được thực thi, tại mức đó lượng lao động muốn cung ứng lớn hơn lượng doanh nghiệp muốn thuê trong mô hình cơ bản. Chênh lệch được đo bằng đơn vị lao động của mô hình, không mặc nhiên là số người. Ngược lại, doanh nghiệp có quyền lực mua lao động đối mặt với đường cung dốc lên và có thể phải tăng lương cho cả người đang làm để thuê thêm. Mức sàn vừa phải có thể tác động khác đến việc làm trong trường hợp này.",
        ),
      ],
      [
        p(
          "Compare both quantities at the same minimum wage",
          "So hai lượng tại cùng một mức lương tối thiểu",
        ),
        p(
          `Take competitive demand W = 36 − 2L and supply W = 6 + L, with equilibrium W = 16 and L = 10. At an enforced wage floor W = 20, employers demand 8 labor units and workers supply 14. The gap is 6 labor units per period. The figure holds demand and supply fixed; the new line is the legal minimum, not a new demand curve.\n\n![At wage 20, employers demand 8 labor units and workers supply 14](${figure}/wage-floor?lang=en)\n\n[Open full-size figure](${figure}/wage-floor?lang=en)`,
          `Cho cầu cạnh tranh W = 36 − 2L và cung W = 6 + L, cân bằng ở W = 16, L = 10. Khi áp mức lương tối thiểu W = 20, doanh nghiệp muốn thuê 8 đơn vị lao động còn người lao động muốn cung 14. Chênh lệch là 6 đơn vị lao động mỗi kỳ. Hình giữ nguyên cung và cầu; đường mới là mức lương tối thiểu theo luật, không phải đường cầu mới.\n\n![Tại lương 20, doanh nghiệp muốn thuê 8 đơn vị lao động còn lượng cung là 14](${figure}/wage-floor?lang=vi)\n\n[Mở hình cỡ lớn](${figure}/wage-floor?lang=vi)`,
        ),
      ],
    ],
    p(
      "In the same model, would a floor of 15 bind? If an actual policy raises observed hourly pay but hours and employment are unreported, can you say total labor earnings increased?",
      "Trong cùng mô hình, mức sàn 15 có làm đổi kết quả không? Nếu chính sách thực tế làm tiền công theo giờ quan sát được tăng nhưng không có số giờ làm và việc làm, có thể kết luận tổng thu nhập từ lao động tăng không?",
    ),
    p(
      "No: 15 lies below the equilibrium wage of 16. An observed increase in hourly pay also does not settle total earnings. You need paid hours, employment, and worker coverage under a credible comparison.",
      "Không: 15 thấp hơn lương cân bằng 16. Việc lương theo giờ tăng cũng chưa cho biết tổng thu nhập. Cần biết số giờ được trả lương, số người có việc và nhóm chịu tác động, cùng một mốc so sánh đáng tin cậy.",
    ),
    book(
      "§14.2",
      "14-2-wages-and-employment-in-an-imperfectly-competitive-labor-market",
      p(
        "Read monopsony as a contrast to the competitive wage-floor example, not as a claim that every floor increases employment.",
        "Đọc về độc quyền mua lao động để đối chiếu với ví dụ cạnh tranh, không suy ra mọi mức lương tối thiểu đều làm tăng việc làm.",
      ),
    ),
  ),
} as const;
