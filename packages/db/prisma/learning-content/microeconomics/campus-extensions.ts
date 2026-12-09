import { note } from "../economics-sessions";

export const externalCost = note(
  "external-cost",
  [
    "Include the cost borne by people outside the sale",
    "Tính cả chi phí mà người ngoài giao dịch phải chịu",
  ],
  [
    "## The spillover\n\nEach takeaway lunch creates packaging waste. Assume the stall's marginal cost is 12 thousand VND per meal. Cleaning up each additional package costs the campus another 3 thousand VND, paid out of a budget not linked to sales. Marginal social cost counts the cost to both the stall and the campus: 12 + 3 = 15 thousand VND per meal.\n\n## Test the last meal sold\n\nA buyer values an extra meal at 14 thousand VND. The trade can be worthwhile for the buyer and seller because 14 exceeds the stall's private marginal cost of 12. But it lowers total surplus by 1 thousand VND once cleanup is included: 14 − 15 = −1.\n\n## Change the cleanup cost\n\nIf reusable packaging brings the extra cleanup cost down to 1, social marginal cost falls to 13. The same meal now adds 1 to total surplus. The policy argument turns on the additional cleanup cost, not the entire campus maintenance budget. Separate the estimated resource cost from transfers such as a fee paid to the campus.",
    "## Chi phí ảnh hưởng đến bên thứ ba\n\nMỗi suất ăn mang đi tạo ra rác bao bì. Giả sử chi phí cận biên của quầy là 12 nghìn đồng mỗi suất. Trường phải chi thêm 3 nghìn để dọn mỗi bao bì tăng thêm; khoản này lấy từ ngân sách chung, không thu của người mua hay quầy. Chi phí cận biên xã hội tính cả hai phần: 12 + 3 = 15 nghìn đồng mỗi suất.\n\n## Xét suất ăn bán thêm\n\nMột khách sẵn lòng trả 14 nghìn cho một suất tăng thêm. Mua bán vẫn có thể có lợi cho hai bên vì 14 cao hơn chi phí riêng của quầy là 12. Nhưng nếu tính cả dọn rác, tổng thặng dư giảm 1 nghìn đồng: 14 − 15 = −1.\n\n## Thử thay chi phí dọn rác\n\nNếu dùng hộp tái sử dụng và mỗi suất chỉ làm phát sinh thêm 1 nghìn đồng tiền dọn rác, chi phí cận biên xã hội còn 13. Cùng suất ăn đó giờ làm tổng thặng dư tăng 1 nghìn. Lập luận dựa vào khoản chi phát sinh vì suất ăn thêm, không dựa vào toàn bộ ngân sách vệ sinh. Phân biệt chi phí nguồn lực với khoản chuyển giao, chẳng hạn phí quầy nộp cho trường.",
  ],
  [
    "The stall pays 12 thousand VND per additional meal and campus cleanup adds 4 thousand. What marginal cost should be compared with the buyer's willingness to pay when evaluating total surplus?",
    "Quầy tốn thêm 12 nghìn đồng cho một suất, còn trường tốn thêm 4 nghìn dọn rác. Khi xét tổng thặng dư, nên so mức sẵn lòng trả của khách với chi phí cận biên nào?",
  ],
  [
    ["16 thousand VND per meal", "16 nghìn đồng mỗi suất"],
    ["12 thousand VND per meal", "12 nghìn đồng mỗi suất"],
    ["4 thousand VND per meal", "4 nghìn đồng mỗi suất"],
  ],
  { workshop: true, minutes: 14 },
);

export const sourceEvaluation = note(
  "source-guide",
  [
    "Check what a policy claim can establish",
    "Kiểm tra một nhận định về chính sách có đủ căn cứ không",
  ],
  [
    "## Compare like with like\n\nA news story reports that a meal subsidy raised canteen sales from 40 to 56 per day. During the same week, exams began and a rival stall closed. The before–after difference is 16 meals per day; it does not show that the subsidy caused all 16.\n\n## What would you measure?\n\nCompare days with similar student traffic, record operating hours and competitor availability, and look for a comparable canteen without the subsidy. A useful comparison still needs a reason to believe sales would otherwise have changed similarly.\n\n## Use the textbook to check your model\n\nRead Chapters 2–3 for the budget and market models, Chapter 5 for price responsiveness, Chapters 6–10 for consumer and firm choices, and Chapter 14 for labor. Use the assigned excerpts when you are working on the matching concept. In the library, the Vietnamese translations of Mankiw and the textbook edited by Nguyễn Văn Luân offer alternative terminology.",
    "## So những tình huống có thể đối chiếu\n\nMột bản tin cho biết sau trợ cấp, căng tin bán từ 40 lên 56 suất mỗi ngày. Cùng tuần đó, trường bắt đầu kỳ thi và một quầy cạnh tranh nghỉ bán. Chênh lệch trước và sau là 16 suất mỗi ngày, nhưng chưa thể quy cả 16 suất cho trợ cấp.\n\n## Cần đo thêm gì?\n\nSo những ngày có lượng sinh viên tương đương, ghi giờ mở cửa và các quầy cạnh tranh còn hoạt động. Tìm một căng tin tương tự không nhận trợ cấp. Muốn dùng nơi đó để đối chiếu, vẫn cần lý do để tin rằng nếu không có chính sách, doanh số hai nơi sẽ biến động tương tự.\n\n## Dùng giáo trình để đối chiếu mô hình\n\nXem chương 2–3 về ngân sách và cân bằng thị trường; chương 5 về mức độ phản ứng với giá; chương 6–10 về lựa chọn của người mua và doanh nghiệp; chương 14 về lao động. Mở trích đoạn ở đúng bài đang học. Có thể tra thêm cách dùng thuật ngữ trong bản tiếng Việt của Mankiw và giáo trình do Nguyễn Văn Luân chủ biên tại thư viện.",
  ],
  [
    "What would make the effect of the subsidy more credible?",
    "Để kết luận về tác động của trợ cấp thuyết phục hơn, cần bổ sung gì?",
  ],
  [
    [
      "Sales and conditions at a comparable canteen without the subsidy.",
      "Doanh số và điều kiện kinh doanh của một căng tin tương tự không có trợ cấp.",
    ],
    [
      "Only the percentage sales increase at the treated canteen.",
      "Chỉ phần trăm doanh số tăng ở căng tin nhận trợ cấp.",
    ],
    [
      "A longer calculation of the same two numbers.",
      "Một phép tính dài hơn với đúng hai con số đó.",
    ],
  ],
  { minutes: 12 },
);
