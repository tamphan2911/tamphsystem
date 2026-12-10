import { crowdLesson, t } from "./model";

export const readingPlatformMatches = crowdLesson({
  key: "measure-compatible-matches-under-capacity",
  title: t(
    "Count feasible matches, not just available listings",
    "Đếm lượt ghép khả thi, không chỉ đếm dự án đang mở",
  ),
  concept: t(
    "Many public listings do not guarantee that a backer has a usable option. A listing must meet the backer's constraints, and an available slot cannot be assigned twice. A first-come sequence can also use a scarce option on someone who had another choice.",
    "Có nhiều dự án công khai chưa chắc người góp tìm được lựa chọn dùng được. Dự án phải đáp ứng điều kiện của người góp, và một suất không thể cấp hai lần. Nếu chỉ ghép theo thứ tự đến, có thể dùng mất một lựa chọn hiếm cho người vốn còn phương án khác.",
  ),
  method: t(
    "Foundry has two available single-kit offers and three eligible requests in one allocation window. U takes only a basic kit. V can accept either basic or travel. W takes only a travel kit. Both offers cost the same and payments are not collected during this allocation step. Treat the letters as request IDs and each kit as one slot.",
    "Trong một đợt phân bổ, Foundry có hai bộ để giao, một bộ cơ bản và một bộ mang theo, cùng ba yêu cầu hợp lệ. U chỉ nhận bộ cơ bản, V nhận bộ nào cũng được, W chỉ nhận bộ mang theo. Hai bộ cùng giá; lúc ghép chưa thu tiền. Mỗi chữ là mã một yêu cầu và mỗi bộ chỉ có một suất.",
  ),
  worked: t(
    "| Assignment policy in this example | Assignments | Requests matched |\n| --- | --- | ---: |\n| V comes first and is given basic; U arrives next, then W | V → basic; W → travel; U waits | 2/3 |\n| Reserve slots for stricter eligibility first | U → basic; W → travel; V waits | 2/3 |\n\nBoth plans fill both slots and leave one request unmatched. The second does not magically increase capacity: it changes who gets served. State the goal and allocation rule before using the numbers to defend a policy.",
    "| Cách phân bổ trong bài | Ghép được ai? | Yêu cầu có suất |\n| --- | --- | ---: |\n| V đến trước và được cấp bộ cơ bản; sau đó U rồi W | V nhận bộ cơ bản, W nhận bộ mang theo, U chờ | 2/3 |\n| Ưu tiên nhóm ít lựa chọn hơn | U nhận bộ cơ bản, W nhận bộ mang theo, V chờ | 2/3 |\n\nCả hai cách cấp hết hai suất và để một yêu cầu phải chờ. Cách thứ hai không làm tăng số bộ, chỉ đổi người được phục vụ. Hãy nói rõ mục tiêu và quy tắc trước khi dùng kết quả để bảo vệ lựa chọn.",
  ),
  variationTitle: t(
    "A flexible request can block a feasible match",
    "Người có nhiều lựa chọn có thể vô tình chiếm mất suất",
  ),
  variation: t(
    "Remove W. If V takes basic first, U has no slot and travel goes unused: one of two requests is matched. Assign basic to U and travel to V to match both. This maximizes served requests in the small example. In real allocations, also account for waiting time and any agreed priority so maximizing count does not silently override the rules.",
    "Bỏ W. Nếu V lấy bộ cơ bản trước thì U không còn suất, còn bộ mang theo bị bỏ trống: chỉ ghép được một trong hai. Cấp bộ cơ bản cho U và bộ mang theo cho V thì cả hai đều có suất. Với ví dụ nhỏ, cách này ghép được nhiều nhất. Khi phân bổ thật, cần xét thời gian chờ và thứ tự ưu tiên đã công bố, không tự bỏ quy tắc chỉ để tăng số lượt ghép.",
  ),
  practice: [
    t(
      "Keep U, V and W. Add one more basic slot without adding a request. Give a feasible assignment that serves all three, then name one condition before counting three paid orders.",
      "Giữ U, V và W, thêm một suất bộ cơ bản nhưng không thêm yêu cầu. Ghép sao cho cả ba có suất, rồi nêu một điều kiện trước khi tính là ba đơn đã trả tiền.",
    ),
    t(
      "Give basic to U and V and travel to W. Every kit must be reserved only once, and each corresponding payment must settle before it counts as a paid order.",
      "Cấp bộ cơ bản cho U và V, bộ mang theo cho W. Mỗi bộ chỉ được giữ một lần và chỉ tính là đơn đã trả khi thanh toán tương ứng thành công.",
    ),
  ],
  check: [
    t(
      "With U and V only, which allocation serves both without exceeding capacity?",
      "Chỉ còn U và V. Cách nào cấp đủ cho cả hai mà không vượt số suất?",
    ),
    t("Basic to U and travel to V.", "Bộ cơ bản cho U, bộ mang theo cho V."),
    t("Basic to both U and V.", "Cấp cùng bộ cơ bản cho cả U và V."),
    t("Travel to U and basic to V.", "Bộ mang theo cho U và bộ cơ bản cho V."),
  ],
  minutes: 30,
});
