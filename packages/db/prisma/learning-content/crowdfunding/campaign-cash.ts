import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";

const t = (en: string, vi: string) => [en, vi] as const;
const source = "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_2";

export function campaignCash({
  pledged,
  failed,
  feePercent,
  rewards,
  unitCost,
  fixedCost,
}: {
  pledged: number;
  failed: number;
  feePercent: number;
  rewards: number;
  unitCost: number;
  fixedCost: number;
}) {
  const collected = pledged - failed;
  const fees = (collected * feePercent) / 100;
  const fulfillment = rewards * unitCost + fixedCost;
  return { collected, fees, fulfillment, cash: collected - fees - fulfillment };
}

export const campaignExample = {
  pledged: 120,
  failed: 6,
  feePercent: 5,
  rewards: 120,
  unitCost: 0.65,
  fixedCost: 35,
};

export const readingCampaignCash = note(
  "separate-a-campaigns-funding-goal-from-fulfillment-cash",
  t(
    "A funded campaign can still be short of cash",
    "Chiến dịch đạt mục tiêu vẫn có thể thiếu tiền thực hiện",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: t(
          "In reward crowdfunding, a pledge may secure a product or perk rather than a share of the business. The platform's funding rule determines whether it tries to collect, not whether the organizer can afford to deliver. Track the displayed pledge total, settled cash, fees and fulfillment costs separately.",
          "Khi gọi vốn nhận phần thưởng, người ủng hộ có thể nhận sản phẩm hoặc quyền lợi thay vì cổ phần. Quy tắc của nền tảng quyết định có thu tiền hay không, chứ không bảo đảm người tổ chức đủ tiền giao sản phẩm. Hãy tách tổng cam kết hiển thị, tiền thực thu, phí và chi phí thực hiện.",
        )[lang],
        method: t(
          "A fictional workshop runs a campaign to produce a set of repair tools. Its platform checks a 100 million VND goal against pledges at the deadline. The pledge total is 120 million; 6 million cannot be collected afterward. The fee is 5% of cash collected. The organizer owes 120 reward kits at 0.65 million per kit and has 35 million in tooling and packaging setup costs. Assume those 120 commitments remain after collection; do not infer kit counts from the failed amount. Ignore taxes and later refunds in this case.",
          "Một xưởng giả định mở chiến dịch làm bộ dụng cụ sửa chữa. Đến hạn, nền tảng so tổng tiền cam kết với mục tiêu 100 triệu đồng. Có 120 triệu cam kết, nhưng sau đó không thu được 6 triệu. Phí bằng 5% tiền thực thu. Xưởng phải giao 120 bộ, mỗi bộ tốn 0,65 triệu; chi phí làm khuôn và chuẩn bị đóng gói là 35 triệu. Giả sử sau khi thu tiền vẫn phải giao đủ 120 bộ, không suy số bộ từ khoản thu thất bại. Bài này chưa tính thuế và hoàn tiền về sau.",
        )[lang],
        worked: t(
          "| Step | Million VND | Result |\n| --- | ---: | --- |\n| Goal check | 120 against 100 | Goal met at platform cutoff |\n| Successful collection | 120 − 6 = 114 | Gross cash collected |\n| Platform fee | 114 × 5% = 5.7 | Deduct from collections |\n| Delivery budget | 120 × 0.65 + 35 = 113 | Total to fulfill the promise |\n| Cash remaining | 114 − 5.7 − 113 = −4.7 | Shortfall |\n\nThe displayed funding total is 20 million above the goal, yet the workshop is 4.7 million short. It should close the budget gap before committing to production. The 5.7 million fee uses the settled base, not the displayed pledges.",
          "| Bước | Triệu đồng | Kết quả |\n| --- | ---: | --- |\n| So mục tiêu | 120 so với 100 | Đạt ở thời điểm chốt |\n| Thu thành công | 120 − 6 = 114 | Tiền thực thu trước phí |\n| Phí nền tảng | 114 × 5% = 5,7 | Trừ khỏi tiền thực thu |\n| Chi phí giao bộ dụng cụ | 120 × 0,65 + 35 = 113 | Tổng chi để thực hiện cam kết |\n| Tiền còn lại | 114 − 5,7 − 113 = −4,7 | Thiếu hụt |\n\nSố tiền hiển thị vượt mục tiêu 20 triệu, nhưng xưởng vẫn thiếu 4,7 triệu. Cần bù khoản thiếu trước khi cam kết sản xuất. Phí 5,7 triệu tính trên tiền thực thu, không phải tổng tiền cam kết.",
        )[lang],
        variationHeading: t(
          "Different funding rules change collection, not the cost of each reward",
          "Đổi quy tắc thu tiền không làm giảm chi phí mỗi phần thưởng",
        ),
        variation: t(
          "If pledges finish at 95 million against the same 100 million goal, the all-or-nothing contract in this exercise does not collect. A keep-it-all contract could collect successful payments, but delivering every funded reward may still be uneconomic. Read the terms before interpreting the platform's badge. Platforms do not all apply the same formula to failed payments.",
          "Nếu chốt được 95 triệu cam kết với mục tiêu 100 triệu, phương án chỉ thu khi đạt mục tiêu trong bài sẽ không thu tiền. Phương án được giữ khoản đã huy động có thể thu các khoản thanh toán thành công, nhưng giao đủ phần thưởng vẫn có thể không đủ chi phí. Đọc điều khoản trước khi diễn giải nhãn của nền tảng. Các nền tảng không nhất thiết xử lý khoản thu thất bại giống nhau.",
        )[lang],
        practice: [
          t(
            "Keep the 120 million pledged, the 6 million failed, and the same reward commitments. The fee is negotiated to 3%. Does the workshop now break even? State which numbers do not change.",
            "Giữ 120 triệu cam kết, 6 triệu không thu được và số bộ phải giao. Thương lượng phí xuống 3%. Xưởng đã hòa vốn chưa? Nêu các số không đổi.",
          ),
          t(
            "The goal result, 114 million collected, and 113 million delivery budget stay fixed. The fee becomes 3.42 million, so the shortfall falls to 2.42 million. The campaign still cannot cover its stated budget.",
            "Kết quả đạt mục tiêu, 114 triệu tiền thực thu và 113 triệu chi phí đều giữ nguyên. Phí còn 3,42 triệu, nên số tiền thiếu giảm còn 2,42 triệu. Chiến dịch vẫn chưa đủ bù chi phí đã nêu.",
          ),
        ],
        further: t(
          `[Source](${source}): Read the comparison of all-or-nothing and keep-it-all funding in Shneor's chapter. Identify what triggers collection and leave the workshop's numbers as a separate calculation.`,
          `[Source](${source}): Đọc phần Shneor so sánh phương án chỉ thu khi đạt mục tiêu với phương án được giữ khoản đã huy động (tiếng Anh). Xác định điều kiện thu tiền; sau đó tính riêng trường hợp của xưởng.`,
        )[lang],
      },
      lang,
    ),
  ),
  t(
    "Which statement can be true when a reward campaign reaches its advertised target?",
    "Điều nào vẫn có thể xảy ra khi chiến dịch nhận phần thưởng đạt mục tiêu công bố?",
  ),
  [
    t(
      "Cash after fees can still be lower than fulfillment costs.",
      "Tiền thực thu sau phí vẫn có thể thấp hơn chi phí thực hiện.",
    ),
    t(
      "Every pledged payment must have settled.",
      "Mọi khoản đã cam kết chắc chắn thu được.",
    ),
    t(
      "Every backer has acquired equity in the organizer.",
      "Mọi người ủng hộ đều đã mua cổ phần của bên tổ chức.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
