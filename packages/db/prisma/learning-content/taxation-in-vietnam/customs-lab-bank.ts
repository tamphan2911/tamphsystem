import { createHash } from "node:crypto";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p, taxCourseId, type Text } from "./sources";

const poolKey = `${taxCourseId}-customs`;
const exact = p(
  "Enter only the number in million VND (up to two decimals).",
  "Chỉ nhập số theo đơn vị triệu đồng (tối đa hai chữ số thập phân).",
);
const choice = [
  {
    prompt: p(
      "For CIP, the seller hands the container to the first carrier at the agreed origin depot. Damage occurs before vessel loading, after handover. Who normally bears risk between seller and buyer, and who remains responsible for contracting main carriage and insurance?",
      "Theo CIP, bên bán giao container cho người chuyên chở đầu tiên tại bãi đi đã thỏa thuận. Hàng hỏng sau khi giao nhưng trước khi lên tàu. Giữa hai bên, ai thường chịu rủi ro và ai vẫn phải thu xếp cước chính và bảo hiểm?",
    ),
    right: [
      p(
        "Buyer bears risk; seller still contracts carriage and insurance.",
        "Bên mua chịu rủi ro; bên bán vẫn thu xếp cước và bảo hiểm.",
      ),
    ],
    wrong: [
      p(
        "Seller bears risk until arrival because it pays freight.",
        "Bên bán chịu rủi ro đến nơi vì trả cước.",
      ),
      p(
        "Buyer bears risk and must now contract both.",
        "Bên mua chịu rủi ro và từ đó phải thu xếp cả hai.",
      ),
      p(
        "CIP only transfers risk after unloading at destination.",
        "CIP chỉ chuyển rủi ro sau dỡ hàng ở nơi đến.",
      ),
    ],
    difficulty: "MEDIUM",
  },
  {
    prompt: p(
      "A delivered machinery price already includes qualifying freight and insurance to the first import border and separately evidenced post-import installation that meets the deduction rules. A properly allocated buyer-supplied assist is not in the price. Which two adjustments are justified?",
      "Giá máy giao tận nơi đã gồm cước và bảo hiểm tới cửa khẩu nhập đầu tiên, cùng khoản lắp đặt sau nhập khẩu tách riêng, đủ điều kiện trừ. Khoản trợ giúp do người mua cung cấp đã phân bổ đúng nhưng chưa có trong giá. Chọn hai khoản điều chỉnh đúng.",
    ),
    right: [
      p(
        "Deduct the qualifying installation.",
        "Trừ khoản lắp đặt đủ điều kiện.",
      ),
      p("Add the allocated assist.", "Cộng khoản trợ giúp đã phân bổ."),
    ],
    wrong: [
      p(
        "Add the freight and insurance again.",
        "Cộng lại cước và bảo hiểm đã có.",
      ),
      p(
        "Subtract every charge paid by the seller.",
        "Trừ mọi chi phí bên bán trả.",
      ),
    ],
    difficulty: "MEDIUM",
  },
  {
    prompt: p(
      "A free replacement has no sale for export and shows USD 0 on a pro forma invoice. Admissible customs transaction values of identical imports exist. Which is the next method?",
      "Hàng thay thế miễn phí không có giao dịch bán để nhập khẩu, hóa đơn chiếu lệ ghi 0 USD. Có trị giá giao dịch được chấp nhận của hàng nhập giống hệt. Xét phương pháp nào tiếp theo?",
    ),
    right: [
      p(
        "Transaction value of identical imports.",
        "Trị giá giao dịch của hàng nhập giống hệt.",
      ),
    ],
    wrong: [
      p("Transaction value of zero.", "Trị giá giao dịch bằng 0."),
      p(
        "Fallback based purely on a reference price.",
        "Suy luận chỉ từ một giá tham chiếu.",
      ),
      p(
        "Computed value before testing identical goods.",
        "Trị giá tính toán trước khi xét hàng giống hệt.",
      ),
    ],
    difficulty: "MEDIUM",
  },
  {
    prompt: p(
      "A shipment initially pays MFN duty. Customs later accepts a timely RCEP claim, valid documentation and each substantive condition. Which two records or conclusions are correct?",
      "Lô hàng ban đầu nộp thuế MFN. Sau đó hải quan chấp nhận yêu cầu RCEP nộp đúng hạn, chứng từ hợp lệ và đủ điều kiện nội dung. Chọn hai kết luận hoặc cách lập hồ sơ đúng.",
    ),
    right: [
      p(
        "Use overpaid-duty handling for the difference after reassessment.",
        "Xử lý chênh lệch sau xác định lại theo diện nộp thừa.",
      ),
      p(
        "Keep evidence of the original and revised assessments and preserve the origin file.",
        "Lưu chứng từ tính thuế ban đầu, xác định lại và hồ sơ xuất xứ.",
      ),
    ],
    wrong: [
      p(
        "Describe it as a refund because the same goods were physically re-exported.",
        "Ghi đây là hoàn thuế do chính hàng đó đã tái xuất.",
      ),
      p(
        "Submit a second export-production claim for the same duty without reconciling it.",
        "Xin hoàn lần hai theo diện sản xuất xuất khẩu cho cùng khoản mà không đối chiếu.",
      ),
    ],
    difficulty: "MEDIUM",
  },
  {
    prompt: p(
      "A duly documented exporter re-exports some unopened imported units itself and keeps export-manufactured goods from another input shipment in finished stock. Duty was paid on both imports. Which conclusion follows on these facts?",
      "Doanh nghiệp tự tái xuất một số hàng nhập chưa mở, đủ hồ sơ, và còn tồn thành phẩm dùng nguyên liệu nhập từ lô khác. Cả hai lô nhập đã nộp thuế. Kết luận nào đúng theo dữ kiện?",
    ),
    right: [
      p(
        "Test the same-goods re-export refund for the unopened units; finished stock is not actual export.",
        "Xét hoàn do tái xuất chính hàng nhập cho phần chưa mở; thành phẩm còn tồn không phải hàng thực xuất.",
      ),
    ],
    wrong: [
      p(
        "Apply the production refund to all finished stock immediately.",
        "Hoàn theo diện sản xuất xuất khẩu ngay cho toàn bộ thành phẩm tồn.",
      ),
      p(
        "Both lots automatically qualify for a full refund.",
        "Cả hai lô tự được hoàn toàn bộ.",
      ),
      p(
        "Treat both events as a late origin filing.",
        "Coi cả hai sự kiện là nộp muộn chứng từ xuất xứ.",
      ),
    ],
    difficulty: "HARD",
  },
  {
    prompt: p(
      "An export-production lot came in duty exempt. Of 1,000 kg, 600 kg is documented in actual exports, 150 kg is properly declared for diversion to local use, and the rest remains raw stock for export production. The new declaration establishes 100,000 VND/kg and an assumed 8% duty. Which duty schedule is correct?",
      "Một lô nhập miễn thuế để sản xuất xuất khẩu có 1.000 kg. Hồ sơ xác nhận 600 kg đã dùng cho hàng thực xuất, 150 kg đã khai chuyển tiêu thụ nội địa đúng thủ tục, phần còn lại tồn nguyên liệu để sản xuất xuất khẩu. Tờ khai mới xác định giá 100.000 đồng/kg và thuế suất giả định 8%. Cách xử lý thuế nào đúng?",
    ),
    right: [
      p(
        "1.2 million VND duty on the diverted portion; keep the other 250 kg as raw inventory.",
        "Thuế 1,2 triệu đồng cho phần chuyển nội địa; theo dõi 250 kg còn lại là tồn nguyên liệu.",
      ),
    ],
    wrong: [
      p(
        "3.2 million VND duty on both the stock and the diversion.",
        "Thuế 3,2 triệu đồng trên cả phần tồn và phần chuyển nội địa.",
      ),
      p(
        "Zero duty on the diverted goods because the original import was exempt.",
        "Phần chuyển nội địa không nộp thuế do lần nhập ban đầu được miễn.",
      ),
      p(
        "A 4.8 million VND cash refund of exempt duty for the exported portion.",
        "Được hoàn 4,8 triệu đồng cho khoản thuế đã miễn của phần xuất khẩu.",
      ),
    ],
    difficulty: "HARD",
  },
] as const;

export function customsLabQuestions(
  sessionId: string,
  keys: readonly string[],
): BankQuestion[] {
  if (!keys.includes("customs")) return [];
  const id = (tag: string) =>
    createHash("sha256")
      .update(`${sessionId}:${poolKey}:clinic-v5:${tag}`)
      .digest("hex")
      .slice(0, 32);
  const variant = sessionId.endsWith("-midterm")
    ? 1
    : sessionId.endsWith("-final")
      ? 2
      : 0;
  const domesticInput = 120 + 20 * variant;
  const paid = 36 + 6 * variant;
  const amount = 400 + 100 * variant;
  const values: readonly [Text, number][] = [
    [
      p(
        `An import's value is ${amount} million VND. MFN 8% was paid. A valid late FTA proof is accepted and the exercise rate becomes 3%. No other duty applies. What was the duty overpayment? ${exact[0]}`,
        `Trị giá nhập là ${amount} triệu đồng. Đã nộp MFN 8%. Hải quan chấp nhận bổ sung chứng từ FTA hợp lệ và áp mức giả định 3%. Không có thuế nhập khẩu bổ sung. Thuế nộp thừa bao nhiêu? ${exact[1]}`,
      ),
      amount * 0.05,
    ],
    [
      p(
        `By proportion of value under Article 36(4), calculate the duty refund in December 2026. The entire paid-duty input made two products. One type is fully exported with a customs value of ${domesticInput * 7} million including domestic inputs of ${domesticInput} million; the other sells locally for ${domesticInput * 3} million. Duty paid on the input was ${paid} million and all legal conditions are met. ${exact[0]}`,
        `Tính hoàn thuế tháng 12/2026 theo tỷ trọng trị giá tại khoản 4 Điều 36. Toàn bộ nguyên liệu đã nộp thuế tạo ra hai loại sản phẩm. Một loại xuất hết, trị giá tính thuế ${domesticInput * 7} triệu gồm ${domesticInput} triệu nguyên liệu mua trong nước; loại kia bán nội địa ${domesticInput * 3} triệu. Thuế đã nộp cho nguyên liệu là ${paid} triệu, đủ điều kiện pháp lý. ${exact[1]}`,
      ),
      (paid * 2) / 3,
    ],
    [
      p(
        `A uniform 1,000 kg lot bore ${paid} million VND of duty. An accepted origin correction already returned ${12 + 2 * variant} million. For a later export-production claim, 600 kg was actually used in eligible exports and no other lot qualifies. What additional duty can be recovered? ${exact[0]}`,
        `Lô đồng nhất 1.000 kg đã nộp ${paid} triệu đồng tiền thuế. Điều chỉnh xuất xứ được chấp nhận, đã xử lý ${12 + 2 * variant} triệu. Với hồ sơ hoàn do sản xuất xuất khẩu nộp sau, 600 kg đã thực dùng cho hàng thực xuất đủ điều kiện và không có lô khác. Có thể thu hồi thêm bao nhiêu? ${exact[1]}`,
      ),
      (paid - 12 - 2 * variant) * 0.6,
    ],
  ];
  return [
    {
      id: id("origin-true-false"),
      poolKey,
      kind: "TRUE_FALSE",
      difficulty: "EASY",
      prompt:
        "A shipping invoice issued in an FTA member country is enough by itself to prove preferential origin for the goods.",
      promptVi:
        "Chỉ cần hóa đơn của bên gửi hàng tại một nước thành viên FTA là đủ chứng minh hàng có xuất xứ ưu đãi.",
      definition: { options: ["True", "False"], correct: [1] },
      definitionVi: { options: ["Đúng", "Sai"], correct: [1] },
    },
    ...choice.map(
      ({ prompt, right, wrong, difficulty }, index): BankQuestion => {
        const ordered = [
          ...right.map((value) => ({ value, correct: true })),
          ...wrong.map((value) => ({ value, correct: false })),
        ];
        const offset = (index + variant + 1) % ordered.length;
        const options = [...ordered.slice(offset), ...ordered.slice(0, offset)];
        const correct = options.flatMap((item, i) => (item.correct ? [i] : []));
        return {
          id: id(`choice-${index}`),
          poolKey,
          kind: right.length > 1 ? "MULTIPLE_CHOICE" : "SINGLE_CHOICE",
          difficulty,
          prompt: prompt[0],
          promptVi: prompt[1],
          definition: {
            options: options.map(({ value }) => value[0]),
            correct,
          },
          definitionVi: {
            options: options.map(({ value }) => value[1]),
            correct,
          },
        };
      },
    ),
    ...values.map(([prompt, result], index): BankQuestion => {
      const accepted = [Number(result.toFixed(2)).toString()].flatMap((x) => [
        x,
        x.replace(".", ","),
      ]);
      return {
        id: id(`amount-${index}`),
        poolKey,
        kind: "SHORT_ANSWER",
        difficulty: "HARD",
        prompt: prompt[0],
        promptVi: prompt[1],
        definition: { grading: "exact", accepted: [...new Set(accepted)] },
        definitionVi: { grading: "exact", accepted: [...new Set(accepted)] },
      };
    }),
  ];
}
