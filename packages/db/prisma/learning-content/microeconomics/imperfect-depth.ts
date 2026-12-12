import { t, visual, type ChapterReading } from "./textbook-visual-model";

export const imperfectDepth: Readonly<Record<string, ChapterReading>> = {
  "imperfect-textbook-differentiation-and-entry-v1": {
    theory: [
      [
        t(
          "Differentiation gives each firm its own demand",
          "Sản phẩm khác biệt tạo đường cầu riêng cho từng doanh nghiệp",
        ),
        t(
          "Monopolistic competition combines many sellers and relatively easy entry with differentiated products. Buyers may care about quality, location, style, service or brand, so one firm's product is an imperfect substitute for another's. Each firm faces downward-sloping demand: it can raise price and retain some buyers, but the availability of substitutes limits its markup. This differs from perfect competition, where the individual firm takes price as given, and from monopoly, where buyers lack close substitutes in the relevant market.",
          "Cạnh tranh độc quyền có nhiều người bán và tương đối dễ gia nhập, nhưng sản phẩm giữa các doanh nghiệp không giống hệt nhau. Người mua có thể quan tâm đến chất lượng, vị trí, kiểu dáng, dịch vụ hoặc thương hiệu. Vì vậy sản phẩm hãng này chỉ thay thế được một phần cho hãng khác. Cầu riêng của mỗi doanh nghiệp dốc xuống: tăng giá vẫn giữ được một số khách, nhưng nhiều lựa chọn thay thế làm doanh nghiệp khó nâng giá quá cao so với chi phí cận biên. Trong cạnh tranh hoàn hảo, từng doanh nghiệp chấp nhận giá; còn trong độc quyền, người mua thiếu hàng thay thế gần trong thị trường đang xét.",
        ),
      ],
      [
        t(
          "Entry changes the demand facing an incumbent",
          "Gia nhập làm đổi cầu đối với doanh nghiệp hiện có",
        ),
        t(
          "In the short run, a firm chooses quantity with MR and MC, reads price from its own demand, and may earn a profit or incur a loss. Profit attracts entrants if entry is relatively easy. New varieties can draw customers away from incumbents and make their remaining demand more responsive to price. Losses can prompt exit, which can leave each remaining seller with more customers. The mechanism changes the individual firm's demand; it is not the same as holding firm demand fixed and drawing an additional firm supply curve.",
          "Trong ngắn hạn, doanh nghiệp dựa vào MR và MC để chọn sản lượng, đọc giá từ đường cầu riêng rồi có thể lãi hoặc lỗ. Nếu tương đối dễ gia nhập, có lãi sẽ thu hút doanh nghiệp mới. Lựa chọn mới có thể kéo bớt khách của doanh nghiệp cũ và khiến số khách còn lại nhạy hơn với giá. Nếu thua lỗ khiến một số doanh nghiệp rút lui, mỗi doanh nghiệp còn lại có thể có thêm khách. Cơ chế này làm đổi đường cầu riêng của doanh nghiệp; không thể giữ nguyên đường cầu đó rồi chỉ vẽ thêm một đường cung của đối thủ.",
        ),
      ],
      [
        t(
          "Zero economic profit can coexist with a markup",
          "Lợi nhuận kinh tế bằng 0 dù giá vẫn cao hơn MC",
        ),
        t(
          "In the standard smooth, symmetric free-entry model, long-run demand is tangent to ATC at the chosen output. If demand lay above ATC at some feasible quantity, positive profit would still be possible. At tangency, price equals ATC, while MR still equals MC and lies below price. With a U-shaped ATC and downward-sloping demand, the firm is on the declining part of ATC, to the left of its minimum. This is called excess capacity in the model. It does not by itself show that eliminating product variety would improve welfare; buyers may value having different products.",
          "Trong mô hình chuẩn có các đường trơn, doanh nghiệp tương tự nhau và tự do gia nhập, đường cầu tiếp xúc ATC tại lượng được chọn trong dài hạn. Nếu tại một mức lượng khả thi mà giá trên đường cầu còn cao hơn ATC, doanh nghiệp vẫn có thể có lợi nhuận kinh tế dương. Ở tiếp điểm, giá bằng ATC, còn MR bằng MC và thấp hơn giá. Khi ATC hình chữ U và cầu dốc xuống, sản lượng nằm ở nhánh ATC đang giảm, bên trái điểm có ATC thấp nhất. Mô hình gọi đó là công suất dư thừa. Điều này không tự chứng minh giảm số loại sản phẩm sẽ làm phúc lợi tăng, vì người mua có thể coi trọng sự đa dạng.",
        ),
      ],
    ],
    illustration: t(
      `Compare the two long-run benchmarks. Read the price–ATC comparison first, then the price–MC comparison.\n\n${visual("differentiated-entry")}`,
      `So hai mốc dài hạn. Trước hết đọc phép so giá với ATC, sau đó mới so giá với MC.\n\n${visual("differentiated-entry")}`,
    ),
    practice: [
      t(
        "At a firm's chosen output, P = ATC = 14 and MC = 10. Someone argues that the markup of 4 proves entry is blocked. What conclusion is justified?",
        "Tại sản lượng doanh nghiệp chọn, P = ATC = 14 và MC = 10. Có ý kiến cho rằng giá cao hơn MC 4 đơn vị chứng tỏ đối thủ không thể gia nhập. Kết luận nào có cơ sở?",
      ),
      t(
        "Economic profit is zero because price equals ATC. A positive markup is consistent with downward-sloping firm demand; it does not on its own establish an entry barrier.",
        "Lợi nhuận kinh tế bằng 0 vì giá bằng ATC. Chênh lệch dương giữa giá và MC phù hợp với đường cầu riêng dốc xuống; chỉ dựa vào đó không thể kết luận có rào cản gia nhập.",
      ),
    ],
  },
  "imperfect-textbook-best-responses-v1": {
    theory: [
      [
        t(
          "How strategic interdependence changes the question",
          "Vì sao phải tính đến quyết định của đối thủ?",
        ),
        t(
          "In oligopoly, a small number of firms account for enough activity that one firm's decision materially changes the other firms' payoffs. Specify the players, feasible strategies, timing, and payoff for each combination. A payoff can represent profit, but it must have a clear unit and a fixed reference period. An outcome is the joint combination of choices, not a strategy of one firm. A simultaneous-move payoff matrix does not by itself describe repeated interactions or a situation in which one firm moves first.",
          "Trong độc quyền nhóm, một số ít doanh nghiệp chiếm phần hoạt động đủ lớn để quyết định của một bên làm thay đổi kết quả của các bên còn lại. Hãy nêu ai ra quyết định, các phương án khả thi, thứ tự ra quyết định và kết quả ở mỗi tổ hợp. Nếu dùng lợi nhuận để đo kết quả, phải ghi rõ đơn vị và kỳ tính. Một kết cục là tổ hợp lựa chọn của các bên, không phải chiến lược của riêng một doanh nghiệp. Bảng cho tình huống ra quyết định đồng thời không tự mô tả tình huống lặp lại hoặc trường hợp một bên đi trước.",
        ),
      ],
      [
        t(
          "Compare one player's alternatives at a time",
          "Giữ nguyên lựa chọn đối thủ khi so phương án của một bên",
        ),
        t(
          "A best response maximizes a player's payoff given the other player's choice. For the row firm, hold the column fixed and compare first numbers down that column. For the column firm, hold the row fixed and compare second numbers across the row. Mark ties as multiple best responses. A dominant strategy is a best response to every rival choice; to establish strict dominance, the same strategy must strictly outperform the other strategies in every comparison.",
          "Phản ứng tối ưu là phương án đem lại kết quả cao nhất cho một bên khi giữ nguyên lựa chọn bên kia. Với doanh nghiệp hàng, cố định cột rồi so các số thứ nhất theo chiều dọc. Với doanh nghiệp cột, cố định hàng rồi so các số thứ hai theo chiều ngang. Nếu kết quả bằng nhau, đánh dấu tất cả phương án tốt nhất. Chiến lược trội là phản ứng tối ưu trước mọi lựa chọn của đối thủ. Nếu nói trội nghiêm ngặt thì chiến lược đó phải cho kết quả cao hơn hẳn các phương án khác trong mọi phép so.",
        ),
      ],
      [
        t(
          "Nash equilibrium is mutual best response",
          "Cân bằng Nash là khi hai bên đều đang phản ứng tối ưu",
        ),
        t(
          "A Nash equilibrium in pure strategies is a cell where neither player can improve by changing alone. Mark both players' best responses, then look for all cells marked for both. There can be one, several, or no pure-strategy equilibrium; failure to find a marked cell does not rule out mixed strategies. Nash stability is separate from joint gains: both firms may prefer another cell yet each have an incentive to depart from that cell on its own. A stylized matrix is a prediction conditional on its payoffs and timing, not evidence that real firms made an agreement.",
          "Cân bằng Nash theo chiến lược thuần là ô mà không bên nào có thể cải thiện kết quả nếu chỉ mình đổi phương án. Đánh dấu phản ứng tối ưu của từng bên rồi tìm tất cả ô có cả hai dấu. Có thể có một, nhiều hoặc không có cân bằng thuần; không tìm được ô phù hợp chưa loại trừ cân bằng theo chiến lược hỗn hợp. Tính ổn định theo Nash khác với lợi ích chung: cả hai có thể thích một ô khác hơn, nhưng đứng ở ô đó thì mỗi bên lại có động cơ tự đổi lựa chọn. Bảng giả định chỉ cho dự đoán theo kết quả và trình tự đã nêu, không phải chứng cứ doanh nghiệp ngoài thực tế có thỏa thuận.",
        ),
      ],
    ],
    illustration: t(
      `Each firm chooses a small or large capacity commitment once. Payoffs are abstract profit units for the same period. Derive each best response without adding the two payoffs.\n\n${visual("oligopoly-payoffs")}`,
      `Mỗi doanh nghiệp một lần chọn mức công suất nhỏ hoặc lớn. Hai số trong ô là lợi nhuận giả định của hai doanh nghiệp trong cùng kỳ. Tìm phản ứng tối ưu từng bên mà không cộng hai số.\n\n${visual("oligopoly-payoffs")}`,
    ),
    practice: [
      t(
        "Start with both firms choosing small. Can either improve alone? Then find the Nash cell and explain why it need not be jointly best.",
        "Bắt đầu khi cả hai chọn công suất nhỏ. Có bên nào tự đổi mà có lợi hơn không? Sau đó tìm ô Nash và giải thích vì sao ô đó không nhất thiết tốt nhất cho cả hai.",
      ),
      t(
        "Either firm could switch to large and raise its own payoff from 4 to 6. Against large, switching from small to large raises one's payoff from 0 to 2. Both choosing large is the unique Nash cell. Both would receive 4 instead of 2 if both chose small, but that cell is not stable to unilateral changes.",
        "Một trong hai bên đều có thể chuyển sang công suất lớn và tăng lợi nhuận từ 4 lên 6. Khi đối thủ đã chọn lớn, đổi từ nhỏ sang lớn giúp tăng lợi nhuận từ 0 lên 2. Cả hai chọn lớn là ô Nash duy nhất. Cả hai sẽ được 4 thay vì 2 nếu cùng chọn nhỏ, nhưng ô đó không đứng vững khi một bên có thể tự đổi.",
      ),
    ],
  },
};
