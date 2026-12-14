import { administration, reconciliation } from "./compliance";
import { excise } from "./consumption";
import { taxFigure } from "./exam-figures";
import { examLaw as law, sourceLink } from "./exam-sources";
import { cit } from "./income";
import { panels, type Unit } from "./lesson";
import { p } from "./sources";
import { paragraphs as ps, vatRule } from "./vat-rules";

const [invoiceTiming, filingTiming] = administration.topics;
export const administrationExam: Unit = {
  ...administration,
  topics: [
    invoiceTiming,
    {
      ...filingTiming,
      method: ps(
        filingTiming.method,
        panels(
          [
            p("Document", "Chứng từ"),
            p(
              "What it proves and what it does not",
              "Nội dung chứng minh và giới hạn",
            ),
          ],
          [
            [
              p(
                "Customs declaration and import receipts",
                "Tờ khai hải quan và chứng từ nộp thuế nhập",
              ),
              p(
                "Trace the obligation, date and principal by tax. A bank receipt alone cannot split a generic debit into duty, SCT and VAT.",
                "Xác định nghĩa vụ, ngày và số gốc theo từng sắc thuế. Sao kê ghi một khoản trừ tiền chung không tự tách được thuế nhập, TTĐB và GTGT.",
              ),
            ],
            [
              p("Late-payment notice", "Thông báo tiền chậm nộp"),
              p(
                "Match overdue principal and chargeable days. Split the time calculation when principal changes.",
                "Đối chiếu tiền gốc quá hạn và số ngày phải tính. Tách khoảng thời gian khi số tiền gốc thay đổi.",
              ),
            ],
            [
              p(
                "Administrative penalty decision",
                "Quyết định xử phạt hành chính",
              ),
              p(
                "Track separately from both tax and late-payment charge; route a non-deductible penalty to the CIT reconciliation.",
                "Theo dõi riêng với thuế gốc và tiền chậm nộp; đưa khoản phạt không được trừ vào bảng đối chiếu TNDN.",
              ),
            ],
            [
              p(
                "Refund decision and receipt",
                "Quyết định hoàn và chứng từ nhận tiền",
              ),
              p(
                "Tie cash to the originating period and prior receivable or cost. It does not authorize a new credit by itself.",
                "Đối chiếu tiền nhận với kỳ gốc và khoản phải thu hoặc chi phí đã ghi. Việc nhận tiền không tự tạo quyền khấu trừ mới.",
              ),
            ],
          ],
        ),
        law.cit,
      ),
    },
  ],
  workshop: {
    ...administration.workshop,
    task: ps(
      administration.workshop.task,
      p(
        "The bank also received 5 million for a separately approved VAT refund from an earlier period, already recognized as a receivable. Explain which file closes that balance and why it is not new input VAT.",
        "Ngân hàng còn báo có 5 triệu đồng tiền hoàn GTGT kỳ trước đã có quyết định và đã ghi phải thu. Nêu hồ sơ dùng để tất toán và vì sao đây không phải GTGT đầu vào mới.",
      ),
    ),
    answer: ps(
      administration.workshop.answer,
      p(
        "Reconcile the refund decision, original claim and receivable, and match the receipt to that balance. Do not put the 5 million into the current VAT deduction file or offset an unrelated obligation.",
        "Đối chiếu quyết định hoàn, hồ sơ đề nghị và khoản phải thu của kỳ gốc rồi gắn dòng báo có với khoản phải thu đó. Không đưa 5 triệu vào hồ sơ khấu trừ hiện tại hay tự bù trừ nghĩa vụ không liên quan.",
      ),
    ),
  },
};

const [scope, price] = excise.topics;
export const exciseExam: Unit = {
  ...excise,
  map: ps(
    excise.map,
    p(
      "Then distinguish importing taxable ingredients, manufacturing taxable products and selling them through an agent. The workshop contrasts excise refund on actual exports with input SCT deduction on domestic sales.",
      "Sau đó phân biệt nhập nguyên liệu chịu thuế, sản xuất thành phẩm chịu thuế và bán qua đại lý. Bài thực hành so sánh hoàn TTĐB đối với hàng thực xuất và khấu trừ TTĐB đầu vào đối với hàng bán trong nước.",
    ),
  ),
  topics: [
    scope,
    {
      ...price,
      concept: ps(
        price.concept,
        p(
          "For a producer using excise-taxed materials, tax paid at the border and tax calculated on domestic sales are separate amounts. For eligible inputs, trace SCT to taxable finished goods actually sold and apply the corresponding deduction; do not deduct amounts relating to unused material or unsold finished goods as if they had been sold. Another route refunds SCT on imported materials used for goods actually exported when the export refund conditions are met. It is not a second deduction for the same inputs.",
          "Với cơ sở sản xuất dùng nguyên liệu chịu TTĐB, số nộp ở khâu nhập và số tính khi bán trong nước là hai khoản riêng. Với nguyên liệu đủ điều kiện, truy TTĐB đến thành phẩm chịu thuế thực tế đã bán để tính khấu trừ tương ứng; không khấu trừ ngay phần nguyên liệu chưa sử dụng hoặc thành phẩm chưa bán như thể đã tiêu thụ. Trường hợp nguyên liệu nhập dùng cho hàng thực xuất có thể được hoàn TTĐB nếu đáp ứng điều kiện hoàn. Không dùng cùng phần nguyên liệu để vừa hoàn vừa khấu trừ.",
        ),
        law.sct,
        law.sctDecree,
      ),
      method: ps(
        price.method,
        p(
          "In a fixed-price commission agency, the producer determines the excise calculation from the prescribed selling price before deducting commission. Read the agent's sell-through report before applying that price. For a simple sale with 10% VAT and 35% SCT, remove VAT first (divide customer price by 1.10); then remove SCT (divide by 1.35 if there are no other components). Commission is analyzed separately as a selling expense, not as a discount from the SCT base.",
          "Với đại lý bán đúng giá hưởng hoa hồng, cơ sở sản xuất lấy giá bán do mình quy định trước khi trừ hoa hồng để xác định giá tính TTĐB. Đọc báo cáo lượng đã bán của đại lý trước khi áp giá. Nếu giá người mua trả đã gồm GTGT 10% và TTĐB 35%, trước hết chia 1,10 để loại GTGT; sau đó chia 1,35 để loại TTĐB nếu không có cấu phần khác. Xét hoa hồng riêng như chi phí bán hàng, không trừ khỏi giá tính TTĐB.",
        ),
        law.sctDecree,
      ),
    },
  ],
  workshop: {
    prompt: p(
      "A producer records 30 million VND of eligible SCT paid on a uniform 300 L imported lot. It uses 240 L to make product with matching litres; 120 L are actually exported, 90 L sold domestically and 30 L remain at the agent. The verified domestic selling price of the 90 L is 135 million before VAT, including SCT at the given 35%. No other tax components are in this price. The export refund and domestic input-deduction documentation are both complete; ignore any other inputs.",
      "Nhà sản xuất đã nộp 30 triệu đồng TTĐB đủ điều kiện trên lô nguyên liệu nhập 300 lít đồng nhất. Dùng 240 lít để sản xuất thành phẩm theo tỷ lệ lít tương ứng; 120 lít thực xuất, 90 lít bán trong nước, 30 lít còn tại đại lý. Giá bán đã xác minh của 90 lít là 135 triệu chưa GTGT, đã có TTĐB ở mức 35% theo bài. Giá không chứa thành phần thuế khác. Hồ sơ hoàn phần xuất khẩu và khấu trừ phần bán trong nước đầy đủ, không có đầu vào khác.",
    ),
    task: p(
      "Calculate the domestic SCT before and after deduction, the export SCT refund, and the amount tracked in the two stocks. Explain whether the agent's commission or the unsold litres reduce the sales tax base.",
      "Tính TTĐB bán trong nước trước và sau khấu trừ, số TTĐB được hoàn cho hàng xuất, và số thuế gắn với hai nhóm tồn. Giải thích hoa hồng hay số lít chưa bán có làm giảm giá tính thuế của hàng đã bán không.",
    ),
    answer: ps(
      p(
        "Domestic base 135 ÷ 1.35 = 100, SCT 35. The documented 90 L use accounts for 9 million of input SCT; pay 26 million on domestic sales. Export-linked refund is 12 million. Track 6 million with the 60 L unconsumed materials and 3 million with 30 L unsold finished inventory; 9 + 12 + 6 + 3 = 30. Commission is not subtracted from the prescribed price. The 30 L unsold are not included in the sale calculation, not a deduction from the price of the 90 L.",
        "Giá tính TTĐB trong nước 135 ÷ 1,35 = 100 triệu, TTĐB 35 triệu. Lượng 90 lít đã bán tương ứng 9 triệu đầu vào có chứng từ; còn nộp 26 triệu. Số hoàn gắn với 120 lít xuất là 12 triệu. Theo dõi 6 triệu cùng 60 lít nguyên liệu chưa dùng và 3 triệu cùng 30 lít thành phẩm chưa bán; 9 + 12 + 6 + 3 = 30. Không trừ hoa hồng khỏi giá quy định. Không tính 30 lít chưa bán vào doanh số, chứ không trừ khỏi giá bán của 90 lít.",
      ),
      law.sct,
      law.sctDecree,
    ),
  },
};

const [profit, relief] = cit.topics;
export const citExam: Unit = {
  ...cit,
  topics: [
    {
      ...profit,
      method: ps(
        profit.method,
        panels(
          [
            p("Ledger item", "Khoản ghi sổ"),
            p(
              "Check before deducting or adjusting",
              "Kiểm tra trước khi trừ hoặc điều chỉnh",
            ),
          ],
          [
            [
              p(
                "Materials, work in progress and finished stock",
                "Nguyên liệu, sản phẩm dở dang và thành phẩm",
              ),
              p(
                "Reconcile quantities before costing. Materials on hand and the cost of units unsold at year-end are not current cost of goods sold. Remove refunded or recoverable tax from the cost schedule on the facts; never count it there and as a separate benefit.",
                "Đối chiếu số lượng trước khi tính giá vốn. Nguyên liệu và thành phẩm còn tồn cuối năm không phải giá vốn hàng bán trong kỳ. Với thuế được hoàn hoặc khấu trừ, xử lý theo chứng từ ở bảng giá vốn; không vừa giữ trong giá vốn vừa tính thêm lợi ích thuế.",
              ),
            ],
            [
              p(
                "Payroll, supplies and director's device",
                "Lương, vật tư và thiết bị giám đốc sử dụng",
              ),
              p(
                "Test business use, entitlement and payment support, not the job title or the label ‘temporary’. A personal purchase is not a business cost merely because the company pays it. Determine capitalization or allocation separately for an eligible business item. A qualifying non-cash payment alone does not establish business use.",
                "Kiểm tra mục đích kinh doanh, căn cứ chi và chứng từ thanh toán, không chỉ nhìn chức danh hoặc nhãn ‘thời vụ’. Mua cho cá nhân không thành chi phí kinh doanh chỉ vì công ty trả tiền. Với tài sản dùng cho doanh nghiệp, còn phải xét ghi tăng tài sản hoặc phân bổ. Có chuyển khoản không chứng minh khoản mua phục vụ kinh doanh.",
              ),
            ],
            [
              p("Interest and penalties", "Lãi vay và tiền phạt"),
              p(
                "Separate ordinary documented bank borrowing from loans from non-credit-institution lenders. For the latter, check the Civil Code limit and the disallowance of the excess. Separately check unpaid charter capital and any related-party limits; do not reuse a historical ‘150% of base rate’ shortcut. Add back non-deductible administrative penalties.",
                "Tách khoản vay ngân hàng đủ hồ sơ khỏi khoản vay từ bên không phải tổ chức tín dụng. Với khoản vay thứ hai, tra giới hạn của Bộ luật Dân sự và loại phần lãi vượt. Xét riêng vốn điều lệ còn thiếu và giới hạn giao dịch liên kết nếu có; không dùng lại mẹo ‘150% lãi suất cơ bản’. Cộng lại tiền phạt vi phạm hành chính không được trừ.",
              ),
            ],
            [
              p(
                "Foreign currency and prior-period refunds",
                "Ngoại tệ và khoản hoàn kỳ trước",
              ),
              p(
                "Identify the transaction and the period; settled FX goes in the financial result where applicable, not back into the customs rate. Compare a refund receipt with the earlier receivable, stock or cost entry before recognizing current income or reducing cost.",
                "Xác định giao dịch và kỳ; chênh lệch tỷ giá đã thực hiện ghi vào kết quả tài chính khi phù hợp, không sửa tỷ giá tính thuế hải quan. Đối chiếu khoản tiền hoàn với khoản phải thu, hàng tồn hay chi phí đã ghi trước đó rồi mới kết luận về thu nhập hoặc điều chỉnh giá vốn.",
              ),
            ],
          ],
        ),
        law.cit,
        law.civil,
      ),
    },
    relief,
  ],
  workshop: {
    prompt: p(
      "A 2026 firm using the ordinary 20% CIT rate reports 480 million VND of book profit before tax after charging a 12 million administrative penalty and 36 million interest on a one-year 150 million loan from an unrelated individual at 24%. The ordinary Civil Code limit of 20% applies; the firm is fully capitalized. A separate, documented bank loan and a device used exclusively for business were correctly accounted for under the applicable rules. Cash of 18 million from an old VAT refund settles a previously recognized receivable. Eligible losses are 40 million and provisional tax is 70 million.",
      "Doanh nghiệp năm 2026 áp thuế suất TNDN 20%, có lợi nhuận kế toán trước thuế 480 triệu sau khi đã ghi chi phí 12 triệu tiền phạt hành chính và 36 triệu lãi vay trong một năm trên số tiền 150 triệu vay của cá nhân không liên kết, lãi suất 24%. Áp giới hạn thông thường 20% theo Bộ luật Dân sự; doanh nghiệp đã góp đủ vốn. Khoản vay ngân hàng có đủ chứng từ và một thiết bị dùng riêng cho kinh doanh đều đã được hạch toán đúng. Tiền hoàn GTGT kỳ cũ 18 triệu thu về để tất toán khoản phải thu đã ghi trước. Lỗ được chuyển 40 triệu, thuế tạm nộp 70 triệu.",
    ),
    task: p(
      "Calculate the add-backs, taxable income, CIT and unpaid balance. Name two things to check before allowing the interest in a different case, and explain why the refund does not add to this year's revenue.",
      "Tính các khoản cộng lại, thu nhập tính thuế, thuế và số còn phải nộp. Nêu hai điểm cần kiểm tra trước khi chấp nhận chi phí lãi vay trong tình huống khác; giải thích vì sao khoản hoàn không làm tăng doanh thu năm nay.",
    ),
    answer: ps(
      p(
        "Allow interest up to 150 × 20% = 30; add back 6 plus the penalty 12. Taxable base is 480 + 6 + 12 − 40 = 458; tax is 91.6 and remaining CIT 21.6 million. Check lender type, capital-contribution status, related-party limits and actual business use/payment documentation as applicable. The refund settles a receivable already in the books; no new revenue is recognized in these facts.",
        "Chấp nhận tiền lãi đến 150 × 20% = 30 triệu; cộng lại 6 triệu lãi vượt và 12 triệu tiền phạt. Thu nhập tính thuế 480 + 6 + 12 − 40 = 458 triệu; thuế 91,6 triệu, còn nộp 21,6 triệu. Xét loại bên cho vay, tình trạng góp vốn, giới hạn liên kết, mục đích vay và chứng từ thực tế tùy trường hợp. Tiền hoàn chỉ tất toán khoản phải thu đã ghi sổ, không phát sinh doanh thu mới theo bài.",
      ),
      law.cit,
      law.civil,
    ),
  },
};

const accounting = sourceLink(
  "https://congbao.chinhphu.vn/van-ban/thong-tu-so-99-2025-tt-btc-46529.htm",
  "Circular 99/2025/TT-BTC, guidance on accounts 133, 154–155 and 333",
  "Thông tư 99/2025/TT-BTC, hướng dẫn các tài khoản 133, 154–155 và 333",
);
const [ledgers, handoff] = reconciliation.topics;
export const reconciliationExam: Unit = {
  ...reconciliation,
  map: p(
    "Start by separating prior refunds, eligible inputs, costs and cash. Then rehearse the integrated manufacturing case as an open-notes problem: 30 minutes to compute and 10 minutes to review. Use the property and PIT workshops for the other skills examined in a full final.",
    "Bắt đầu bằng cách tách tiền hoàn kỳ trước, đầu vào đủ điều kiện, chi phí và tiền thực thu. Sau đó làm bài tổng hợp sản xuất theo hình thức được tra tài liệu: dành 30 phút tính và 10 phút rà soát. Dùng bài về bất động sản và TNCN để luyện các kỹ năng còn lại của đề tổng hợp.",
  ),
  topics: [
    {
      ...ledgers,
      method: ps(
        ledgers.method,
        p(
          "For a manufacturer, reconcile raw-material inventory, work in progress and finished inventory (e.g. accounts 152, 154 and 155) before calculating sold costs. Account 133 tracks deductible VAT; 333 tracks obligations, with subaccounts by tax. Credit entries and a refund payment can refer to money first paid months ago. Write the declaration number, the originating period and the amount allocated to each use, so a prior-period refund cannot enter current VAT input again.",
          "Với doanh nghiệp sản xuất, đối chiếu nguyên liệu, chi phí sản xuất dở dang và thành phẩm (ví dụ TK 152, 154, 155) trước khi tính giá vốn hàng bán. TK 133 theo dõi GTGT được khấu trừ; TK 333 theo dõi nghĩa vụ, có tài khoản chi tiết theo từng sắc thuế. Dòng khấu trừ và khoản tiền hoàn có thể bắt đầu từ khoản nộp nhiều tháng trước. Ghi số tờ khai, kỳ gốc và số phân bổ theo từng mục đích để tiền hoàn kỳ trước không bị tính lại như GTGT đầu vào kỳ này.",
        ),
        accounting,
      ),
    },
    handoff,
  ],
  workshop: {
    prompt: ps(
      p(
        "### An importer and producer in December 2026",
        "### Doanh nghiệp nhập khẩu và sản xuất tháng 12/2026",
      ),
      p(
        "All VN amounts are in million VND unless noted. A credit-method manufacturer imports 1,000 L of taxable wine below 20% ABV for processing. The customs record accepts USD 8,000 CIF to the first Vietnamese import port, with declaration FX 25,000 and an exercise duty of 5%. SCT is 35% for this wine in 2026; VAT is 10%. There are no other border taxes. The company paid the initial taxes. Its verified file qualifies for duty and SCT refunds in proportion to the imported ingredient in actual exports; assume no change to import VAT in the stated month's return and full input-credit documentation. No opening VAT credit.",
        "Đơn vị: triệu đồng, trừ khi ghi khác. Doanh nghiệp áp dụng phương pháp khấu trừ, nhập 1.000 lít rượu dưới 20 độ chịu thuế để chế biến. Hồ sơ hải quan chấp nhận giá CIF 8.000 USD đến cửa khẩu nhập đầu tiên của Việt Nam, tỷ giá tờ khai 25.000 và thuế nhập khẩu giả định 5%. Rượu này năm 2026 chịu TTĐB 35%, GTGT 10%. Không có thuế cửa khẩu khác. Doanh nghiệp đã nộp các khoản ban đầu. Hồ sơ đã xác minh đủ điều kiện hoàn thuế nhập khẩu và TTĐB theo phần nguyên liệu nhập trong hàng thực xuất; giả sử GTGT khâu nhập không điều chỉnh trên tờ khai tháng này và đủ chứng từ khấu trừ. Không có GTGT chuyển từ kỳ trước.",
      ),
      taxFigure("tax-reconcile-quantities"),
      panels(
        [
          p("Source", "Hồ sơ nguồn"),
          p("Amounts and conditions", "Số liệu và điều kiện"),
        ],
        [
          [
            p("Production and agency", "Sản xuất và đại lý"),
            p(
              "800 L produced at one imported litre per finished litre; works costs of 80 before VAT for that output, all otherwise deductible. Actual export 480 L; agency dispatch 320 L, of which 280 L sell at 1.188 million/L including 10% VAT and SCT; 40 L unsold. Fixed-price commission 20, exclusive of VAT.",
              "Sản xuất 800 lít, mỗi lít thành phẩm dùng 1 lít nhập; chi phí chế biến 80 chưa GTGT, đủ điều kiện. Thực xuất 480 lít; gửi đại lý 320 lít, bán 280 lít giá 1,188 triệu/lít gồm GTGT 10% và TTĐB; còn 40 lít. Hoa hồng đại lý bán đúng giá là 20 chưa GTGT.",
            ),
          ],
          [
            p("Export and FX", "Hàng xuất và tỷ giá"),
            p(
              "CIF invoice USD 18,000, including separately supported international freight + insurance of USD 800. FX at declaration 25,000, tariff for this export given as zero, export VAT 0% conditions met, direct export not subject to domestic SCT. Accounting export revenue is 450; freight/insurance are included in other costs below. Later within the same period, both currencies settle at 24,800 VND/USD; initial accounting FX for both payable and receivable was 25,000.",
              "Hóa đơn CIF 18.000 USD, gồm cước và bảo hiểm quốc tế 800 USD có chứng từ. Tỷ giá tờ khai 25.000, thuế xuất khẩu mặt hàng theo bài bằng 0; đủ điều kiện GTGT 0%, xuất trực tiếp không chịu TTĐB nội địa. Doanh thu xuất khẩu kế toán 450; chi phí cước, bảo hiểm đã nằm trong chi phí khác bên dưới. Cùng kỳ, tiền hàng mua và bán được thanh toán ở mức 24.800 đồng/USD; tỷ giá ghi nhận ban đầu với cả nợ phải trả và phải thu là 25.000.",
            ),
          ],
          [
            p("Other turnover and VAT", "Doanh thu và GTGT khác"),
            p(
              "Scrap sells for 11 gross at confirmed 10%; no separate costs assigned. Total eligible domestic input VAT is verified at 6.4 (not part of the cost schedule). Any remaining input credit is below the statutory export refund threshold in this case; no other refund grounds.",
              "Phế liệu bán 11 đã gồm GTGT, xác định áp 10%; không phân bổ chi phí riêng. Tổng GTGT mua trong nước đủ điều kiện là 6,4 (không đưa vào chi phí). Số chưa khấu trừ hết nếu có thấp hơn ngưỡng hoàn đối với hàng xuất trong bài; không có căn cứ hoàn khác.",
            ),
          ],
          [
            p("Annual close", "Khóa sổ năm"),
            p(
              "Other verified costs 30, including export carriage mentioned above. Eligible bank interest 12, and unrelated private-loan interest charged 24 on 100 for one year (ordinary 20% Civil Code cap applies; fully paid-in capital, no special interest limits). Booked expense includes fine 3 and wages 8 with verified absent required evidence; both non-deductible. Old VAT and import-duty refunds merely settle previously booked receivables. The rest of 2026 adds 60,000 of revenue and 60,000 of deductible costs, with tax on those sales and purchases already dealt with in earlier VAT periods. Prior-year revenue also exceeded 50 billion VND; ordinary 20% CIT, no incentives or losses, and CIT prepaid 60.",
              "Chi phí khác đủ hồ sơ 30, gồm vận tải hàng xuất nêu trên. Lãi ngân hàng được trừ 12; lãi vay cá nhân không liên kết đã ghi 24 trên khoản vay 100 trong một năm (giới hạn thông thường 20%, đã góp đủ vốn, không có giới hạn đặc thù khác). Đã ghi chi phí 3 tiền phạt và 8 tiền lương xác định thiếu chứng từ bắt buộc; cả hai không được trừ. Tiền hoàn GTGT và thuế nhập khẩu kỳ cũ chỉ tất toán khoản phải thu đã ghi. Phần còn lại của năm 2026 có doanh thu 60.000 và chi phí được trừ 60.000, thuế GTGT liên quan đã xử lý ở các kỳ trước. Doanh thu năm liền trước cũng vượt 50 tỷ đồng; thuế suất TNDN thông thường 20%, không ưu đãi hay chuyển lỗ, đã tạm nộp 60.",
            ),
          ],
        ],
      ),
    ),
    task: p(
      "1. Reconstruct the import and export customs values and border taxes. Trace export duty, import-duty and SCT refunds, and the domestic SCT deduction by quantity.\n\n2. Calculate domestic SCT, output VAT and net VAT. Explain why a balance carried forward is not a refund decision.\n\n3. Calculate cost of goods sold and taxable corporate profit, showing FX and add-backs. Explain how you avoided double-counting tax or treating unsold goods as sales.",
      "1. Dựng trị giá hải quan chiều nhập và xuất, tính các khoản ở cửa khẩu. Theo dõi thuế xuất khẩu, số hoàn thuế nhập và TTĐB, cùng số khấu trừ TTĐB bán trong nước theo lượng.\n\n2. Tính TTĐB trong nước, GTGT đầu ra và số chênh lệch GTGT. Giải thích vì sao số chuyển kỳ không phải quyết định hoàn.\n\n3. Tính giá vốn hàng bán và thu nhập tính thuế TNDN, trình bày chênh lệch tỷ giá và các khoản cộng lại. Giải thích cách tránh tính trùng thuế hoặc ghi doanh thu cho hàng chưa bán.",
    ),
    answer: ps(
      p(
        "**1. Border and quantities.** Import value = 200. Duty = 10, SCT = 73.50, import VAT = 28.35. Export value = (18,000 − 800) × 25,000 = 430; export duty is zero under the exercise tariff. Do not replace the book export revenue of 450 with the customs base. Of the input taxes, the 480 L exports qualify here for 4.80 duty refund and 35.28 SCT refund. The 280 L sold domestically support 20.58 input SCT deduction. The other 240 L are raw (200) or finished stock (40).",
        "**1. Cửa khẩu và số lượng.** Trị giá nhập 200; thuế nhập 10, TTĐB 73,50, GTGT khâu nhập 28,35. Trị giá xuất (18.000 − 800) × 25.000 = 430; thuế xuất bằng 0 theo biểu giả định. Không lấy trị giá hải quan thay doanh thu kế toán 450. Với 480 lít thực xuất, hoàn thuế nhập 4,80 và TTĐB 35,28. Với 280 lít bán trong nước, khấu trừ TTĐB đầu vào 20,58. Còn 240 lít tồn: 200 lít nguyên liệu và 40 lít thành phẩm.",
      ),
      law.value,
      law.tariff,
      law.dutyRefund,
      p(
        "**2. SCT and VAT.** Domestic sales before VAT = 280 × 1.188 ÷ 1.10 = 302.40 before deducting agency commission. SCT base 224 = 302.40 ÷ 1.35; gross SCT 78.40; net domestic SCT 57.82. Output VAT is 30.24 + 1.00 for scrap + zero for export = 31.24. Eligible credit is 28.35 + 6.40 = 34.75. Carry 3.51 forward on these facts; do not report an immediate refund. The export SCT refund and duty refund are separate.",
        "**2. TTĐB và GTGT.** Doanh thu trong nước chưa GTGT = 280 × 1,188 ÷ 1,10 = 302,40 trước khi trừ hoa hồng. Giá tính TTĐB 224 = 302,40 ÷ 1,35; TTĐB trước khấu trừ 78,40; còn nộp nội địa 57,82. GTGT đầu ra là 30,24 + 1,00 từ phế liệu + 0 từ xuất khẩu = 31,24. Đầu vào được trừ 28,35 + 6,40 = 34,75. Theo đề, chuyển 3,51 sang kỳ sau, không kết luận được hoàn ngay. Hoàn TTĐB và thuế nhập cho hàng xuất theo hồ sơ riêng.",
      ),
      law.sctDecree,
      vatRule.refund,
      p(
        "**3. Profit and CIT.** The 760 sold/exported litres carry 215.46 of initial material cost (283.50 × 760/1,000). Remove 4.80 duty refund, 35.28 SCT refund and 20.58 recovered through the domestic SCT credit: 154.80 net material cost. Add 76 conversion cost (80 × 760/800): cost of goods sold 230.80. Use net SCT payable (57.82) against gross-of-SCT domestic revenue: that presentation plus netting recovered SCT out of cost counts each tax once. FX is 3.60 loss on the export receivable and 1.60 gain on the import payable, hence net loss 2. Book profit = 450 + 302.40 + 10 − 57.82 − 230.80 − 20 − 30 − 12 − 24 − 3 − 8 − 2 = 374.78. Add back 3 fine, 8 unsupported wages and 4 excess private interest: taxable profit 389.78. CIT 77.956 before prepayments, 17.956 remaining. Accept equivalent gross/net presentations that produce the same profit without double-counting deductions, tax or old refund receipts.",
        "**3. Giá vốn và TNDN.** 760 lít bán hoặc xuất có giá vốn nguyên liệu ban đầu 215,46 (283,50 × 760/1.000). Loại 4,80 thuế nhập được hoàn, 35,28 TTĐB được hoàn và 20,58 TTĐB đã thu hồi qua khấu trừ khi bán: giá vốn nguyên liệu còn 154,80. Cộng chi phí chế biến 76 (80 × 760/800), giá vốn hàng bán 230,80. Lấy doanh thu nội địa còn gồm TTĐB trừ số TTĐB thực phải nộp 57,82 và loại phần TTĐB thu hồi khỏi giá vốn để không tính trùng. Lỗ tỷ giá thu tiền xuất 3,60, lãi tỷ giá trả tiền nhập 1,60, lỗ ròng 2. Lợi nhuận kế toán = 450 + 302,40 + 10 − 57,82 − 230,80 − 20 − 30 − 12 − 24 − 3 − 8 − 2 = 374,78. Cộng lại 3 phạt, 8 lương thiếu hồ sơ và 4 lãi vay vượt: thu nhập tính thuế 389,78. Thuế TNDN 77,956 trước tạm nộp, còn 17,956. Chấp nhận cách trình bày tương đương nếu không tính trùng chi phí, thuế hay tiền hoàn cũ.",
      ),
      p(
        "The rest-of-year entries net to zero for profit but still count toward revenue tests. Do not decide eligibility for lower CIT rates or temporary relief from this single shipment or from profit.",
        "Doanh thu và chi phí các kỳ còn lại triệt tiêu khi tính lợi nhuận nhưng doanh thu vẫn phải đưa vào phép xét điều kiện. Không dựa vào riêng lô này hoặc lợi nhuận để kết luận được hưởng thuế suất TNDN thấp hơn hay giảm thuế có thời hạn.",
      ),
      law.cit,
      law.civil,
      accounting,
    ),
  },
};
